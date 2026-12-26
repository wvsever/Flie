import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// Facilities (BC80), pollution (BC84), signs (BC87) and pumping (BC88): ADRs 0149 to 0152.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
/** Left the company; the only kind of worker that can be erased. */
const JORDAN = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f01';
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format();

type Body = Record<string, unknown>;
let admin = '';
let sam = '';
let robin = '';

const choose = async (fields: Body): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const body = { ...current, ...fields };
  const saved = await call('/api/v1/company-choices', { method: 'PUT', cookie: admin, body });
  expect(saved.status).toBe(200);
};
const send = (
  method: string,
  path: string,
  cookie: string,
  body?: Body,
  overrides: EnvOverrides = KEYED,
): Promise<Response> =>
  call(`/api/v1${path}`, {
    method,
    cookie,
    ...(body === undefined ? {} : { body }),
    env: overrides,
  });
const add = (path: string, cookie: string, body: Body, overrides?: EnvOverrides) =>
  send('POST', path, cookie, { id: crypto.randomUUID(), ...body }, overrides);
const get = async <T = Body>(path: string, cookie = admin): Promise<T> =>
  json<T>(await send('GET', path, cookie));
const problem = async (response: Response): Promise<unknown> => {
  const { field, reason } = await json(response);
  return [response.status, field ?? null, reason ?? null];
};
const count = async (sql: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`).first<{ n: number }>())?.n ?? -1;
const objects = async (): Promise<number> => (await env.FILES.list()).objects.length;
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv({ DEV_SIGN_IN: undefined }),
  );
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const photo = (
  path: string,
  cookie = sam,
  id: string = crypto.randomUUID(),
  overrides: EnvOverrides = KEYED,
): Promise<Response> =>
  worker.fetch(
    new Request(`${ORIGIN}/api/v1${path}/photos/${id}`, {
      method: 'PUT',
      headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: JPEG,
    }),
    workerEnv(overrides),
  );
const permit = (site = HARBOUR): Promise<unknown> =>
  env.DB.prepare(
    "INSERT INTO site_permits (id, worksite_id, kind, valid_from, valid_until, created_at, updated_at) VALUES (?2, ?3, 'scaffold', '2026-01-05', '2099-12-31', ?1, ?1)",
  )
    .bind('2026-01-05T08:00:00Z', crypto.randomUUID(), site)
    .run();

beforeEach(async () => {
  await resetDatabase();
  await env.DB.prepare(
    "INSERT INTO workers (id, display_name, active, created_at, updated_at) VALUES (?1, 'Jordan Leaver (synthetic)', 0, ?2, ?2)",
  )
    .bind(JORDAN, '2026-01-05T08:00:00Z')
    .run();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

describe('the facilities card (BC80)', () => {
  const path = `/worksites/${HARBOUR}/facilities`;
  const own = { by: 'own', from: null, paper: null };
  const card = {
    otherWorkers: 6,
    showerWork: 'no',
    items: { toilets: { by: 'main-contractor', from: '2027-03-01', paper: 'Map 3' }, taps: own },
  };

  it('is saved once per site against the version read, and copied from another site', async () => {
    expect(await get(path)).toMatchObject({ card: null, previous: null });
    const saved = await send('PUT', path, admin, { ...card, version: 0 });
    expect(saved.status).toBe(200);
    // The same save after a lost answer, and another one against an old version.
    expect((await send('PUT', path, admin, { ...card, version: 0 })).status).toBe(200);
    expect(
      await problem(await send('PUT', path, admin, { ...card, otherWorkers: 7, version: 0 })),
    ).toEqual([409, null, 'stale-version']);
    expect(await get(path)).toMatchObject({ card: { ...card, version: 1 } });
    expect(await get(`/worksites/${YARD}/facilities`)).toMatchObject({
      card: null,
      previous: { items: { toilets: { by: 'main-contractor' } } },
    });
    expect((await send('DELETE', path, admin)).status).toBe(200);
    expect((await send('DELETE', path, admin)).status).toBe(404);
  });

  it('gives the Overview the people planned per day on a site with a card', async () => {
    const planned = async (): Promise<unknown> =>
      (await get<{ plannedSites: unknown }>('/office-reminders')).plannedSites;
    const later = (days: number): string =>
      new Date(Date.parse(`${DAY}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
    await env.DB.prepare('DELETE FROM shifts').run();
    const plan = (day: string, workers: number) =>
      env.DB.prepare(
        `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
         SELECT ?1 || w.id, w.id, ?2, ?1, '07:30', '16:00', ?3, '2026-01-05T08:00:00Z' FROM workers w
         ORDER BY w.id LIMIT ?4`,
      ).bind(day, HARBOUR, DEMO.admin, workers);
    await env.DB.batch([plan(later(0), 1), plan(later(14), 2), plan(later(15), 3)]);
    expect(await planned()).toEqual([]);
    await send('PUT', path, admin, { ...card, version: 0 });
    expect(await planned()).toMatchObject([
      {
        worksiteId: HARBOUR,
        others: 6,
        planned: [
          { date: later(0), workers: 1 },
          { date: later(14), workers: 2 },
        ],
      },
    ]);
    // Another committee's rules give no numbers.
    await env.DB.prepare(
      `INSERT INTO joint_committees (id, staff_group, committee, starts_on, created_at)
       VALUES ('c1', 'manual', '149.01', '2020-01-01', '2026-01-05T08:00:00Z')`,
    ).run();
    expect(await planned()).toEqual([]);
  });

  it('keeps who provides the changing rooms (migration 0216)', async () => {
    const changing = { by: 'subcontractor', from: DAY, paper: 'Binder' };
    expect((await send('PUT', path, admin, { items: { changing }, version: 0 })).status).toBe(200);
    expect(await get(path)).toMatchObject({ card: { items: { changing } } });
  });

  it('shows a supervisor the card of their own site, without the plan or another site', async () => {
    expect((await send('GET', path, robin)).status).toBe(403);
    await send('PUT', `/worksites/${YARD}/facilities`, admin, { ...card, version: 0 });
    expect(await get(path, sam)).toMatchObject({ card: null, previous: null, planned: [] });
    await send('PUT', path, admin, { ...card, version: 0 });
    expect(await get(path, sam)).toMatchObject({ card, committee: null, planned: [] });
    expect((await send('PUT', path, sam, { ...card, version: 1 })).status).toBe(403);
    expect((await send('DELETE', path, sam)).status).toBe(403);
    await env.DB.prepare('DELETE FROM assignments').run();
    expect((await send('GET', path, sam)).status).toBe(404);
  });

  it('gives the ready check who gives first aid', async () => {
    await send('PUT', path, admin, {
      items: { firstAid: { by: 'client', from: DAY, paper: 'private' } },
      version: 0,
    });
    const ready = await get<{ shifts: { worksiteId: string }[]; firstAid: Body[] }>(
      `/ready-check?date=${DAY}`,
    );
    const planned = ready.shifts.some(({ worksiteId }) => worksiteId === HARBOUR);
    expect(ready.firstAid).toEqual(
      planned ? [{ worksiteId: HARBOUR, by: 'client', from: DAY }] : [],
    );
  });
});

describe('pollution (BC84)', () => {
  const path = `/worksites/${HARBOUR}/pollution`;
  const spill = { cause: 'caused', happenedOn: '2026-12-01', place: 'Behind the shed' };

  it('keeps an event with its photos and who was told, for the site’s supervisor', async () => {
    expect(await problem(await add(`${path}-events`, sam, spill))).toEqual([
      409,
      null,
      'switched-off',
    ]);
    await choose({ pollutionLog: true });
    const id = crypto.randomUUID();
    const first = await add(`${path}-events`, sam, { ...spill, id });
    const again = await add(`${path}-events`, sam, { ...spill, id });
    expect([first.status, again.status]).toEqual([201, 200]);
    const picture = crypto.randomUUID();
    expect((await photo(`/pollution-events/${id}`, sam, picture)).status).toBe(201);
    expect((await photo(`/pollution-events/${id}`, sam, picture)).status).toBe(200);
    const notice = { party: 'authority', whom: 'Exampletown (demo)', toldOn: DAY, how: 'phone' };
    expect((await add(`/pollution-events/${id}/notices`, sam, notice)).status).toBe(201);
    expect(await get(path, sam)).toMatchObject({
      enabled: true,
      events: [{ ...spill, id, photos: [picture], version: 1 }],
      notices: [{ ...notice, eventId: id }],
    });
    // Everyone else learns nothing.
    for (const site of [HARBOUR, YARD])
      expect((await send('GET', `/worksites/${site}/pollution`, robin)).status).toBe(404);
    expect((await send('GET', `/pollution-events/${id}/photos/${picture}`, sam)).status).toBe(200);
    expect((await send('GET', `/pollution-events/${id}/photos/${picture}`, robin)).status).toBe(
      404,
    );

    const update = { ...spill, decisionOn: '2026-12-10', version: 1 };
    expect((await send('PUT', `/pollution-events/${id}`, sam, update)).status).toBe(200);
    expect(
      await problem(await send('PUT', `/pollution-events/${id}`, sam, { ...update, litres: 3 })),
    ).toEqual([409, null, 'stale-version']);

    await choose({ pollutionLog: false });
    expect(await get(path)).toMatchObject({ enabled: false, events: [], notices: [] });
    const stored = await objects();
    expect((await send('DELETE', `/pollution-events/${id}`, sam)).status).toBe(200);
    expect(await objects()).toBe(stored - 1);
    expect(await count('pollution_events')).toBe(0);
    expect(await count('pollution_notices')).toBe(0);
    expect(await count('site_log_photos')).toBe(0);
  });

  it('goes by night with an archived site, when ended records have a period', async () => {
    await choose({ pollutionLog: true });
    const id = crypto.randomUUID();
    await add(`${path}-events`, sam, { ...spill, id });
    await photo(`/pollution-events/${id}`);
    await env.DB.prepare(
      "UPDATE worksites SET state = 'archived', updated_at = '2010-01-05T08:00:00Z' WHERE id = ?",
    )
      .bind(HARBOUR)
      .run();
    await nightly();
    expect(await count('pollution_events')).toBe(1);
    const policy = await json(await call('/api/v1/retention-policy', { cookie: admin }));
    const set = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { ...policy, endedRecordYears: 10 },
    });
    expect(set.status).toBe(200);
    const stored = await objects();
    await nightly();
    expect(await count('pollution_events')).toBe(0);
    expect(await objects()).toBe(stored - 1);
  });
});

describe('signs (BC87): encrypted, and removed in four ways', () => {
  const site = `/worksites/${HARBOUR}`;
  const contact = {
    name: 'Jordan Leaver (synthetic)',
    phone: '+32 470 00 00 00',
    workerId: JORDAN,
  };
  const round = { madeOn: '2026-12-01', reason: 'weather', inOrder: false, remark: 'Lamp out' };
  const caller = { receivedOn: '2026-12-02', caller: 'police', remark: 'Barrier fell' };
  const fill = async (): Promise<string> => {
    await permit();
    await choose({ signRounds: true });
    const id = crypto.randomUUID();
    const answers = [
      await add(`${site}/sign-contacts`, admin, contact),
      await add(`${site}/sign-rounds`, sam, { ...round, id }),
      await add(`${site}/sign-calls`, sam, caller),
      await photo(`/sign-records/${id}`),
    ];
    expect(answers.map(({ status }) => status)).toEqual([201, 201, 201, 201]);
    return id;
  };

  it('needs the choice, a permit and the key', async () => {
    const post = (overrides?: EnvOverrides) => add(`${site}/sign-rounds`, sam, round, overrides);
    expect(await problem(await post())).toEqual([409, null, 'switched-off']);
    await choose({ signRounds: true });
    expect(await problem(await post())).toEqual([409, null, 'no-permit']);
    await permit();
    expect(await problem(await post({}))).toEqual([503, null, 'personal-data-key-missing']);
    expect(await count('sign_records')).toBe(0);
    expect((await post()).status).toBe(201);
    expect((await add(`${site}/sign-contacts`, sam, contact)).status).toBe(403);
    expect(
      await problem(
        await add(`${site}/sign-contacts`, admin, { ...contact, workerId: crypto.randomUUID() }),
      ),
    ).toEqual([422, 'workerId', 'unknown']);
  });

  it('names the sites without a round today, where rounds are made or in Wallonia', async () => {
    const missing = async (cookie = sam): Promise<unknown> =>
      (await get<{ sites: unknown }>('/missing-sign-rounds', cookie)).sites;
    const region = (id: string, value: string) =>
      env.DB.prepare('UPDATE worksites SET region = ?2 WHERE id = ?1').bind(id, value).run();
    await region(HARBOUR, 'flanders');
    await permit();
    await permit(YARD);
    await region(YARD, 'wallonia');
    expect(await missing(admin)).toEqual([]);
    await choose({ signRounds: true });
    // A permit alone asks for no round outside Wallonia.
    expect(await missing(admin)).toMatchObject([{ worksiteId: YARD, lastOn: null }]);
    await add(`${site}/sign-rounds`, sam, round);
    const last = { worksiteId: HARBOUR, lastOn: '2026-12-01' };
    expect(await missing(admin)).toHaveLength(2);
    expect(await missing()).toEqual(
      expect.arrayContaining([expect.objectContaining(last) as unknown]),
    );
    await add(`${site}/sign-rounds`, sam, { ...round, madeOn: DAY });
    expect(await missing(admin)).toMatchObject([{ worksiteId: YARD }]);
    // Not once the permit has ended, not without the key, and never for the crew or another site.
    await env.DB.prepare("UPDATE site_permits SET valid_until = '2026-02-01'").run();
    expect(await missing(admin)).toEqual([]);
    await env.DB.prepare("UPDATE site_permits SET valid_until = '2099-12-31'").run();
    expect(await json(await send('GET', '/missing-sign-rounds', admin, undefined, {}))).toEqual({
      sites: [],
    });
    expect((await send('GET', '/missing-sign-rounds', robin)).status).toBe(403);
    await env.DB.prepare('DELETE FROM assignments').run();
    expect(await missing()).toEqual([]);
  });

  it('takes a round from the crew of the site, once the company lets workers', async () => {
    const post = (id: string, fields: Body = {}, cookie = robin, where = site) =>
      add(`${where}/sign-rounds`, cookie, { ...round, madeOn: DAY, id, ...fields });
    const before = (days: number) =>
      new Date(Date.parse(`${DAY}T00:00:00Z`) - days * 86_400_000).toISOString().slice(0, 10);
    const mine = () => get('/me/sign-rounds', robin);
    const none = { today: DAY, sites: [] };
    await permit();
    await choose({ signRounds: true });
    const id = crypto.randomUUID();
    expect((await post(id)).status).toBe(404);
    expect(await mine()).toEqual(none);

    await choose({ workerSignRounds: true });
    expect(await mine()).toMatchObject({ sites: [{ worksiteId: HARBOUR, madeToday: false }] });
    expect((await post(id)).status).toBe(201);
    expect((await post(id)).status).toBe(200);
    expect(await problem(await post(id, {}, sam))).toEqual([409, null, 'mutation-reused']);
    expect(await mine()).toMatchObject({ sites: [{ worksiteId: HARBOUR, madeToday: true }] });
    // The site's supervisor reads who made it; the worker only adds.
    const page = await get<{ rounds: Body[] }>(`${site}/signs`, sam);
    expect(page.rounds).toMatchObject([{ id, remark: 'Lamp out', madeOn: DAY }]);
    const change = { ...round, madeOn: DAY, version: 1 };
    for (const refused of [
      await send('GET', `${site}/signs`, robin),
      await send('PUT', `/sign-rounds/${id}`, robin, change),
      await send('DELETE', `/sign-records/${id}`, robin),
      await photo(`/sign-records/${id}`, robin),
      await add(`${site}/sign-calls`, robin, caller),
      await add(`${site}/sign-contacts`, robin, contact),
      await post(crypto.randomUUID(), {}, robin, `/worksites/${crypto.randomUUID()}`),
      await post(crypto.randomUUID(), { madeOn: before(8) }),
      await post(crypto.randomUUID(), { madeOn: before(-1) }),
      await post(crypto.randomUUID(), { madeOn: 'today' }),
    ])
      expect(refused.status).toBe(404);
    // One that waited on a phone without a signal still arrives.
    expect((await post(crypto.randomUUID(), { madeOn: before(6) })).status).toBe(201);
    // Who manages the site has its page instead, and somebody signed out gets nothing.
    expect(await get('/me/sign-rounds', sam)).toEqual(none);
    expect(await get('/me/sign-rounds')).toEqual(none);
    expect((await call('/api/v1/me/sign-rounds')).status).toBe(401);

    // Off the site: no new round, while one that arrived is confirmed again.
    await env.DB.prepare('DELETE FROM assignments').run();
    expect(await mine()).toEqual(none);
    expect((await post(crypto.randomUUID())).status).toBe(404);
    await choose({ signRounds: false });
    expect((await post(id)).status).toBe(200);
  });

  it('stores nothing readable, and shows it to the office and the supervisor', async () => {
    const id = await fill();
    const raw = JSON.stringify([
      (await env.DB.prepare('SELECT * FROM sign_records').all()).results,
      (await env.DB.prepare("SELECT * FROM audit_events WHERE resource_type = 'sign-record'").all())
        .results,
    ]);
    for (const said of ['Leaver', '470 00 00 00', 'Lamp', 'weather', 'police', 'Barrier'])
      expect(raw).not.toContain(said);
    expect(await get(`${site}/signs`, sam)).toMatchObject({
      years: 5,
      contacts: [contact],
      rounds: [{ ...round, id, photos: [expect.any(String)] }],
      calls: [caller],
    });
    expect((await send('GET', `${site}/signs`, robin)).status).toBe(404);
    // The photo is encrypted in the bucket, and comes back as it was sent.
    const picture = (await env.DB.prepare('SELECT id, object_key FROM site_log_photos').first<{
      id: string;
      object_key: string;
    }>()) ?? { id: '', object_key: '' };
    const file = new Uint8Array(
      (await (await env.FILES.get(picture.object_key))?.arrayBuffer()) ?? new ArrayBuffer(0),
    );
    expect(file.length).toBe(JPEG.length + 29);
    expect([...file].join()).not.toContain([...JPEG].slice(0, 12).join());
    const path = `/sign-records/${id}/photos/${picture.id}`;
    const shown = await send('GET', path, sam);
    expect(shown.headers.get('content-type')).toBe('image/jpeg');
    expect(new Uint8Array(await shown.arrayBuffer())).toEqual(JPEG);
    for (const missing of [
      await send('GET', path, sam, undefined, {}),
      await photo(`/sign-records/${id}`, sam, crypto.randomUUID(), {}),
    ])
      expect(await problem(missing)).toEqual([503, null, 'personal-data-key-missing']);
    expect(await problem(await send('GET', `${site}/signs`, admin, undefined, {}))).toEqual([
      503,
      null,
      'personal-data-key-missing',
    ]);
    const next = { ...round, inOrder: true, remark: null, version: 1 };
    expect((await send('PUT', `/sign-rounds/${id}`, sam, next)).status).toBe(200);
    expect((await send('PUT', `/sign-calls/${id}`, sam, { ...caller, version: 2 })).status).toBe(
      404,
    );
  });

  it('goes when somebody removes it, also while off and without the key', async () => {
    const id = await fill();
    await choose({ signRounds: false });
    const stored = await objects();
    expect((await send('DELETE', `/sign-records/${id}`, robin, undefined, {})).status).toBe(404);
    expect((await send('DELETE', `/sign-records/${id}`, sam, undefined, {})).status).toBe(200);
    expect(await objects()).toBe(stored - 1);
    expect((await send('DELETE', `${site}/signs`, sam, undefined, {})).status).toBe(403);
    expect(await json(await send('DELETE', `${site}/signs`, admin, undefined, {}))).toEqual({
      removed: 2,
    });
    expect(await count('sign_records')).toBe(0);
  });

  it('exports what is about a person opened, and erases a contact with the worker', async () => {
    await fill();
    const own = await get<{ sections: Record<string, unknown[]> }>(
      `/privacy/export?workerId=${JORDAN}`,
    );
    expect(own.sections['signContact']).toMatchObject([{ name: contact.name }]);
    const made = await get<{ sections: Record<string, unknown[]> }>(
      `/privacy/export?userId=${DEMO.supervisor}`,
    );
    expect(made.sections['signRecords']).toMatchObject([{ remark: 'Lamp out' }, caller]);
    expect(made.sections['siteLogPhotos']).toHaveLength(1);
    // Without the key the export still says that the record is there.
    const closed = await json<{ sections: Record<string, unknown[]> }>(
      await send('GET', `/privacy/export?workerId=${JORDAN}`, admin, undefined, {}),
    );
    expect(closed.sections['signContact']).toEqual([expect.objectContaining({ unreadable: true })]);
    expect(JSON.stringify(closed)).not.toContain('v1.');
    const erased = await send('POST', '/privacy/erase', admin, {
      workerId: JORDAN,
      confirmName: contact.name,
    });
    expect([erased.status, await count("sign_records WHERE kind = 'contact'")]).toEqual([200, 0]);
    expect(await count('sign_records')).toBe(2);
  });

  it('goes by night after the company’s years, without the key', async () => {
    await fill();
    await env.DB.prepare(
      "UPDATE sign_records SET counts_from = '2019-01-01' WHERE kind <> 'contact'",
    ).run();
    const stored = await objects();
    await nightly();
    expect(await count('sign_records')).toBe(1);
    expect(await count('site_log_photos')).toBe(0);
    expect(await objects()).toBe(stored - 1);
  });

  it('goes by night with an archived site', async () => {
    await fill();
    const policy = await json(await call('/api/v1/retention-policy', { cookie: admin }));
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { ...policy, endedRecordYears: 10 },
    });
    await env.DB.prepare(
      "UPDATE worksites SET state = 'archived', updated_at = '2010-01-05T08:00:00Z' WHERE id = ?",
    )
      .bind(HARBOUR)
      .run();
    await nightly();
    expect(await count('sign_records')).toBe(0);
  });
});

describe('jobs that pump today (BC88)', () => {
  const before = (days: number): string =>
    new Date(Date.parse(`${DAY}T00:00:00Z`) - days * 86_400_000).toISOString().slice(0, 10);
  const running = async (cookie = sam): Promise<unknown> =>
    (await get<{ jobs: unknown }>('/running-pumps', cookie)).jobs;
  const start = async (site: string, fields: Body = {}): Promise<string> => {
    const id = crypto.randomUUID();
    const job = { id, label: 'Basement', startedOn: before(30), ...fields };
    expect((await add(`/worksites/${site}/pumping-jobs`, admin, job)).status).toBe(201);
    return id;
  };

  it('gives the day of the last reading, to the office and to the site’s own supervisor', async () => {
    expect(await running(admin)).toEqual([]);
    await choose({ pumpingLog: true });
    const here = await start(HARBOUR);
    const there = await start(YARD);
    expect(await running(admin)).toHaveLength(2);
    const mine = (await running()) as Body[];
    expect(mine.map(({ id }) => id)).toContain(here);
    expect(mine[0]).toMatchObject({ label: 'Basement', startedOn: before(30), lastReadOn: null });

    for (const readOn of [before(9), before(2)])
      await add(`/pumping-jobs/${here}/readings`, sam, { meter: 'A', readOn, litres: 1200 });
    expect(await running(admin)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: here, lastReadOn: before(2) }) as unknown,
        expect.objectContaining({ id: there, lastReadOn: null }) as unknown,
      ]),
    );

    expect((await send('GET', '/running-pumps', robin)).status).toBe(403);
    await env.DB.prepare('DELETE FROM assignments').run();
    expect(await running()).toEqual([]);
    await choose({ pumpingLog: false });
    expect(await running(admin)).toEqual([]);
  });

  it('leaves out jobs that stopped or did not start, and sites elsewhere or archived', async () => {
    await choose({ pumpingLog: true });
    await start(HARBOUR, { stoppedOn: before(1) });
    await start(HARBOUR, { startedOn: null });
    await start(HARBOUR, { startedOn: before(-1) });
    expect(await running(admin)).toEqual([]);
    const id = await start(HARBOUR, { stoppedOn: DAY });
    expect(await running(admin)).toMatchObject([{ id }]);
    const change = async (field: 'region' | 'state' | 'country', value: string) => {
      await env.DB.prepare(`UPDATE worksites SET ${field} = ? WHERE id = ?`)
        .bind(value, HARBOUR)
        .run();
      return running(admin);
    };
    expect(await change('region', 'brussels')).toEqual([]);
    expect(await change('region', 'flanders')).toHaveLength(1);
    expect(await change('state', 'archived')).toEqual([]);
  });
});

describe('pumping (BC88)', () => {
  const path = `/worksites/${HARBOUR}/pumping`;
  const lastYear = Number(DAY.slice(0, 4)) - 1;
  const job = {
    label: 'Basement',
    startedOn: `${lastYear}-10-01`,
    litresPerHour: 10_001,
    route: 'sewer',
  };

  it('keeps jobs and readings, and reminds of last year’s return until it is checked', async () => {
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    await choose({ pumpingLog: true });
    const id = crypto.randomUUID();
    expect((await add(`${path}-jobs`, sam, { ...job, id })).status).toBe(201);
    const reading = { meter: 'A', readOn: `${lastYear}-10-02`, litres: 1200 };
    expect((await add(`/pumping-jobs/${id}/readings`, sam, reading)).status).toBe(201);
    expect(await get(path, sam)).toMatchObject({ jobs: [job], readings: [reading] });
    const year = `/pumping-years?year=${lastYear}`;
    expect(await get(year)).toMatchObject({ jobs: [{ ...job, id }], readings: [reading] });
    expect(await get(`/pumping-years?year=${lastYear - 1}`)).toMatchObject({ jobs: [] });
    expect((await send('GET', year, sam)).status).toBe(403);
    expect(await problem(await send('GET', '/pumping-years?year=x', admin))).toEqual([
      422,
      'year',
      'range',
    ]);

    // The weekly office e-mail counts the same jobs.
    const mailed = async (): Promise<number> =>
      (await new D1OfficeMailLog(env.DB).open(DAY, DAY, DAY)).counts.pumping;
    expect(await mailed()).toBe(1);
    // Asked from 1 January until 14 March only.
    const due = DAY.slice(5) < '03-15' ? 1 : 0;
    expect(await get('/office-reminders')).toMatchObject({ pumpingReturns: due });
    await send('PUT', `/pumping-jobs/${id}`, sam, {
      ...job,
      returnCheckedYear: lastYear,
      version: 1,
    });
    expect(await get('/office-reminders')).toMatchObject({ pumpingReturns: 0 });
    expect(await mailed()).toBe(0);

    await choose({ pumpingLog: false });
    expect(await get(year)).toMatchObject({ enabled: false, jobs: [] });
    expect((await send('DELETE', `/pumping-jobs/${id}`, sam)).status).toBe(200);
    expect(await count('pumping_readings')).toBe(0);
  });
});
