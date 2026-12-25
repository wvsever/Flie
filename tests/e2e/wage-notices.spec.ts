import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC46, ADR 0098: the office records an inspector's notice and sees when liability can start.
test('a notice about unpaid wages shows both start days and the hours on site', async ({
  page,
}, info) => {
  const name = `Zinc ${info.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/dossier');
  await page.getByRole('link', { name: 'Notices about unpaid wages' }).click();
  await page.getByRole('button', { name: 'Record a notice' }).click();
  await expect(page.getByLabel('Company named in the notice')).toBeFocused();
  await page.getByLabel('Company named in the notice').fill(name);
  await page.getByLabel('Day you received the notice').fill('2026-03-02');
  await page.getByRole('button', { name: 'Save' }).click();
  const notice = page.getByRole('article', { name });
  await expect(notice).toContainText('on 19 Mar 2026 if Saturday counts, on 21 Mar 2026');
  await expect(notice).toContainText('until 20 Mar 2027 at the latest');
  await expect(notice).toContainText('Put up a copy of the notice');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  await notice.getByRole('button', { name: /^Remove/ }).click();
  await expect(page.getByText('The notice is removed.')).toBeVisible();
  await expect(notice).toHaveCount(0);
});
