import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC44, ADR 0065 amendment of 23 December 2026: an administrator types the first-aid card and
// switches it on; a worker sees it on Today only then, also from the phone's own copy.
test('a worker sees the first-aid card once the administrator switched it on', async ({ page }) => {
  const card = page.getByRole('region', { name: 'First aid', exact: true });
  await signInAs(page, /Robin Worker/);
  await expect(page.getByRole('button', { name: 'Start work' })).toBeVisible();
  await expect(card).toHaveCount(0);

  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  await page.getByRole('link', { name: 'What the first-aid card says' }).click();
  await expect(page.getByText('The card is off')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Kim Roofer (demo, no login)' }).check();
  await page.getByLabel('How to reach them').fill('Ask the site manager.');
  await page.getByLabel('Where the first-aid box is').fill('In every van.');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Saved.' })).toBeVisible();
  await page.getByRole('link', { name: 'Company choices' }).click();
  await page.getByRole('checkbox', { name: 'Workers see a first-aid card' }).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(page.getByRole('status')).toBeVisible();

  await signInAs(page, /Robin Worker/);
  await expect(card).toContainText('Kim Roofer (demo, no login)');
  await expect(card).toContainText('In every van.');
  await expect(card).not.toContainText('Prevention advisers');
  await expectNoAxeViolations(page);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  // The day does not answer: the phone shows the copy it kept.
  await page.route('**/api/v1/me/day', (route) => route.abort());
  await page.reload();
  await expect(card).toContainText('Ask the site manager.');
});
