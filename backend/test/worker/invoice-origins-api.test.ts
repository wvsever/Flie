import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADR 0173: a draft invoice started from a period of a maintenance contract (BC76) or from the
// settlement sheet of a stopped job (BC93) is made once, until it is discarded or credited in full.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const OTHER_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

type Fields = Record<string, unknown>;
let admin = '';
let tax = '';
const send = async (
  method: string,
  path: string,
  body?: unknown,
  status = 200,
): Promise<Fields> => {
  const response = await call(`/api/v1${path}`, { method, cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(status);
  return json<Fields>(response);
};
const draft = (origin: unknown, over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  projectId: PROJECT,
  billToName: 'Customer Example (synthetic)',
  origin,
  ...over,
});
/** The status and reason of a new draft from this origin. */
const start = async (origin: unknown, over: Fields = {}): Promise<unknown[]> => {
  const body = draft(origin, over);
  const response = await call('/api/v1/invoices', { method: 'POST', cookie: admin, body });
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return response.status === 201 ? [201, body['id']] : [response.status, field, reason];
};
const rows = async (table: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n ?? -1;
/** Adds a line of €100 and issues the draft. */
async function issue(id: string): Promise<void> {
  const line = { kind: 'fixed', quantityThousandths: 1000, unit: 'lump-sum', taxCodeId: tax };
  await send(
    'POST',
    `/invoices/${id}/lines`,
    {
      ...line,
      id: crypto.randomUUID(),
      version: 1,
      description: 'Service',
      unitPriceCents: 10_000,
    },
    201,
  );
  await send('POST', `/invoices/${id}/issue`, { version: 2 });
}
/** Issues a credit note for the only line of an invoice. */
async function credit(id: string): Promise<void> {
  const note = crypto.randomUUID();
  await send('POST', '/invoices', { id: note, kind: 'credit-note', creditsInvoiceId: id }, 201);
  const { lines } = (await send('GET', `/invoices/${id}`)) as { lines: { id: string }[] };
  await send(
    'POST',
    `/invoices/${note}/lines`,
    { id: crypto.randomUUID(), version: 1, kind: 'credit', creditsLineId: lines[0]?.id },
    201,
  );
  await send('POST', `/invoices/${note}/issue`, { version: 2 });
}

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  tax = crypto.randomUUID();
  await send(
    'POST',
    '/tax-codes',
    { id: tax, label: '21% (synthetic)', rateBasisPoints: 2100 },
    201,
  );
  await send('PUT', '/invoice-settings', {
    version: null,
    sellerName: 'Company Example (synthetic)',
    sellerAddress: '1 Example Street',
    sellerVatNumber: 'BE0000000000',
  });
});

describe('a period of a maintenance contract', () => {
  const contract = {
    worksiteId: HARBOUR,
    label: 'Boiler service (synthetic)',
    customer: 'Customer Example (synthetic)',
    startsOn: '2026-01-01',
    billingMonths: 6,
    priceCents: 24_000,
  };
  const listed = async (): Promise<unknown> =>
    ((await send('GET', '/maintenance-contracts')) as { contracts: Fields[] }).contracts[0]?.[
      'invoices'
    ];
  let id = '';
  const period = (from: string, to: string, contractId = id): Fields => ({
    kind: 'contract-period',
    contractId,
    from,
    to,
  });
  const FIRST = ['2026-01-01', '2026-06-30'] as const;

  beforeEach(async () => {
    const choices = await send('GET', '/company-choices');
    await send('PUT', '/company-choices', { ...choices, maintenanceRegister: true });
    id = crypto.randomUUID();
    await send('POST', '/maintenance-contracts', { id, ...contract }, 201);
  });

  it('is invoiced once, until the draft is discarded or the invoice credited in full', async () => {
    const [, first] = (await start(period(...FIRST))) as [number, string];
    expect(await listed()).toEqual([
      { invoiceId: first, number: null, from: FIRST[0], to: FIRST[1] },
    ]);
    const taken = [409, undefined, 'already-billed'];
    expect(await start(period(...FIRST))).toEqual(taken);
    // One shared day is enough, for when the office changed how often it invoices.
    expect(await start(period('2026-06-30', '2026-12-31'))).toEqual(taken);
    expect((await start(period('2026-07-01', '2026-12-31')))[0]).toBe(201);
    expect(await rows('invoices')).toBe(2);

    await send('POST', `/invoices/${first}/discard`, { version: 1 });
    expect(await rows('invoice_origins')).toBe(1);
    const [, second] = (await start(period(...FIRST))) as [number, string];
    await issue(second);
    expect(await start(period(...FIRST))).toEqual(taken);
    await credit(second);
    expect((await start(period(...FIRST)))[0]).toBe(201);
    expect(await listed()).toHaveLength(2);
  });

  it('answers the same request again, and only one of two at the same time', async () => {
    const body = draft(period(...FIRST));
    await send('POST', '/invoices', body, 201);
    await send('POST', '/invoices', body, 200);
    const second = ['2026-07-01', '2026-12-31'] as const;
    const both = await Promise.all([start(period(...second)), start(period(...second))]);
    expect(both.map(([status]) => status).sort()).toEqual([201, 409]);
  });

  it('refuses a contract of another project and days that cannot be, and keeps the invoice when the contract goes', async () => {
    const unknown = [422, 'origin', 'unknown'];
    expect(await start(period(...FIRST), { projectId: OTHER_PROJECT })).toEqual(unknown);
    expect(await start(period(...FIRST, crypto.randomUUID()))).toEqual(unknown);
    expect(await start({ kind: 'gift' })).toEqual(unknown);
    expect(await start(period('2026-06-30', '2026-01-01'))).toEqual([422, 'origin', 'order']);
    expect(await start(period('2026-06-31', '2026-07-01'))).toEqual([422, 'origin', 'date']);
    expect(await rows('invoices')).toBe(0);
    await start(period(...FIRST));
    await send('DELETE', `/maintenance-contracts/${id}`);
    expect([await rows('invoices'), await rows('invoice_origins')]).toEqual([1, 0]);
  });

  it('keeps how often it is invoiced and the price together', async () => {
    const add = async (over: Fields): Promise<unknown[]> => {
      const response = await call('/api/v1/maintenance-contracts', {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), ...contract, ...over },
      });
      const { field, reason } = await json<{ field?: string; reason?: string }>(response);
      return [response.status, field, reason];
    };
    expect(await add({ priceCents: null })).toEqual([422, 'priceCents', 'required']);
    expect(await add({ billingMonths: null })).toEqual([422, 'billingMonths', 'required']);
    expect((await add({ priceCents: null, billingMonths: null }))[0]).toBe(201);
  });
});

describe('the settlement of a stopped job', () => {
  it('is invoiced once, and what was invoiced is given per tax code', async () => {
    const stop = { kind: 'project-stop' };
    expect(await start(stop)).toEqual([422, 'origin', 'unknown']);
    await send('PUT', `/projects/${PROJECT}/stop`, {
      reason: 'customer',
      stoppedOn: '2026-12-01',
      done: {},
      materials: [],
      version: 0,
    });
    const [, earlier] = (await start(null)) as [number, string];
    await issue(earlier);
    const page = (): Promise<Fields> => send('GET', `/projects/${PROJECT}/stop`);
    expect(await page()).toMatchObject({
      invoicedCents: 10_000,
      invoicedByTax: [{ taxCodeId: tax, netCents: 10_000 }],
      invoice: null,
    });
    const [, settled] = (await start(stop)) as [number, string];
    expect(await page()).toMatchObject({ invoice: { id: settled, number: null } });
    expect(await start(stop)).toEqual([409, undefined, 'already-billed']);
    await issue(settled);
    await credit(settled);
    // The credit note takes its own amount off again.
    expect(await page()).toMatchObject({ invoicedCents: 10_000, invoice: null });
    expect((await start(stop))[0]).toBe(201);
  });
});
