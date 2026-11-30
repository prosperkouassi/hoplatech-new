import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { startFixture } from '../integration/environment.mjs';

const fixture = await startFixture();
try {
  console.log('[e2e] Exécution des parcours Chromium');
  const browserTests = spawn(process.execPath, [
    'node_modules/@playwright/test/cli.js', 'test', ...process.argv.slice(2),
  ], {
    env: {
      ...process.env,
      HOPLA_TEST_BASE_URL: fixture.baseURL,
      HOPLA_TEST_ADMIN_PASSWORD: fixture.password,
    },
    stdio: 'inherit',
  });
  const [code] = await once(browserTests, 'exit');
  process.exitCode = code ?? 1;
} finally {
  await fixture.stop();
}
