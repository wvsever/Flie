import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC10, ADR 0191: the estimate of a job against what was recorded for it. Synthetic amounts only.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = `/api/v1/projects/${PROJECT}/costs`;
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const NOW = '2026-06-01T08:00:00.000Z';
let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const read = async () => {
  const response = await call(PATH, { cookie: admin });
  expect(response.status, await response.clone().text()).toBe(200);
  return json(response);
};
const send = async (method: 'POST' | 'PUT', path: string, body: object, status: number) => {
  const response = await call(`/api/v1${path}`, { method, cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(status);
};

async function quotation(accept: boolean): Promise<void> {
  const [id, revisionId, taxCodeId] = [0, 1, 2].map(() => crypto.randomUUID());
  await send(
    'POST',
    '/quotations',
    { id, revisionId, projectId: PROJECT, title: 'Roof (synthetic)' },
    201,
  );
  await send(
    'POST',
    '/tax-codes',
    { id: taxCodeId, label: `Rate ${String(taxCodeId)}`.slice(0, 30), rateBasisPoints: 600 },
    201,
  );
  const line = { taxCodeId, unitPriceCents: 10_000 };
  await send(
    'PUT',
    `/quotation-revisions/${String(revisionId)}`,
    {
      version: 1,
      lines: [
        ['labour', 'hour', 8_500, 4_000],
        ['labour', 'day', 2_000, null],
        ['material', 'piece', 3_000, 1_500],
      ].map(([kind, unit, quantityThousandths, unitCostCents], index) => ({
        ...line,
        id: crypto.randomUUID(),
        description: `Line ${String(index)}`,
        kind,
        unit,
        quantityThousandths,
        unitCostCents,
      })),
    },
    200,
  );
  if (accept)
    await env.DB.prepare(
      `UPDATE quotation_revisions SET state = 'accepted', net_cents = 0, tax_cents = 0,
         gross_cents = 0, sent_at = ?1, decided_at = ?1 WHERE id = ?2`,
    )
      .bind(NOW, revisionId)
      .run();
}
const invoice = (kind: string, netCents: number, projectId: string | null) =>
  env.DB.prepare(
    `INSERT INTO supplier_invoices (id, kind, company_number, supplier_name, number, issued_on,
       net_cents, vat_cents, project_id, recorded_by, recorded_at)
     VALUES (?1, ?2, '0102030439', 'Supplier (synthetic)', ?1, '2026-05-04', ?3, 0, ?4, ?5, ?6)`,
  )
    .bind(crypto.randomUUID(), kind, netCents, projectId, DEMO.admin, NOW)
    .run();
const receipt = (state: 'approved' | 'submitted', cents: number) =>
  env.DB.prepare(
    `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category,
       state, decided_by, decided_at, created_at, submitted_at)
     VALUES (?1, ?2, ?3, '2026-05-04', ?4, 'small-material', ?5, ?6, ?7, ?8, ?8)`,
  )
    .bind(
      crypto.randomUUID(),
      DEMO.employee,
      HARBOUR,
      cents,
      state,
      state === 'approved' ? DEMO.admin : null,
      state === 'approved' ? NOW : null,
      NOW,
    )
    .run();

describe('GET /projects/{id}/costs', () => {
  it('sums the accepted estimate, linked invoices less credit notes and approved receipts', async () => {
    await quotation(false);
    expect(await read()).toMatchObject({
      estimated: [],
      invoices: { count: 0, netCents: 0 },
      receipts: { count: 0, amountCents: 0 },
      ordersWithoutInvoice: 0,
    });

    await quotation(true);
    await invoice('invoice', 50_000, PROJECT);
    await invoice('credit-note', 8_000, PROJECT);
    await invoice('invoice', 99_000, null);
    await receipt('approved', 1_250);
    await receipt('submitted', 7_000);
    await env.DB.prepare(
      `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256,
         state, ordered_by, created_at) VALUES (?, ?, 'Supplier (synthetic)', '2026-05-04', ?, 'ordered', ?, ?)`,
    )
      .bind(crypto.randomUUID(), HARBOUR, 'a'.repeat(64), DEMO.admin, NOW)
      .run();

    const page = await read();
    expect(page).toMatchObject({
      invoices: { count: 2, netCents: 42_000 },
      receipts: { count: 1, amountCents: 1_250 },
      ordersWithoutInvoice: 1,
    });
    const estimated = page['estimated'] as { kind: string }[];
    expect(estimated).toHaveLength(2);
    expect(estimated.find(({ kind }) => kind === 'labour')).toEqual({
      kind: 'labour',
      lines: 2,
      withoutCost: 1,
      costCents: 34_000,
      hoursThousandths: 8_500,
    });
    expect(estimated.find(({ kind }) => kind === 'material')).toMatchObject({ costCents: 4_500 });
  });

  it('counts the days a hired machine stood at the project, apart from the other sums', async () => {
    const day = (back: number) =>
      localDateIn(new Date(Date.now() - back * 86_400_000), 'Europe/Brussels');
    const digger = {
      kind: 'machine',
      name: 'Mini digger (synthetic)',
      ownership: 'hired',
      owner: 'Example Hire (synthetic)',
      conformity: 'unknown',
      hiredOn: day(9),
      dayCostCents: 14_500,
    };
    const id = crypto.randomUUID();
    await send('POST', '/tools', { id, ...digger, worksiteId: HARBOUR }, 201);
    // The company's own tool and one that is nowhere cost no hire here.
    const own = { ...digger, ownership: 'own', owner: null, hiredOn: null, dayCostCents: null };
    await send('POST', '/tools', { id: crypto.randomUUID(), ...own, worksiteId: HARBOUR }, 201);
    await send('POST', '/tools', { id: crypto.randomUUID(), ...digger, name: 'Elsewhere' }, 201);

    const line = {
      id,
      name: digger.name,
      identifier: null,
      owner: digger.owner,
      dayCostCents: 14_500,
    };
    const inList = async () => {
      const response = await call('/api/v1/project-costs', { cookie: admin });
      const { projects } = (await json(response)) as unknown as {
        projects: { projectId: string }[];
      };
      return projects.map(({ projectId, ...row }) => ({ ...row, own: projectId === PROJECT }));
    };
    const none = { hiredMachines: 0, hiredWithoutCost: 0, hiredCents: 0 };
    const listed = await inList();
    expect(listed.find(({ own }) => own)).toMatchObject({
      recordedCents: 0,
      hiredMachines: 1,
      hiredWithoutCost: 0,
      hiredCents: 145_000,
    });
    for (const other of listed.filter(({ own }) => !own)) expect(other).toMatchObject(none);
    expect(await read()).toMatchObject({
      invoices: { count: 0, netCents: 0 },
      hired: [{ ...line, days: 10, stillHere: true }],
    });

    // It left the site three days ago: that day counts for where it went.
    await send('PUT', `/tools/${id}`, { ...digger, version: 1, placedOn: day(3) }, 200);
    expect((await read())['hired']).toEqual([{ ...line, days: 6, stillHere: false }]);
    expect((await inList()).find(({ own }) => own)).toMatchObject({ hiredCents: 87_000 });

    // Without a cost per day the machine is counted, and its cost stays unknown.
    await send('PUT', `/tools/${id}`, { ...digger, dayCostCents: null, version: 2 }, 200);
    expect((await inList()).find(({ own }) => own)).toMatchObject({
      hiredMachines: 1,
      hiredWithoutCost: 1,
      hiredCents: 0,
    });
  });

  it('is for administrators only', async () => {
    expect((await call(PATH)).status).toBe(401);
    expect((await call(PATH, { cookie: await signIn(DEMO.supervisor) })).status).toBe(403);
    const unknown = `/api/v1/projects/${crypto.randomUUID()}/costs`;
    expect((await call(unknown, { cookie: admin })).status).toBe(404);
  });
});

describe('GET /project-costs', () => {
  const issued = (kind: 'invoice' | 'credit-note', credits: string | null, cents: number) => {
    const id = crypto.randomUUID();
    return env.DB.prepare(
      `INSERT INTO invoices (id, kind, project_id, credits_invoice_id, bill_to_name, state,
         number_year, number_sequence, number, issued_on, net_cents, tax_cents, gross_cents,
         created_by, created_at, updated_at)
       VALUES (?1, ?2, ?3, ?4, 'Customer (synthetic)', 'issued', 2026, 900, ?1, '2026-05-04', ?5, 0,
         ?5, ?6, ?7, ?7)`,
    )
      .bind(id, kind, PROJECT, credits, cents, DEMO.admin, NOW)
      .run()
      .then(() => id);
  };
  const list = async () => {
    const response = await call('/api/v1/project-costs', { cookie: admin });
    expect(response.status, await response.clone().text()).toBe(200);
    const page = (await json(response)) as unknown as {
      projects: { projectId: string }[];
      unlinkedInvoices: number;
    };
    return { ...page, own: page.projects.find(({ projectId }) => projectId === PROJECT) };
  };

  it('puts price, invoiced, estimate and recorded cost of each active project together', async () => {
    const before = await list();
    expect(before.own).toMatchObject({
      quotedCents: 0,
      invoicedCents: 0,
      estimatedCents: null,
      withoutCost: 0,
      recordedCents: 0,
    });

    await quotation(true);
    await env.DB.prepare(
      `UPDATE quotation_revisions SET net_cents = 135000, gross_cents = 135000
       WHERE state = 'accepted'`,
    ).run();
    // A quotation nobody accepted counts for nothing.
    await quotation(false);
    const own = await issued('invoice', null, 60_000);
    await issued('credit-note', own, -10_000);
    await invoice('invoice', 50_000, PROJECT);
    await invoice('credit-note', 8_000, PROJECT);
    await invoice('invoice', 99_000, null);
    await receipt('approved', 1_250);
    await receipt('submitted', 7_000);

    const after = await list();
    // The labour lines stay out of the estimate, and so does their missing cost.
    expect(after.own).toMatchObject({
      quotedCents: 135_000,
      invoicedCents: 50_000,
      estimatedCents: 4_500,
      withoutCost: 0,
      recordedCents: 43_250,
    });
    expect(after.unlinkedInvoices).toBe(before.unlinkedInvoices + 1);

    await env.DB.prepare(`UPDATE projects SET state = 'archived' WHERE id = ?`).bind(PROJECT).run();
    expect((await list()).own).toBeUndefined();
  });

  it('is for administrators only', async () => {
    expect((await call('/api/v1/project-costs')).status).toBe(401);
    const supervisor = await signIn(DEMO.supervisor);
    expect((await call('/api/v1/project-costs', { cookie: supervisor })).status).toBe(403);
  });
});
