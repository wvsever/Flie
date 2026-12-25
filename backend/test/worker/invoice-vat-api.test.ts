import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC10, ADR 0165: the VAT treatment confirmed per invoice line, and long statements on a tax code.
// BC17, ADR 0166: product facts of a quotation line offered on the premium sheet.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const LONG = 'Statement (synthetic) '.repeat(60).trim();

interface Line {
  id: string;
  taxCodeId: string;
  taxLabel: string;
  taxRateBasisPoints: number;
  taxNote: string | null;
  vat: { treatment: string; rulesVersion: number; confirmedAt: string } | null;
}
interface Detail {
  invoice: { version: number; state: string; taxCents: number | null };
  lines: Line[];
  vatBefore: { number: string; issuedOn: string; treatments: string[] } | null;
}

let admin = '';
let invoice = '';
let lines: [string, string] = ['', ''];
let normal = '';
let reduced = '';
let shifted = '';

const send = (method: string, path: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, body });
const detail = async (id = invoice) =>
  json<Detail>(await call(`/api/v1/invoices/${id}`, { cookie: admin }));
const reason = async (response: Response) =>
  (await json<{ reason?: string }>(response)).reason ?? null;
const confirm = (body: Record<string, unknown>, cookie = admin, id = invoice) =>
  send('PUT', `/invoices/${id}/vat`, { rulesVersion: 1, ...body }, cookie);
const choice = (lineId: string, treatment: string, taxCodeId: string) => ({
  lineId,
  treatment,
  taxCodeId,
});
const count = async (table: string) =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n;

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  [normal, reduced, shifted, invoice] = [0, 0, 0, 0].map(() => crypto.randomUUID()) as [
    string,
    string,
    string,
    string,
  ];
  lines = [crypto.randomUUID(), crypto.randomUUID()];
  for (const [id, label, rateBasisPoints, invoiceNote] of [
    [normal, 'Normal (synthetic)', 2100, null],
    [reduced, 'Reduced (synthetic)', 600, LONG],
    [shifted, 'Shifted (synthetic)', 0, null],
  ])
    expect(
      (await send('POST', '/tax-codes', { id, label, rateBasisPoints, invoiceNote })).status,
    ).toBe(201);
  await send('PUT', '/invoice-settings', {
    version: null,
    sellerName: 'Example Builders',
    sellerAddress: '1 Example Street',
  });
  await send('POST', '/invoices', {
    id: invoice,
    projectId: PROJECT,
    billToName: 'Example Client (synthetic)',
  });
  for (const [index, id] of lines.entries())
    expect(
      (
        await send('POST', `/invoices/${invoice}/lines`, {
          id,
          version: index + 1,
          kind: 'other',
          description: `Line ${String(index + 1)}`,
          quantityThousandths: 1000,
          unit: 'lump-sum',
          unitPriceCents: 10_000,
          taxCodeId: normal,
        })
      ).status,
    ).toBe(201);
});

describe('VAT treatment per invoice line', () => {
  it('sets the tax code and keeps what was confirmed, once, without a customer fact', async () => {
    const body = {
      version: 3,
      lines: [choice(lines[0], 'renovation', reduced), choice(lines[1], 'normal', normal)],
    };
    const response = await confirm(body);
    expect(response.status, await response.clone().text()).toBe(200);
    const after = await detail();
    expect(after.invoice.version).toBe(4);
    expect(after.lines).toMatchObject([
      {
        taxCodeId: reduced,
        taxRateBasisPoints: 600,
        taxNote: LONG,
        vat: { treatment: 'renovation' },
      },
      { taxCodeId: normal, taxRateBasisPoints: 2100, taxNote: null, vat: { treatment: 'normal' } },
    ]);
    // The same request again changes nothing.
    expect((await confirm(body)).status).toBe(200);
    expect((await detail()).invoice.version).toBe(4);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'invoice.vat-confirmed'",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { version: 4, lines: 2 },
    ]);

    const issued = await send('POST', `/invoices/${invoice}/issue`, { version: 4 });
    expect(issued.status, await issued.clone().text()).toBe(200);
    expect((await detail()).invoice.taxCents).toBe(600 + 2100);
    expect(
      await reason(await confirm({ version: 5, lines: [choice(lines[0], 'normal', normal)] })),
    ).toBe('issued');

    // A credit line reads the treatment of the line it corrects, and takes no other.
    const credit = crypto.randomUUID();
    const creditLine = crypto.randomUUID();
    await send('POST', '/invoices', { id: credit, kind: 'credit-note', creditsInvoiceId: invoice });
    await send('POST', `/invoices/${credit}/lines`, {
      id: creditLine,
      version: 1,
      kind: 'credit',
      creditsLineId: lines[0],
    });
    expect((await detail(credit)).lines[0]).toMatchObject({
      taxRateBasisPoints: 600,
      vat: { treatment: 'renovation' },
    });
    const refused = await confirm(
      { version: 2, lines: [choice(creditLine, 'normal', normal)] },
      admin,
      credit,
    );
    expect(refused.status).toBe(422);
  });

  it('refuses a stale version, a rate under reverse charge and a line of another invoice', async () => {
    const one = [choice(lines[0], 'reverse-charge', shifted)];
    expect(await reason(await confirm({ version: 2, lines: one }))).toBe('stale-version');
    for (const [bad, status] of [
      [[choice(lines[0], 'reverse-charge', reduced)], 422],
      [[choice(lines[0], 'other', reduced)], 422],
      [[choice(lines[0], 'normal', normal), choice(lines[0], 'normal', normal)], 422],
      [[], 422],
      [[choice(UNKNOWN, 'normal', normal)], 404],
      [[choice(lines[0], 'normal', UNKNOWN)], 404],
    ] as const)
      expect((await confirm({ version: 3, lines: bad })).status, JSON.stringify(bad)).toBe(status);
    await send('PATCH', `/tax-codes/${reduced}`, { version: 1, active: false });
    expect(
      await reason(await confirm({ version: 3, lines: [choice(lines[0], 'renovation', reduced)] })),
    ).toBe('tax-code-inactive');
    expect(await count('invoice_line_vat')).toBe(0);
    expect((await detail()).invoice.version).toBe(3);
    expect((await confirm({ version: 3, lines: one })).status).toBe(200);
  });

  it('takes the treatments of buildings with a rate of their own (ADR 0174)', async () => {
    let version = 3;
    for (const treatment of [
      'education',
      'social-housing',
      'adapted-home',
      'disability-housing',
      'public-housing',
      'social-letting',
    ]) {
      const response = await confirm({ version, lines: [choice(lines[0], treatment, reduced)] });
      expect(response.status, await response.clone().text()).toBe(200);
      const after = await detail();
      expect(after.lines[0]?.vat?.treatment).toBe(treatment);
      version = after.invoice.version;
    }
  });

  it('shows a next draft to the same customer what the last invoice confirmed', async () => {
    const next = crypto.randomUUID();
    const other = crypto.randomUUID();
    for (const [id, billToName] of [
      [next, ' example client (SYNTHETIC) '],
      [other, 'Another Client (synthetic)'],
    ])
      expect((await send('POST', '/invoices', { id, projectId: PROJECT, billToName })).status).toBe(
        201,
      );
    await confirm({
      version: 3,
      lines: [choice(lines[0], 'renovation', reduced), choice(lines[1], 'normal', normal)],
    });
    // A draft can still change, so it proves nothing yet.
    expect((await detail(next)).vatBefore).toBeNull();
    expect((await send('POST', `/invoices/${invoice}/issue`, { version: 4 })).status).toBe(200);
    expect((await detail(next)).vatBefore).toEqual({
      number: expect.any(String) as string,
      issuedOn: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) as string,
      treatments: ['normal', 'renovation'],
    });
    expect((await detail(other)).vatBefore).toBeNull();
    expect((await detail()).vatBefore).toBeNull();
  });

  it('is for administrators, and goes with its line and its draft', async () => {
    const body = {
      version: 3,
      lines: lines.map((id) => choice(id, 'normal', normal)),
    };
    for (const who of [DEMO.supervisor, DEMO.employee])
      expect((await confirm(body, await signIn(who))).status).toBe(404);
    expect((await call(`/api/v1/invoices/${invoice}/vat`, { method: 'PUT', body })).status).toBe(
      401,
    );
    expect((await confirm(body)).status).toBe(200);
    // A removal at an old version touches nothing.
    await send('POST', `/invoices/${invoice}/lines/${lines[0]}/remove`, { version: 3 });
    expect(await count('invoice_line_vat')).toBe(2);
    const removed = await send('POST', `/invoices/${invoice}/lines/${lines[0]}/remove`, {
      version: 4,
    });
    expect(removed.status, await removed.clone().text()).toBe(200);
    expect(await count('invoice_line_vat')).toBe(1);
    expect((await send('POST', `/invoices/${invoice}/discard`, { version: 5 })).status).toBe(200);
    expect(await count('invoice_line_vat')).toBe(0);
  });
});

describe('long tax-code statements', () => {
  it('keeps up to 2,000 characters and moves between the two columns', async () => {
    const stored = async () =>
      (
        await json<{ taxCodes: { id: string; invoiceNote: string | null }[] }>(
          await call('/api/v1/tax-codes', { cookie: admin }),
        )
      ).taxCodes.find((code) => code.id === reduced)?.invoiceNote;
    const patch = (version: number, invoiceNote: string | null) =>
      send('PATCH', `/tax-codes/${reduced}`, { version, invoiceNote });
    expect(LONG.length).toBeGreaterThan(300);
    expect(await stored()).toBe(LONG);
    expect((await patch(1, 'x'.repeat(2001))).status).toBe(422);
    expect((await patch(1, 'Short')).status).toBe(200);
    expect(await stored()).toBe('Short');
    expect((await patch(2, 'x'.repeat(2000))).status).toBe(200);
    expect(await stored()).toHaveLength(2000);
    expect((await patch(3, null)).status).toBe(200);
    expect(await stored()).toBeNull();
  });
});

describe('premium facts on a quotation line', () => {
  it('stay with the line through an amendment and reach the premium sheet of the invoice', async () => {
    const quotation = crypto.randomUUID();
    const revision = crypto.randomUUID();
    const lineId = crypto.randomUUID();
    await send('POST', '/quotations', {
      id: quotation,
      revisionId: revision,
      projectId: PROJECT,
      title: 'Roof (synthetic)',
    });
    const line = {
      id: lineId,
      kind: 'material',
      description: 'Roof insulation',
      quantityThousandths: 80_000,
      unit: 'square-metre',
      unitPriceCents: 5000,
      taxCodeId: reduced,
    };
    const save = (version: number, over: Record<string, unknown>) =>
      send('PUT', `/quotation-revisions/${revision}`, { version, lines: [{ ...line, ...over }] });
    const premium = { kind: 'roof-insulation', values: { brand: 'Example', rd: '4.5' } };
    for (const values of [
      { certificateNumber: 'X1' },
      { materialCost: '10' },
      { rd: 'four' },
      { unknown: '1' },
    ])
      expect((await save(1, { premium: { ...premium, values } })).status).toBe(422);
    const saved = await save(1, { premium });
    expect(saved.status, await saved.clone().text()).toBe(200);
    // An older page leaves the field out, which keeps the facts.
    expect(await json(await save(2, {}))).toMatchObject({ lines: [{ premium }] });
    for (const [version, state] of [
      [3, 'in-review'],
      [4, 'accepted'],
    ] as const)
      await send('PUT', `/quotation-revisions/${revision}/state`, { version, state });
    const amended = await send('POST', `/quotations/${quotation}/revisions`, {
      id: crypto.randomUUID(),
      basedOnId: revision,
    });
    expect(await json(amended)).toMatchObject({ revision: { lines: [{ premium }] } });

    const billed = crypto.randomUUID();
    const added = await send('POST', `/invoices/${invoice}/lines`, {
      id: billed,
      version: 3,
      kind: 'fixed',
      quotationLineId: lineId,
      quotationRevision: 1,
      quantityThousandths: 40_000,
      taxCodeId: reduced,
    });
    expect(added.status, await added.clone().text()).toBe(201);
    const sheet = await json<{ sources: { quoted: unknown }; sheet: { lines: unknown } }>(
      await call(`/api/v1/invoices/${invoice}/premium-sheet`, { cookie: admin }),
    );
    expect(sheet.sources.quoted).toEqual({ [billed]: premium });
    expect(sheet.sheet.lines).toEqual({});
  });
});
