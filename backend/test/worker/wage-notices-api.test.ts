import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC46, ADR 0098: the social inspection's notices about unpaid wages. Synthetic data only.
const LIST = '/api/v1/wage-notices';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

let admin = '';
const put = (path: string, body: unknown, cookie = admin) =>
  call(path, { method: 'PUT', cookie, body });
const facts = (over: Record<string, unknown> = {}) => ({
  version: 0,
  companyName: 'Sub of a sub (synthetic)',
  companyNumber: '0876543270',
  receivedOn: '2026-01-05',
  liabilityFrom: null,
  liabilityUntil: null,
  reference: null,
  postedOn: null,
  ...over,
});
const list = async () =>
  json<{
    notices: Record<string, unknown>[];
    companies: Record<string, unknown>[];
    employers: { id: string; name: string }[];
  }>(await call(LIST, { cookie: admin }));
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field ?? null, reason];
};

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('notices about unpaid wages', () => {
  it('records a notice once, changes it over the version read, and removes it', async () => {
    const id = crypto.randomUUID();
    const path = `${LIST}/${id}`;
    expect((await put(path, facts({ companyNumber: '0876.543.270' }))).status).toBe(200);
    expect((await put(path, facts())).status).toBe(200);
    expect((await list()).notices).toEqual([{ ...facts({ version: 1 }), id }]);
    expect(await refusal(await put(path, facts({ reference: 'X' })))).toEqual([
      409,
      null,
      'stale-version',
    ]);
    const change = facts({ version: 1, postedOn: '2026-01-06', liabilityUntil: '2026-06-30' });
    expect((await put(path, change)).status).toBe(200);
    expect((await list()).notices).toMatchObject([{ version: 2, postedOn: '2026-01-06' }]);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(404);
    // A save that arrives after the removal does not bring it back.
    expect((await put(path, { ...change, version: 2 })).status).toBe(409);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'wage-notice' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map(({ action }) => action)).toEqual([
      'wage-notice.saved',
      'wage-notice.saved',
      'wage-notice.removed',
    ]);
    expect(JSON.stringify(audit.results)).not.toContain('Sub of a sub');
  });

  it('refuses a missing name, a wrong number and days that cannot be', async () => {
    const tried = async (over: Record<string, unknown>) =>
      refusal(await put(`${LIST}/${crypto.randomUUID()}`, facts(over)));
    expect(await tried({ companyName: ' ' })).toEqual([422, 'companyName', 'required']);
    expect(await tried({ companyNumber: '0876543271' })).toEqual([
      422,
      'companyNumber',
      'company-number',
    ]);
    expect(await tried({ receivedOn: '2999-01-01' })).toEqual([422, 'receivedOn', 'future']);
    expect(await tried({ postedOn: '2026-01-04' })).toEqual([422, 'postedOn', 'order']);
    expect(await tried({ liabilityFrom: '2026-02-01', liabilityUntil: '2026-01-31' })).toEqual([
      422,
      'liabilityUntil',
      'order',
    ]);
    expect(await tried({ liabilityFrom: '2026-02-30' })).toEqual([422, 'liabilityFrom', 'date']);
    expect(await tried({ reference: 'x'.repeat(41) })).toEqual([422, 'reference', 'length']);
  });

  it('is for administrators only', async () => {
    const id = crypto.randomUUID();
    for (const person of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(person);
      expect((await call(LIST, { cookie })).status).toBe(403);
      expect((await put(`${LIST}/${id}`, facts(), cookie)).status).toBe(403);
      expect((await call(`${LIST}/${id}`, { method: 'DELETE', cookie })).status).toBe(403);
      expect((await call(`${LIST}/hours?employerId=${id}&month=2026-06`, { cookie })).status).toBe(
        403,
      );
    }
    expect((await call(LIST)).status).toBe(401);
  });

  it('says which companies in a chain the own company hired itself', async () => {
    const party = async (body: Record<string, unknown>) =>
      (
        await json<{ party: { id: string } }>(
          await call(`/api/v1/projects/${PROJECT}/chain`, {
            method: 'POST',
            cookie: admin,
            body: { id: crypto.randomUUID(), ...body },
          }),
        )
      ).party.id;
    const client = await party({ role: 'client', name: 'Client (synthetic)' });
    const own = await party({
      role: 'main-contractor',
      parentId: client,
      name: 'Flie Demo',
      ownCompany: true,
    });
    const first = await party({ role: 'subcontractor', parentId: own, name: 'First' });
    await party({
      role: 'subcontractor',
      parentId: first,
      name: 'Second',
      companyNumber: '0876543270',
    });
    expect((await list()).companies).toMatchObject([
      { name: 'First', companyNumber: null, projectId: PROJECT, direct: true },
      { name: 'Second', companyNumber: '0876543270', projectId: PROJECT, direct: false },
    ]);
  });

  it('adds up what an employer’s workers recorded, only on the days it engaged them', async () => {
    const employer = (await list()).employers[0]?.id ?? '';
    const engaged = await env.DB.prepare(
      'SELECT worker_id FROM engagements WHERE employer_id = ? LIMIT 1',
    )
      .bind(employer)
      .first<{ worker_id: string }>();
    const worker = engaged?.worker_id ?? '';
    await env.DB.prepare(
      "UPDATE engagements SET starts_on = '2026-06-02', ends_on = NULL WHERE worker_id = ? AND employer_id = ?",
    )
      .bind(worker, employer)
      .run();
    let sequence = 0;
    const event = (type: string, at: string, site: string | null) =>
      env.DB.prepare(
        'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      ).bind(crypto.randomUUID(), worker, ++sequence, type, at, at, site, DEMO.admin);
    await env.DB.batch(
      ['2026-06-01', '2026-06-02', '2026-06-30', '2026-07-01'].flatMap((day) => [
        event('start', `${day}T06:00:00.000Z`, HARBOUR),
        event('stop', `${day}T08:30:00.000Z`, null),
      ]),
    );
    const hours = async (month: string) =>
      (
        await json<{ hours: Record<string, unknown>[] }>(
          await call(`${LIST}/hours?employerId=${employer}&month=${month}`, { cookie: admin }),
        )
      ).hours;
    expect(await hours('2026-06')).toMatchObject([{ workerId: worker, minutes: 300 }]);
    expect((await hours('2026-06'))[0]?.['siteLabel']).toEqual(expect.any(String));
    expect(await hours('2026-05')).toEqual([]);
    expect(
      (await call(`${LIST}/hours?employerId=${employer}&month=2026-13`, { cookie: admin })).status,
    ).toBe(422);
  });
});
