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

test('an administrator registers a CIAW daily presence through the mock and sees it in words', async ({
  page,
}, testInfo) => {
  // Each project registers a different worker, as the two runs share one database.
  const name =
    testInfo.project.name === 'mobile-chromium' ? 'Robin Worker (demo)' : 'Sam Supervisor (demo)';
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Declaration of works' });
  await card.getByLabel('Activity').selectOption('construction');
  await card.getByLabel('Declaration reference').fill('1Y1SYNTHETXC0');
  await card.getByLabel('Total amount excluding VAT (€)').fill('750000');
  await card.getByLabel('From', { exact: true }).fill('2024-01-01');
  await card.getByRole('button', { name: 'Save declaration' }).click();
  await expect(card).toContainText('Checkin@Work (CIAW)');

  await card.getByRole('link', { name: 'Open official attendance for the day' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Official attendance');
  await expect(page.getByText('Test provider: nothing is sent to the government.')).toBeVisible();
  await page.getByRole('button', { name: `Register the daily presence of ${name}` }).click();
  const day = page.getByRole('region', { name: 'Registrations on this day' });
  await expect(day.getByRole('listitem').filter({ hasText: name })).toContainText(
    /Received by the service, reference MOCK-/,
  );
  await expect(
    page.getByRole('button', { name: `Register the daily presence of ${name}` }),
  ).toHaveCount(0);
  await expectNoAxeViolations(page);

  // Leave the demo data as the other tests expect it.
  await page.goto(`/sites/${HARBOUR}`);
  await card.getByRole('button', { name: 'Remove declaration 1Y1SYNTHETXC0' }).click();
  await expect(card).toContainText('No declaration recorded.');
});

test('an administrator stores a national number, sees only its last four digits, and removes it', async ({
  page,
}) => {
  // Synthetic: birth month 13 is used by no Belgian numbering scheme.
  const national = '99.13.99-001.72';
  await signInAs(page, /Alex Admin/);
  await page.goto('/official-attendance');
  await page.getByRole('link', { name: 'Official identifiers' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Official identifiers');
  const numbers = page.getByRole('region', { name: 'National numbers' });
  await numbers.getByLabel('Worker').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await numbers.getByLabel('National number', { exact: true }).fill('99139900173');
  await numbers.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('This is not a valid national number')).toBeVisible();
  await numbers.getByLabel('National number', { exact: true }).fill(national);
  await numbers.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('The number ending in 0172 is stored encrypted.')).toBeVisible();
  await expect(numbers.getByLabel('National number', { exact: true })).toHaveValue('');
  const kim = numbers.getByRole('listitem').filter({ hasText: 'Kim Roofer' });
  await expect(kim).toContainText('Set, ending in 0172');
  await expect(page.locator('body')).not.toContainText('99139900172');
  await expectNoAxeViolations(page);

  // Leave the demo data as the other tests expect it.
  await kim
    .getByRole('button', { name: 'Remove the national number of Kim Roofer (demo, no login)' })
    .click();
  await expect(kim).toContainText('Not set');
});

test("the owner sees each open site's obligations today, unknown where Flie cannot decide", async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const card = page.getByRole('region', { name: 'Obligations today' });
  const harbour = card.locator('.compliance-site').filter({ hasText: 'Harbour Lane 12 (demo)' });
  // No declaration of works: attendance cannot be decided, and the declaration rule is not recorded.
  await expect(harbour.locator('[data-state="unknown"]')).toHaveCount(2);
  await expect(harbour).toContainText('Record the site’s declaration of works.');
  await expect(harbour).toContainText('not recorded in Flie yet');
  await card.getByText('Rules and sources').click();
  await expect(card).toContainText('Welfare Act of 4 August 1996');
  await expectNoAxeViolations(page);

  // A supervisor sees only the sites they supervise; a worker sees no such card.
  await page.context().clearCookies();
  await signInAs(page, /Sam Supervisor/);
  await expect(
    page.getByRole('region', { name: 'Obligations today' }).locator('.compliance-site'),
  ).toHaveCount(1);
  await page.context().clearCookies();
  await signInAs(page, /Robin Worker/);
  await expect(page.getByRole('region', { name: 'Obligations today' })).toHaveCount(0);
});
