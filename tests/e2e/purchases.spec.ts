import { expect, test } from './fixtures';
import { expectNoAxeViolations, setWorkerScreens, signInAs } from './support';

// BC13, ADR 0086. Goes offline: the app must come from the service worker.
test.use({ serviceWorkers: 'allow' });

/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

// A worker's phone shows deliveries only when the company switches them on.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

test('ten asked, ten ordered, eight delivered offline with a photographed note: counted once, two short, no price for the worker', async ({
  browser,
}) => {
  const item = `Plasterboard ${String(Date.now())} (demo)`;
  const supplier = `Building Supplies ${String(Date.now())} (demo)`;

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto('/purchases');
  const ask = supervisor.getByRole('region', { name: 'Ask for material' });
  await ask.getByLabel('Site', { exact: true }).selectOption({ label: 'Harbour Lane 12 (demo)' });
  await ask.getByLabel('Item').fill(item);
  await ask.getByLabel('Quantity').fill('10');
  await ask.getByRole('button', { name: 'Send request' }).click();
  await expect(
    supervisor.getByRole('region', { name: /Requests to order/ }).getByText(`${item}: 10 pieces`),
  ).toBeVisible();
  await expectNoAxeViolations(supervisor);

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/purchases');
  const request = admin
    .getByRole('region', { name: /Requests to order/ })
    .getByRole('listitem')
    .filter({ hasText: item });
  await request.getByRole('button', { name: 'Order', exact: true }).click();
  await expect(request.getByLabel('Quantity')).toHaveValue('10');
  await request.getByLabel('Supplier', { exact: true }).fill(supplier);
  await request.getByLabel(/Price per unit/).fill('12,50');
  await expectNoAxeViolations(admin);
  await request.getByRole('button', { name: 'Save order' }).click();
  const ordered = admin
    .getByRole('region', { name: 'Orders', exact: true })
    .getByRole('listitem')
    .filter({ hasText: supplier });
  await expect(ordered).toContainText('125.00');

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await worker.getByRole('link', { name: 'Record a delivery' }).click();
  const expected = worker
    .getByRole('region', { name: 'Expected on your sites' })
    .getByRole('listitem')
    .filter({ hasText: supplier });
  await expect(expected).toContainText('10 pieces ordered, 0 pieces arrived');
  await expect(worker.getByText('€')).toHaveCount(0);

  await workerContext.setOffline(true);
  await expected.getByRole('button', { name: `Record delivery from ${supplier}` }).click();
  const form = worker.getByRole('region', { name: `Delivery from ${supplier}` });
  await form.getByLabel(item).fill('8');
  await form
    .getByLabel('Take a photo')
    .setInputFiles({ name: 'note.png', mimeType: 'image/png', buffer: PNG });
  await expect(form.getByText(/Photo ready/)).toBeVisible();
  await form.getByLabel(/Delivery note number/).fill('BN-1');
  await expectNoAxeViolations(worker);
  await form.getByRole('button', { name: 'Save delivery' }).click();
  const phone = worker.getByRole('region', { name: 'On this phone' });
  await expect(phone).toContainText('Waiting to send');

  await workerContext.setOffline(false);
  await expect(phone).toBeHidden({ timeout: 20_000 });
  await expect(expected).toContainText('10 pieces ordered, 8 pieces arrived');

  // The same paper note typed again: refused in plain words, not counted twice.
  await expected.getByRole('button', { name: `Record delivery from ${supplier}` }).click();
  await form.getByLabel(item).fill('8');
  await form.getByLabel(/Delivery note number/).fill('bn-1');
  await form.getByRole('button', { name: 'Save delivery' }).click();
  await expect(phone).toContainText('Refused');
  await expect(expected).toContainText('8 pieces arrived');
  await phone.getByRole('button', { name: 'Discard' }).click();
  await expect(phone).toBeHidden();

  // What the worker's phone receives holds no price either.
  const answer = await worker.evaluate(async () => {
    const response = await fetch('/api/v1/purchase-orders/expected');
    return response.text();
  });
  expect(answer).toContain(supplier);
  expect(answer).not.toContain('1250');

  await admin.reload();
  const differences = admin.getByRole('region', { name: 'Differences per project' });
  await expect(differences.getByRole('listitem').filter({ hasText: item })).toContainText(
    '10 pieces ordered, 8 pieces arrived, 2 pieces',
  );
  const note = ordered.getByRole('link', { name: 'Show delivery note' });
  const image = await admin.evaluate(
    async (href) => {
      const response = await fetch(href);
      return { status: response.status, type: response.headers.get('content-type') };
    },
    (await note.getAttribute('href')) ?? '',
  );
  expect(image.status).toBe(200);
  expect(image.type).toMatch(/^image\//);
  await expectNoAxeViolations(admin);
  await admin.screenshot({ path: 'test-results/purchases-admin.png', fullPage: true });
  await worker.screenshot({ path: 'test-results/deliveries-worker.png', fullPage: true });

  await supervisor.reload();
  await expect(
    supervisor
      .getByRole('region', { name: 'Differences per project' })
      .getByText(/2 pieces/)
      .first(),
  ).toBeVisible();
  await expect(supervisor.getByText('€')).toHaveCount(0);
  await Promise.all([adminContext.close(), workerContext.close(), supervisorContext.close()]);
});
