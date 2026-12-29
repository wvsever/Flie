import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC37, ADR 0112: the accident and first-aid log is off until an administrator switches it on under
// Company choices. All accidents here are invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator switches the log on, records an accident and removes it', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/accidents');
  await expect(page.getByRole('note')).toContainText('does not keep this log');
  await page.getByRole('link', { name: 'Company choices' }).click();
  const card = page.getByRole('region', { name: 'Accidents and first aid' });
  await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await card.getByRole('link', { name: 'Open the log' }).click();

  await page.getByLabel('Worker', { exact: true }).selectOption({ index: 1 });
  await page.getByLabel('Time', { exact: true }).fill('00:01');
  await page.getByLabel('Site (optional)').selectOption(HARBOUR);
  await expect(page.getByLabel('Place', { exact: true })).not.toHaveValue('');
  await page.getByLabel(/^What the worker was doing/).fill('Climbing a ladder (demo)');
  await page.getByLabel('What went wrong').fill('The ladder slid away (demo)');
  await page.getByLabel('Helmet').check();
  await page.getByLabel('What the office decided').selectOption('declare');
  await page.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  const line = page
    .getByRole('region', { name: 'Recorded' })
    .getByRole('listitem')
    .filter({ hasText: 'Declare by' });
  await line.getByText('Facts for the insurer’s form').click();
  await expect(line).toContainText('45. Protective equipment');
  // The steps after an accident (BC8): the answers stay on the screen.
  await line.getByText('What else does the law ask?').click();
  await line.getByRole('button', { name: /^Look up that day’s hours/ }).click();
  await expect(line).toContainText('Away on the plan in the 30 days after');
  await line.getByLabel('What the accident led to').selectOption('death');
  await expect(line).toContainText('Report it to the labour inspectorate');
  await expectNoAxeViolations(page);

  page.on('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: /^Remove / }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Removed.' })).toBeVisible();

  // Off again: hidden, not deleted.
  await page.goto('/settings/choices');
  await card.getByLabel(/^No:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByRole('link')).toHaveCount(0);
});

test('a supervisor is refused', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  expect(await page.evaluate(async () => (await fetch('/api/v1/accidents')).status)).toBe(403);
});
