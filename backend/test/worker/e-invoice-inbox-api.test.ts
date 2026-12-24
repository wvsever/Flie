import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { listInbox } from '../../src/application/e-invoice-inbox';
import type { EInvoiceProvider } from '../../src/application/e-invoice-ports';
import { mockEInvoiceProvider } from '../../src/integrations/mock/mock-e-invoice';
import { D1ReceiptStore } from '../../src/worker/adapters/d1-receipt-store';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC38, ADR 0185: invoices waiting at the company's Peppol provider. Only the mock exists; its
// documents are invented and nothing leaves the test.
const MOCK = { EINVOICE_PROVIDER: 'mock' } as const;
const INBOX = '/api/v1/e-invoice-inbox';

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const waiting = async (): Promise<string[]> => {
  const body = await json(await call(INBOX, { cookie: admin, env: MOCK }));
  return (body['documents'] as { reference: string }[]).map((each) => each.reference);
};
const record = (over: Record<string, unknown> = {}, settings: Record<string, string> = MOCK) =>
  call('/api/v1/supplier-invoices', {
    method: 'POST',
    cookie: admin,
    env: settings,
    body: {
      id: crypto.randomUUID(),
      kind: 'invoice',
      companyNumber: '0876543270',
      supplierName: 'Mock Supplier Example (synthetic)',
      number: 'MOCK-2026-1',
      issuedOn: '2026-12-01',
      dueOn: '2026-12-31',
      netCents: 40_000,
      vatCents: 8_400,
      projectId: null,
      ...over,
    },
  });
const aside = (reference: string, cookie: string | null = admin) =>
  call(`${INBOX}/set-aside`, { method: 'POST', cookie, body: { reference }, env: MOCK });

describe('invoices waiting at the Peppol provider', () => {
  it('passes a document on, stores nothing by itself and offers a recorded one no more', async () => {
    expect(await waiting()).toEqual(['mock-in-1', 'mock-in-2', 'mock-in-3']);
    const document = await json(
      await call(`${INBOX}/document?reference=mock-in-1`, { cookie: admin, env: MOCK }),
    );
    expect(document['xml']).toContain('MOCK-2026-1');
    expect(await waiting()).toHaveLength(3);
    const none = await env.DB.prepare('SELECT count(*) AS n FROM supplier_invoices').first();
    expect(none).toEqual({ n: 0 });

    const id = crypto.randomUUID();
    expect((await record({ id, receivedReference: 'mock-in-1' })).status).toBe(201);
    expect(await waiting()).toEqual(['mock-in-2', 'mock-in-3']);

    // The same invoice delivered twice is booked once; the office sets the second one aside.
    const twice = await record({ receivedReference: 'mock-in-2' });
    expect(twice.status).toBe(409);
    expect(await json(twice)).toMatchObject({ reason: 'already-recorded' });
    expect(await waiting()).toEqual(['mock-in-2', 'mock-in-3']);
    expect((await aside('mock-in-2')).status).toBe(200);
    expect((await aside('mock-in-2')).status).toBe(200);
    expect(await waiting()).toEqual(['mock-in-3']);

    // A record removed as a mistake: its document is offered again, the other stays aside.
    const removed = await call(`/api/v1/supplier-invoices/${id}`, {
      method: 'DELETE',
      cookie: admin,
    });
    expect(removed.status).toBe(200);
    expect(await waiting()).toEqual(['mock-in-1', 'mock-in-3']);
  });

  it('forgets what was dealt with when the invoices of those years go', async () => {
    await record({ receivedReference: 'mock-in-1' });
    await aside('mock-in-3');
    const store = new D1RetentionStore(env.DB);
    await store.deleteOldSupplierInvoices('2026-12-01', 100);
    expect(await waiting()).toEqual(['mock-in-2']);
    expect(await store.deleteOldSupplierInvoices('2099-01-01', 100)).toMatchObject({ invoices: 1 });
    expect(await waiting()).toHaveLength(3);
  });

  it('is off without a provider and closed to anyone but an administrator', async () => {
    const off = await call(INBOX, { cookie: admin });
    expect(off.status).toBe(409);
    expect(await json(off)).toMatchObject({ reason: 'switched-off' });
    expect((await record({ receivedReference: 'mock-in-1' }, {})).status).toBe(409);
    expect((await record({ receivedReference: 'not a reference' })).status).toBe(422);
    const listing = '/api/v1/supplier-invoices';
    expect(await json(await call(listing, { cookie: admin }))).toMatchObject({ provider: null });
    expect(await json(await call(listing, { cookie: admin, env: MOCK }))).toMatchObject({
      provider: 'mock',
    });
    expect(
      (await call(`${INBOX}/document?reference=unknown`, { cookie: admin, env: MOCK })).status,
    ).toBe(404);
    const supervisor = await signIn(DEMO.supervisor);
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 403],
    ] as const) {
      expect((await call(INBOX, { cookie, env: MOCK })).status).toBe(status);
      expect(
        (await call(`${INBOX}/document?reference=mock-in-1`, { cookie, env: MOCK })).status,
      ).toBe(status);
      expect((await aside('mock-in-1', cookie)).status).toBe(status);
    }
  });

  it('says why when the provider gives no answer', async () => {
    const silent: EInvoiceProvider = {
      ...mockEInvoiceProvider,
      inbox: () => Promise.resolve({ ok: false, reason: 'unavailable' }),
    };
    const answer = await listInbox(
      {
        clock: { now: () => '2026-12-24T09:00:00.000Z' },
        receipts: new D1ReceiptStore(env.DB),
        provider: silent,
      },
      { userId: DEMO.admin, displayName: 'Alex Admin', role: 'admin', sessionHash: '' },
    );
    expect(answer).toEqual({ ok: false, failure: { kind: 'unavailable', reason: 'unavailable' } });
  });
});
