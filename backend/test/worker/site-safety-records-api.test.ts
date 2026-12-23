import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC37, ADR 0089: references to a site's risk assessments and toolbox talks.
/** Supervised by the demo supervisor; the yard is not. */
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ARCHIVED = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const UNKNOWN = '00000000-0000-4000-8000-000000000000';
const today = localDateIn(new Date(), 'Europe/Brussels');

const risk = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'risk-assessment',
  subject: ' Work on the  flat roof ',
  reference: 'SYNTH-RA-1',
  doneOn: addDays(today, -30),
  reviewOn: addDays(today, 60),
  ...over,
});
const talk = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'toolbox-talk',
  subject: 'Ladders',
  doneOn: today,
  ...over,
});

let admin = '';
let supervisor = '';
let employee = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});
const path = (site: string): string => `/api/v1/worksites/${site}/safety-records`;
const post = (body: unknown, cookie = admin, site = HARBOUR) =>
  call(path(site), { method: 'POST', cookie, body });
const remove = (id: string, cookie = admin) =>
  call(`/api/v1/site-safety-records/${id}`, { method: 'DELETE', cookie });
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};

describe('risk assessments and toolbox talks per site', () => {
  it('records both, replays a repeat, removes, and audits without the text', async () => {
    const one = risk();
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, subject: 'Other' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    // The same id on another site is not a replay.
    expect((await post(one, admin, YARD)).status).toBe(409);
    expect((await post(talk())).status).toBe(201);
    const { records } = await json<{ records: Record<string, unknown>[] }>(
      await call(path(HARBOUR), { cookie: admin }),
    );
    expect(records.map((r) => [r['kind'], r['subject'], r['reference'], r['reviewOn']])).toEqual([
      ['toolbox-talk', 'Ladders', null, null],
      ['risk-assessment', 'Work on the flat roof', 'SYNTH-RA-1', one.reviewOn],
    ]);
    expect(typeof records[0]?.['recordedAt']).toBe('string');
    expect((await remove(one.id)).status).toBe(200);
    expect((await remove(one.id)).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'site-safety-record' AND resource_id = ? ORDER BY rowid",
    )
      .bind(one.id)
      .all<{ action: string; metadata: string }>();
    const what = { worksiteId: HARBOUR, kind: 'risk-assessment', doneOn: one.doneOn };
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['site-safety-record.added', what],
      ['site-safety-record.removed', what],
    ]);
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ kind: 'accident' }, 'kind', 'unknown'],
    [{ subject: ' ' }, 'subject', 'required'],
    [{ subject: 'x'.repeat(121) }, 'subject', 'length'],
    [{ reference: 'x'.repeat(61) }, 'reference', 'length'],
    [{ doneOn: 'soon' }, 'doneOn', 'date'],
    [{ doneOn: addDays(today, 1), reviewOn: null }, 'doneOn', 'not-after-today'],
    [{ reviewOn: addDays(today, -31) }, 'reviewOn', 'order'],
    [{ kind: 'toolbox-talk' }, 'reviewOn', 'not-allowed'],
  ])('refuses %j', async (over, field, reason) => {
    expect(await reasonOf(await post(risk(over)))).toEqual([422, field, reason]);
  });

  it('lets the site’s supervisor read both and record a recent talk only', async () => {
    const held = risk();
    await post(held);
    expect((await post(talk(), supervisor)).status).toBe(201);
    const { records } = await json<{ records: unknown[] }>(
      await call(path(HARBOUR), { cookie: supervisor }),
    );
    expect(records).toHaveLength(2);
    expect((await post(risk(), supervisor)).status).toBe(403);
    expect((await remove(held.id, supervisor)).status).toBe(403);
    expect(await reasonOf(await post(talk({ doneOn: addDays(today, -7) }), supervisor))).toEqual([
      422,
      'doneOn',
      'diary-window',
    ]);
    // Another site, known or not, answers alike.
    for (const site of [YARD, UNKNOWN, 'nonsense']) {
      expect((await call(path(site), { cookie: supervisor })).status).toBe(404);
      expect((await post(talk(), supervisor, site)).status).toBe(404);
    }
  });

  it('refuses a talk on a day the supervisor did not yet supervise the site', async () => {
    await env.DB.prepare(
      `UPDATE assignments SET starts_on = ?1 WHERE worksite_id = ?2 AND site_role = 'supervisor'`,
    )
      .bind(today, HARBOUR)
      .run();
    expect(await reasonOf(await post(talk({ doneOn: addDays(today, -1) }), supervisor))).toEqual([
      422,
      'doneOn',
      'not-supervised',
    ]);
    expect((await post(talk(), supervisor)).status).toBe(201);
  });

  it('is closed to workers and visitors, and to new lines on an archived site', async () => {
    expect((await call(path(HARBOUR), { cookie: employee })).status).toBe(403);
    expect((await post(talk(), employee)).status).toBe(403);
    expect((await remove(UNKNOWN, employee)).status).toBe(403);
    expect((await call(path(HARBOUR))).status).toBe(401);
    expect(await reasonOf(await post(talk(), admin, ARCHIVED))).toEqual([
      409,
      undefined,
      'site-archived',
    ]);
  });
});
