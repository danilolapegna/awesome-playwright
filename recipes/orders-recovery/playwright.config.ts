import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4177';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  retries: 0,
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node server.mjs',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 10_000,
  },
});
