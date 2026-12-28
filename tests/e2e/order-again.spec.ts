import { expect, test } from './fixtures';
import { asAdmin, belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC13, ADR 0086 amendment.
test.use({ freshDataPerTest: true });

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator orders the same again, and a supervisor asks for the same again', async ({
  baseURL,
  browser,
}) => {
  const requestId = crypto.randomUUID();
  await asAdmin(baseURL, async (api, headers) => {
    const asked = await api.post('/api/v1/purchase-requests', {
      headers,
      data: {
        id: requestId,
        worksiteId: HARBOUR,
        workOrderId: null,
        neededOn: null,
        note: null,
        lines: [{ item: 'Mortar (demo)', quantityThousandths: 2_500, unit: 'piece' }],
      },
    });
    expect(asked.status()).toBe(201);
    const ordered = await api.post('/api/v1/purchase-orders', {
      headers,
      data: {
        id: crypto.randomUUID(),
        requestId,
        requestVersion: 1,
        completesRequest: true,
        supplierName: 'Mortar Supplies (demo)',
        supplierNumber: null,
        reference: 'PO-1',
        orderedOn: belgianDay(),
        expectedOn: null,
        lines: [
          {
            item: 'Mortar (demo)',
            quantityThousandths: 2_500,
            unit: 'piece',
            unitPriceCents: 1_250,
            requestLine: 1,
          },
        ],
      },
    });
    expect(ordered.status()).toBe(201);
  });

  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const problems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  await admin.goto('/purchases');
  const orders = admin.getByRole('region', { name: 'Orders', exact: true }).getByRole('listitem');
  const mortar = orders.filter({ hasText: 'Mortar Supplies (demo)' });
  await expect(mortar).toHaveCount(1);
  await mortar.getByRole('button', { name: 'Order again' }).click();
  const form = admin.getByRole('region', { name: 'Order without a request' });
  await expect(form.getByLabel('Quantity')).toBeFocused();
  await expect(form.getByLabel('Quantity')).toHaveValue('2,5');
  await expect(form.getByLabel(/Price per unit/)).toHaveValue('12,50');
  await expect(form.getByLabel(/Order reference/)).toHaveValue('');
  await expectNoAxeViolations(admin);
  await admin.screenshot({ path: 'test-results/order-again.png', fullPage: true });
  await form.getByLabel('Quantity').fill('4');
  await form.getByRole('button', { name: 'Save order' }).click();
  await expect(mortar).toHaveCount(2);
  await expect(mortar.filter({ hasText: '50.00' })).toHaveCount(1);
  expect(problems).toEqual([]);

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.goto('/purchases');
  await expect(supervisor.getByRole('button', { name: 'Order again' })).toHaveCount(0);
  await supervisor
    .getByRole('region', { name: 'Requests finished in this period' })
    .getByRole('listitem')
    .filter({ hasText: 'Mortar (demo)' })
    .getByRole('button', { name: 'Ask again' })
    .click();
  const ask = supervisor.getByRole('region', { name: 'Ask for material' });
  await expect(ask.getByLabel('Item')).toHaveValue('Mortar (demo)');
  await expect(ask.getByLabel('Quantity')).toBeFocused();
  await expectNoAxeViolations(supervisor);
  await ask.getByRole('button', { name: 'Send request' }).click();
  await expect(
    supervisor
      .getByRole('region', { name: /Requests to order/ })
      .getByText('Mortar (demo): 2.5 pieces asked'),
  ).toBeVisible();
});
