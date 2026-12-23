import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC41, ADR 0063: the hours the work rules state, under Settings, and the notes they give on the
// Plan page. Both projects may share one database, so each records its own start date in this
// week and removes it again; removing it takes the section off the plan.
function thisWeek(project: string): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  if (project === 'desktop-chromium') date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

test('an administrator records the work rules’ hours and the plan checks against them', async ({
  page,
}, testInfo) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Hours in the work rules' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hours in the work rules');

  const kept = `Work rules in the site hut (${testInfo.project.name})`;
  const form = page.getByRole('region', { name: 'Enter the hours from a date' });
  await form.getByLabel('From').fill(thisWeek(testInfo.project.name));
  await expect(form.getByLabel('Saturday')).not.toBeChecked();
  await form.getByLabel('Earliest start').fill('06:00');
  await form.getByLabel('Latest end').fill('19:00');
  await form.getByText('Days with other hours').click();
  await form.getByLabel('Friday: end').fill('13:00');
  await form.getByLabel('Maximum hours a day (optional)').fill('9');
  await form.getByLabel('Maximum hours a week (optional)').fill('45');
  await form.getByLabel('Where the work rules are kept (optional)').fill(kept);
  await form.getByRole('button', { name: 'Save the hours' }).click();
  await expect(page.locator('#work-rules-notice')).toContainText('Saved the hours from');

  const list = page.getByRole('region', { name: 'Hours from a date' });
  const row = list.getByRole('listitem').filter({ hasText: kept });
  await expect(row).toContainText(
    '06:00–19:00 · Friday 06:00–13:00 · at most 9 h a day · at most 45 h a week',
  );
  await expectNoAxeViolations(page);

  // The plan shows its section for this week, with the reminder about the 1960 Act; it blocks
  // nothing.
  await page.goto('/plan');
  const section = page.getByRole('region', { name: 'Hours in your work rules' });
  await expect(section).toBeVisible();
  await expect(section).toContainText('Act of 6 April 1960 (art. 5, third paragraph)');
  await expect(section.getByRole('button')).toHaveCount(0);
  // Notes, when the week has any, name the art. 14 route as a reading not yet reviewed; a
  // Saturday outside the work rules adds BC22's Saturday note with the 1960 Act.
  if ((await section.locator('[data-note]').count()) > 0)
    await expect(section).toContainText('A reading not yet reviewed (Work Rules Act art. 14)');
  if ((await section.locator('[data-note="day"]').filter({ hasText: 'Saturday' }).count()) > 0)
    await expect(section.locator('[data-saturday-note]')).toContainText(
      'royal decree of 30 May 1960, art. 2',
    );

  // Removing the hours takes every note off the plan.
  await page.goto('/settings/work-rules');
  await row.getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('#work-rules-notice')).toContainText('Removed the hours from');
  await page.goto('/plan');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Plan');
  await expect(page.getByRole('region', { name: 'Hours in your work rules' })).toHaveCount(0);
});

test('an administrator starts the form from the plan of the last 26 weeks', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/work-rules');
  const card = page.getByRole('region', { name: 'Start from your plan' });
  await card.getByRole('button', { name: 'Look at the last 26 weeks' }).click();
  await expect(card.getByRole('status')).toContainText(
    /Shifts planned: [1-9]|Nothing was planned in the last 26 weeks/,
  );
  await expectNoAxeViolations(page);
});

test('a supervisor cannot open the work rules’ hours', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/settings/work-rules');
  await expect(page.getByRole('heading', { name: 'Hours in the work rules' })).toHaveCount(0);
});
