import { defineConfig, devices } from '@playwright/test';
import { baseUrlFor, firstPort, workerCount } from './tests/e2e/servers';

/**
 * Browser tests against the real Worker, static assets and local D1 served by
 * `wrangler dev --local`. Requires `npm run build -w frontend` first.
 *
 * Each Playwright worker has its own server and freshly seeded database (tests/e2e/servers.ts),
 * so test files run in parallel while the tests within a file still run in order.
 * `E2E_WORKERS=1` runs everything on one server, as before.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: false,
  workers: workerCount,
  forbidOnly: process.env['CI'] !== undefined,
  retries: 0,
  reporter: process.env['CI'] === undefined ? 'list' : [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'off',
    serviceWorkers: 'allow',
  },
  projects: [
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: Array.from({ length: workerCount }, (_, index) => ({
    command: `node scripts/e2e-server.ts ${String(firstPort + index)}`,
    url: `${baseUrlFor(index)}/api/v1/health`,
    timeout: 120_000,
    reuseExistingServer: false,
    stdout: 'ignore' as const,
    stderr: 'pipe' as const,
  })),
});
