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

// BC22, ADR 0044: the yearly counts of royal decree no. 213, art. 7, worked out in the browser.
test('an administrator reads the yearly hours of royal decree no. 213 from Hours', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/timesheets');
  await page.getByRole('link', { name: /^Yearly hours \(construction\)/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Yearly hours (construction)');
  await expect(
    page.getByText('Royal decree no. 213 of 26 September 1983, art. 7, as read by the project'),
  ).toBeVisible();
  await expect(page.getByLabel('Year', { exact: true })).toBeVisible();
  // ADR 0168: the two counters below it, side by side and never subtracted.
  await expect(page.getByRole('heading', { name: /^Voluntary overtime in \d{4}$/ })).toBeVisible();
  await expect(page.getByRole('region', { name: /^Recovery year / })).toContainText(
    'Flie does not subtract the two.',
  );
  await expectNoAxeViolations(page);
});
