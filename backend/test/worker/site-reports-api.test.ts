import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import {
  call as request,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
} from '../support/api';

// BC37 and BC73, ADR 0200: a supervisor enters an accident, damage or theft from the site. Both are
// company choices that are off by default. Every site, person and event here is invented.
// The log is kept encrypted (ADR 0201), so these requests have a synthetic key.
const KEY = { OFFICIAL_ID_KEY: btoa(String.fromCharCode(...Array(32).keys())) };
const call = (path: string, options: Parameters<typeof request>[1] = {}) =>
  request(path, { ...options, env: { ...KEY, ...options.env } });
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const REPORTS = `/api/v1/worksites/${HARBOUR}/site-reports`;
const today = localDateIn(new Date(), 'Europe/Brussels');
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1]);

let admin = '';
let supervisor = '';
let employee = '';

const choose = async (values: Record<string, boolean>): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...values },
  });
  expect(saved.status).toBe(200);
};
const run = (sql: string, ...values: unknown[]) =>
  env.DB.prepare(sql)
    .bind(...values)
    .run();
/** Robin and Sam at the Harbour site from the day given, on top of whatever the seed plans. */
const plan = async (from = addDays(today, -30)): Promise<void> => {
  await run('DELETE FROM assignments WHERE worksite_id = ?', HARBOUR);
  const insert = (role: string, workerId: string) =>
    run(
      `INSERT INTO assignments (id, worksite_id, worker_id, site_role, starts_on, ends_on, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
      crypto.randomUUID(),
      HARBOUR,
      workerId,
      role,
      from,
    );
  const sam = await env.DB.prepare('SELECT id FROM workers WHERE user_id = ?')
    .bind(DEMO.supervisor)
    .first<{ id: string }>();
  await insert('crew', ROBIN);
  await insert('supervisor', sam?.id ?? '');
};

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await plan();
  await choose({ accidentLog: true, siteAccidentEntry: true, siteDamageEntry: true });
});

const accident = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'accident',
  workerId: ROBIN,
  happenedOn: addDays(today, -1),
  happenedAt: '10:20',
  activity: 'Climbing a ladder',
  event: 'The ladder slid away',
  protection: ['helmet'],
  police: 'no',
  thirdParty: 'unknown',
  witnesses: 'yes',
  measures: null,
  ...over,
});
const damage = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'theft',
  happenedOn: addDays(today, -1),
  happenedAt: null,
  place: 'Container at the gate',
  description: 'Two drills gone',
  toolId: null,
  ...over,
});
const post = (body: unknown, cookie = supervisor, path = REPORTS) =>
  call(path, { method: 'POST', cookie, body });
const refusal = async (response: Response) => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const records = async (path: string, key: string) =>
  (await json<Record<string, Record<string, unknown>[]>>(await call(path, { cookie: admin })))[
    key
  ] ?? [];
const accidents = () => records('/api/v1/accidents', 'accidents');
const files = () => records('/api/v1/damage-files', 'records');
const lines = async () =>
  json<Record<'accidents' | 'damage', { id: string; by: string; open: boolean }[]>>(
    await call('/api/v1/site-reports', { cookie: admin }),
  );

describe('reports from the site', () => {
  it('gives the supervisor the crew of the day and what is switched on', async () => {
    const form = await json(await call(REPORTS, { cookie: supervisor }));
    expect(form).toMatchObject({ today, accident: true, damage: true });
    expect(form['crew']).toContainEqual({ id: ROBIN, displayName: 'Robin Worker (demo)' });
    // Without the log there is nowhere to enter an accident, and no crew to name.
    await choose({ accidentLog: false });
    expect(await json(await call(REPORTS, { cookie: supervisor }))).toMatchObject({
      accident: false,
      damage: true,
      crew: [],
    });
    expect(await refusal(await call(`${REPORTS}?day=2020-01-06`, { cookie: supervisor }))).toEqual([
      422,
      'day',
      'diary-window',
    ]);
  });

  it('is for the supervisors of the site only', async () => {
    for (const cookie of [admin, employee]) {
      expect((await call(REPORTS, { cookie })).status).toBe(403);
      expect((await post(accident(), cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/site-reports', { cookie: supervisor })).status).toBe(403);
    await run('DELETE FROM assignments WHERE worksite_id = ?', HARBOUR);
    expect((await call(REPORTS, { cookie: supervisor })).status).toBe(404);
    expect((await post(accident())).status).toBe(404);
    expect((await post(damage())).status).toBe(404);
    expect(await accidents()).toEqual([]);
  });

  it('puts an accident in the log for the office to decide, once', async () => {
    const body = accident({ handling: 'first-aid', insurerReference: 'x', commuting: true });
    const first = await post(body);
    expect([first.status, await json(first)]).toEqual([201, { recorded: true, replayed: false }]);
    expect((await post(body)).status).toBe(200);
    const [line, ...rest] = await accidents();
    expect(rest).toEqual([]);
    // What the office decides is not the supervisor's to send.
    expect(line).toMatchObject({
      id: body.id,
      workerId: ROBIN,
      worksiteId: HARBOUR,
      toldOn: today,
      commuting: false,
      handling: 'undecided',
      insurerReference: null,
    });
    expect(line?.['place']).not.toBe('');
    expect(await lines()).toMatchObject({ accidents: [{ id: body.id, open: true }], damage: [] });
    expect((await lines()).accidents[0]?.by).toContain('Sam');
    // The supervisor reads neither register back.
    expect((await call('/api/v1/accidents', { cookie: supervisor })).status).toBe(403);
    expect(await refusal(await post({ ...body, happenedOn: today, happenedAt: '00:00' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    // The audit event names neither the worker nor what was typed.
    const event = await env.DB.prepare(
      "SELECT * FROM audit_events WHERE action = 'accident.reported'",
    ).first();
    expect(JSON.stringify(event)).not.toMatch(new RegExp(`${ROBIN}|ladder`));
    await choose({ accidentLog: false });
    expect((await lines()).accidents).toEqual([]);
  });

  it('refuses a worker who was not there, another day and a choice that is off', async () => {
    const other = await env.DB.prepare(
      'SELECT id FROM workers WHERE user_id IS NULL ORDER BY id LIMIT 1',
    ).first<{ id: string }>();
    expect(await refusal(await post(accident({ workerId: other?.id })))).toEqual([
      422,
      'workerId',
      'not-on-site',
    ]);
    for (const offset of [-7, 1])
      expect(await refusal(await post(accident({ happenedOn: addDays(today, offset) })))).toEqual([
        422,
        'happenedOn',
        'diary-window',
      ]);
    expect(await refusal(await post(accident({ event: '' })))).toEqual([422, 'event', 'required']);
    await plan(today);
    expect(await refusal(await post(damage()))).toEqual([422, 'happenedOn', 'not-supervised']);
    await plan();
    await choose({ siteAccidentEntry: false });
    expect(await refusal(await post(accident()))).toEqual([409, undefined, 'switched-off']);
    await choose({ siteDamageEntry: false });
    expect(await refusal(await post(damage()))).toEqual([409, undefined, 'switched-off']);
    expect(await accidents()).toEqual([]);
    expect(await files()).toEqual([]);
  });

  it('opens a damage file with only what is seen on site, until the office completes it', async () => {
    const body = damage({ claimNumber: 'x', paidCents: 100, vehicleId: ROBIN });
    expect((await post(body)).status).toBe(201);
    expect((await post(body)).status).toBe(200);
    const [file] = await files();
    expect(file).toMatchObject({
      id: body.id,
      kind: 'theft',
      worksiteId: HARBOUR,
      claimNumber: null,
      paidCents: null,
      vehicleId: null,
    });
    expect(await refusal(await post(damage({ toolId: crypto.randomUUID() })))).toEqual([
      422,
      'toolId',
      'unknown',
    ]);
    expect(await refusal(await post(damage({ kind: 'health' })))).toEqual([422, 'kind', 'unknown']);
    expect((await lines()).damage).toMatchObject([{ id: body.id, open: true }]);
    const changed = await call(`/api/v1/damage-files/${body.id}`, {
      method: 'PUT',
      cookie: admin,
      body: { ...file, claimNumber: 'C-1' },
    });
    expect(changed.status).toBe(200);
    expect((await lines()).damage).toMatchObject([{ id: body.id, open: false }]);
  });

  it('takes photos for a day from the supervisor who entered the file, who reads none', async () => {
    const body = damage();
    await post(body);
    const path = (file: string) => `/api/v1/damage-files/${file}/photos`;
    const photo = async (file: string, cookie = supervisor) =>
      (
        await worker.fetch(
          new Request(`${ORIGIN}${path(file)}/${crypto.randomUUID()}`, {
            method: 'PUT',
            headers: { cookie, origin: ORIGIN, 'content-type': 'image/jpeg' },
            body: JPEG,
          }),
          workerEnv(),
        )
      ).status;
    expect(await photo(body.id)).toBe(200);
    expect(await photo(body.id, employee)).toBe(403);
    expect((await call(path(body.id), { cookie: supervisor })).status).toBe(403);
    // A file of the office is not the supervisor's.
    const own = crypto.randomUUID();
    const made = await call('/api/v1/damage-files', {
      method: 'POST',
      cookie: admin,
      body: { ...damage({ id: own }), worksiteId: HARBOUR },
    });
    expect(made.status).toBe(201);
    expect(await photo(own)).toBe(403);
    await run(
      "UPDATE audit_events SET occurred_at = '2020-01-06T08:00:00.000Z' WHERE action = 'damage-file.reported'",
    );
    expect(await photo(body.id)).toBe(403);
  });
});
