import { expect, test } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

// BE2: a declaration of works per site, and an explicit official registration through the
// mock provider, which the browser-test server enables on its loopback host only. Nothing is
// sent to any government service.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator declares covered cleaning, and the worker registers an arrival through the mock provider', async ({
  browser,
}) => {
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const card = admin.getByRole('region', { name: 'Declaration of works' });
  await expect(card).toContainText('a person must decide (no declaration of works for today)');
  await card.getByLabel('Activity').selectOption('cleaning');
  await card.getByLabel('Subcontracting').selectOption('0');
  await card.getByLabel('Declaration reference').fill('1Y1SYNTHETXC0');
  await card.getByLabel('Total amount excluding VAT (€)').fill('40000');
  await card.getByLabel('From', { exact: true }).fill('2024-09-01');
  await card.getByRole('button', { name: 'Save declaration' }).click();
  await expect(card).toContainText('Declaration saved.');
  await expect(card).toContainText('Check In and Out at Work (CIaO)');
  await expect(card).toContainText('The test provider is on in this local installation');
  await expectNoAxeViolations(admin);

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const official = worker.getByRole('region', { name: 'Official registration' });
  await expect(official).toContainText('Test provider: nothing is sent to the government.');
  await expectNoAxeViolations(worker);

  // Offline, the tap is refused, never kept to send later.
  await workerContext.setOffline(true);
  await expect(official.getByRole('button', { name: 'Register arrival' })).toBeDisabled();
  await expect(official).toContainText('An official registration needs a connection.');
  await workerContext.setOffline(false);
  await expect(official.getByRole('button', { name: 'Register arrival' })).toBeEnabled();

  await official.getByRole('button', { name: 'Register arrival' }).click();
  await expect(official.locator('[data-state="received"]')).toContainText(
    /Received by the service, reference MOCK-/,
  );
  // Internal time is separate: the worker has not started work.
  await expect(
    worker
      .getByRole('region', { name: 'Working time' })
      .getByRole('button', { name: 'Start work' }),
  ).toBeVisible();
  await expectNoAxeViolations(worker);
  await workerContext.close();

  // Leave the demo data as the other tests expect it.
  await admin.reload();
  await card.getByRole('button', { name: 'Remove declaration 1Y1SYNTHETXC0' }).click();
  await expect(card).toContainText('Declaration removed.');
  await expect(card).toContainText('No declaration recorded.');
  await adminContext.close();
});
