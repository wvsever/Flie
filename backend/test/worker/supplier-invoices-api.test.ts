import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC38, ADR 0080: invoices received from suppliers, by their main facts. Synthetic values only.
const PATH = '/api/v1/supplier-invoices';
interface Invoice {
  id: string;
  number: string;
  projectId: string | null;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const facts = (over: Record<string, unknown> = {}): Record<string, unknown> => ({
  id: crypto.randomUUID(),
  kind: 'invoice',
  companyNumber: '0876.543.270',
  supplierName: 'Roofing Example (synthetic)',
  number: 'SYNTH-2026-17',
  issuedOn: '2026-12-01',
  dueOn: '2026-12-31',
  netCents: 100_000,
  vatCents: 0,
  ...over,
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const reason = async (response: Response): Promise<unknown> =>
  (await json<{ reason?: string }>(response)).reason;
const list = async () =>
  json<{ invoices: Invoice[]; years: number }>(await call(PATH, { cookie: admin }));
const projectId = async (): Promise<string> => {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?1, 'Roof (demo)', ?1, ?1)",
  )
    .bind(id)
    .run();
  return id;
};

describe('supplier invoices', () => {
  it('records a document once, replays a repeat and audits no content', async () => {
    const body = facts();
    expect((await post(body)).status).toBe(201);
    expect((await post(body)).status).toBe(200);
    const reused = await post({ ...body, netCents: 1 });
    expect([reused.status, await reason(reused)]).toEqual([409, 'mutation-reused']);
    const twice = await post(facts({ number: 'synth-2026-17' }));
    expect([twice.status, await reason(twice)]).toEqual([409, 'already-recorded']);
    // A credit note, or another year's document with the same number, is another document.
    expect((await post(facts({ kind: 'credit-note' }))).status).toBe(201);
    expect((await post(facts({ issuedOn: '2025-12-01', dueOn: null }))).status).toBe(201);

    const { invoices, years } = await list();
    expect(years).toBe(7);
    expect(invoices).toHaveLength(3);
    expect(invoices.find((invoice) => invoice.id === body['id'])).toMatchObject({
      companyNumber: '0876543270',
      netCents: 100_000,
      projectId: null,
    });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'supplier-invoice.recorded'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(3);
    expect(audit.results.every((row) => /^\{"kind":"[a-z-]+"\}$/.test(row.metadata))).toBe(true);
  });

  it.each([
    ['companyNumber', { companyNumber: '0876543271' }],
    ['kind', { kind: 'reminder' }],
    ['supplierName', { supplierName: ' ' }],
    ['number', { number: 'x'.repeat(61) }],
    ['issuedOn', { issuedOn: '2026-02-30' }],
    ['dueOn', { dueOn: 'soon' }],
    ['netCents', { netCents: -1 }],
    ['vatCents', { vatCents: 1.5 }],
    ['projectId', { projectId: '0b7d2c4e-5f61-4a83-9b2c-3d4e5f60718a' }],
  ])('refuses a bad %s', async (field, over) => {
    const response = await post(facts(over));
    expect(response.status).toBe(422);
    expect(await json(response)).toMatchObject({ field });
  });

  it('is linked to a project and unlinked, and stays when the project goes', async () => {
    const body = facts();
    await post(body);
    const link = (project: string | null, id = String(body['id'])) =>
      call(`${PATH}/${id}/project`, { method: 'PUT', cookie: admin, body: { projectId: project } });
    const project = await projectId();
    expect((await link(project)).status).toBe(200);
    expect((await list()).invoices[0]?.projectId).toBe(project);
    // The first request again still answers with the document as it is now.
    expect((await post(body)).status).toBe(200);
    expect((await link('nowhere')).status).toBe(422);
    expect((await link(null, crypto.randomUUID())).status).toBe(404);
    await env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(project).run();
    expect((await list()).invoices[0]?.projectId).toBeNull();
    expect((await link(null)).status).toBe(200);
  });

  it('is removed once', async () => {
    const body = facts();
    await post(body);
    const remove = () => call(`${PATH}/${String(body['id'])}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect((await list()).invoices).toEqual([]);
  });

  it('is for administrators only, on every route', async () => {
    const body = facts();
    await post(body);
    const one = `${PATH}/${String(body['id'])}`;
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const) {
      expect((await call(PATH, { cookie })).status).toBe(status);
      expect((await call(PATH, { method: 'POST', cookie, body: facts() })).status).toBe(status);
      expect(
        (await call(`${one}/project`, { method: 'PUT', cookie, body: { projectId: null } })).status,
      ).toBe(status);
      expect((await call(one, { method: 'DELETE', cookie })).status).toBe(status);
    }
    expect((await list()).invoices).toHaveLength(1);
  });

  it('goes with its audit event after the years the company keeps payments', async () => {
    const year = new Date().getUTCFullYear();
    await post(facts({ number: 'OLD', issuedOn: `${String(year - 9)}-06-01`, dueOn: null }));
    await post(facts({ number: 'KEPT', issuedOn: `${String(year - 6)}-06-01`, dueOn: null }));
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect((await list()).invoices.map((invoice) => invoice.number)).toEqual(['KEPT']);
    const left = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'supplier-invoice'",
    ).first<{ n: number }>();
    expect(left?.n).toBe(1);
  });
});
