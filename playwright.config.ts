import { defineConfig } from '@playwright/test';

const serverUrl = process.env.HOPLA_TEST_BASE_URL;
if (!serverUrl || !/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}$/.test(serverUrl)) {
  throw new Error('Démarrer la suite avec npm run test:e2e et son serveur local isolé.');
}

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: './node_modules/.cache/hopla-e2e/results',
  reporter: [['line']],
  forbidOnly: true,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: serverUrl,
    browserName: 'chromium',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
});
