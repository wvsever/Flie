import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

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
      '/timesheets',
      '/sites',
      `/sites/${HARBOUR}`,
      '/obligations',
      '/workers',
      '/people',
      '/dossier',
      '/settings',
      '/official-attendance',
      '/vehicles',
      '/trips',
      '/payroll',
      '/official-identifiers',
    ],
  },
  supervisor: {
    who: /Sam Supervisor/,
    paths: ['/', '/timesheets', '/sites', `/sites/${HARBOUR}`, '/obligations', '/trips'],
  },
  worker: { who: /Robin Worker/, paths: ['/', '/trips'] },
};

async function checkScreen(page: Page, path: string, label: string): Promise<void> {
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.waitForLoadState('networkidle');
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

for (const [role, { who, paths }] of Object.entries(SCREENS)) {
  test(`every ${role} screen passes Axe and fits, in English, Dutch and French`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await signInAs(page, who);
    for (const language of ['en', 'nl', 'fr']) {
      await page.evaluate((lang) => {
        localStorage.setItem('flie.language', lang);
      }, language);
      for (const path of paths) await checkScreen(page, path, `${language} ${path}`);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
    }
  });
}

test('screens reflow at 320 CSS pixels (200 % zoom) with the longest labels and WCAG text spacing', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Alex Admin/);
  // French labels are the longest of the three languages.
  await page.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  for (const path of SCREENS['administrator']?.paths ?? []) {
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
});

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
