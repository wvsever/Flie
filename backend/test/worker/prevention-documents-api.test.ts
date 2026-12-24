import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC37, ADR 0084: references to the company's prevention documents, for administrators.
const PATH = '/api/v1/prevention-documents';
const plan = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'global-plan',
  reference: 'SYNTH-GPP',
  organisation: null,
  startsOn: '2024-01-01',
  endsOn: '2028-12-31',
  ...over,
});
const service = {
  kind: 'external-service',
  organisation: ' Prevention  service (synthetic) ',
  endsOn: null,
};

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async () =>
  (await json<{ documents: unknown[] }>(await call(PATH, { cookie: admin }))).documents;

describe('prevention documents', () => {
  it('records plans and the external service, replays a repeat and removes', async () => {
    const one = plan();
    const other = plan(service);
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect((await post({ ...one, reference: 'OTHER' })).status).toBe(409);
    expect((await post(other)).status).toBe(201);
    const taken = await post(plan());
    expect([taken.status, (await json<{ reason: string }>(taken)).reason]).toEqual([
      409,
      'start-taken',
    ]);
    expect(await list()).toEqual([
      { ...other, organisation: 'Prevention service (synthetic)' },
      one,
    ]);
    const remove = () => call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'prevention-document' AND resource_id = ? ORDER BY rowid",
    )
      .bind(one.id)
      .all<{ action: string; metadata: string }>();
    const what = { kind: 'global-plan', startsOn: '2024-01-01' };
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['company.prevention-document-added', what],
      ['company.prevention-document-removed', what],
    ]);
  });

  it.each([
    [{ kind: 'health-file' }, 'kind'],
    [{ reference: 'x'.repeat(61) }, 'reference'],
    [{ organisation: 'Somebody' }, 'organisation'],
    [{ ...service, organisation: ' ' }, 'organisation'],
    [{ startsOn: null }, 'startsOn'],
    [{ endsOn: null }, 'endsOn'],
    [{ endsOn: '2023-12-31' }, 'endsOn'],
  ])('refuses %j', async (over, field) => {
    const response = await post(plan(over));
    expect(response.status).toBe(422);
    expect((await json<{ field: string }>(response)).field).toBe(field);
  });

  it('is for administrators', async () => {
    for (const person of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(person);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await post(plan(), cookie)).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
  });
});
