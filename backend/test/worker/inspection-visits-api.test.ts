import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC92, ADR 0159: visits by an inspectorate, encrypted. The last days are in
// test/domain/inspection-visits.test.ts.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const UNLOCKED = { OFFICIAL_ID_KEY: KEY };
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
/** Nobody supervises this one. */
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const VISIT = '6e3d9f25-4a7b-4c8d-8e9f-1b2c3d4e5f92';
const OTHER = '6e3d9f25-4a7b-4c8d-8e9f-1b2c3d4e5f93';
const PROOFS = '6e3d9f25-4a7b-4c8d-8e9f-1b2c3d4e5fa1';
const RAIL = '6e3d9f25-4a7b-4c8d-8e9f-1b2c3d4e5fa2';
const PHOTO = '6e3d9f25-4a7b-4c8d-8e9f-1b2c3d4e5fb1';
const today = localDateIn(new Date(), 'Europe/Brussels');
const ago = (days: number): string => addDays(today, -days);

type Fields = Record<string, unknown>;
interface Visit extends Fields {
  readonly id: string;
  readonly version: number;
  readonly lines: Fields[];
  readonly photos: Fields[];
}
let admin = '';
let supervisor = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  supervisor = await signIn(DEMO.supervisor);
});
const send = (
  method: string,
  path: string,
  body?: Fields,
  cookie = admin,
  keys: { OFFICIAL_ID_KEY?: string } = UNLOCKED,
) =>
  call(`/api/v1${path}`, {
    method,
    cookie,
    env: keys,
    ...(body === undefined ? {} : { body }),
  });
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const choose = async (fields: Fields): Promise<void> => {
  const current = await json<Fields>(await send('GET', '/company-choices'));
  expect((await send('PUT', '/company-choices', { ...current, ...fields })).status).toBe(200);
};
const line = (over: Fields = {}): Fields => ({
  id: PROOFS,
  kind: 'papers',
  ordered: false,
  text: 'Synthetic training proofs',
  atOnce: false,
  dueOn: ago(1),
  doneOn: null,
  place: 'dossier',
  ...over,
});
const rail = (over: Fields = {}): Fields =>
  line({
    id: RAIL,
    kind: 'repair',
    ordered: true,
    text: 'Synthetic guard rail',
    atOnce: true,
    dueOn: null,
    place: null,
    ...over,
  });
const visit = (over: Fields = {}): Fields => ({
  id: VISIT,
  worksiteId: SITE,
  visitedOn: ago(8),
  authority: 'labour',
  authorityName: 'Synthetic inspectorate',
  reference: 'SYNTH-VISIT-1',
  lines: [line(), rail()],
  letters: [],
  stop: null,
  closedOn: null,
  ...over,
});
const stop = (over: Fields = {}): Fields => ({
  orderedOn: ago(1),
  oral: true,
  part: 'Synthetic scaffold',
  writtenOn: null,
  liftedOn: null,
  ...over,
});
const list = async (): Promise<{ enabled: boolean; years: number; visits: Visit[] }> =>
  json(await send('GET', '/inspection-visits'));
const jpeg = (): Uint8Array => {
  const bytes = new Uint8Array(64).fill(1);
  bytes.set([0xff, 0xd8, 0xff, 0xe0]);
  return bytes;
};
const upload = (id: string, lineId: string | null, cookie: string) =>
  worker.fetch(
    new Request(
      `${ORIGIN}/api/v1/inspection-visits/${VISIT}/photos/${id}${lineId === null ? '' : `?line=${lineId}`}`,
      {
        method: 'PUT',
        headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
        body: jpeg(),
      },
    ),
    workerEnv(UNLOCKED),
  );
const objects = async (): Promise<number> => (await env.FILES.list()).objects.length;
const nightly = () =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv({ DEV_SIGN_IN: undefined }),
  );

describe('visits by an inspectorate', () => {
  it('names the snag or the equipment inspection that is the proof, until it is deleted', async () => {
    await choose({ inspectionVisits: true, equipmentRegister: true });
    const snag = crypto.randomUUID();
    const report = crypto.randomUUID();
    const done = async (path: string, body: Fields): Promise<void> => {
      const response = await send('POST', path, body);
      expect(response.status, await response.clone().text()).toBe(201);
    };
    await done(`/worksites/${SITE}/snags`, {
      id: snag,
      location: 'Stairs',
      description: 'Rail is loose',
    });
    await done('/equipment-inspections', {
      id: report,
      kind: 'scaffold',
      equipment: 'Tower (demo)',
      identifier: 'T-1',
      inspectedOn: ago(2),
      inspectedBy: 'Synthetic service',
      result: 'clear',
    });
    const lines = [
      line({ place: 'equipment', itemId: report }),
      rail({ place: 'snags', itemId: snag }),
    ];
    const post = (over: Fields) => send('POST', '/inspection-visits', visit(over));
    for (const [over, reason] of [
      [{ lines: [line({ place: 'dossier', itemId: snag })] }, 'place'],
      [{ lines: [line({ place: 'equipment', itemId: snag })] }, 'unknown'],
      [{ lines: [line({ place: 'snags', itemId: PHOTO })] }, 'unknown'],
      // A snag of another site.
      [{ lines, worksiteId: YARD }, 'unknown'],
    ] as const)
      expect(await refusal(await post(over))).toEqual([422, 'lines', reason]);
    expect((await post({ lines })).status).toBe(201);
    const shown = async () => (await list()).visits[0]?.lines;
    expect(await shown()).toMatchObject([
      { itemId: report, item: { label: 'Tower (demo) T-1', day: ago(2) } },
      { itemId: snag, item: { label: 'Stairs: Rail is loose', day: null } },
    ]);
    const { results } = await env.DB.prepare('SELECT * FROM inspection_visits').all();
    expect(JSON.stringify(results)).not.toContain(snag);

    expect((await send('DELETE', `/equipment-inspections/${report}`)).ok).toBe(true);
    const left = (await list()).visits[0];
    expect(left?.lines[0]).toMatchObject({ place: 'equipment', itemId: null, item: null });
    // What the page then sends back is accepted.
    const again = { ...visit({ lines: left?.lines ?? [] }), version: 1 };
    expect((await send('PUT', `/inspection-visits/${VISIT}`, again)).status).toBe(200);
  });

  it('keeps nothing until the company chooses to', async () => {
    expect(await list()).toEqual({ enabled: false, years: 5, visits: [] });
    expect(await refusal(await send('POST', '/inspection-visits', visit()))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    const repairs = await send(
      'GET',
      `/worksites/${SITE}/inspection-repairs`,
      undefined,
      supervisor,
    );
    expect(await json(repairs)).toEqual({ repairs: [] });
  });

  it('adds once, changes against the version read, and stores no fact readably', async () => {
    await choose({ inspectionVisits: true });
    const letter = {
      id: PROOFS,
      kind: 'proposal',
      presentedOn: ago(3),
      remindedOn: null,
      dueOn: null,
      answeredOn: null,
      paidOn: null,
    };
    const full = visit({ letters: [letter] });
    expect((await send('POST', '/inspection-visits', full)).status).toBe(201);
    expect((await send('POST', '/inspection-visits', full)).status).toBe(200);
    expect(
      await refusal(await send('POST', '/inspection-visits', visit({ reference: 'other' }))),
    ).toEqual([409, undefined, 'mutation-reused']);
    expect((await list()).visits).toEqual([
      {
        ...full,
        version: 1,
        siteLabel: 'Harbour Lane 12 (demo)',
        lines: [line(), rail()].map((one) => ({ ...one, itemId: null, item: null })),
        letters: [{ ...letter, defenceBy: addDays(ago(3), 29), payBy: null, appealBy: null }],
        stopAppealBy: null,
        photos: [],
      },
    ]);
    const row = await env.DB.prepare('SELECT * FROM inspection_visits').first<Fields>();
    expect(Object.keys(row ?? {}).sort()).toEqual(
      ['closed_on', 'created_at', 'id', 'sealed', 'updated_at', 'version', 'worksite_id'].sort(),
    );
    expect(JSON.stringify(row)).not.toMatch(/ynthetic|SYNTH|labour|proposal/);

    expect(
      (
        await send('PUT', `/inspection-visits/${VISIT}`, {
          ...full,
          version: 1,
          reference: 'SYNTH-VISIT-2',
        })
      ).status,
    ).toBe(200);
    expect(
      await refusal(
        await send('PUT', `/inspection-visits/${VISIT}`, {
          ...full,
          version: 1,
          reference: 'SYNTH-VISIT-3',
        }),
      ),
    ).toEqual([409, undefined, 'stale-version']);
    const { results } = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE action LIKE 'inspection-visit%'`,
    ).all<{ metadata: string }>();
    expect(results.length).toBeGreaterThan(2);
    expect(JSON.stringify(results)).not.toMatch(/ynthetic|SYNTH/);
  });

  it('lets the site’s supervisor see only repairs, and finish one with a photo', async () => {
    await choose({ inspectionVisits: true });
    await send('POST', '/inspection-visits', visit({ stop: stop() }));
    await send(
      'POST',
      '/inspection-visits',
      visit({ id: OTHER, worksiteId: YARD, lines: [rail()] }),
    );
    const path = `/worksites/${SITE}/inspection-repairs`;
    const repairs = async (): Promise<Fields[]> =>
      (await json<{ repairs: Fields[] }>(await send('GET', path, undefined, supervisor))).repairs;
    const open = {
      visitId: VISIT,
      lineId: RAIL,
      text: 'Synthetic guard rail',
      ordered: true,
      atOnce: true,
      dueOn: null,
      doneOn: null,
      photoIds: [],
    };
    expect(await repairs()).toEqual([open]);

    expect((await upload(PHOTO, RAIL, supervisor)).status).toBe(201);
    expect((await upload(PHOTO, RAIL, supervisor)).status).toBe(200);
    // Not to the papers the office answers, nor to the order itself.
    expect((await upload(crypto.randomUUID(), PROOFS, supervisor)).status).toBe(404);
    expect((await upload(crypto.randomUUID(), null, supervisor)).status).toBe(404);
    const finish = (visitId: string, lineId: string) =>
      send('POST', `/inspection-visits/${visitId}/repairs/${lineId}/finish`, undefined, supervisor);
    expect(await json(await finish(VISIT, RAIL))).toEqual({ doneOn: today });
    expect(await json(await finish(VISIT, RAIL))).toEqual({ doneOn: today });
    expect((await finish(VISIT, PROOFS)).status).toBe(404);
    expect(await repairs()).toEqual([{ ...open, doneOn: today, photoIds: [PHOTO] }]);
    const picture = `/inspection-visits/${VISIT}/photos/${PHOTO}`;
    const read = await send('GET', picture, undefined, supervisor);
    expect(read.headers.get('content-type')).toBe('image/jpeg');
    expect(new Uint8Array(await read.arrayBuffer())).toEqual(jpeg());
    // The bucket holds it encrypted, and nothing opens it without the key.
    const row = await env.DB.prepare('SELECT object_key FROM inspection_visit_photos').first<{
      object_key: string;
    }>();
    const kept = await env.FILES.get(row?.object_key ?? '');
    const raw = new Uint8Array((await kept?.arrayBuffer()) ?? new ArrayBuffer(0));
    expect(raw.byteLength).toBe(64 + 1 + 12 + 16);
    expect(Array.from(raw).join()).not.toContain('1,1,1,1,1,1');
    expect((await send('GET', picture, undefined, admin, {})).status).toBe(503);
    const wrong = { OFFICIAL_ID_KEY: btoa('k'.repeat(32)) };
    expect((await send('GET', picture, undefined, admin, wrong)).status).toBe(503);

    // Another site, and everything the office keeps, does not exist for them.
    const yard = `/worksites/${YARD}/inspection-repairs`;
    expect((await send('GET', yard, undefined, supervisor)).status).toBe(404);
    expect((await finish(OTHER, RAIL)).status).toBe(404);
    for (const [method, url] of [
      ['GET', '/inspection-visits'],
      ['GET', `/inspection-visits/${VISIT}/shifts`],
      ['DELETE', `/inspection-visits/${VISIT}`],
      ['DELETE', picture],
    ] as const)
      expect((await send(method, url, undefined, supervisor)).status).toBe(403);
    const employee = await signIn(DEMO.employee);
    expect((await send('GET', path, undefined, employee)).status).toBe(403);
    expect((await send('GET', picture, undefined, employee)).status).toBe(403);

    // The supervisor's change is a new version, so the office cannot overwrite it unseen.
    expect(
      await refusal(
        await send(
          'PUT',
          `/inspection-visits/${VISIT}`,
          visit({ version: 1, reference: 'SYNTH-VISIT-2' }),
        ),
      ),
    ).toEqual([409, undefined, 'stale-version']);
  });

  it('lists the shifts planned after an order, removes none, and stays open until it is lifted', async () => {
    await choose({ inspectionVisits: true });
    await send('POST', '/inspection-visits', visit({ stop: stop() }));
    const plan = [-1, 0, 1, 2].map((days, index) =>
      env.DB.prepare(
        `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
         SELECT ?, w.id, ?, ?, '07:30', '16:00', ?, '2026-01-05T08:00:00Z' FROM workers w
         ORDER BY w.id LIMIT 1`,
      ).bind(`synth-shift-${String(index)}`, SITE, addDays(today, days), DEMO.admin),
    );
    const before = await env.DB.prepare('SELECT count(*) AS n FROM shifts').first<{ n: number }>();
    await env.DB.batch(plan);
    const shifts = async (): Promise<Fields[]> =>
      (await json<{ shifts: Fields[] }>(await send('GET', `/inspection-visits/${VISIT}/shifts`)))
        .shifts;
    const days = (await shifts()).map(({ date }) => date);
    expect(days).toEqual(expect.arrayContaining([today, addDays(today, 1), addDays(today, 2)]));
    expect(days).not.toContain(ago(1));
    const after = await env.DB.prepare('SELECT count(*) AS n FROM shifts').first<{ n: number }>();
    expect(after?.n).toBe((before?.n ?? 0) + 4);

    const close = (order: Fields) =>
      send(
        'PUT',
        `/inspection-visits/${VISIT}`,
        visit({ version: 1, closedOn: today, stop: order }),
      );
    expect(await refusal(await close(stop()))).toEqual([422, 'closedOn', 'stop-not-lifted']);
    expect((await close(stop({ liftedOn: today }))).status).toBe(200);
    expect(await shifts()).toEqual([]);
  });

  it('gives the Overview the first open day, and nothing without the key', async () => {
    const day = async (keys = UNLOCKED as { OFFICIAL_ID_KEY?: string }): Promise<unknown> =>
      (await json(await send('GET', '/office-reminders', undefined, admin, keys)))['inspectionDay'];
    expect(await day()).toBeNull();
    await choose({ inspectionVisits: true });
    await send('POST', '/inspection-visits', visit({ lines: [line()] }));
    expect(await day()).toBe(ago(1));
    expect(await day({})).toBeNull();
    const other = btoa(String.fromCharCode(...Array.from({ length: 32 }, () => 7)));
    expect(await day({ OFFICIAL_ID_KEY: other })).toBeNull();
    expect(
      (await send('GET', '/inspection-visits', undefined, admin, { OFFICIAL_ID_KEY: other }))
        .status,
    ).toBe(503);
  });

  it('neither reads nor saves without a key, but removes a visit with its photos', async () => {
    await choose({ inspectionVisits: true });
    await send('POST', '/inspection-visits', visit());
    const before = await objects();
    expect((await upload(PHOTO, null, admin)).status).toBe(201);
    expect((await list()).visits[0]?.photos).toEqual([{ id: PHOTO, visitId: VISIT, lineId: null }]);
    const missing = [503, undefined, 'personal-data-key-missing'];
    const locked = (method: string, path: string, body?: Fields, cookie = admin) =>
      send(method, path, body, cookie, {});
    expect(await refusal(await locked('GET', '/inspection-visits'))).toEqual(missing);
    expect(await refusal(await locked('POST', '/inspection-visits', visit({ id: OTHER })))).toEqual(
      missing,
    );
    const repairs = `/worksites/${SITE}/inspection-repairs`;
    expect(await refusal(await locked('GET', repairs, undefined, supervisor))).toEqual(missing);
    await choose({ inspectionVisits: false });
    expect(await list()).toMatchObject({ enabled: false, visits: [{ id: VISIT }] });
    expect((await locked('DELETE', `/inspection-visits/${VISIT}`)).status).toBe(200);
    expect(await objects()).toBe(before);
    expect((await list()).visits).toEqual([]);
  });

  it.each([
    [{ worksiteId: OTHER }, 'worksiteId', 'unknown'],
    [{ visitedOn: addDays(today, 1) }, 'visitedOn', 'not-after-today'],
    [{ authority: 'police' }, 'authority', 'unknown'],
    [{ lines: [line(), line()] }, 'lines', 'duplicate'],
    [{ lines: [line({ dueOn: ago(9) })] }, 'lines', 'order'],
    [{ lines: [line({ text: '' })] }, 'text', 'required'],
    [{ lines: 'all' }, 'lines', 'unknown'],
    [{ stop: stop({ writtenOn: ago(2) }) }, 'stop', 'order'],
    [{ closedOn: ago(9) }, 'closedOn', 'order'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    await choose({ inspectionVisits: true });
    expect(await refusal(await send('POST', '/inspection-visits', visit(over)))).toEqual([
      422,
      field,
      reason,
    ]);
  });

  it('goes with its photos after the company’s years, once closed or its site archived', async () => {
    await choose({ inspectionVisits: true, inspectionVisitYears: 1 });
    const old = { visitedOn: ago(900), lines: [] };
    await send('POST', '/inspection-visits', visit({ ...old, closedOn: ago(800) }));
    await send('POST', '/inspection-visits', visit({ ...old, id: OTHER }));
    const before = await objects();
    expect((await upload(PHOTO, null, admin)).status).toBe(201);
    await choose({ inspectionVisits: false });
    await nightly();
    // The open one stays while its site is in use.
    expect((await list()).visits.map(({ id }) => id)).toEqual([OTHER]);
    expect(await objects()).toBe(before);
    const events = await env.DB.prepare(
      'SELECT count(*) AS n FROM audit_events WHERE resource_id = ?',
    )
      .bind(VISIT)
      .first<{ n: number }>();
    expect(events?.n).toBe(0);
    await env.DB.prepare("UPDATE worksites SET state = 'archived', updated_at = ? WHERE id = ?")
      .bind(`${ago(800)}T08:00:00Z`, SITE)
      .run();
    await nightly();
    expect((await list()).visits).toEqual([]);
  });
});
