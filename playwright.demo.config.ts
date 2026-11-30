import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env['DEMO_E2E_PORT'] ?? 8791);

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
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://127.0.0.1:${String(port)}`,
    trace: 'off',
    serviceWorkers: 'block',
  },
  webServer: {
    command: `node scripts/demo-data.ts --serve --port ${String(port)}`,
    // The server answers health checks while the company is still being built, so wait for
    // the generator's own line instead of a URL.
    wait: { stdout: /Serving the demo company/ },
    timeout: 300_000,
    reuseExistingServer: false,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
