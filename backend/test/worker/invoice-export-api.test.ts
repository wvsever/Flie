import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { invoiceArchiveUntil } from '../../src/domain/company-choices';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADR 0045 amendment: the invoices Flie holds for a period, for an inspector's request
// (VAT Code art. 60 § 2). Administrators only, one audit event per export. Synthetic rows only.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(9)]);

interface InvoiceFile {
  id: string;
  spentOn: string;
  submitterName: string;
  workerId: string | null;
  category: string;
  amountCents: number;
  worksiteLabel: string;
  projectLabel: string | null;
  hasFile: boolean;
  contentType: string | null;
  sizeBytes: number | null;
  sha256: string | null;
  archiveUntil: string | null;
  decidedAt: string | null;
}
interface InvoicePage {
  from: string;
  to: string;
  count: number;
  bytes: number;
  invoices: InvoiceFile[];
  next: { afterDay: string; afterId: string } | null;
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function approvedReceipt(amountCents: number): Promise<string> {
  const id = crypto.randomUUID();
  const data = new FormData();
  data.set(
    'receipt',
    JSON.stringify({
      id,
      worksiteId: HARBOUR,
      spentOn: today(),
      amountCents,
      category: 'parking',
      note: 'Car park near the quay (demo)',
    }),
  );
  data.set('image', new Blob([JPEG], { type: 'image/jpeg' }), 'receipt.jpg');
  const sent = await call('/api/v1/expense-receipts', {
    method: 'POST',
    cookie: robin,
    body: data,
  });
  expect(sent.status, await sent.clone().text()).toBe(201);
  const decided = await call(`/api/v1/expense-receipts/${id}/decision`, {
    method: 'POST',
    cookie: sam,
    body: { decision: 'approve', version: 1 },
  });
  expect(decided.status).toBe(200);
  return id;
}

function invoices(cookie: string, query: string): Promise<Response> {
  return call(`/api/v1/expense-receipts/invoices?${query}`, { cookie });
}

async function exportEvents(): Promise<{ actor: string; resource: string; metadata: string }[]> {
  const rows = await env.DB.prepare(
    `SELECT actor_user_id AS actor, resource_id AS resource, metadata FROM audit_events
     WHERE action = 'invoices.export' ORDER BY occurred_at`,
  ).all<{ actor: string; resource: string; metadata: string }>();
  return rows.results;
}

describe('the invoices for a period', () => {
  it('lists approved receipts with the SHA-256 recorded at upload, which matches the file', async () => {
    const id = await approvedReceipt(1250);
    // A rejected and a waiting receipt are not the company's invoices.
    const waiting = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category,
         state, version, created_at, submitted_at)
       VALUES (?, ?, ?, ?, 700, 'toll', 'submitted', 1, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
    )
      .bind(waiting, DEMO.employee, HARBOUR, today())
      .run();

    const response = await invoices(admin, `from=${today()}&to=${today()}`);
    expect(response.status).toBe(200);
    const page = await json<InvoicePage>(response);
    expect(page).toMatchObject({ count: 1, bytes: JPEG.byteLength, next: null });
    expect(page.invoices).toHaveLength(1);
    const [invoice] = page.invoices;
    expect(invoice).toMatchObject({
      id,
      spentOn: today(),
      workerId: ROBIN_WORKER,
      category: 'parking',
      amountCents: 1250,
      worksiteLabel: 'Harbour Lane 12 (demo)',
      // Optional invoice fields (ADR 0037 amendment of 6 December 2026): none typed here.
      supplierName: null,
      invoiceNumber: null,
      hasFile: true,
      contentType: 'image/jpeg',
      sizeBytes: JPEG.byteLength,
      // The archive is off by default: nothing is kept longer.
      archiveUntil: null,
    });
    expect(invoice).not.toHaveProperty('objectKey');

    const image = await call(`/api/v1/expense-receipts/${id}/image`, { cookie: admin });
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await image.arrayBuffer()));
    const hex = [...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    expect(invoice?.sha256).toBe(hex);
  });

  it('shows the archive day once the company keeps its invoice archive in Flie', async () => {
    await env.DB.prepare(
      `INSERT INTO company_choices (id, invoice_archive, version, updated_at)
       VALUES (1, 1, 1, '2026-01-05T08:00:00Z')
       ON CONFLICT (id) DO UPDATE SET invoice_archive = 1`,
    ).run();
    await approvedReceipt(980);
    const page = await json<InvoicePage>(await invoices(admin, `from=${today()}&to=${today()}`));
    // Late on 31 December the rule already counts the next year (SENT_IN_YEAR_SHIFT_HOURS).
    expect(page.invoices[0]?.archiveUntil).toBe(
      invoiceArchiveUntil(today(), new Date().toISOString()),
    );
  });

  it('pages a long period by day and id, and audits each export once', async () => {
    const rows = Array.from({ length: 205 }, (_, index) => {
      const day = `2026-02-${String((index % 20) + 1).padStart(2, '0')}`;
      return env.DB.prepare(
        `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category,
           state, decided_by, decided_at, version, created_at, submitted_at)
         VALUES (?, ?, ?, ?, ?, 'fuel', 'approved', ?, '2026-03-01T08:00:00Z', 2,
           '2026-02-28T08:00:00Z', '2026-02-28T08:00:00Z')`,
      ).bind(crypto.randomUUID(), DEMO.employee, HARBOUR, day, 100 + index, DEMO.admin);
    });
    await env.DB.batch(rows);

    const first = await json<InvoicePage>(await invoices(admin, 'from=2026-02-01&to=2026-02-28'));
    expect(first.count).toBe(205);
    expect(first.invoices).toHaveLength(200);
    expect(first.next).not.toBeNull();
    const next = first.next ?? { afterDay: '', afterId: '' };
    const second = await json<InvoicePage>(
      await invoices(
        admin,
        `from=2026-02-01&to=2026-02-28&afterDay=${next.afterDay}&afterId=${next.afterId}`,
      ),
    );
    expect(second.invoices).toHaveLength(5);
    expect(second.next).toBeNull();
    const all = [...first.invoices, ...second.invoices];
    expect(new Set(all.map((invoice) => invoice.id)).size).toBe(205);
    const keys = all.map((invoice) => `${invoice.spentOn}/${invoice.id}`);
    expect(keys).toEqual([...keys].sort());
    // Rows without a file are listed as such, never with a file that is not there.
    expect(all.every((invoice) => !invoice.hasFile && invoice.contentType === null)).toBe(true);

    // One event for the export, with the period and count; the second page adds none.
    const events = await exportEvents();
    expect(events).toHaveLength(1);
    expect(events[0]?.actor).toBe(DEMO.admin);
    expect(events[0]?.resource).toBe('2026-02-01/2026-02-28');
    expect(JSON.parse(events[0]?.metadata ?? '{}')).toEqual({
      from: '2026-02-01',
      to: '2026-02-28',
      count: 205,
    });
  });

  it('refuses everyone but administrators, and records nothing for them', async () => {
    await approvedReceipt(1250);
    const query = `from=${today()}&to=${today()}`;
    expect((await invoices(sam, query)).status).toBe(403);
    expect((await invoices(robin, query)).status).toBe(403);
    expect((await invoices('', query)).status).toBe(401);
    // A customer's session is not a staff session.
    const customerId = crypto.randomUUID();
    const created = await call('/api/v1/customers', {
      method: 'POST',
      cookie: admin,
      body: {
        id: customerId,
        displayName: 'Morgan Verlaten (synthetic customer)',
        email: 'morgan.verlaten@example.invalid',
      },
    });
    expect(created.status).toBe(201);
    const customerSession = await call('/api/v1/dev/customer-sign-in', {
      method: 'POST',
      body: { customerId },
    });
    const customerCookie = (customerSession.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    expect((await invoices(customerCookie, query)).status).toBe(401);
    expect(await exportEvents()).toEqual([]);
  });

  it('checks the period and the cursor', async () => {
    const refused = [
      'from=2026-02-30&to=2026-03-01',
      'from=2026-03-02&to=2026-03-01',
      'from=2025-01-01&to=2026-03-01',
      'to=2026-03-01',
      'from=2026-02-01&to=2026-02-28&afterDay=2026-02-10',
      'from=2026-02-01&to=2026-02-28&afterDay=nope&afterId=6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01',
    ];
    for (const query of refused) expect((await invoices(admin, query)).status, query).toBe(422);
    expect(await exportEvents()).toEqual([]);
  });
});
