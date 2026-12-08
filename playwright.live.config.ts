import { defineConfig, devices } from '@playwright/test';

const publicUrl = process.env['PUBLIC_URL'];
if (publicUrl === undefined) throw new Error('PUBLIC_URL is required for hosted demo tests.');
const url = new URL(publicUrl);
if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/')
  throw new Error('PUBLIC_URL must be an HTTPS origin.');

/** Read-only business checks against the actual hosted synthetic demo, never a company install. */
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '*.live.ts',
  workers: 1,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  retries: 0,
  forbidOnly: true,
  reporter: 'list',
  outputDir: 'test-results/hosted-demo',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: url.origin,
    actionTimeout: 5_000,
    navigationTimeout: 10_000,
    locale: 'en-GB',
    trace: 'off',
    video: 'off',
    screenshot: 'only-on-failure',
    serviceWorkers: 'block',
  },
});
