import { expect, test } from './fixtures';
import {
  belgianDay,
  expectNoAxeViolations,
  setWorkerScreens,
  signInAs,
  installedForOffline,
} from './support';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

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
  await expect(mine).not.toContainText('Waiting to be sent');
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

  const workerContext = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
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

test('the worker takes over what a supplier delivered for the order, once', async ({ browser }) => {
  const title = `Plaster the hall ${String(Date.now())} (demo)`;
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
  // Ten bags ordered for this work order, eight of them arrived.
  await admin.evaluate(
    async ({ site, title, day }) => {
      const send = async (path: string, body?: unknown): Promise<unknown> => {
        const response = await fetch(`/api/v1${path}`, {
          ...(body === undefined
            ? {}
            : {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(body),
              }),
        });
        if (!response.ok) throw new Error(`${path} failed: ${String(response.status)}`);
        return response.json();
      };
      const { workOrders } = (await send(`/worksites/${site}/work-orders`)) as {
        workOrders: { id: string; title: string }[];
      };
      const order = crypto.randomUUID();
      await send('/purchase-orders', {
        id: order,
        worksiteId: site,
        workOrderId: workOrders.find((each) => each.title === title)?.id,
        supplierName: 'Example Building Supplies (demo)',
        orderedOn: day,
        lines: [{ item: 'Plaster (demo)', quantityThousandths: 10_000, unit: 'bag' }],
      });
      await send(`/purchase-orders/${order}/deliveries`, {
        id: crypto.randomUUID(),
        deliveredOn: day,
        lines: [{ orderLine: 1, quantityThousandths: 8_000 }],
      });
    },
    { site: HARBOUR, title, day: belgianDay(0) },
  );
  await adminContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title })
    .first();
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('In progress');
  const material = mine.getByRole('region', { name: 'Material used' });
  await material.getByRole('button', { name: 'Book material' }).click();
  await expect(material).toContainText('8 bags · Plaster (demo)');
  await expectNoAxeViolations(worker);
  await material
    .getByRole('button', { name: 'Take over Plaster (demo) from the delivery' })
    .click();
  await expect(material.getByRole('textbox', { name: 'Quantity' })).toBeFocused();
  await expect(material.getByRole('textbox', { name: 'Quantity' })).toHaveValue('8');
  await worker.screenshot({ path: 'test-results/delivered-material.png' });
  await material.getByRole('textbox', { name: 'Quantity' }).fill('6,5');
  await material.getByRole('button', { name: 'Book', exact: true }).click();
  await expect(material.locator('.totals')).toContainText('6.5 bags · Plaster (demo)');
  await material.getByRole('button', { name: 'Book material' }).click();
  await expect(material.getByLabel('Item')).toBeVisible();
  await expect(material.getByRole('button', { name: /Take over/ })).toHaveCount(0);
  await workerContext.close();
});

test('the customer signs completed work on the worker’s phone, also offline, and the supervisor sees it', async ({
  browser,
}) => {
  const title = `Paint the hall ${String(Date.now())} (demo)`;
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

  const workerContext = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await mine.getByRole('button', { name: 'Mark complete' }).click();
  await mine.getByLabel('Note for the supervisor (optional)').fill('Two coats');
  await mine.getByRole('button', { name: 'Send' }).click();
  await expect(mine).toContainText('Completed');
  await expect(mine).not.toContainText('Waiting to be sent');
  const signature = mine.getByRole('region', { name: 'Customer signature' });
  await workerContext.setOffline(true);
  await signature.getByRole('button', { name: 'Ask the customer to sign' }).click();
  await expect(signature).toContainText('I confirm this work was completed as described.');
  await expect(signature).toContainText('Note: Two coats');
  await signature.getByLabel('Your name').fill('Ann Peeters (demo customer)');
  await signature.getByLabel('E-mail address for your copy (optional)').fill('ann@example.invalid');
  const pad = signature.getByRole('img', { name: 'Signature area' });
  await pad.scrollIntoViewIfNeeded();
  const box = await pad.boundingBox();
  if (box === null) throw new Error('no signature area');
  await worker.mouse.move(box.x + 20, box.y + box.height / 2);
  await worker.mouse.down();
  await worker.mouse.move(box.x + box.width / 2, box.y + 10, { steps: 5 });
  await worker.mouse.move(box.x + box.width - 20, box.y + box.height - 10, { steps: 5 });
  await worker.mouse.up();
  await expectNoAxeViolations(worker);
  await signature.getByRole('button', { name: 'Sign', exact: true }).click();
  await expect(signature).toContainText('Waiting to send');
  await workerContext.setOffline(false);
  await worker.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(signature).not.toContainText('Waiting to send');
  await expect(signature).toContainText('Signed by Ann Peeters (demo customer)');
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto(`/sites/${HARBOUR}`);
  const review = supervisor
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  const seen = review.getByRole('region', { name: 'Customer signature' });
  await expect(seen).toContainText('Signed by Ann Peeters (demo customer)');
  await expect(
    seen.getByRole('img', { name: 'Signature of Ann Peeters (demo customer)' }),
  ).toBeVisible();
  await expect(seen.getByRole('button', { name: 'Ask the customer to sign' })).toHaveCount(0);
  // A copy for the customer, made in the browser from what is already loaded.
  await seen.getByRole('button', { name: 'Copy for the customer' }).click();
  const copy = seen.getByRole('article', { name: 'Completed work, signed by the customer' });
  await expect(copy).toContainText(title);
  await expect(copy).toContainText('Note: Two coats');
  await expect(copy).toContainText('Signed by Ann Peeters (demo customer) on');
  await expect(copy.getByRole('button', { name: 'Print or save as PDF' })).toBeVisible();
  // From the phone: the mail app opens with the customer's address; no server mail is set up.
  await expect(copy.getByRole('link', { name: 'E-mail from my phone' })).toHaveAttribute(
    'href',
    /^mailto:ann%40example\.invalid\?subject=/,
  );
  await expect(copy.getByRole('button', { name: 'E-mail from the company' })).toHaveCount(0);
  await expectNoAxeViolations(supervisor);
  await supervisorContext.close();
});

test('the worker’s button stays under the finger when the server confirms the action before it', async ({
  browser,
}) => {
  const title = `Hang the door ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto(`/sites/${HARBOUR}`);
  const orders = admin.getByRole('region', { name: 'Work orders' });
  await orders.getByLabel('Title').fill(title);
  await orders.getByRole('button', { name: 'Create' }).click();
  const row = orders.getByRole('listitem').filter({ hasText: title });
  await row.getByLabel('Assign to').selectOption({ label: 'Robin Worker (demo)' });
  await row.getByRole('button', { name: 'Assign' }).click();
  await expect(row).toContainText('For Robin Worker (demo)');
  await adminContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  let answer: () => void = () => undefined;
  const held = new Promise<void>((resolve) => (answer = resolve));
  await workerContext.route('**/api/v1/work-orders/*/actions', async (route) => {
    await held;
    await route.continue();
  });
  const mine = worker
    .getByRole('region', { name: 'Work orders' })
    .getByRole('listitem')
    .filter({ hasText: title });
  await mine.getByRole('button', { name: 'Start' }).click();
  await expect(mine).toContainText('Waiting to be sent');
  // As on an iPhone: the browser does not scroll along when something above the button changes.
  await worker.addStyleTag({ content: '* { overflow-anchor: none !important }' });
  // Pressed before the answer, released after it.
  await mine.getByRole('button', { name: 'Mark complete' }).hover();
  await worker.mouse.down();
  const reloaded = worker.waitForResponse('**/api/v1/me/work-orders');
  answer();
  await reloaded;
  await expect(mine).not.toContainText('Waiting to be sent');
  await worker.mouse.up();
  await expect(mine.getByLabel('Note for the supervisor (optional)')).toBeVisible();
  await workerContext.close();
});
