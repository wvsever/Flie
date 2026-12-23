import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC30, ADR 0074: the collective agreements behind Flie's figures. The list ships with the
// release, so what it says of each agreement does not depend on the test's data.

test('an administrator sees which agreement is behind a date and from when it binds', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Collective agreements' }).click();
  await expect(page).toHaveURL(/\/settings\/agreements$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Collective agreements' }),
  ).toBeVisible();
  await expect(page.locator('[data-agreement="199090"]')).toContainText(
    'Binds every PC 124 employer from 1 April 2026',
  );
  await expectNoAxeViolations(page);
  await page.locator('[data-agreement="200903"]').getByRole('link', { name: 'Days off' }).click();
  await expect(page).toHaveURL(/\/plan\/calendar$/);
});

test('the office looks up the supplement for a kind of work', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/agreements');
  await page.getByRole('link', { name: 'Supplements, meal vouchers, tools' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sector supplements and allowances' }),
  ).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search the kind of work' }).fill('sandblasting');
  await expect(page.locator('[data-supplement]')).toHaveText(['+10%']);
  await expectNoAxeViolations(page);
});

test('the list fits a narrow phone in French', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await signInAs(page, /Alex Admin/);
  await page.evaluate(() => {
    localStorage.setItem('flie.language', 'fr');
  });
  await page.goto('/settings/agreements');
  await expect(page.locator('[data-agreement="200903"]')).toContainText('inconnu');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await context.close();
});

test('supervisors and workers are refused', async ({ browser }) => {
  for (const person of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, person);
    await page.goto('/settings/agreements');
    await expect(page).not.toHaveURL(/agreements/);
    await context.close();
  }
});
