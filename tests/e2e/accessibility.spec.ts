import { expect, test, type Browser, type Page } from './fixtures';
import { expectNoAxeViolations, openSettled, signInAs } from './support';

// The tests are independent and each worker has its own database, so they spread over workers.
test.describe.configure({ mode: 'parallel' });

const LANGUAGES = { en: 'English', nl: 'Dutch', fr: 'French' } as const;

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const SCREENS: Readonly<
  Record<string, { readonly who: RegExp; readonly paths: readonly string[] }>
> = {
  administrator: {
    who: /Alex Admin/,
    paths: [
      '/',
      '/plan',
      '/plan/calendar',
      // Economic unemployment in PC 124 (BC42 Part A, ADR 0064).
      '/plan/economic-unemployment',
      // BC50, BC55 and BC51 (ADR 0123, ADR 0124, ADR 0125).
      '/plan/sick-pay-refund',
      // The office's lists about workers (ADRs 0141 to 0144).
      '/plan/sick-pay-list',
      '/plan/leave-balances',
      '/plan/trainings',
      '/plan/apprentices',
      // BC109, BC121 and BC126 (ADRs 0239 to 0241).
      '/plan/closure-days',
      '/plan/temporary-contracts',
      '/plan/long-service',
      '/part-time',
      '/payroll/team-work',
      '/obligations/inventory',
      '/settings/agreements',
      '/settings/agreements/allowances',
      '/timesheets',
      '/sites',
      `/sites/${HARBOUR}`,
      '/obligations',
      '/workers',
      '/people',
      '/dossier',
      '/to-review',
      '/settings',
      // The company's agents (ADR 0071).
      '/settings/agents',
      // The privacy papers and the log (BC63, ADR 0119).
      '/settings/peppol',
      '/settings/privacy-papers',
      '/settings/privacy-log',
      '/official-attendance',
      '/vehicles',
      '/trips',
      '/purchases',
      '/payroll',
      '/payroll/agency-invoices',
      '/payroll/wage-categories',
      '/payroll/travel-days',
      '/payroll/meal-days',
      // Hours with a supplement and own tools (BC35, ADR 0118).
      '/payroll/supplement-hours',
      '/payroll/own-tools',
      '/official-identifiers',
    ],
  },
  supervisor: {
    who: /Sam Supervisor/,
    paths: [
      '/',
      '/timesheets',
      '/sites',
      `/sites/${HARBOUR}`,
      // The site diary (BC7, ADR 0051).
      `/sites/${HARBOUR}/diary`,
      '/obligations',
      '/trips',
      '/purchases',
    ],
  },
  worker: { who: /Robin Worker/, paths: ['/', '/trips', '/deliveries'] },
};

async function checkScreen(page: Page, path: string, label: string): Promise<void> {
  await openSettled(page, path);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow, `${label} scrolls sideways`).toBeLessThanOrEqual(0);
  // A field that sticks out of its own box (an iOS-style date field, a select wider than its
  // column) does not always widen the page, so check each one against its field.
  const sticksOut = await page.evaluate(() =>
    [...document.querySelectorAll('.field > :is(input, select, textarea)')]
      .filter((control) => {
        const box = control.getBoundingClientRect();
        const field = control.parentElement?.getBoundingClientRect();
        return box.width > 0 && field !== undefined && box.right > field.right + 1;
      })
      .map((control) => control.id || control.tagName.toLowerCase()),
  );
  expect(sticksOut, `${label} has fields wider than their box`).toEqual([]);
  await expectNoAxeViolations(page);
}

// One test per role and language, so the longest ones do not hold up the run.
for (const [role, { who, paths }] of Object.entries(SCREENS)) {
  for (const [language, name] of Object.entries(LANGUAGES)) {
    test(`every ${role} screen passes Axe and fits, in ${name}`, async ({ page }) => {
      test.setTimeout(120_000);
      await signInAs(page, who);
      await page.evaluate((lang) => {
        localStorage.setItem('flie.language', lang);
      }, language);
      for (const path of paths) await checkScreen(page, path, `${language} ${path}`);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
    });
  }
}

const ADMIN_PATHS = SCREENS['administrator']?.paths ?? [];
const HALF = Math.ceil(ADMIN_PATHS.length / 2);
for (const [part, paths] of [
  ['first', ADMIN_PATHS.slice(0, HALF)],
  ['second', ADMIN_PATHS.slice(HALF)],
] as const) {
  test(`screens reflow at 320 CSS pixels (200 % zoom) with the longest labels and WCAG text spacing, ${part} half`, async ({
    browser,
  }) => {
    await reflow(browser, paths);
  });
}

async function reflow(browser: Browser, paths: readonly string[]): Promise<void> {
  test.setTimeout(120_000);
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Alex Admin/);
  // French labels are the longest of the three languages.
  await page.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  for (const path of paths) {
    await checkScreen(page, path, `320px ${path}`);
    // WCAG 1.4.12 text spacing: content must still fit with wider letters, words and lines.
    // DejaVu Sans, the wide fallback font of Linux CI runners, makes local runs match CI.
    await page.addStyleTag({
      content:
        '* { font-family: "DejaVu Sans" !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; line-height: 1.5 !important; } p { margin-bottom: 2em !important; }',
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    // Name what sticks out, so a failure on another machine's fonts can be fixed without it.
    const wide = await page.evaluate(() =>
      [...document.querySelectorAll('body *')]
        .filter((element) => element.getBoundingClientRect().right > window.innerWidth + 1)
        .slice(0, 5)
        .map(
          (element) =>
            `${element.tagName.toLowerCase()} "${element.textContent.trim().slice(0, 40)}"`,
        )
        .join(', '),
    );
    expect(
      overflow,
      `320px ${path} with WCAG text spacing scrolls sideways: ${wide}`,
    ).toBeLessThanOrEqual(0);
    // With wider text, tables may scroll inside their boxes; those boxes must stay keyboard-reachable.
    await expectNoAxeViolations(page);
  }
  await context.close();
}

test('a worker starts and stops work with the keyboard alone, and focus is always visible', async ({
  page,
}) => {
  // Sam keeps one planned site; other tests give Robin a second, which would leave his week's site pending.
  await signInAs(page, /Sam Supervisor/);
  const card = page.getByRole('region', { name: 'Working time' });
  await expect(card.getByRole('button', { name: 'Start work' })).toBeVisible();
  // Let every card finish loading, so a late re-render does not move focus while tabbing.
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
  });

  /** Tabs until the named button has focus, checking each focused element shows a focus indicator. */
  async function tabTo(name: string): Promise<void> {
    for (let step = 0; step < 120; step += 1) {
      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (element === null || element === document.body) return null;
        const style = getComputedStyle(element);
        const visible = style.outlineStyle !== 'none' && style.outlineWidth !== '0px';
        return { text: element.textContent.trim(), visible: visible || style.boxShadow !== 'none' };
      });
      if (focused === null) continue;
      expect(focused.visible, `focus indicator on "${focused.text}"`).toBe(true);
      if (focused.text === name) return;
    }
    throw new Error(`could not reach ${name} with Tab`);
  }

  await tabTo('Start work');
  await page.keyboard.press('Enter');
  await expect(card.getByRole('status').first()).toContainText('Working since');
  await expect(card).not.toContainText('recorded on this device');
  await tabTo('Stop work');
  await page.keyboard.press('Enter');
  await expect(card.getByRole('status').first()).toContainText('You are not working.');
  // The screen updates at once from the phone's own record; wait until the server has the stop too.
  await expect(card).not.toContainText('recorded on this device');
  await page.waitForLoadState('networkidle');
});
