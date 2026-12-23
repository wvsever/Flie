import { expect, test } from './fixtures';
import { openFromMore, expectNoAxeViolations, signInAs } from './support';

test.describe.configure({ mode: 'serial' });

/** Both browser projects may share one local database, so names carry the project. */
function unique(name: string): string {
  return `${name} ${test.info().project.name} (demo)`;
}

test('a worker sees Today only and cannot reach administration', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  // Workers have one destination, so no navigation bar is shown.
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0);
  await page.goto('/people');
  await expect(page).toHaveURL(/\/$/);
  // Ask from inside the page so the browser sends its session cookie.
  const status = await page.evaluate(async () => (await fetch('/api/v1/members')).status);
  expect(status).toBe(403);
});

test('an administrator invites someone, changes a role and the change persists', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await openFromMore(page, 'People');

  const casey = unique('Casey');
  await page.getByLabel('Name', { exact: true }).fill(casey);
  await page.getByLabel('Role', { exact: true }).selectOption('supervisor');
  await page.getByRole('button', { name: 'Create invitation' }).click();
  const link = page.locator('.link-box input');
  await expect(link).toHaveValue(/\/invite#token=[A-Za-z0-9_-]{43}$/);
  await expect(page.getByRole('listitem').filter({ hasText: casey })).toContainText('Waiting');

  const sam = page.getByLabel('Role for Sam Supervisor (demo)');
  await expect(sam).toHaveValue('supervisor');
  await sam.selectOption('employee');
  await page.reload();
  await expect(page.getByLabel('Role for Sam Supervisor (demo)')).toHaveValue('employee');
  await page.getByLabel('Role for Sam Supervisor (demo)').selectOption('supervisor');
  await expect(page.getByLabel('Role for Sam Supervisor (demo)')).toHaveValue('supervisor');
});

test('the invitation link opens a preview and explains that sign-in is not configured locally', async ({
  page,
  browser,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/people');
  const dana = unique('Dana');
  await page.getByLabel('Name', { exact: true }).fill(dana);
  await page.getByRole('button', { name: 'Create invitation' }).click();
  const url = await page.locator('.link-box input').inputValue();

  const visitor = await browser.newPage();
  await visitor.goto(url);
  await expect(
    visitor.getByText(`invited ${dana} to join as Worker`, { exact: false }),
  ).toBeVisible();
  await expect(visitor).toHaveURL(/\/invite$/); // token removed from the address bar
  // No provider is configured locally, so the page says so instead of offering a button.
  await expect(visitor.getByText('not set up', { exact: false })).toBeVisible();
  await expect(visitor.getByRole('button', { name: /Accept and sign in/ })).toHaveCount(0);
  await visitor.close();
});

test('deactivating a member signs them out everywhere', async ({ page, browser }) => {
  const workerPage = await browser.newPage();
  await signInAs(workerPage, /Robin Worker/);

  await signInAs(page, /Alex Admin/);
  await page.goto('/people');
  page.once('dialog', (dialog) => void dialog.accept());
  const robin = page.getByRole('listitem').filter({ hasText: 'Robin Worker (demo)' });
  await robin.getByRole('button', { name: 'Deactivate' }).click();
  await expect(robin).toContainText('Deactivated');

  await workerPage.reload();
  await expect(workerPage.getByRole('heading', { name: 'Sign in' })).toBeVisible();

  await robin.getByRole('button', { name: 'Reactivate' }).click();
  await expect(robin).toContainText('Active');
  await workerPage.close();
});

test('the language follows the member choice', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  await page.getByLabel('Account menu').click();
  await page.getByLabel('Language', { exact: true }).selectOption('fr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bonjour, Robin');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await page.getByRole('button', { name: 'Se déconnecter' }).click();
  await expect(page.getByRole('heading', { name: 'Se connecter' })).toBeVisible();
});

test('an administrator sees photo storage use and changes how long photos are kept', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  const photos = page.getByRole('form', { name: 'Photo storage' });
  await expect(photos).toContainText(/MB of \d[\d,.]* MB used/);
  await photos.getByLabel('Keep photos for (days)').fill('365');
  await photos.getByRole('button', { name: 'Save' }).click();
  await expect(photos.getByRole('status')).toContainText('Photo settings saved.');
  await page.reload();
  await expect(
    page.getByRole('form', { name: 'Photo storage' }).getByLabel('Keep photos for (days)'),
  ).toHaveValue('365');
  await expectNoAxeViolations(page);
});

test('records are kept until an administrator chooses each period, which can be cleared again', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  const form = () => page.getByRole('form', { name: 'Record retention' });
  const labels = [
    'Keep time records for',
    'Keep past plans for',
    'Keep accepted work orders for',
    'Keep audit history for',
  ];
  for (const label of labels) await expect(form().getByLabel(label)).toHaveValue('');
  await expect(form()).toContainText(
    'Apart from expense receipts and a site coordinator’s link to a person, nothing is deleted until you choose a period.',
  );
  await expect(form()).toContainText('A week that is not approved is never deleted.');
  await expect(form()).toContainText('Open work is never deleted.');
  // Decided expense receipts have a period of their own, seven years, with the reference text.
  const receipts = () => form().getByLabel('Keep decided expense receipts for');
  await expect(receipts()).toHaveValue('7');
  // ADR 0012 amendment of 7 December 2026: a site coordinator's link, 365 days by default.
  await expect(
    form().getByLabel(
      'Unlink a site’s coordinator from a person in Flie, days after the site is archived',
    ),
  ).toHaveValue('365');
  await expect(receipts()).toHaveAccessibleDescription(
    /kept until 31 December 2033.*It is not your invoice archive: keep the paper or the original with your accounts as before\..*set eight years\..*fifteen or twenty-five years/,
  );
  await form().getByLabel('Keep time records for').selectOption({ label: '30 year(s)' });
  await form().getByLabel('Keep accepted work orders for').selectOption({ label: '29 year(s)' });
  await receipts().selectOption({ label: '8 year(s)' });
  await form().getByRole('button', { name: 'Save' }).click();
  await expect(form().getByRole('status')).toContainText('Retention settings saved.');
  await page.reload();
  await expect(form().getByLabel('Keep time records for')).toHaveValue('30');
  await expect(form().getByLabel('Keep accepted work orders for')).toHaveValue('29');
  await expect(form().getByLabel('Keep past plans for')).toHaveValue('');
  await expect(receipts()).toHaveValue('8');
  await expectNoAxeViolations(page);
  // Leave the shared database as it was: unset, so nothing is ever deleted, and receipts at seven.
  for (const label of labels)
    await form().getByLabel(label).selectOption({ label: 'Not set: keep everything' });
  await receipts().selectOption({ label: '7 year(s)' });
  await form().getByRole('button', { name: 'Save' }).click();
  await expect(form().getByRole('status')).toContainText('Retention settings saved.');
});

test('the periods read in the law are shown next to accepted work orders and photos, as advice only', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  const law =
    /seven years, counted to the end of a year: a document of 2026 until 31 December 2033 at least\..*fifteen years, or twenty-five if it is let with VAT.*Flie does not know which of its records are such documents\..*not legal advice\./;
  const form = page.getByRole('form', { name: 'Record retention' });
  const orders = form.getByLabel('Keep accepted work orders for');
  await expect(orders).toHaveAccessibleDescription(/Open work is never deleted\./);
  await expect(orders).toHaveAccessibleDescription(law);
  await expect(form.getByLabel('Keep decided expense receipts for')).toHaveAccessibleDescription(
    law,
  );
  // The other periods keep their own hint alone, and nothing changed their "not set" default.
  await expect(form.getByLabel('Keep past plans for')).not.toHaveAccessibleDescription(law);
  await expect(orders).toHaveValue('');
  const photos = page.getByRole('form', { name: 'Photo storage' });
  await expect(photos.getByLabel('Keep photos for (days)')).toHaveAccessibleDescription(law);
  await expectNoAxeViolations(page);
});

test('an administrator downloads everything Flie holds about a worker', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/workers');
  const link = page.getByRole('link', { name: 'Export all personal data of Robin Worker (demo)' });
  const href = await link.getAttribute('href');
  const data = await page.evaluate(
    async (url) =>
      (await fetch(url ?? '')).json() as Promise<{ sections: Record<string, unknown[]> }>,
    href,
  );
  expect(data.sections['worker']).toHaveLength(1);
  expect(Object.keys(data.sections)).toContain('timeEvents');
  await expectNoAxeViolations(page);
});

test('erasing a worker who still has obligations lists what is left, and changes nothing', async ({
  page,
}) => {
  const name = unique('Leaver');
  await signInAs(page, /Alex Admin/);
  await page.goto('/workers');
  const form = page.getByRole('region', { name: 'Add worker' });
  await form.getByLabel('Name').fill(name);
  await form.getByRole('button', { name: 'Add' }).click();
  const row = page.getByRole('listitem').filter({ hasText: name });
  await row.getByRole('button', { name: 'Deactivate' }).click();
  await row.getByRole('button', { name: `Erase ${name}` }).click();
  const panel = page.getByRole('form', { name: `Erase ${name}` });
  await panel.getByLabel(`Type ${name} to confirm`).fill(name);
  await panel.getByRole('button', { name: 'Erase permanently' }).click();
  await expect(panel.getByRole('alert')).toContainText('This person cannot be erased yet:');
  await expect(panel.getByRole('alert')).toContainText('Their engagement has not ended.');
  await expectNoAxeViolations(page);
  await panel.getByRole('button', { name: 'Cancel' }).click();
  await expect(panel).toHaveCount(0);
  await expect(row.getByText(name, { exact: true })).toBeVisible();
});
