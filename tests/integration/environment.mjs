import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { lookup } from "node:dns/promises";
import { once } from "node:events";
import { readFile, realpath } from "node:fs/promises";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import mysql from "mysql2/promise";

const database = "hopla_rate_fixture";
const databasePort = 43397;
const fixtureCache = "node_modules/.cache/hopla-rate-test";
const noBackslashMode = "NO_BACKSLASH_ESCAPES";

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
}

function closeServer(server) {
  return new Promise((done) => server.close(done));
}

async function startSmtp() {
  const sockets = new Set();
  const messages = [];
  const state = { fail: false };
  const server = createServer((socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => socket.destroy());
    socket.setTimeout(5_000, () => socket.destroy());
    socket.setEncoding("utf8");
    socket.write(state.fail ? "421 Fixture unavailable\r\n" : "220 fixture ESMTP\r\n");
    if (state.fail) {
      socket.end();
      return;
    }

    let pending = "";
    let data;
    socket.on("data", (chunk) => {
      pending += chunk;
      for (let end; (end = pending.indexOf("\r\n")) >= 0;) {
        const line = pending.slice(0, end);
        pending = pending.slice(end + 2);
        if (data !== undefined) {
          if (line === ".") {
            messages.push(data);
            data = undefined;
            socket.write("250 accepted\r\n");
          } else {
            data += line + "\r\n";
          }
        } else if (/^EHLO /i.test(line)) {
          socket.write("250-fixture\r\n250 AUTH PLAIN\r\n");
        } else if (/^AUTH PLAIN /i.test(line)) {
          socket.write("235 authenticated\r\n");
        } else if (line === "DATA") {
          data = "";
          socket.write("354 start data\r\n");
        } else if (line === "QUIT") {
          socket.end("221 bye\r\n");
        } else {
          socket.write("250 ok\r\n");
        }
      }
    });
  });
  const port = await listen(server);
  return {
    port,
    messages,
    state,
    async stop() {
      for (const socket of sockets) socket.destroy();
      await closeServer(server);
    },
  };
}

async function openDatabase() {
  const password = process.env.HOPLA_TEST_DB_PASSWORD;
  if (!password) throw new Error("Set HOPLA_TEST_DB_PASSWORD to the local fixture credential.");
  const user = process.env.HOPLA_TEST_DB_USER || "root";
  const caFile = process.env.HOPLA_TEST_DB_CA_FILE || resolve(fixtureCache, "ca.pem");
  const ca = await readFile(caFile, "utf8");
  let db;
  try {
    const addresses = await lookup("localhost", { all: true });
    if (addresses.length === 0 || addresses.some(({ address }) => !["127.0.0.1", "::1"].includes(address))) {
      throw new Error("Fixture localhost must resolve exclusively to loopback addresses.");
    }
    const connectionOptions = {
      host: "localhost", port: databasePort, user, password,
      connectTimeout: 3_000,
      ssl: { rejectUnauthorized: true, verifyIdentity: true, ca },
    };
    db = await mysql.createConnection(connectionOptions);
    const [[identity]] = await db.query({
      sql: "SELECT @@version version, @@datadir datadir, @@port port",
      timeout: 3_000,
    });
    const [datadir, expectedDatadir] = await Promise.all([
      realpath(identity.datadir),
      realpath(resolve(fixtureCache, "data-final")),
    ]);
    if (!/^11\.4\..*MariaDB/i.test(identity.version) ||
        Number(identity.port) !== databasePort || datadir !== expectedDatadir) {
      throw new Error("The MariaDB instance does not match the isolated fixture.");
    }

    const [[lock]] = await db.query({ sql: "SELECT GET_LOCK('hopla_rate_fixture_test', 0) acquired", timeout: 3_000 });
    if (lock.acquired !== 1) throw new Error("Another suite already owns the MariaDB fixture.");
    await db.query({ sql: "SET SESSION innodb_lock_wait_timeout = 5", timeout: 3_000 });
    await db.query({ sql: `CREATE DATABASE IF NOT EXISTS ${database}`, timeout: 5_000 });
    await db.query({ sql: `USE ${database}`, timeout: 3_000 });
    await db.query({
      sql: `CREATE TABLE IF NOT EXISTS hopla_leads (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100), last_name VARCHAR(100), email VARCHAR(254),
        phone VARCHAR(30), company_name VARCHAR(150), sector VARCHAR(100),
        solution_slug VARCHAR(100), message TEXT, consent_at DATETIME,
        created_at DATETIME, updated_at DATETIME
      ) ENGINE=InnoDB`,
      timeout: 5_000,
    });
    await db.query({ sql: await readFile("sql/001-create-rate-limits.sql", "utf8"), timeout: 5_000 });
    return { db, user, password, ca, connectionOptions };
  } catch (error) {
    db?.destroy();
    const code = typeof error.code === "string" && /^[A-Z0-9_]+$/.test(error.code)
      ? ` (${error.code})` : "";
    throw new Error(`MariaDB fixture preflight failed${code}.`);
  }
}

async function stopApp(app) {
  if (!app?.pid || app.exitCode !== null || app.signalCode !== null) return;
  const exited = once(app, "exit", { signal: AbortSignal.timeout(8_000) });
  // Next start runs the server directly in the child we own.
  app.kill("SIGTERM");
  try {
    await exited;
  } catch (error) {
    app.kill("SIGKILL");
    throw error;
  }
}

async function setSqlMode(db, sqlMode) {
  await db.execute({ sql: "SET GLOBAL sql_mode = ?", timeout: 5_000 }, [sqlMode]);
}

export async function startFixture({
  proxy = "off", databaseUnavailable = false, appPort = 43398, noBackslashEscapes,
} = {}) {
  if (!Number.isInteger(appPort) || appPort < 1024 || appPort > 65535) {
    throw new Error("Invalid fixture HTTP port.");
  }
  console.log("Fixture preflight: MariaDB 11.4, TLS, data-final");
  const { db, user, password: dbPassword, ca, connectionOptions } = await openDatabase();
  const baseURL = `http://127.0.0.1:${appPort}`;
  const password = randomBytes(24).toString("base64url");
  const proxyToken = randomBytes(48).toString("base64url");
  const mode = "start";
  let smtp;
  let app;
  let nonDatabase;
  let originalSqlMode;
  let stopped = false;

  async function reset() {
    await db.query({ sql: "DELETE FROM hopla_rate_limits", timeout: 5_000 });
    await db.query({ sql: "DELETE FROM hopla_leads", timeout: 5_000 });
    smtp.messages.length = 0;
    smtp.state.fail = false;
  }

  async function stop() {
    if (stopped) return;
    stopped = true;
    try {
      await stopApp(app);
    } finally {
      try {
        if (originalSqlMode !== undefined) await setSqlMode(db, originalSqlMode);
      } finally {
        db.destroy();
        await smtp?.stop();
        if (nonDatabase) await closeServer(nonDatabase);
      }
    }
  }

  try {
    if (noBackslashEscapes !== undefined) {
      const [[global]] = await db.query({ sql: "SELECT @@global.sql_mode AS mode", timeout: 5_000 });
      originalSqlMode = global.mode;
      const modes = new Set(originalSqlMode.split(",").filter(Boolean));
      if (noBackslashEscapes) modes.add(noBackslashMode);
      else modes.delete(noBackslashMode);
      await setSqlMode(db, [...modes].join(","));

      // New application pool connections inherit the global server mode.
      const probe = await mysql.createConnection(connectionOptions);
      try {
        const [[session]] = await probe.query({ sql: "SELECT @@session.sql_mode AS mode", timeout: 5_000 });
        if (session.mode.split(",").includes(noBackslashMode) !== noBackslashEscapes) {
          throw new Error("A new fixture connection did not inherit the requested SQL mode.");
        }
      } finally {
        probe.destroy();
      }
    }
    // Keep the failed-database port bound to a service that cannot serve MySQL.
    if (databaseUnavailable) nonDatabase = createServer((socket) => socket.destroy());
    const dbPort = nonDatabase ? await listen(nonDatabase) : databasePort;
    smtp = await startSmtp();
    await reset();
    // Supply an allowlist of environment variables to avoid carrying production settings in.
    const systemKeys = ["Path", "PATH", "PATHEXT", "SystemRoot", "SYSTEMROOT", "TEMP", "TMP",
      "USERPROFILE", "APPDATA", "LOCALAPPDATA", "ComSpec", "HOME", "LANG"];
    const env = Object.fromEntries(systemKeys
      .filter((key) => process.env[key] !== undefined)
      .map((key) => [key, process.env[key]]));
    Object.assign(env, {
      NEXT_TELEMETRY_DISABLED: "1",
      DB_HOST: "localhost", DB_PORT: String(dbPort), DB_USER: user, DB_PASSWORD: dbPassword,
      DB_NAME: database, DB_TLS_VERIFY: "true", DB_TLS_CA: ca,
      ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: randomBytes(48).toString("base64url"),
      SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtp.port), SMTP_USER: "fixture@example.test",
      SMTP_PASSWORD: randomBytes(24).toString("base64url"), CONTACT_NOTIFICATION_EMAIL: "mailbox@example.test",
      RATE_LIMIT_TRUST_PROXY: proxy, RATE_LIMIT_PROXY_TOKEN: proxyToken, SITE_ORIGIN: baseURL,
    });
    console.log(`Fixture Next ${mode}: ${baseURL}, proxy ${proxy}, SMTP simulated`);
    app = spawn(process.execPath, ["node_modules/next/dist/bin/next", mode,
      "--hostname", "127.0.0.1", "--port", String(appPort)], {
      env, stdio: ["ignore", "pipe", "inherit"], windowsHide: true,
    });
    let ready = false;
    let spawnFailed = false;
    app.on("error", () => { spawnFailed = true; });
    app.stdout.setEncoding("utf8");
    let startupOutput = "";
    app.stdout.on("data", (chunk) => {
      if (ready) return;
      startupOutput = (startupOutput + chunk).slice(-4000);
      ready = /Ready in /.test(startupOutput);
    });
    const deadline = Date.now() + 75_000;
    while (Date.now() < deadline) {
      if (spawnFailed || app.exitCode !== null || app.signalCode !== null) {
        throw new Error("Next fixture exited before readiness.");
      }
      if (ready) {
        try {
          const reply = await fetch(`${baseURL}/api/admin/auth`, { signal: AbortSignal.timeout(12_000) });
          await reply.body?.cancel();
          if (reply.status === 401) return { baseURL, password, proxyToken, db, smtp, reset, stop, mode };
        } catch {
          // First compilation can outlast an individual probe.
        }
      }
      await delay(300);
    }
    throw new Error("Next fixture readiness timed out.");
  } catch (error) {
    await stop();
    throw error;
  }
}
