import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC29, ADR 0050: the joint committee per staff group, from a date, under Settings. The projects
// share one database, so each records its own date and removes it again.
test('an administrator records the joint committee of manual workers under Settings', async ({
  page,
}, testInfo) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Joint committee' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Joint committee');
  // The helper names 200 as usual for other staff, confirmed by the social secretariat.
  // It is folded away under the short introduction, so the page ends near the form.
  await expect(
    page.getByText(
      /^For white-collar staff of a construction company this is normally joint committee 200, the auxiliary/,
    ),
  ).toBeHidden();
  await page.getByText('The scope rules and the bad-weather list').click();
  await expect(
    page.getByText(
      /^For white-collar staff of a construction company this is normally joint committee 200, the auxiliary/,
    ),
  ).toBeVisible();

  const from = testInfo.project.name === 'mobile-chromium' ? '2001-01-01' : '2001-01-02';
  const form = page.getByRole('region', { name: 'Record a value' });
  await form.getByLabel('Staff group').selectOption('manual');
  await form.getByLabel('Joint committee (optional)').fill('PC 124');
  await form.getByLabel('From').fill(from);
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText(
    'Manual workers · joint committee 124 recorded.',
  );

  const list = page.getByRole('region', { name: 'Recorded values' });
  const row = list.getByRole('listitem').filter({ hasText: /From .*2001/ });
  await expect(row.first()).toContainText('Manual workers · joint committee 124');
  await expectNoAxeViolations(page);

  const remove = list.getByRole('button', {
    name: /^Remove Manual workers · joint committee 124, From .*2001$/,
  });
  await remove.first().click();
  await expect(page.getByRole('status')).toContainText('removed.');
});

test('a supervisor finds no joint committee settings', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/settings/joint-committee');
  await expect(page.getByRole('heading', { name: 'Joint committee' })).toHaveCount(0);
});
