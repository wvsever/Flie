import { test as base } from '@playwright/test';
import { baseUrlFor } from './servers';

export { expect } from '@playwright/test';
export type { Browser, Locator, Page, Route } from '@playwright/test';

/** `test` pointed at this worker's own server and database (see servers.ts). */
export const test = base.extend({
  // Playwright requires the first argument to be an object pattern.
  // eslint-disable-next-line no-empty-pattern
  baseURL: async ({}, use, testInfo) => {
    await use(baseUrlFor(testInfo.parallelIndex));
  },
});
