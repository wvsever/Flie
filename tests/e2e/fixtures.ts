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
