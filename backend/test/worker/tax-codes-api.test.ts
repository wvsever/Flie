import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';
import oneListMigration from '../../../database/migrations/0101_one_tax_code_list.sql?raw';

// ADR 0067 and ADR 0068, amendments of 23 December 2026: quotations and invoices choose from one
// list of the company's own tax codes. Synthetic codes only; Flie ships none.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const AT = '2026-12-01T08:00:00.000Z';

interface Code {
  id: string;
  label: string;
  rateBasisPoints: number;
  invoiceNote: string | null;
  active: boolean;
  version: number;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response.clone())).reason;
const list = async (): Promise<Code[]> =>
  (await json<{ taxCodes: Code[] }>(await call('/api/v1/tax-codes', { cookie: admin }))).taxCodes;
const post = (body: Record<string, unknown>, cookie = admin) =>
  call('/api/v1/tax-codes', { method: 'POST', cookie, body });
const patch = (id: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1/tax-codes/${id}`, { method: 'PATCH', cookie, body });

const quotationCode = (id: string, label: string, rate: number, state = 'active', at = AT) =>
  env.DB.prepare('INSERT INTO quotation_tax_codes VALUES (?, ?, ?, ?, 1, ?, ?)').bind(
    id,
    label,
    rate,
    state,
    at,
    at,
  );
const invoiceCode = (id: string, label: string, rate: number, active = 1, at = AT) =>
  env.DB.prepare(
    `INSERT INTO invoice_tax_codes (id, label, rate_basis_points, invoice_note, active, version, created_at, updated_at)
     VALUES (?, ?, ?, 'Statement (synthetic)', ?, 1, ?, ?)`,
  ).bind(id, label, rate, active, at, at);

describe('tax codes', () => {
  it('starts empty and serves quotations and invoices from one list', async () => {
    expect(await list()).toEqual([]);
    const id = crypto.randomUUID();
    const body = { id, label: 'Own rate', rateBasisPoints: 2100, invoiceNote: 'As typed' };
    expect((await post(body)).status).toBe(201);
    // The same request again returns it; the id with another statement is refused.
    expect((await post(body)).status).toBe(200);
    expect(await reason(await post({ ...body, invoiceNote: null }))).toBe('mutation-reused');
    const overview = await json<{ taxCodes: Code[] }>(
      await call('/api/v1/invoices', { cookie: admin }),
    );
    expect(await list()).toEqual([
      expect.objectContaining({ id, label: 'Own rate', invoiceNote: 'As typed', active: true }),
    ]);
    expect(overview.taxCodes).toEqual(await list());
    // The separate invoice list is gone.
    expect(
      (await call('/api/v1/invoice-tax-codes', { method: 'POST', cookie: admin, body })).status,
    ).toBe(404);
  });

  it('never changes a label or rate, and changes the state and statement at the version read', async () => {
    const id = crypto.randomUUID();
    await post({ id, label: 'Own rate', rateBasisPoints: 2100 });
    expect((await patch(id, { version: 1, rateBasisPoints: 600 })).status).toBe(422);
    expect((await patch(id, { version: 1, label: 'Other' })).status).toBe(422);
    expect((await patch(id, { active: false })).status).toBe(422);
    expect(await reason(await patch(id, { version: 1, active: true }))).toBe('no-change');
    const off = { version: 1, active: false, invoiceNote: 'Later statement' };
    expect((await patch(id, off)).status).toBe(200);
    // A retry gets the stored code; another change at the old version is stale.
    expect(await json<Code>(await patch(id, off))).toMatchObject({ version: 2, active: false });
    expect(await reason(await patch(id, { version: 1, active: true }))).toBe('stale-version');
    // Both tables agree, so the previous release reads the same after a rollback.
    const old = await env.DB.prepare(
      'SELECT label, state, version FROM quotation_tax_codes WHERE id = ?',
    )
      .bind(id)
      .first();
    expect(old).toEqual({ label: 'Own rate', state: 'archived', version: 2 });
  });

  it('refuses supervisors, workers and the signed-out', async () => {
    const id = crypto.randomUUID();
    await post({ id, label: 'Own rate', rateBasisPoints: 2100 });
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call('/api/v1/tax-codes', { cookie })).status).toBe(403);
      const fresh = { id: crypto.randomUUID(), label: 'x', rateBasisPoints: 0 };
      expect((await post(fresh, cookie)).status).toBe(403);
      expect((await patch(id, { version: 1, active: false }, cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/tax-codes')).status).toBe(401);
    expect(await list()).toEqual([expect.objectContaining({ id, active: true, version: 1 })]);
  });

  it('takes codes the previous release wrote to one of the two tables', async () => {
    const quoted = crypto.randomUUID();
    const billed = crypto.randomUUID();
    await env.DB.batch([
      quotationCode(quoted, 'From quotations', 600),
      invoiceCode(billed, 'From invoices', 2100),
    ]);
    expect((await list()).map((code) => code.id).sort()).toEqual([quoted, billed].sort());
    // A quotation line may name the code only the invoice list had.
    const revisionId = crypto.randomUUID();
    await call('/api/v1/quotations', {
      method: 'POST',
      cookie: admin,
      body: { id: crypto.randomUUID(), revisionId, projectId: PROJECT, title: 'Synthetic' },
    });
    const saved = await call(`/api/v1/quotation-revisions/${revisionId}`, {
      method: 'PUT',
      cookie: admin,
      body: {
        version: 1,
        lines: [
          {
            id: crypto.randomUUID(),
            kind: 'labour',
            description: 'Tiler',
            quantityThousandths: 1000,
            unit: 'hour',
            unitPriceCents: 4500,
            taxCodeId: billed,
          },
        ],
      },
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    // And a code only the quotation list had can be switched off.
    expect((await patch(quoted, { version: 1, active: false })).status).toBe(200);
    expect((await list()).find((code) => code.id === quoted)?.active).toBe(false);
  });

  it('merges the two lists: equal codes become one, the others are kept (migration 0101)', async () => {
    const id = (): string => crypto.randomUUID();
    const [equal, first, second] = [id(), id(), id()];
    const [renovation, archived, activeTwin, billedOnly] = [id(), id(), id(), id()];
    const quotation = id();
    const revision = id();
    const [lineA, lineB] = [id(), id()];
    const line = (lineId: string, position: number, code: string, label: string, rate: number) =>
      env.DB.prepare(
        `INSERT INTO quotation_lines (id, revision_id, position, kind, description, quantity_thousandths,
           unit, unit_price_cents, tax_code_id, tax_label, tax_rate_basis_points, net_cents)
         VALUES (?, ?, ?, 'labour', 'Tiler', 1000, 'hour', 4500, ?, ?, ?, 4500)`,
      ).bind(lineId, revision, position, code, label, rate);
    await env.DB.batch([
      // Two invoice codes read the same as the quotation's: the older one stays its reference.
      invoiceCode(second, '21%', 2100, 1, '2026-12-05T08:00:00.000Z'),
      invoiceCode(first, '21%', 2100, 1, '2026-12-02T08:00:00.000Z'),
      invoiceCode(billedOnly, 'Exempt', 0),
      invoiceCode(activeTwin, 'Old', 1200, 1),
      quotationCode(equal, '21%', 2100),
      quotationCode(renovation, '6% renovation', 600),
      // Same label and rate, but switched off: not the same choice, so it is kept.
      quotationCode(archived, 'Old', 1200, 'archived'),
      env.DB.prepare('INSERT INTO quotations VALUES (?, ?, ?, ?)').bind(
        quotation,
        PROJECT,
        DEMO.admin,
        AT,
      ),
      env.DB.prepare(
        `INSERT INTO quotation_revisions (id, quotation_id, number, title, state, net_cents, tax_cents,
           gross_cents, version, created_by, created_at, updated_at, sent_at, decided_at)
         VALUES (?, ?, 1, 'Synthetic', 'accepted', 9000, 1215, 10215, 4, ?, ?, ?, ?, ?)`,
      ).bind(revision, quotation, DEMO.admin, AT, AT, AT, AT),
      line(lineA, 1, equal, '21%', 2100),
      line(lineB, 2, renovation, '6% renovation', 600),
    ]);
    const frozen = () =>
      env.DB.prepare(
        `SELECT id, description, quantity_thousandths, unit_price_cents, tax_label, tax_rate_basis_points, net_cents
         FROM quotation_lines ORDER BY position`,
      ).all();
    const before = (await frozen()).results;
    const statements = oneListMigration
      .replace(/^--.*$/gm, '')
      .split(';')
      .filter((sql) => sql.trim() !== '');
    expect(statements).toHaveLength(4);
    await env.DB.batch(statements.map((sql) => env.DB.prepare(sql)));

    const ids = [first, second, billedOnly, activeTwin, renovation, archived].sort();
    for (const table of ['invoice_tax_codes', 'quotation_tax_codes']) {
      const rows = await env.DB.prepare(`SELECT id FROM ${table}`).all<{ id: string }>();
      expect(rows.results.map((row) => row.id).sort(), table).toEqual(ids);
    }
    const named = await env.DB.prepare(
      'SELECT tax_code_id FROM quotation_lines ORDER BY position',
    ).all<{ tax_code_id: string }>();
    expect(named.results.map((row) => row.tax_code_id)).toEqual([first, renovation]);
    expect((await frozen()).results).toEqual(before);
    const codes = await list();
    expect(codes.find((code) => code.id === archived)).toMatchObject({ active: false });
    expect(codes.find((code) => code.id === first)?.invoiceNote).toBe('Statement (synthetic)');
  });
});
