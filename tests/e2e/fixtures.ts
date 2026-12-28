import { test as base } from '@playwright/test';
import { baseUrlFor, firstPort, resetDatabase } from './servers';

export { expect } from '@playwright/test';
export type { Browser, Locator, Page, Route } from '@playwright/test';

/** The seed-reset group this worker last ran a test of. */
let lastGroup: string | undefined;

/**
 * `test` pointed at this worker's own server and database (see servers.ts). The database goes
 * back to the seeded demo company whenever the worker moves on to another file or project, so
 * every file starts from the same data whichever worker runs it and whatever ran there before.
 * Independent stateful tests can opt into a fresh seed for every test; repeated runs also start
 * from a fresh seed, even when the same worker runs the same file again.
 */
export const test = base.extend<{ freshData: undefined; freshDataPerTest: boolean }>({
  freshDataPerTest: [false, { option: true }],
  // Playwright requires the first argument to be an object pattern.
  // eslint-disable-next-line no-empty-pattern
  baseURL: async ({}, use, testInfo) => {
    await use(baseUrlFor(testInfo.parallelIndex));
  },
  /**
   * When a test fails, the log says what its page showed and which requests failed, because the
   * report with the page's snapshot is not at hand for everyone who reads the log. Synthetic data.
   */
  page: async ({ page }, use, testInfo) => {
    const start = Date.now();
    const seen: string[] = [];
    const note = (text: string): number =>
      seen.push(`${((Date.now() - start) / 1000).toFixed(1)}s ${text.slice(0, 300)}`);
    page.on('framenavigated', (frame) => {
      if (frame === page.mainFrame()) note(`opened ${frame.url()}`);
    });
    page.on('requestfailed', (request) => {
      // Leaving a page always breaks off its open API requests.
      if (request.failure()?.errorText === 'net::ERR_ABORTED' && request.url().includes('/api/'))
        return;
      note(`failed ${request.method()} ${request.url()}: ${request.failure()?.errorText ?? ''}`);
    });
    page.on('response', (response) => {
      if (response.status() >= 400) note(`${String(response.status())} ${response.url()}`);
    });
    page.on('console', (message) => {
      if (message.type() === 'error') note(`console ${message.text()}`);
    });
    page.on('pageerror', (error) => note(`error ${error.message}`));
    await use(page);
    if (testInfo.status === testInfo.expectedStatus) return;
    note('test ended');
    const shown = await page
      .locator('body')
      .ariaSnapshot({ timeout: 5_000 })
      .catch((error: unknown) => `no snapshot: ${String(error)}`);
    console.log(
      `Page of the failed test "${testInfo.title}":\n${seen.slice(-40).join('\n')}\n${shown.slice(0, 12_000)}`,
    );
  },
  freshData: [
    async ({ freshDataPerTest }, use, testInfo) => {
      const group = JSON.stringify([
        testInfo.project.name,
        testInfo.file,
        testInfo.repeatEachIndex,
        freshDataPerTest ? testInfo.testId : null,
      ]);
      if (group !== lastGroup) {
        await resetDatabase(firstPort + testInfo.parallelIndex);
        lastGroup = group;
      }
      await use(undefined);
    },
    { auto: true },
  ],
});
