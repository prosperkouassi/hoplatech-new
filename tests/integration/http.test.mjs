import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import { startFixture } from "./environment.mjs";

const authPath = "/api/admin/auth";
const contactPath = "/api/contact";
const leadsPath = "/api/admin/leads";
const privateCache = "private, no-store, no-cache, max-age=0, must-revalidate";
const lead = {
  prenom: "Test", nom: "Fixture", email: "lead@example.test",
  message: "Demande fictive de validation locale", consent: true,
};
const individualIp = "2001:db8::123";
const testOptions = { timeout: 35_000 };

function setupSuite(options) {
  let fixture;
  before(async () => {
    fixture = await startFixture(options);
  }, { timeout: 105_000 });
  beforeEach(async (context) => {
    context.diagnostic(`Running ${context.name}`);
    await fixture.reset();
  }, { timeout: 12_000 });
  after(async () => {
    await fixture?.stop();
  }, { timeout: 15_000 });
  return () => fixture;
}

async function request(fixture, path, expected, { headers, body, method = body ? "POST" : "GET" } = {}) {
  const response = await fetch(`${fixture.baseURL}${path}`, {
    method,
    headers: { ...headers, ...(body && { "Content-Type": "application/json" }) },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(12_000),
    redirect: "error",
  });
  const result = await response.json();
  assert.equal(response.status, expected, `${method} ${path} returned ${response.status}`);
  assert.equal(response.headers.get("cache-control"), privateCache, `${method} ${path}`);
  return { headers: response.headers, result };
}

function verifiedIp(fixture) {
  return { "x-real-ip": individualIp, "x-hopla-proxy-proof": fixture.proxyToken };
}

function assertLimited(response, limit, windowSeconds) {
  assert.equal(response.headers.get("x-ratelimit-limit"), String(limit));
  assert.equal(response.headers.get("x-ratelimit-remaining"), "0");
  const retry = Number(response.headers.get("retry-after"));
  assert.ok(retry > 0 && retry <= windowSeconds, "Retry-After fits the quota window");
}

async function setGlobalCount(fixture, scope, count, expiresDelta) {
  await fixture.db.execute({
    sql: "INSERT INTO hopla_rate_limits (scope, client_key, hits, expires_at) VALUES (?, ?, ?, FLOOR(UNIX_TIMESTAMP(CURRENT_TIMESTAMP(3)) * 1000) + ?)",
    timeout: 5_000,
  }, [scope, Buffer.alloc(32), JSON.stringify([count]), expiresDelta]);
}

async function getScopes(fixture) {
  const [rows] = await fixture.db.query({ sql: "SELECT scope FROM hopla_rate_limits ORDER BY scope", timeout: 5_000 });
  return rows.map((row) => row.scope);
}

describe("HTTP with trusted local ingress", () => {
  const fixture = setupSuite({ proxy: "verified-ingress" });

  test("admin individual quota 5 / 15 min", testOptions, async () => {
    const current = fixture();
    const headers = verifiedIp(current);
    for (let i = 0; i < 5; i++) {
      await request(current, authPath, 401, { headers, body: { password: "invalid-fixture-password" } });
    }
    const response = await request(current, authPath, 429, { headers, body: { password: current.password } });
    assertLimited(response, 5, 900);
    assert.ok(Number(response.headers.get("retry-after")) >= 890);
  });

  test("contact individual quota 5 / 10 min", testOptions, async () => {
    const current = fixture();
    const headers = verifiedIp(current);
    for (let i = 0; i < 5; i++) {
      await request(current, contactPath, 201, { headers, body: lead });
    }
    const response = await request(current, contactPath, 429, { headers, body: lead });
    assertLimited(response, 5, 600);
    assert.ok(Number(response.headers.get("retry-after")) >= 590);
  });

  test("simultaneous requests update quota atomically", testOptions, async () => {
    const current = fixture();
    const headers = verifiedIp(current);
    const responses = await Promise.all(Array.from({ length: 5 }, () =>
      request(current, authPath, 200, { headers, body: { password: current.password } })));
    assert.deepEqual(responses.map((response) => Number(response.headers.get("x-ratelimit-remaining"))).sort(),
      [0, 1, 2, 3, 4]);
    const [[global]] = await current.db.query({
      sql: "SELECT hits FROM hopla_rate_limits WHERE scope = 'admin-global'", timeout: 5_000,
    });
    assert.deepEqual(JSON.parse(global.hits), [5]);
  });

  test("individual counter releases one expired entry", testOptions, async () => {
    const current = fixture();
    const headers = verifiedIp(current);
    const options = { headers, body: { password: current.password } };
    await request(current, authPath, 200, options);
    const [[clock]] = await current.db.query({
      sql: "SELECT FLOOR(UNIX_TIMESTAMP(CURRENT_TIMESTAMP(3)) * 1000) AS now_ms", timeout: 5_000,
    });
    const now = Number(clock.now_ms);
    const timestamps = [901, 840, 780, 720, 660].map((seconds) => now - seconds * 1000);
    await current.db.execute({
      sql: "UPDATE hopla_rate_limits SET hits = ?, expires_at = ? WHERE scope = 'admin'", timeout: 5_000,
    }, [JSON.stringify(timestamps), now + 240_000]);
    await request(current, authPath, 200, options);
    assertLimited(await request(current, authPath, 429, options), 5, 900);
  });

  test("admin and contact counters stay independent", testOptions, async () => {
    const current = fixture();
    const headers = verifiedIp(current);
    await setGlobalCount(current, "admin-global", 20, 60_000);
    assertLimited(await request(current, authPath, 429, { headers, body: { password: current.password } }), 20, 900);
    const response = await request(current, contactPath, 201, { headers, body: lead });
    assert.equal(response.headers.get("x-ratelimit-remaining"), "4");
    assert.deepEqual(await getScopes(current), ["admin-global", "contact", "contact-global"]);
  });

  test("unverified client IP headers are ignored", testOptions, async () => {
    const current = fixture();
    const headers = { "x-real-ip": individualIp, "x-forwarded-for": "192.0.2.44" };
    const response = await request(current, authPath, 200, { headers, body: { password: current.password } });
    assert.equal(response.headers.get("x-ratelimit-limit"), "20");
    assert.deepEqual(await getScopes(current), ["admin-global"]);
  });
});

describe("HTTP with trust proxy off", () => {
  const fixture = setupSuite({ proxy: "off" });

  test("invalid admin password", testOptions, async () => {
    const response = await request(fixture(), authPath, 401, { body: { password: "invalid-fixture-password" } });
    assert.equal(response.headers.has("set-cookie"), false);
  });

  test("valid admin authentication", testOptions, async () => {
    const current = fixture();
    const response = await request(current, authPath, 200, { body: { password: current.password } });
    const setCookie = response.headers.get("set-cookie");
    assert.ok(/HttpOnly/i.test(setCookie), "HttpOnly");
    assert.ok(/SameSite=strict/i.test(setCookie), "SameSite=Strict");
    assert.ok(/Max-Age=28800/i.test(setCookie), "Max-Age of eight hours");
    if (current.mode === "start") assert.ok(/; Secure/i.test(setCookie), "Secure");
    const authenticated = await request(current, authPath, 200, { headers: { cookie: setCookie.split(";")[0] } });
    assert.equal(authenticated.result.authenticated, true);
  });

  test("global-only behavior when trust proxy is off", testOptions, async () => {
    const current = fixture();
    const response = await request(current, authPath, 200, {
      headers: verifiedIp(current), body: { password: current.password },
    });
    assert.equal(response.headers.get("x-ratelimit-limit"), "20");
    assert.deepEqual(await getScopes(current), ["admin-global"]);
  });

  test("admin global quota 20 / 15 min", testOptions, async () => {
    const current = fixture();
    await setGlobalCount(current, "admin-global", 19, 900_000);
    const options = { body: { password: current.password } };
    assert.equal((await request(current, authPath, 200, options)).headers.get("x-ratelimit-remaining"), "0");
    assertLimited(await request(current, authPath, 429, options), 20, 900);
  });

  test("contact global quota 50 / 10 min", testOptions, async () => {
    const current = fixture();
    await setGlobalCount(current, "contact-global", 49, 600_000);
    const options = { body: lead };
    assert.equal((await request(current, contactPath, 201, options)).headers.get("x-ratelimit-remaining"), "0");
    assertLimited(await request(current, contactPath, 429, options), 50, 600);
    await current.db.query({
      sql: "UPDATE hopla_rate_limits SET expires_at = 1 WHERE scope = 'contact-global'",
      timeout: 5_000,
    });
    const recovered = await request(current, contactPath, 201, options);
    assert.equal(recovered.headers.get("x-ratelimit-remaining"), "49");
    const remaining = Number(recovered.headers.get("x-ratelimit-reset")) - Date.now();
    assert.ok(remaining > 590_000 && remaining <= 601_000, "new 10-minute window");
  });

  test("global counter resets after expiry", testOptions, async () => {
    const current = fixture();
    await setGlobalCount(current, "admin-global", 20, -1000);
    const response = await request(current, authPath, 200, { body: { password: current.password } });
    assert.equal(response.headers.get("x-ratelimit-remaining"), "19");
    const retry = Number(response.headers.get("x-ratelimit-reset")) - Date.now();
    assert.ok(retry > 890_000 && retry <= 901_000, "new 15-minute window");
  });

  test("contact lead is saved", testOptions, async () => {
    const current = fixture();
    await request(current, contactPath, 201, { body: lead });
    const [rows] = await current.db.execute({
      sql: "SELECT first_name, last_name, message, consent_at FROM hopla_leads WHERE email = ?", timeout: 5_000,
    }, [lead.email]);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].first_name, lead.prenom);
    assert.equal(rows[0].last_name, lead.nom);
    assert.equal(rows[0].message, lead.message);
    assert.ok(rows[0].consent_at instanceof Date);
  });

  test("SMTP notification reaches the local simulator", testOptions, async () => {
    const current = fixture();
    const response = await request(current, contactPath, 201, { body: lead });
    assert.equal(response.result.email.sent, true);
    assert.equal(Object.hasOwn(response.result, "id"), false);
    assert.equal(Object.hasOwn(response.result.email, "messageId"), false);
    assert.equal(current.smtp.messages.length, 1);
    assert.match(current.smtp.messages[0], /^Reply-To: lead@example.test\r?$/m);
    assert.match(current.smtp.messages[0], /text\/html/);
  });

  test("SMTP failure preserves the lead", testOptions, async () => {
    const current = fixture();
    current.smtp.state.fail = true;
    const response = await request(current, contactPath, 201, { body: lead });
    assert.equal(response.result.email.status, "error");
    assert.equal(current.smtp.messages.length, 0);
    const [[row]] = await current.db.query({ sql: "SELECT COUNT(*) AS count FROM hopla_leads", timeout: 5_000 });
    assert.equal(Number(row.count), 1);
  });

  test("logout clears the admin session cookie", testOptions, async () => {
    const current = fixture();
    const login = await request(current, authPath, 200, { body: { password: current.password } });
    const cookie = login.headers.get("set-cookie").split(";")[0];
    const logout = await request(current, authPath, 200, { headers: { cookie }, method: "DELETE" });
    const cleared = logout.headers.get("set-cookie");
    assert.ok(/Max-Age=0/i.test(cleared), "session cookie expires");
    await request(current, leadsPath, 401, { headers: { cookie: cleared.split(";")[0] } });
  });

  test("protected APIs reject missing session and cross-origin mutation", testOptions, async () => {
    const current = fixture();
    await request(current, leadsPath, 401);
    const headers = { origin: "https://untrusted.example.test" };
    await request(current, authPath, 403, { headers, body: { password: current.password } });
    await request(current, authPath, 403, { headers, method: "DELETE" });
    await request(current, contactPath, 403, { headers, body: lead });
    assert.deepEqual(await getScopes(current), []);
    const loggedIn = await request(current, authPath, 200, { body: { password: current.password } });
    const cookie = loggedIn.headers.get("set-cookie").split(";")[0];
    await request(current, leadsPath, 200, { headers: { cookie } });
  });

  test("Cache-Control on success and errors", testOptions, async () => {
    const current = fixture();
    await request(current, authPath, 401);
    await request(current, authPath, 200, { body: { password: current.password } });
    await request(current, leadsPath, 401);
    await request(current, contactPath, 400, { body: { ...lead, email: "invalid" } });
    await request(current, contactPath, 201, { body: lead });
    const admin = await fetch(`${current.baseURL}/admin`, { signal: AbortSignal.timeout(12_000), redirect: "error" });
    assert.equal(admin.status, 200);
    assert.equal(admin.headers.get("cache-control"), privateCache);
    await admin.body?.cancel();
  });

  test("SQL lock times out and the pool recovers", testOptions, async () => {
    const current = fixture();
    await setGlobalCount(current, "admin-global", 1, 900_000);
    await current.db.query({ sql: "START TRANSACTION", timeout: 5_000 });
    try {
      await current.db.query({
        sql: "SELECT * FROM hopla_rate_limits WHERE scope = 'admin-global' FOR UPDATE", timeout: 5_000,
      });
      const start = performance.now();
      await request(current, authPath, 503, { body: { password: current.password } });
      assert.ok(performance.now() - start >= 4_750, "operation waits for the configured DB deadline");
    } finally {
      await current.db.query({ sql: "ROLLBACK", timeout: 5_000 });
    }
    const recovered = await request(current, authPath, 200, { body: { password: current.password } });
    assert.equal(recovered.headers.get("x-ratelimit-remaining"), "18");
  });
});

describe("HTTP with MySQL unavailable", () => {
  const fixture = setupSuite({ databaseUnavailable: true });

  test("MySQL outage returns 503 for admin and contact", testOptions, async () => {
    const current = fixture();
    await request(current, authPath, 503, { body: { password: current.password } });
    await request(current, contactPath, 503, { body: lead });
    await request(current, leadsPath, 401);
    assert.deepEqual(await getScopes(current), []);
    assert.equal(current.smtp.messages.length, 0);
  });
});

for (const noBackslashEscapes of [false, true]) {
  const sqlMode = noBackslashEscapes ? "on" : "off";
  describe(`HTTP with NO_BACKSLASH_ESCAPES ${sqlMode}`, () => {
    const fixture = setupSuite({ noBackslashEscapes });

    test("contact and leads preserve ordinary apostrophes and backslashes", testOptions, async () => {
      const current = fixture();
      const contact = {
        ...lead,
        nom: "D'Angelo",
        message: "Le dossier se trouve dans Documents\\Atelier.",
      };
      await request(current, contactPath, 201, { body: contact });

      const loggedIn = await request(current, authPath, 200, { body: { password: current.password } });
      const cookie = loggedIn.headers.get("set-cookie").split(";")[0];
      const response = await request(current, leadsPath, 200, { headers: { cookie } });
      assert.equal(response.result.leads.length, 1);
      assert.equal(response.result.leads[0].last_name, contact.nom);
      assert.equal(response.result.leads[0].message, contact.message);
    });
  });
}
