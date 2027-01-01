import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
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

// Letters to the neighbours (BC103), signs for parking places (BC123), site power (BC112),
// tachographs (BC119) and own equipment abroad (BC122): ADRs 0245 to 0249. Everything is invented.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
/** Left the company; the only kind of worker that can be erased. */
const JORDAN = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f01';
const LORRY = 'e1d2e3f4-0000-4000-8000-0000000000c1';
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
const AT = '2026-01-05T08:00:00Z';
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format();
const from = (days: number): string =>
  new Date(Date.parse(`${DAY}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

type Body = Record<string, unknown>;
type Sections = { sections: Record<string, unknown[]> };
let admin = '';
let sam = '';
let robin = '';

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
const get = async <T = Body>(path: string, cookie = admin): Promise<T> => {
  const response = await send('GET', path, cookie);
  expect(response.status).toBe(200);
  return json<T>(response);
};
const add = async (path: string, body: Body, cookie = admin): Promise<string> => {
  const id = crypto.randomUUID();
  expect((await send('POST', path, cookie, { id, ...body })).status).toBe(201);
  return id;
};
const problem = async (response: Response): Promise<unknown> => {
  const { field, reason } = await json(response);
  return [response.status, field ?? null, reason ?? null];
};
const choose = async (fields: Body): Promise<void> => {
  const body = { ...(await get('/company-choices')), ...fields };
  expect((await send('PUT', '/company-choices', admin, body)).status).toBe(200);
};
const count = async (sql: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`).first<{ n: number }>())?.n ?? -1;
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv({ DEV_SIGN_IN: undefined }),
  );
const permit = async (site: string, validFrom: string, validUntil: string): Promise<string> => {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO site_permits (id, worksite_id, kind, valid_from, valid_until, created_at, updated_at)
     VALUES (?1, ?2, 'scaffold', ?3, ?4, ?5, ?5)`,
  )
    .bind(id, site, validFrom, validUntil, AT)
    .run();
  return id;
};
const plan = (day: string, site = HARBOUR): Promise<unknown> =>
  env.DB.prepare(
    `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
     VALUES (?1, ?2, ?3, ?4, '07:00', '16:00', ?5, ?6)`,
  )
    .bind(crypto.randomUUID(), ROBIN, site, day, DEMO.admin, AT)
    .run();

beforeEach(async () => {
  await resetDatabase();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM shifts'),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, active, created_at, updated_at) VALUES (?1, 'Jordan Leaver (synthetic)', 0, ?2, ?2)",
    ).bind(JORDAN, AT),
    env.DB.prepare(
      "INSERT INTO vehicles (id, label, plate, odometer_unit, created_at, updated_at) VALUES (?1, 'Lorry', '1-AAA-111', 'km', ?2, ?2)",
    ).bind(LORRY, AT),
  ]);
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

describe('the letter to the neighbours (BC103)', () => {
  const letters = `/worksites/${HARBOUR}/neighbour-letters`;
  const letter = {
    startsOn: from(10),
    endsOn: null,
    work: 'New roof',
    hindrance: 'Dust and noise',
    fullClosure: false,
    streetWorks: false,
    executionPermit: null,
    contactName: 'Jordan Leaver (synthetic)',
    contactPhone: '+32 470 00 00 00',
    workerId: JORDAN,
    deliveredOn: null,
  };

  it('starts off, and is the office’s alone', async () => {
    const permitId = await permit(HARBOUR, from(10), from(40));
    const post = (cookie = admin, body: Body = {}): Promise<Response> =>
      send('POST', letters, cookie, { id: crypto.randomUUID(), ...letter, permitId, ...body });
    expect((await get(`/worksites/${HARBOUR}/street`))['enabled']).toBe(false);
    expect((await post()).status).toBe(409);
    await choose({ neighbourLetters: true });
    expect((await post(sam)).status).toBe(403);
    expect((await post(robin)).status).toBe(404);
    const elsewhere = await permit(YARD, from(1), from(9));
    expect(await problem(await post(admin, { permitId: elsewhere }))).toEqual([
      422,
      'permitId',
      'unknown',
    ]);
    expect(await problem(await post(admin, { workerId: HARBOUR }))).toEqual([
      422,
      'workerId',
      'unknown',
    ]);
    expect((await post()).status).toBe(201);
    // A supervisor does not get the page while only letters are on.
    expect(await get(`/worksites/${HARBOUR}/street`, sam)).toMatchObject({
      enabled: false,
      letters: [],
    });
    expect(
      (await send('POST', letters, admin, { id: HARBOUR, ...letter, permitId }, {})).status,
    ).toBe(503);
  });

  it('is stored encrypted, exported opened, and goes with the contact', async () => {
    await choose({ neighbourLetters: true });
    const permitId = await permit(HARBOUR, from(10), from(40));
    const id = await add(letters, { ...letter, permitId });
    const raw = JSON.stringify([
      (await env.DB.prepare('SELECT * FROM street_records').all()).results,
      (
        await env.DB.prepare(
          "SELECT * FROM audit_events WHERE resource_type = 'street-record'",
        ).all()
      ).results,
    ]);
    for (const said of ['Leaver', '470 00', 'roof', 'Dust']) expect(raw).not.toContain(said);
    expect(await get(`/worksites/${HARBOUR}/street`)).toMatchObject({
      letterOn: true,
      parkingOn: false,
      keptDays: 90,
      permits: [{ id: permitId, plannedOn: null }],
      letters: [{ id, ...letter, permitId, version: 1 }],
    });
    const own = await get<Sections>(`/privacy/export?workerId=${JORDAN}`);
    expect(own.sections['neighbourLetterContact']).toMatchObject([
      { contactPhone: letter.contactPhone },
    ]);
    const made = await get<Sections>(`/privacy/export?userId=${DEMO.admin}`);
    expect(made.sections['neighbourLettersRecorded']).toHaveLength(1);
    expect(JSON.stringify(made.sections['neighbourLettersRecorded'])).not.toContain('Leaver');
    const erased = await send('POST', '/privacy/erase', admin, {
      workerId: JORDAN,
      confirmName: letter.contactName,
    });
    expect([erased.status, await count('street_records')]).toEqual([200, 0]);
  });

  it('asks again on the Overview data when the planned start moves', async () => {
    await choose({ neighbourLetters: true });
    const permitId = await permit(HARBOUR, from(5), from(40));
    const id = await add(letters, { ...letter, permitId, deliveredOn: DAY });
    type Open = { letters: { id: string; startsOn: string; plannedOn: string }[] };
    const starts = async (cookie = admin): Promise<unknown> =>
      (await get<Open>('/street-reminders', cookie)).letters.map((one) => [
        one.id,
        one.startsOn,
        one.plannedOn,
      ]);
    // Nobody planned: the permit's first day.
    expect(await starts()).toEqual([[id, from(10), from(5)]]);
    // A shift before the permit does not count; the first one within it does.
    await Promise.all([plan(from(2)), plan(from(18)), plan(from(12))]);
    expect(await starts()).toEqual([[id, from(10), from(12)]]);
    expect(await starts(sam)).toEqual([]);
    expect(JSON.stringify(await get('/street-reminders'))).not.toContain('Leaver');
    expect((await send('GET', '/street-reminders', robin)).status).toBe(403);
    await choose({ neighbourLetters: false });
    expect(await starts()).toEqual([]);
  });

  it('goes by night the company’s days after the permit, and by hand while off', async () => {
    await choose({ neighbourLetters: true, streetRecordDays: 30 });
    const ended = await permit(HARBOUR, from(-60), from(-31));
    const recent = await permit(HARBOUR, from(-60), from(-29));
    for (const permitId of [ended, recent])
      await add(letters, { ...letter, permitId, startsOn: from(-50) });
    await nightly();
    expect((await get<{ letters: Body[] }>(`/worksites/${HARBOUR}/street`)).letters).toMatchObject([
      { permitId: recent },
    ]);
    await choose({ neighbourLetters: false });
    const path = `/worksites/${HARBOUR}/street`;
    expect((await send('DELETE', path, sam, undefined, {})).status).toBe(403);
    expect(await json(await send('DELETE', path, admin, undefined, {}))).toEqual({ removed: 1 });
  });
});

describe('signs that keep parking places free (BC123)', () => {
  const signs = {
    startsOn: from(3),
    startsTime: '07:00',
    hoursBefore: null,
    upOn: null,
    upTime: null,
    removedOn: null,
  };
  const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
  const photo = (id: string, cookie: string): Promise<Response> =>
    worker.fetch(
      new Request(`${ORIGIN}/api/v1/street-records/${id}/photos/${crypto.randomUUID()}`, {
        method: 'PUT',
        headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
        body: JPEG,
      }),
      workerEnv(KEYED),
    );
  const path = `/worksites/${HARBOUR}/parking-signs`;

  it('are recorded by the site’s supervisor with an encrypted photo', async () => {
    const permitId = await permit(HARBOUR, from(3), from(20));
    expect((await send('POST', path, sam, { ...signs, permitId })).status).not.toBe(201);
    await choose({ parkingSigns: true });
    const id = await add(path, { ...signs, permitId }, sam);
    expect((await photo(id, sam)).status).toBeLessThan(300);
    const half = { ...signs, permitId, upOn: DAY, version: 1 };
    expect(await problem(await send('PUT', `/parking-signs/${id}`, sam, half))).toEqual([
      422,
      'upTime',
      'required',
    ]);
    const saved = await send('PUT', `/parking-signs/${id}`, sam, { ...half, upTime: '00:00' });
    expect(saved.status).toBe(200);
    const page = await get<{ parking: { photos: string[] }[] }>(
      `/worksites/${HARBOUR}/street`,
      sam,
    );
    expect(page).toMatchObject({ parkingOn: true, letterOn: false });
    expect(page.parking).toMatchObject([{ id, upOn: DAY, photos: [expect.any(String)] }]);
    const picture = `/street-records/${id}/photos/${page.parking[0]?.photos[0] ?? ''}`;
    const shown = await send('GET', picture, sam);
    expect(new Uint8Array(await shown.arrayBuffer())).toEqual(JPEG);
    const row = await env.DB.prepare('SELECT object_key FROM site_log_photos').first<{
      object_key: string;
    }>();
    const stored = await (await env.FILES.get(row?.object_key ?? ''))?.arrayBuffer();
    expect(stored?.byteLength).toBe(JPEG.length + 29);
    // The letter's address does not reach the signs.
    expect((await send('GET', `/worksites/${HARBOUR}/street`, robin)).status).toBe(404);
    const made = await get<Sections>(`/privacy/export?userId=${DEMO.supervisor}`);
    expect(made.sections['parkingSigns']).toMatchObject([{ upTime: '00:00' }]);
    expect(made.sections['siteLogPhotos']).toMatchObject([
      { download: expect.stringContaining('/street-records/') as string },
    ]);
  });

  it('are asked about until they are up, and after the permit until they are gone', async () => {
    await choose({ parkingSigns: true });
    const running = await permit(HARBOUR, from(3), from(20));
    const over = await permit(HARBOUR, from(-9), from(-1));
    const up = { upOn: from(-12), upTime: '08:00' };
    const waiting = await add(path, { ...signs, permitId: running }, sam);
    await add(path, { ...signs, ...up, permitId: running }, sam);
    const left = await add(path, { ...signs, ...up, permitId: over }, sam);
    await add(path, { ...signs, ...up, removedOn: DAY, permitId: over }, sam);
    await add(path, { ...signs, permitId: over }, sam);
    const asked = async (cookie: string): Promise<string[]> =>
      (await get<{ parking: { id: string }[] }>('/street-reminders', cookie)).parking.map(
        ({ id }) => id,
      );
    expect((await asked(sam)).sort()).toEqual([waiting, left].sort());
    expect((await asked(admin)).sort()).toEqual([waiting, left].sort());
  });

  it('lose their photo by night, also when the permit itself is removed', async () => {
    await choose({ parkingSigns: true });
    // Files of earlier tests stay in the bucket: only the rows are cleared.
    const objects = async (): Promise<number> => (await env.FILES.list()).objects.length;
    const before = await objects();
    const gone = await permit(HARBOUR, from(-200), from(-100));
    const removed = await permit(HARBOUR, from(-20), from(20));
    for (const permitId of [gone, removed])
      expect((await photo(await add(path, { ...signs, permitId }, sam), sam)).status).toBe(201);
    await env.DB.prepare('DELETE FROM site_permits WHERE id = ?').bind(removed).run();
    await nightly();
    expect([
      await count('street_records'),
      await count('site_log_photos'),
      await objects(),
    ]).toEqual([0, 0, before]);
  });
});

describe('site power (BC112)', () => {
  const path = `/worksites/${HARBOUR}/power`;
  const card = {
    kind: 'temporary',
    reference: 'Q-1',
    askedOn: from(-40),
    promisedOn: from(-10),
    connectedOn: from(-2),
    claimedOn: null,
    checkedOn: null,
    report: null,
    endAskedOn: null,
    endedOn: null,
  };

  it('is the office’s to record and the supervisor’s to read', async () => {
    expect((await send('POST', `${path}-cards`, admin, card)).status).not.toBe(201);
    await choose({ sitePower: true });
    const body = { ...card, id: crypto.randomUUID() };
    expect((await send('POST', `${path}-cards`, sam, body)).status).toBe(403);
    const id = await add(`${path}-cards`, card);
    expect(await get(path, sam)).toMatchObject({ enabled: true, cards: [{ id, ...card }] });
    expect((await send('GET', path, robin)).status).toBe(404);
    const next = { ...card, endedOn: from(-3), version: 1 };
    expect(await problem(await send('PUT', `/power-cards/${id}`, admin, next))).toEqual([
      422,
      'endedOn',
      'order',
    ]);
    const claimed = { ...card, claimedOn: DAY, version: 1 };
    expect((await send('PUT', `/power-cards/${id}`, admin, claimed)).status).toBe(200);
    expect((await send('DELETE', `/power-cards/${id}`, sam)).status).toBe(403);
    expect((await send('DELETE', `/power-cards/${id}`, admin)).status).toBe(200);
  });

  it('keeps a water card apart from the check, the claim and the reminders', async () => {
    await choose({ sitePower: true });
    await plan(DAY);
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    const water = { ...card, supply: 'water', kind: null };
    await add(`${path}-cards`, water);
    expect(await get(path, sam)).toMatchObject({ cards: [water] });
    expect(await get(`/ready-check?date=${DAY}`)).toMatchObject({ power: [] });
    expect(await get('/street-reminders')).toMatchObject({ power: [] });
    // Closing the site names it, because it was never ended.
    expect(await get(`/worksites/${HARBOUR}/open-ends`)).toMatchObject({
      open: expect.arrayContaining([{ kind: 'site-power', count: 1 }]) as unknown,
    });
    await add(`${path}-cards`, card);
    expect(await get('/street-reminders')).toMatchObject({ power: [{ kind: 'temporary' }] });
  });

  it('tells the ready check about a connection without a check this year', async () => {
    await choose({ sitePower: true });
    await plan(DAY);
    type Ready = { power?: unknown };
    const ready = async (): Promise<unknown> =>
      (await get<Ready>(`/ready-check?date=${DAY}`)).power;
    expect(await ready()).toEqual([]);
    const id = await add(`${path}-cards`, card);
    await add(`/worksites/${YARD}/power-cards`, card);
    expect(await ready()).toEqual([{ worksiteId: HARBOUR, checkedOn: null }]);
    const set = async (checkedOn: string): Promise<void> => {
      await env.DB.prepare('UPDATE site_power_cards SET checked_on = ?1 WHERE id = ?2')
        .bind(checkedOn, id)
        .run();
    };
    await set(from(-364));
    expect(await ready()).toEqual([]);
    await set(from(-368));
    expect(await ready()).toEqual([{ worksiteId: HARBOUR, checkedOn: from(-368) }]);
    await env.DB.prepare('UPDATE site_power_cards SET ended_on = ?1').bind(DAY).run();
    expect(await ready()).toEqual([]);
    await choose({ sitePower: false });
    expect(await ready()).toBeUndefined();
  });
});

describe('site power on the Overview (BC112)', () => {
  it('lists late connections to claim for and checks that come near, for the office', async () => {
    const card = {
      kind: null,
      reference: null,
      askedOn: null,
      promisedOn: from(-10),
      connectedOn: from(-2),
      claimedOn: null,
      checkedOn: null,
      report: null,
      endAskedOn: null,
      endedOn: null,
    };
    type Open = { power: Body[] };
    const open = async (cookie = admin): Promise<unknown[]> =>
      (await get<Open>('/street-reminders', cookie)).power.map(({ id }) => id);
    await choose({ sitePower: true });
    const set = (sql: string, ...values: unknown[]) =>
      env.DB.prepare(`UPDATE ${sql}`)
        .bind(...values)
        .run();
    await set('worksites SET region = NULL WHERE id = ?', HARBOUR);
    const id = await add(`/worksites/${HARBOUR}/power-cards`, card);
    expect(await open()).toEqual([]);
    await set("worksites SET region = 'flanders' WHERE id = ?", HARBOUR);
    expect((await get<Open>('/street-reminders')).power).toEqual([
      {
        id,
        worksiteId: HARBOUR,
        siteLabel: expect.any(String) as unknown,
        region: 'flanders',
        kind: null,
        promisedOn: from(-10),
        connectedOn: from(-2),
        claimedOn: null,
        checkedOn: null,
        endedOn: null,
      },
    ]);
    expect(await open(sam)).toEqual([]);
    // The connection can have ended: the claim is still there.
    await set('site_power_cards SET ended_on = ?', DAY);
    expect(await open()).toEqual([id]);
    await set('site_power_cards SET promised_on = ?, connected_on = ?', from(-60), from(-31));
    expect(await open()).toEqual([]);
    // A check a year ago counts in every region, while the connection stands.
    await set('site_power_cards SET checked_on = ?', from(-364));
    expect(await open()).toEqual([]);
    await set('site_power_cards SET ended_on = NULL');
    expect(await open()).toEqual([id]);
    await set('site_power_cards SET checked_on = ?', from(-300));
    expect(await open()).toEqual([]);
    await set('site_power_cards SET checked_on = ?', from(-400));
    await choose({ sitePower: false });
    expect(await open()).toEqual([]);
    await choose({ sitePower: true });
    await set("worksites SET state = 'archived' WHERE id = ?", HARBOUR);
    expect(await open()).toEqual([]);
  });
});

describe('tachographs (BC119)', () => {
  const lorry = `/vehicles/${LORRY}/tachograph`;
  const days = { needed: true, downloadedOn: from(-10), inspectedOn: from(-100) };

  it('keeps a vehicle’s answer and days against the version read', async () => {
    const lines = async (cookie = admin): Promise<unknown[]> =>
      (await get<{ vehicles: { tachograph: unknown }[] }>('/vehicle-tachographs', cookie)).vehicles;
    expect(await lines()).toContainEqual({
      vehicleId: LORRY,
      label: 'Lorry',
      plate: '1-AAA-111',
      tachograph: null,
    });
    expect(await lines(sam)).toEqual([]);
    expect((await send('GET', '/vehicle-tachographs', robin)).status).toBe(403);
    expect((await send('PUT', lorry, sam, { ...days, version: 0 })).status).toBe(403);
    expect((await send('PUT', lorry, admin, { ...days, version: 0 })).status).toBe(200);
    expect(await problem(await send('PUT', lorry, admin, { ...days, version: 0 }))).toEqual([
      409,
      null,
      'stale-version',
    ]);
    expect(await lines(sam)).toMatchObject([{ vehicleId: LORRY, tachograph: days }]);
    // "No tachograph needed" keeps no days.
    const none = { ...days, needed: false, version: 1 };
    expect(await json(await send('PUT', lorry, admin, none))).toMatchObject({
      tachograph: { needed: false, downloadedOn: null, inspectedOn: null, version: 2 },
    });
    expect((await send('PUT', `/vehicles/${HARBOUR}/tachograph`, admin, none)).status).toBe(404);
  });

  it('keeps drivers’ cards encrypted, for administrators only', async () => {
    const card = { workerId: ROBIN, engagementId: ENGAGEMENT, endsOn: from(90), downloadedOn: DAY };
    const post = (cookie: string): Promise<Response> =>
      send('POST', '/driver-cards', cookie, { id: crypto.randomUUID(), ...card });
    expect((await post(admin)).status).toBe(409);
    await choose({ driverCards: true });
    expect((await post(sam)).status).toBe(403);
    expect((await post(admin)).status).toBe(201);
    expect((await post(admin)).status).toBe(409);
    expect((await get<{ records: unknown }>('/driver-cards')).records).toMatchObject([card]);
    expect((await send('GET', '/driver-cards', sam)).status).toBe(403);
    const raw = JSON.stringify(
      (await env.DB.prepare('SELECT sealed FROM sealed_worker_records').all()).results,
    );
    expect(raw).not.toContain(from(90));
    const own = await get<Sections>(`/privacy/export?workerId=${ROBIN}`);
    expect(own.sections['driverCards']).toMatchObject([{ endsOn: from(90) }]);
  });
});

describe('own equipment in another EU country (BC122)', () => {
  const crane = {
    number: 1,
    toolId: null,
    worksiteId: HARBOUR,
    leftOn: from(-30),
    country: 'NL',
    recipient: 'Building site, Breda (synthetic)',
    vatNumber: null,
    name: 'Crane',
    identifier: 'SN-1',
    quantity: 2,
    valueCents: 4_500_000,
    document: null,
    returnedOn: null,
    returnedQuantity: null,
    notReturned: null,
    invoices: null,
  };

  it('numbers each line once, and takes back a part of it', async () => {
    const post = async (body: Body): Promise<unknown> =>
      problem(
        await send('POST', '/equipment-abroad', admin, {
          id: crypto.randomUUID(),
          ...crane,
          ...body,
        }),
      );
    const id = await add('/equipment-abroad', crane);
    expect(await post({})).toEqual([409, null, 'already-recorded']);
    for (const country of ['BE', 'GB', 'CH'])
      expect(await post({ number: 2, country })).toEqual([422, 'country', 'unknown']);
    expect(await post({ number: 2, country: 'XI' })).toEqual([201, null, null]);
    const put = async (body: Body): Promise<unknown> =>
      problem(
        await send('PUT', `/equipment-abroad/${id}`, admin, { ...crane, version: 1, ...body }),
      );
    const back = { returnedOn: DAY, returnedQuantity: 1 };
    expect(await put({ ...back, returnedQuantity: 3 })).toEqual([422, 'returnedQuantity', 'order']);
    expect(await put({ ...back, returnedOn: null, notReturned: 'Stolen' })).toEqual([
      422,
      'returnedOn',
      'required',
    ]);
    expect(await put({ ...back, returnedOn: from(-31), notReturned: 'Stolen' })).toEqual([
      422,
      'returnedOn',
      'order',
    ]);
    // A part came back: the line stays open without a reason, and closes with one.
    expect(await put(back)).toEqual([200, null, null]);
    expect(await put({ ...back, notReturned: 'Stolen', version: 2 })).toEqual([200, null, null]);
  });

  it('keeps the parts that came back earlier, in the order of their days', async () => {
    const id = await add('/equipment-abroad', { ...crane, quantity: 5 });
    const put = async (body: Body): Promise<unknown> =>
      problem(
        await send('PUT', `/equipment-abroad/${id}`, admin, {
          ...{ ...crane, quantity: 5, version: 1, returnedOn: DAY, returnedQuantity: 4 },
          ...body,
        }),
      );
    const earlier = `${from(-20)}: 2; ${from(-10)}: 1`;
    for (const [body, field, reason] of [
      [{ earlierReturns: 'two' }, 'earlierReturns', 'date'],
      [{ earlierReturns: '2027-02-30: 1' }, 'earlierReturns', 'date'],
      [{ earlierReturns: `${from(-31)}: 1` }, 'earlierReturns', 'order'],
      [{ earlierReturns: `${from(-10)}: 1; ${from(-20)}: 2` }, 'earlierReturns', 'order'],
      [{ earlierReturns: earlier, returnedOn: from(-11) }, 'returnedOn', 'order'],
      [{ earlierReturns: earlier, returnedQuantity: 3 }, 'returnedQuantity', 'order'],
      [
        { earlierReturns: earlier, returnedOn: null, returnedQuantity: null },
        'returnedOn',
        'required',
      ],
    ] as const)
      expect(await put(body), JSON.stringify(body)).toEqual([422, field, reason]);
    expect(await put({ earlierReturns: earlier })).toEqual([200, null, null]);
    expect(await get('/equipment-abroad')).toMatchObject({
      records: [{ returnedOn: DAY, returnedQuantity: 4, earlierReturns: earlier }],
    });
    // Their supervisor sees the one that is still there.
    expect(await get(`/worksites/${HARBOUR}/tools`, sam)).toMatchObject({
      abroad: [{ quantity: 1, returnedOn: null }],
    });
  });

  it('shows a supervisor the items of their site, never the value', async () => {
    await add('/equipment-abroad', { ...crane, vatNumber: 'NL000000000B00' });
    const seen = await get<{ abroad: unknown[] }>(`/worksites/${HARBOUR}/tools`, sam);
    expect(seen.abroad).toMatchObject([{ number: 1, name: 'Crane', leftOn: from(-30) }]);
    expect(JSON.stringify(seen)).not.toMatch(/4500000|valueCents|NL0000/);
    expect((await send('GET', '/equipment-abroad', sam)).status).toBe(403);
  });

  it('is kept ten years at least once a line is closed', async () => {
    const closed = { returnedOn: '2015-06-01', returnedQuantity: 2, leftOn: '2015-01-01' };
    await add('/equipment-abroad', { ...crane, ...closed });
    await add('/equipment-abroad', { ...crane, number: 2, leftOn: '2015-01-01' });
    // A part is still there; and a line that was closed only now, by its reason.
    await add('/equipment-abroad', { ...crane, ...closed, number: 3, returnedQuantity: 1 });
    await add('/equipment-abroad', {
      ...crane,
      number: 4,
      leftOn: '2015-01-01',
      notReturned: 'Sold (synthetic)',
    });
    const policy = await get('/retention-policy');
    await send('PUT', '/retention-policy', admin, { ...policy, endedRecordYears: 5 });
    await nightly();
    expect(await count('equipment_abroad WHERE number = 1')).toBe(0);
    expect(await count('equipment_abroad WHERE number > 1')).toBe(3);
  });
});
