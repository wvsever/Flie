import { defineConfig, devices } from '@playwright/test';
import { checkPort } from './scripts/ports.ts';

const port = checkPort('DEMO_E2E_PORT', 8791);
/** The authenticated shared demo (DEMO-AUTH) on the small seed, for demo-reviewer.demo.ts. */
export const reviewerPort = checkPort('DEMO_REVIEWER_E2E_PORT', 8792);

/**
 * Walks the demo guide (docs/demo-guide.md) against a freshly generated demo company, so the
 * guide's names and promises cannot go stale. The server is `node scripts/demo-data.ts --serve`,
 * which builds the company in a throwaway database and then keeps serving it.
 * Requires `npm run build -w frontend` first.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '*.demo.ts',
  fullyParallel: false,
  workers: 1,
  forbidOnly: process.env['CI'] !== undefined,
  retries: 0,
  reporter: 'list',
  // Its own folder: Playwright empties the output folder when a run starts, and `npm run check`
  // runs this walk beside the browser tests.
  outputDir: 'test-results/demo-guide',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://127.0.0.1:${String(port)}`,
    trace: 'off',
    serviceWorkers: 'block',
  },
  webServer: [
    {
      command: `node scripts/demo-data.ts --serve --port ${String(port)}`,
      // The server answers health checks while the company is still being built, so wait for
      // the generator's own line instead of a URL.
      wait: { stdout: /Serving the demo company/ },
      // Just before midnight the generator first waits up to three minutes for the new day.
      timeout: 480_000,
      reuseExistingServer: false,
      stdout: 'pipe',
      stderr: 'pipe',
    },
    {
      command: `node scripts/e2e-server.ts ${String(reviewerPort)} authenticated-demo`,
      url: `http://127.0.0.1:${String(reviewerPort)}/api/v1/health`,
      timeout: 120_000,
      reuseExistingServer: false,
      stdout: 'ignore',
      stderr: 'pipe',
    },
  ],
});
