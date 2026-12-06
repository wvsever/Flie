import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC22, ADR 0044 amendment of 6 December 2026: the company's working-time arrangements change the
// wording of the working-time notes, never the hours. The projects share one database, so each
// records its own agreement, told apart by where the document is kept.
test('an administrator records a worker’s Saturday agreement under Settings', async ({
  page,
}, testInfo) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Working-time arrangements' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Working-time arrangements');

  const kept = `Signed copy in the site cabin (${testInfo.project.name})`;
  const form = page.getByRole('region', { name: 'Add an arrangement' });
  await form.getByLabel('Arrangement').selectOption('saturday-agreement');
  await expect(form.getByText('royal decree no. 213, art. 7 § 2')).toBeVisible();
  await form.getByLabel('Worker').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await form.getByLabel('From').fill('2027-01-04');
  await form.getByLabel('Where the document is kept (optional)').fill(kept);
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('status')).toContainText('Saturday agreement added.');

  const list = page.getByRole('region', { name: 'Recorded arrangements' });
  const row = list.getByRole('listitem').filter({ hasText: kept });
  await expect(row).toContainText('Saturday agreement · Kim Roofer (demo, no login)');
  await expectNoAxeViolations(page);
});
