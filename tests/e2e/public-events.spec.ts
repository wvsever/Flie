import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC43, ADR 0097: the office records an oral order on public works, sees the 48 hours and drafts
// the letter.
test('an oral order shows its 48 hours and a draft letter', async ({ page }, info) => {
  const label = `Events ${info.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText('Public works contract', { exact: true }).click();
  await row.getByRole('button', { name: 'This is a public works contract' }).click();
  await expect(row.getByLabel('Contracting authority')).toBeFocused();
  await row.getByLabel('Contracting authority').fill('Town (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Guarantee of 5%.');

  await row.getByText('Events, deadlines and letters', { exact: true }).click();
  await row.getByRole('button', { name: 'Record an event' }).click();
  // A select's options count as text of the label around it, so an exact label does not match.
  const kind = row.getByRole('combobox', { name: 'What happened' });
  await expect(kind).toBeFocused();
  await kind.selectOption('oral-order');
  await row.getByLabel('Day of the order').fill('2026-03-03');
  await row.getByLabel(/^Time of the order/).fill('10:00');
  await row.getByLabel('What happened, or your answer').fill('Extra drain (synthetic)');
  await row.getByRole('button', { name: 'Save' }).click();
  const event = row.getByRole('article', { name: /^Oral order/ });
  await expect(event).toContainText('by 5 Mar 2026 at 10:00 (48 hours)');
  await expect(event).toContainText('Period over');

  await event.getByRole('button', { name: /^Draft letter/ }).click();
  await event.getByLabel('Language').selectOption('nl');
  const letter = event.getByRole('region', { name: /mondeling bevel/ });
  await expect(letter).toContainText('Aan: Town (synthetic)');
  await expect(letter).toContainText('Op 3 maart 2026 om 10:00');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  await event.getByRole('button', { name: /^Remove/ }).click();
  await expect(row.getByText('The event is removed.')).toBeVisible();
  await expect(row).toContainText('Nothing recorded.');
});
