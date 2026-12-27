import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC38, ADR 0205: the administrator chooses the company's Peppol provider. Nothing is sent or
// checked here, so no provider is called; the keys are invented.
test('an administrator connects a Peppol provider, changes to another and disconnects', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: 'Peppol provider' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Peppol provider' })).toBeVisible();
  await expect(page.getByText('No provider yet')).toBeVisible();

  const choice = page.getByLabel('Your provider');
  await choice.selectOption({ label: 'Scrada' });
  await expect(page.getByText('“Peppol Only” subscription')).toBeVisible();
  await expect(page.getByLabel('Environment')).toHaveValue('test');
  await page.getByLabel('Number of your company').fill('demo-company');
  await page.getByLabel('API key').fill('invented-key');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert')).toContainText('Fill in: Password.');
  await page.getByLabel('Password').fill('invented-password');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  await page.reload();
  const now = page.getByRole('region', { name: 'Connected now' });
  await expect(now).toContainText('Scrada');
  await expect(now).toContainText('Test environment: nothing reaches your customers.');
  await expect(page.getByLabel('API key')).toHaveValue('');
  await expect(page.getByText('Stored. Leave empty to keep it.')).toHaveCount(2);
  await expectNoAxeViolations(page);

  await choice.selectOption({ label: 'Another provider with an interface (API)' });
  await page.getByLabel('Name of the provider').fill('Example Provider (demo)');
  await page.getByLabel('Address of the interface').fill('http://api.example.invalid');
  await page.getByLabel('Path for an invoice').fill('/invoices');
  await page.getByLabel('Path of the list of new documents').fill('/inbox');
  await expect(page.getByLabel('Path of one document')).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert')).toContainText('not usable: Address of the interface');

  await choice.selectOption({ label: 'By hand on the provider’s website' });
  await page.getByLabel('Name of the provider').fill('Example Portal (demo)');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(now).toContainText('Example Portal (demo)');

  page.once('dialog', (dialog) => void dialog.accept());
  await now.getByRole('button', { name: 'Disconnect' }).click();
  await expect(page.getByText('No provider yet')).toBeVisible();
});

test('a supervisor cannot open the Peppol provider', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/settings/peppol');
  await expect(page.getByRole('heading', { name: 'Peppol provider' })).toHaveCount(0);
});
