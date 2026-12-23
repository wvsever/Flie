import { defineConfig, devices } from '@playwright/test';
import { baseUrlFor, firstPort, workerCount } from './tests/e2e/servers';

/**
 * Browser tests against the real Worker, static assets and local D1 served by
 * `wrangler dev --local`. Requires `npm run build -w frontend` first.
 *
 * Each Playwright worker has its own server and seeded database (tests/e2e/servers.ts), put
 * back to the seeded company whenever the worker moves to another file (tests/e2e/fixtures.ts).
 * Tests are spread over the workers one by one; a file whose tests build on each other says
 * `test.describe.configure({ mode: 'serial' })` and runs in order on one worker.
 * `E2E_WORKERS=1` runs everything on one server.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: workerCount,
  forbidOnly: process.env['CI'] !== undefined,
  retries: 0,
  // The longest tests walk several people through one story with accessibility checks: 14 to 21
  // seconds on a normal CI runner, and over Playwright's default of 30 on a slow one.
  timeout: 60_000,
  reporter: process.env['CI'] === undefined ? 'list' : [['list'], ['html', { open: 'never' }]],
  // Beside the demo walk's folder (playwright.demo.config.ts): each run empties only its own.
  outputDir: 'test-results/e2e',
  use: {
    trace: 'off',
    screenshot: process.env['E2E_REGRESSION'] === '1' ? 'only-on-failure' : 'off',
    // Installing the service worker fetches every script again in each new browser context,
    // about a third of the suite's CPU. Files that test offline use turn it on with
    // `test.use({ serviceWorkers: 'allow' })`.
    serviceWorkers: 'block',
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
