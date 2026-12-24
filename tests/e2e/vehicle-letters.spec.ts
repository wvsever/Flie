import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC60, ADR 0128: letters about a vehicle's fines are off until an administrator switches them on
// under Company choices. The van, the days and the reference are invented.
test('an administrator records a letter, sees the last day and drafts the answer', async ({
  page,
}) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicle-letters');
  await expect(page.getByText('The company does not record these letters in Flie.')).toBeVisible();

  await page.goto('/settings/choices');
  const card = page.getByRole('region', { name: 'Traffic fines of company vehicles' });
  await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.locator('[data-changed]')).toContainText('Alex Admin');

  await page.goto('/vehicles');
  const van = `Van ${String(Date.now())} (demo)`;
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText(van).first()).toBeVisible();
  await page.getByRole('link', { name: 'Traffic fines and parking letters' }).click();

  const today = new Date().toISOString().slice(0, 10);
  const daysAgo = (days: number): string =>
    new Date(Date.parse(today) - days * 86_400_000).toISOString().slice(0, 10);
  const form = page.getByRole('region', { name: 'New letter' });
  await form.getByLabel('Vehicle', { exact: true }).selectOption({ label: van });
  await form.getByLabel('Day of the facts').fill(daysAgo(12));
  await form.getByLabel('Time of the facts').fill('07:45');
  await form.getByLabel('Letter sent on').fill(daysAgo(5));
  await form.getByLabel('Letter received on').fill(daysAgo(2));
  await form.getByLabel('Reference of the letter').fill('SYNTH-60');
  await form.getByRole('button', { name: 'Save the letter' }).click();
  const row = page.locator('[data-letter]').filter({ hasText: van });
  await expect(row).toContainText('Answer by');
  await expect(row).toContainText('Nobody recorded for this vehicle that day.');
  await row.getByRole('button', { name: /^Draft answer/ }).click();
  await expect(row.getByRole('article')).toContainText('SYNTH-60');
  await expectNoAxeViolations(page);

  // The Overview names the vehicle and the day, not a person.
  await page.goto('/');
  await expect(page.locator('[data-letter-reminder]')).toContainText(`${van}: answer by`);

  await page.goto('/vehicle-letters');
  await row.getByRole('button', { name: /^Change/ }).click();
  const change = page.getByRole('region', { name: 'Change the letter' });
  await change.getByLabel('Person you confirmed (optional)').selectOption({ index: 1 });
  await change.getByLabel('What you did').selectOption({ label: 'Driver named' });
  await change.getByLabel('Answered on').fill(daysAgo(0));
  await change.getByRole('button', { name: 'Save the letter' }).click();
  await expect(row).toContainText('You confirmed:');
  await expect(row).toContainText('The name stays until');

  page.on('dialog', (dialog) => void dialog.accept());
  await row.getByRole('button', { name: /^Remove/ }).click();
  await expect(row).toHaveCount(0);
  await page.goto('/settings/choices');
  await card.getByLabel(/^No:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByLabel(/^No:/)).toBeChecked();
  expect(problems).toEqual([]);
});

test('a supervisor cannot open the letters', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/vehicle-letters');
  await expect(
    page.getByRole('heading', { name: 'Traffic fines and parking letters' }),
  ).toHaveCount(0);
});
