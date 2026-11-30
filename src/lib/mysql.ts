import "server-only";

import { isIP } from "node:net";
import mysql, { type Pool, type PoolConnection } from "mysql2/promise";

const operationTimeoutMs = 5_000;
const mysqlGlobal = globalThis as typeof globalThis & { hoplaMysqlPool?: Pool };

function getMysqlPool(): Pool {
  if (mysqlGlobal.hoplaMysqlPool) {
    return mysqlGlobal.hoplaMysqlPool;
  }

  const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, DB_TLS_VERIFY, DB_TLS_CA } =
    process.env;
  const port = Number(DB_PORT || 3306);
  if (
    !DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME ||
    !Number.isInteger(port) || port < 1 || port > 65_535
  ) {
    throw new Error("Configuration MySQL invalide.");
  }

  if (DB_TLS_VERIFY && DB_TLS_VERIFY !== "true" && DB_TLS_VERIFY !== "false") {
    throw new Error("Configuration TLS MySQL invalide.");
  }
  const verifyIdentity = DB_TLS_VERIFY === "true";
  // mysql2 verifies the certificate hostname explicitly only for DNS names.
  if (verifyIdentity && isIP(DB_HOST)) {
    throw new Error("La vérification TLS MySQL requiert un nom DNS.");
  }

  mysqlGlobal.hoplaMysqlPool = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    port,
    connectTimeout: 3_000,
    connectionLimit: 5,
    maxIdle: 2,
    idleTimeout: 30_000,
    waitForConnections: true,
    queueLimit: 20,
    ssl: {
      rejectUnauthorized: verifyIdentity,
      verifyIdentity,
      ca: DB_TLS_CA?.replaceAll("\\n", "\n"),
    },
  });
  return mysqlGlobal.hoplaMysqlPool;
}

export async function withMysqlConnection<T>(
  operation: (connection: PoolConnection) => Promise<T>
): Promise<T> {
  let connection: PoolConnection | undefined;
  let expired = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      expired = true;
      connection?.destroy();
      reject(new Error("Délai MySQL dépassé."));
    }, operationTimeoutMs);
  });

  async function run() {
    const acquired = await getMysqlPool().getConnection();
    if (expired) {
      acquired.release();
      throw new Error("Délai MySQL dépassé.");
    }
    connection = acquired;
    return operation(acquired);
  }

  try {
    return await Promise.race([run(), deadline]);
  } finally {
    clearTimeout(timer);
    if (!expired) {
      connection?.release();
    }
  }
}
