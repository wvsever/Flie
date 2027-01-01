import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC57, ADR 0116: boilers and cooling in service, off until an administrator switches it on.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator follows a boiler and prints the owner’s copy of a top-up', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  await expect(page.getByRole('heading', { name: 'Sites', level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Boilers and cooling in service' })).toHaveCount(0);
  await page.goto('/settings/choices');
  const card = page.getByRole('region', { name: 'Boilers and cooling in service' });
  await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByRole('link', { name: 'Open the register' })).toBeVisible();
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Boilers and cooling in service' }).click();
  await expect(
    page.getByRole('heading', { name: 'Boilers and cooling in service', level: 1 }),
  ).toBeVisible();

  await page.getByLabel('Name', { exact: true }).fill('Gas boiler (demo)');
  await page.getByLabel('Site', { exact: true }).selectOption(HARBOUR);
  await page.getByLabel('Fuel').selectOption('gas');
  await page.getByLabel('Nominal power (kW)').fill('24');
  await page.getByRole('button', { name: 'Add an appliance' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  // The site's region is not recorded, so no rule is used.
  const todo = page.getByRole('region', { name: 'To do' });
  await expect(todo.getByRole('listitem')).toContainText('Next day not known');
  await expectNoAxeViolations(page);
  await todo.getByRole('link', { name: 'Gas boiler (demo)' }).click();
  await expect(page.getByText('Flie does not hold a rule for boilers at this site')).toBeVisible();
  await page.getByRole('button', { name: 'Record visit' }).click();
  await expect(page.getByRole('status')).toContainText('Visit recorded.');
  // The certificate itself, stored encrypted and only downloaded.
  await page.getByText('Add the certificate itself').click();
  await page.getByLabel(/^File for Full service/).setInputFiles({
    name: 'certificate.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic certificate'),
  });
  const certificate = page.getByRole('link', { name: /^Download PDF.* of Full service/ });
  await expect(certificate).toBeVisible();
  const download = page.waitForEvent('download');
  await certificate.click();
  expect((await download).suggestedFilename()).toMatch(/^Gas-boiler-demo-.*\.pdf$/);
  await expectNoAxeViolations(page);
  // The letter to the customer: no rule for this site, so it names no day.
  await page.getByText('Tell the customer that service is due').click();
  const letter = page.getByRole('article', { name: 'Letter to the customer' });
  await expect(letter).toContainText('agree a day for the next visit');
  await page.getByLabel('Day you propose').fill('2030-05-06');
  await expect(letter).toContainText('6 May 2030');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Plan a work order' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Work order made for' })).toBeVisible();

  await page.goto('/maintenance');
  await page.getByLabel('Kind').selectOption('heat-pump');
  await page.getByLabel('Name', { exact: true }).fill('Heat pump (demo)');
  await page.getByLabel('Site', { exact: true }).selectOption(HARBOUR);
  await page.getByRole('button', { name: 'Add an appliance' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await page
    .getByRole('region', { name: 'Appliances', exact: true })
    .getByRole('link', { name: 'Heat pump (demo)' })
    .click();
  await page.getByText('Change these facts').click();
  await page
    .getByLabel('Proof that it was on the market before its European end date (optional)')
    .fill('Supplier letter SYNTH-9');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('end date: Supplier letter SYNTH-9.')).toBeVisible();
  await page.getByLabel('What was done').selectOption('refrigerant-added');
  await page.getByLabel('Quantity (kg)').fill('0.3');
  await page.getByRole('button', { name: 'Record visit' }).click();
  await expect(page.getByText(/Not recorded for the owner’s copy: .*Reason/)).toBeVisible();
  await expectNoAxeViolations(page);
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset['printed'] = 'yes';
    };
  });
  await page.getByRole('button', { name: 'Print the owner’s copy' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-printed', 'yes');
  await page.emulateMedia({ media: 'print' });
  const copy = page.locator('.appliance-copy');
  await expect(copy).toBeVisible();
  await expect(copy).toContainText('0.3 kg');
  await expect(copy).toContainText('Not recorded: fill in by hand');
});

test('a supervisor is refused', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  expect(
    await page.evaluate(async () => (await fetch('/api/v1/maintained-appliances')).status),
  ).toBe(403);
});
