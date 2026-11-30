import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { withMysqlConnection } from "./mysql";

const policies = {
  admin: { individualLimit: 5, globalLimit: 20, windowMs: 15 * 60_000 },
  contact: { individualLimit: 5, globalLimit: 50, windowMs: 10 * 60_000 },
};

type Scope = keyof typeof policies;
type Quota = {
  limit: number;
  remaining: number;
  reset: number;
};

type RateLimitResult = Quota & {
  success: boolean;
  retryAfter: number;
};

interface LimitRow extends RowDataPacket {
  hits: string;
  expires_at: number | string;
  now_ms: number | string;
}

const globalKey = Buffer.alloc(32);
const databaseTimeMs = "FLOOR(UNIX_TIMESTAMP(CURRENT_TIMESTAMP(3)) * 1000)";
let nextCleanupAt = 0;

function trustedProxy(request: Request): boolean {
  if (process.env.RATE_LIMIT_TRUST_PROXY !== "verified-ingress") return false;

  const expected = process.env.RATE_LIMIT_PROXY_TOKEN;
  const received = request.headers.get("x-hopla-proxy-proof");
  const tokenFormat = /^[A-Za-z0-9_-]{43,128}$/;
  if (!expected || !received || !tokenFormat.test(expected) || !tokenFormat.test(received)) {
    return false;
  }
  return timingSafeEqual(
    createHash("sha256").update(expected).digest(),
    createHash("sha256").update(received).digest()
  );
}

function normalizeIp(value: string | null): string | undefined {
  const ip = value?.trim() ?? "";
  const version = ip.length > 45 || ip.includes("%") ? 0 : isIP(ip);
  if (version === 4) return ip;
  if (version !== 6) return;

  let normalized: string;
  try {
    normalized = new URL(`http://[${ip}]`).hostname.slice(1, -1);
  } catch {
    return;
  }
  const mapped = /^::ffff:([0-9a-f]+):([0-9a-f]+)$/.exec(normalized);
  if (!mapped) return normalized;

  const high = Number.parseInt(mapped[1], 16);
  const low = Number.parseInt(mapped[2], 16);
  return [high >> 8, high & 255, low >> 8, low & 255].join(".");
}

function clientIdentity(request: Request): string | undefined {
  if (!trustedProxy(request)) return;

  const realIp = normalizeIp(request.headers.get("x-real-ip"));
  if (realIp) return realIp;

  // Attested ingress must overwrite X-Real-IP and set the final XFF value.
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return normalizeIp(forwarded.slice(forwarded.lastIndexOf(",") + 1));
}

async function lockQuota(connection: PoolConnection, scope: string, key: Buffer) {
  await connection.execute(
    `INSERT INTO hopla_rate_limits (scope, client_key, hits, expires_at)
     VALUES (?, ?, '[]', 0)
     ON DUPLICATE KEY UPDATE client_key = client_key`,
    [scope, key]
  );
  return readQuota(connection, scope, key);
}

async function readQuota(connection: PoolConnection, scope: string, key: Buffer) {
  const [[row]] = await connection.execute<LimitRow[]>(
    `SELECT hits, expires_at, ${databaseTimeMs} AS now_ms
     FROM hopla_rate_limits WHERE scope = ? AND client_key = ? FOR UPDATE`,
    [scope, key]
  );
  return row;
}

function readHits(row: LimitRow, limit: number): number[] {
  const hits: unknown = JSON.parse(row.hits);
  if (
    !Array.isArray(hits) || hits.length > limit ||
    !hits.every((hit) => Number.isSafeInteger(hit) && hit > 0)
  ) {
    throw new Error("Compteur de limitation MySQL invalide.");
  }
  return hits;
}

function activeHits(row: LimitRow, limit: number, since: number): number[] {
  return readHits(row, limit).filter((timestamp) => timestamp > since);
}

async function saveQuota(
  connection: PoolConnection, scope: string, key: Buffer, hits: number[], expiry: number
) {
  await connection.execute(
    `UPDATE hopla_rate_limits SET hits = ?, expires_at = ?
     WHERE scope = ? AND client_key = ?`,
    [JSON.stringify(hits), expiry, scope, key]
  );
}

function rateLimitResult(quota: Quota, success: boolean, now: number): RateLimitResult {
  return { ...quota, success, retryAfter: Math.max(1, Math.ceil((quota.reset - now) / 1000)) };
}

function cleanExpiredLimits() {
  const now = Date.now();
  if (now < nextCleanupAt) return;
  nextCleanupAt = now + 30_000;

  void withMysqlConnection((connection) =>
    connection.execute(
      `DELETE FROM hopla_rate_limits
       WHERE expires_at <= ${databaseTimeMs}
       ORDER BY expires_at
       LIMIT 100`
    )
  ).catch(() => console.warn("Échec du nettoyage des limites MySQL."));
}

export async function rateLimit(request: Request, scope: Scope): Promise<RateLimitResult> {
  const identity = clientIdentity(request);
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (identity && !secret) throw new Error("Configuration du rate limiter incomplète.");
  const clientKey = identity && secret
    ? createHmac("sha256", secret).update(`hopla-rate-limit\0${scope}\0${identity}`).digest()
    : undefined;
  const globalScope = `${scope}-global`;
  const { globalLimit, individualLimit, windowMs } = policies[scope];

  const result = await withMysqlConnection(async (connection) => {
    await connection.beginTransaction();
    try {
      // Every request locks the global quota first, even with a verified IP.
      const globalRow = await lockQuota(connection, globalScope, globalKey);
      const now = Number(globalRow.now_ms);
      const globalExpiry = Number(globalRow.expires_at);
      const [storedCount = 0] = readHits(globalRow, 1);
      if (
        !Number.isSafeInteger(now) || now <= 0 ||
        !Number.isSafeInteger(globalExpiry) || globalExpiry < 0 ||
        storedCount > globalLimit || (storedCount === 0) !== (globalExpiry === 0)
      ) {
        throw new Error("Compteur de limitation MySQL invalide.");
      }
      const active = globalExpiry > now;
      const count = active ? storedCount : 0;
      const globalReset = active ? globalExpiry : now + windowMs;
      if (count === globalLimit) {
        let blocked = { limit: globalLimit, remaining: 0, reset: globalReset };
        if (clientKey) {
          const row = await readQuota(connection, scope, clientKey);
          const hits = row ? activeHits(row, individualLimit, now - windowMs) : [];
          const reset = Math.min(...hits) + windowMs;
          if (hits.length === individualLimit && reset > globalReset) {
            blocked = { limit: individualLimit, remaining: 0, reset };
          }
        }
        await connection.commit();
        return rateLimitResult(blocked, false, now);
      }

      let quota = { limit: globalLimit, remaining: globalLimit - count - 1, reset: globalReset };
      if (clientKey) {
        const row = await lockQuota(connection, scope, clientKey);
        const hits = activeHits(row, individualLimit, now - windowMs);
        if (hits.length === individualLimit) {
          await connection.rollback();
          return rateLimitResult({
            limit: individualLimit, remaining: 0, reset: Math.min(...hits) + windowMs,
          }, false, now);
        }
        hits.push(now);
        await saveQuota(connection, scope, clientKey, hits, Math.max(...hits) + windowMs);
        const individual = {
          limit: individualLimit, remaining: individualLimit - hits.length,
          reset: Math.min(...hits) + windowMs,
        };
        if (
          individual.remaining < quota.remaining ||
          (individual.remaining === quota.remaining && individual.reset >= quota.reset)
        ) {
          quota = individual;
        }
      }

      await saveQuota(connection, globalScope, globalKey, [count + 1], globalReset);
      await connection.commit();
      return rateLimitResult(quota, true, now);
    } catch (error) {
      try {
        await connection.rollback();
      } catch {
        connection.destroy();
      }
      throw error;
    }
  });

  cleanExpiredLimits();
  return result;
}

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(result.reset),
  };
  if (!result.success) headers["Retry-After"] = String(result.retryAfter);
  return headers;
}
