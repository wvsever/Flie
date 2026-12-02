import { expect, test } from '@playwright/test';
import { expectNoAxeViolations, signInAs } from './support';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

test('an administrator plans a work order, the worker does it and the supervisor accepts it', async ({
  browser,
}) => {
  // Tests share one database, so each run uses its own title.
  const title = `Replace gutter ${String(Date.now())} (demo)`;

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const adminOrders = admin.getByRole('region', { name: 'Work orders' });
  await adminOrders.getByLabel('Title').fill(title);
  await adminOrders.getByLabel('Description').fill('North side, two lengths');
  await adminOrders.getByRole('button', { name: 'Create' }).click();
  await expect(adminOrders.getByRole('status')).toContainText('Work order created.');
  const row = adminOrders.getByRole('listitem').filter({ hasText: title });
  await expect(row).toContainText('Draft');
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await expectNoAxeViolations(admin);
  await adminContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await expect(mine).toContainText('North side, two lengths');
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');
  await mine.getByRole('button', { name: 'Mark complete' }).click();
  await mine.getByLabel('Note for the supervisor (optional)').fill('Fitted and tested');
  await mine.getByRole('button', { name: 'Send' }).click();
  await expect(mine).toContainText('Completed');
  await expectNoAxeViolations(worker);
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await expect(review).toContainText('Note: Fitted and tested');
  await expect(supervisor.getByLabel('Title')).toHaveCount(0);
  await review.getByRole('button', { name: 'Accept' }).click();
  await expect(review).toContainText('Accepted');
  await supervisorContext.close();
});

test('a change from an outdated screen is refused and the latest version is shown', async ({
  browser,
}) => {
  const title = `Seal joints ${String(Date.now())} (demo)`;
  const first = await browser.newContext();
  const second = await browser.newContext();
  const a = await first.newPage();
  const b = await second.newPage();
  await signInAs(a, /Alex Admin/);
  await signInAs(b, /Alex Admin/);
  await a.goto(`/sites/${HARBOUR}`);
  const ordersA = a.getByRole('region', { name: 'Work orders' });
  await ordersA.getByLabel('Title').fill(title);
  await ordersA.getByRole('button', { name: 'Create' }).click();
  await expect(ordersA.getByRole('listitem').filter({ hasText: title })).toContainText('Draft');

  // B opens the page, then A assigns the order to Robin.
  await b.goto(`/sites/${HARBOUR}`);
  const rowB = b
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await expect(rowB).toContainText('Draft');
  const rowA = ordersA.getByRole('listitem').filter({ hasText: title });
  await rowA.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await rowA.getByRole('button', { name: 'Assign' }).click();
  await expect(rowA).toContainText('For Robin Worker (demo)');

  // B still sees the draft and assigns Kim from it.
  await rowB.getByLabel('Assign to').selectOption({ label: 'Kim Roofer (demo, no login)' });
  await rowB.getByRole('button', { name: 'Assign' }).click();
  await expect(b.getByRole('alert')).toContainText('changed this work order');
  await expect(rowB).toContainText('For Robin Worker (demo)');
  await first.close();
  await second.close();
});

test('the worker books material on their order, also offline, and the supervisor undoes a mistake', async ({
  browser,
}) => {
  const title = `Tile the bathroom ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const adminOrders = admin.getByRole('region', { name: 'Work orders' });
  await adminOrders.getByLabel('Title').fill(title);
  await adminOrders.getByRole('button', { name: 'Create' }).click();
  const row = adminOrders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await adminContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');
  const material = mine.getByRole('region', { name: 'Material used' });
  await material.getByRole('button', { name: 'Book material' }).click();
  await material.getByLabel('Item').fill('Tile adhesive (demo)');
  await material.getByLabel('Quantity').fill('2,5');
  await material.getByLabel('Unit').selectOption('bag');
  await material.getByRole('button', { name: 'Book', exact: true }).click();
  await expect(material.locator('.totals')).toContainText('2.5 bags · Tile adhesive (demo)');
  // Offline, the next booking waits on the phone and is sent once the connection returns.
  await workerContext.setOffline(true);
  await material.getByRole('button', { name: 'Book material' }).click();
  await material.getByLabel('Item').fill('Tile adhesive (demo)');
  await material.getByLabel('Quantity').fill('1');
  await material.getByLabel('Unit').selectOption('bag');
  await material.getByRole('button', { name: 'Book', exact: true }).click();
  await expect(material).toContainText('Waiting to send');
  await expectNoAxeViolations(worker);
  await workerContext.setOffline(false);
  await worker.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(material.locator('.totals')).toContainText('3.5 bags · Tile adhesive (demo)');
  await expect(material).not.toContainText('Waiting to send');
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title })
    .getByRole('region', { name: 'Material used' });
  await review.getByText('All bookings (2)').click();
  await review
    .getByRole('button', { name: 'Undo the booking of Tile adhesive (demo)' })
    .first()
    .click();
  await expect(review).toContainText('was undone');
  await expect(review.locator('.totals')).toContainText(/ · Tile adhesive \(demo\)/);
  await expect(review).toContainText('All bookings (3)');
  await expectNoAxeViolations(supervisor);
  await supervisorContext.close();
});
