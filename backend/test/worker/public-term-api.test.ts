import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC97 and BC117, ADRs 0221 and 0222: the term of a public works contract, for administrators. The
// count and the deadlines are the browser's (public-term-rules.spec.ts, public-rights-rules.spec.ts).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const CONTRACT = `/api/v1/projects/${PROJECT}/public-contract`;
const PATH = `/api/v1/projects/${PROJECT}/public-term`;
const CLAIM = '/api/v1/public-claims/3b1a7c52-0d4e-4f6a-8b9c-1d2e3f4a5b97';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
const facts = (over: Fields = {}): Fields => ({
  version: 0,
  termCount: 40,
  termUnit: 'working',
  saturdays: false,
  startLetterOn: addDays(today, -60),
  startOn: addDays(today, -30),
  largeWorks: null,
  termCriterion: false,
  extraDays: 0,
  balancePaidOn: null,
  acceptedDays: [],
  stoppages: [],
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
    .bind(PROJECT, SITE)
    .run();
});
const put = (path: string, body: Fields, cookie = admin) =>
  call(path, { method: 'PUT', cookie, body });
const remove = (path: string, cookie = admin) => call(path, { method: 'DELETE', cookie });
const read = async (): Promise<Fields> => json(await call(PATH, { cookie: admin }));
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const mark = async (): Promise<void> => {
  const response = await put(CONTRACT, {
    version: 0,
    authority: 'Town of Example (synthetic)',
    reference: 'SYNTH-2026-97',
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
    estimatedValueCents: 40_000_000,
  });
  expect(response.status).toBe(200);
};
/** A weather stop with two people on the same shift, and one that was withdrawn. */
const weather = async (day: string): Promise<void> => {
  const { results } = await env.DB.prepare('SELECT id FROM workers ORDER BY id LIMIT 2').all<{
    id: string;
  }>();
  const user = await env.DB.prepare('SELECT id FROM users LIMIT 1').first<{ id: string }>();
  for (const [id, withdrawn] of [
    ['stop-kept', 0],
    ['stop-withdrawn', 1],
  ] as const) {
    await env.DB.prepare(
      `INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, kept_available,
         withdrawn, version, recorded_by, recorded_at, updated_at, kind)
       VALUES (?, ?, ?, 'rain', '08:00', 0, ?, 1, ?, ?, ?, 'stopped')`,
    )
      .bind(id, SITE, withdrawn === 1 ? addDays(day, 1) : day, withdrawn, user?.id, day, day)
      .run();
    for (const worker of results)
      await env.DB.prepare(
        'INSERT INTO weather_stop_workers (stop_id, worker_id, planned) VALUES (?, ?, ?)',
      )
        .bind(id, worker.id, '[{"startsAt":"07:30","endsAt":"16:00"}]')
        .run();
  }
};

describe('the term of a public contract', () => {
  it('exists only beside a public contract', async () => {
    expect((await call(PATH, { cookie: admin })).status).toBe(404);
    expect((await put(PATH, facts())).status).toBe(404);
    expect((await remove(PATH)).status).toBe(404);
  });

  it('comes with the weather stops and the days off since the start day', async () => {
    await mark();
    expect(await read()).toMatchObject({ term: null, weather: [], daysOff: [] });
    const day = addDays(today, -5);
    await weather(day);
    const closed = { startsOn: addDays(today, 3), endsOn: addDays(today, 5) };
    const entry = (over: Fields) => ({
      id: crypto.randomUUID(),
      kind: 'rest-day',
      name: 'Rest day (synthetic)',
      origin: null,
      ...closed,
      ...over,
    });
    const added = await call('/api/v1/calendar/entries', {
      method: 'POST',
      cookie: admin,
      body: {
        entries: [
          entry({}),
          // Over before the works start, and for one site alone.
          entry({ startsOn: addDays(today, -50), endsOn: addDays(today, -49) }),
          entry({ worksiteId: SITE, startsOn: addDays(today, 9), endsOn: addDays(today, 9) }),
        ],
      },
    });
    expect(added.ok).toBe(true);
    expect((await put(PATH, facts())).status).toBe(200);
    expect(await read()).toMatchObject({
      term: { ...facts(), version: 1, projectId: PROJECT },
      weather: [
        {
          day,
          kind: 'stopped',
          stoppedAt: '08:00',
          resumedAt: null,
          planned: [{ startsAt: '07:30', endsAt: '16:00' }],
        },
      ],
      daysOff: [{ from: closed.startsOn, to: closed.endsOn }],
    });
  });

  it('lists the running terms with their days off, for administrators', async () => {
    const running = async (): Promise<Fields[]> =>
      (await json<{ terms: Fields[] }>(await call('/api/v1/public-terms', { cookie: admin })))
        .terms;
    await mark();
    expect(await running()).toEqual([]);
    const { termCount, termUnit, saturdays, startOn, extraDays, acceptedDays, stoppages } = facts();
    expect((await put(PATH, facts({ termCount: null, termUnit: null }))).status).toBe(200);
    expect(await running()).toEqual([]);
    expect((await put(PATH, facts({ version: 1 }))).status).toBe(200);
    // The same days off as on the contract's own page: two entries of one day count once.
    const day = addDays(today, 3);
    const entries = ['a', 'b'].map((name) => ({
      id: crypto.randomUUID(),
      kind: 'rest-day',
      name,
      origin: null,
      startsOn: day,
      endsOn: day,
    }));
    const added = await call('/api/v1/calendar/entries', {
      method: 'POST',
      cookie: admin,
      body: { entries },
    });
    expect(added.ok).toBe(true);
    const expected = {
      projectId: PROJECT,
      contract: 'public',
      term: { termCount, termUnit, saturdays, startOn, extraDays, acceptedDays, stoppages },
      daysOff: [{ from: day, to: day }],
    };
    expect(await running()).toMatchObject([expected]);
    expect((await read())['daysOff']).toEqual(expected.daysOff);
    expect(Object.keys((await running())[0] ?? {}).sort()).toEqual([
      'contract',
      'daysOff',
      'projectId',
      'projectLabel',
      'term',
    ]);
    for (const demo of [DEMO.supervisor, DEMO.employee])
      expect((await call('/api/v1/public-terms', { cookie: await signIn(demo) })).status).toBe(403);
    expect((await call('/api/v1/public-terms')).status).toBe(401);
    // Completed works, and an archived project, ask for nothing.
    for (const [set, undo] of [
      [
        "public_contracts SET completed_on = '2026-12-01'",
        'public_contracts SET completed_on = NULL',
      ],
      ["projects SET state = 'archived'", "projects SET state = 'active'"],
    ] as const) {
      await env.DB.prepare(`UPDATE ${set}`).run();
      expect(await running()).toEqual([]);
      await env.DB.prepare(`UPDATE ${undo}`).run();
    }
    expect(await running()).toHaveLength(1);
  });

  it('lists contracts with an unpaid claim, a stop or no start day (BC117)', async () => {
    const waiting = async (): Promise<Fields[]> =>
      (await json<{ waiting: Fields[] }>(await call('/api/v1/public-terms', { cookie: admin })))
        .waiting;
    const set = (sql: string, ...values: unknown[]) =>
      env.DB.prepare(`UPDATE ${sql}`)
        .bind(...values)
        .run();
    await mark();
    expect(await waiting()).toEqual([]);
    await set('public_contracts SET concluded_on = ?', addDays(today, -130));
    const contract = { projectId: PROJECT, processingDays: 30, verificationDays: null };
    expect(await waiting()).toMatchObject([{ ...contract, term: null, claims: [] }]);
    // Started and without a stop: nothing to say.
    expect((await put(PATH, facts())).status).toBe(200);
    expect(await waiting()).toEqual([]);
    const from = addDays(today, -20);
    expect((await put(PATH, facts({ version: 1, stoppages: [{ from }] }))).status).toBe(200);
    expect(await waiting()).toMatchObject([
      { concludedOn: addDays(today, -130), term: { stoppages: [{ from, restartedOn: null }] } },
    ]);
    // After the completion only a claim still counts.
    await set('public_contracts SET completed_on = ?', today);
    expect(await waiting()).toEqual([]);
    await env.DB.prepare(
      "INSERT INTO public_claims (id, project_id, label, amount_cents, received_on, updated_at) VALUES ('c1', ?, '1', 100, ?, ?)",
    )
      .bind(PROJECT, addDays(today, -90), today)
      .run();
    const [found] = await waiting();
    expect(found).toMatchObject({ concludedOn: null, term: { stoppages: [] } });
    // The claim's days, never its amount.
    expect(found?.['claims']).toEqual([
      {
        label: '1',
        receivedOn: addDays(today, -90),
        recordOn: null,
        invoiceOn: null,
        suspendedDays: 0,
        paidOn: null,
        slowNoticeOn: null,
      },
    ]);
    // The decree sets no payment period for a public undertaking.
    await set("public_contracts SET buyer = 'undertaking'");
    expect(await waiting()).toEqual([]);
    await set("public_contracts SET buyer = 'authority'");
    await set('public_claims SET paid_on = ?', today);
    expect(await waiting()).toEqual([]);
    await set('public_claims SET paid_on = NULL');
    await set("projects SET state = 'archived'");
    expect(await waiting()).toEqual([]);
  });

  it('saves against the version read and writes no day in the audit', async () => {
    await mark();
    expect((await put(PATH, facts())).status).toBe(200);
    // The same request again changes nothing.
    expect(await json(await put(PATH, facts()))).toMatchObject({ term: { version: 1 } });
    expect(await refusal(await put(PATH, facts({ extraDays: 3 })))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const [a, b] = [addDays(today, -20), addDays(today, -10)];
    const changed = await put(
      PATH,
      facts({
        version: 1,
        acceptedDays: [b, a, b],
        stoppages: [{ from: b }, { from: a, restartedOn: b }],
      }),
    );
    // In order, each day once; a stop without a restart day still lasts.
    expect(await json(changed)).toMatchObject({
      term: {
        version: 2,
        acceptedDays: [a, b],
        stoppages: [
          { from: a, restartedOn: b },
          { from: b, restartedOn: null },
        ],
      },
    });
    expect((await remove(PATH)).status).toBe(200);
    expect(await read()).toMatchObject({ term: null });
    const { results } = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events WHERE action LIKE 'project.public-term%'
       ORDER BY rowid`,
    ).all<{ action: string; metadata: string }>();
    expect(results).toEqual([
      { action: 'project.public-term-saved', metadata: '{"version":1}' },
      { action: 'project.public-term-saved', metadata: '{"version":2}' },
      { action: 'project.public-term-removed', metadata: '{}' },
    ]);
  });

  const [early, late, future] = [addDays(today, -9), addDays(today, -3), addDays(today, 1)];
  it.each([
    [{ version: undefined }, 'version', 'required'],
    [{ termCount: 0 }, 'termCount', 'range'],
    [{ termUnit: 'weeks' }, 'termUnit', 'unknown'],
    [{ termUnit: null }, 'termUnit', 'required'],
    [{ termCount: null }, 'termCount', 'required'],
    [{ saturdays: null }, 'saturdays', 'required'],
    [{ startLetterOn: future }, 'startLetterOn', 'not-after-today'],
    [{ startLetterOn: late, startOn: early }, 'startOn', 'order'],
    [{ largeWorks: 'yes' }, 'largeWorks', 'boolean'],
    [{ termCriterion: null }, 'termCriterion', 'required'],
    [{ extraDays: -1 }, 'extraDays', 'range'],
    [{ balancePaidOn: future }, 'balancePaidOn', 'not-after-today'],
    [{ acceptedDays: 'all' }, 'acceptedDays', 'required'],
    [{ acceptedDays: ['10 March'] }, 'acceptedDays', 'date'],
    [{ acceptedDays: [future] }, 'acceptedDays', 'not-after-today'],
    [{ acceptedDays: Array(401).fill(early) }, 'acceptedDays', 'too-many'],
    [{ stoppages: [null] }, 'stoppages', 'date'],
    [{ stoppages: [{ from: early, restartedOn: 'soon' }] }, 'stoppages', 'date'],
    [{ stoppages: [{ from: future }] }, 'stoppages', 'not-after-today'],
    [{ stoppages: [{ from: early, restartedOn: early }] }, 'stoppages', 'order'],
    [{ stoppages: [{ from: early }, { from: late }] }, 'stoppages', 'overlap'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    await mark();
    expect(await refusal(await put(PATH, facts(over)))).toEqual([422, field, reason]);
  });

  it('is for administrators, and keeps the contract marked while it is there', async () => {
    await mark();
    expect((await put(PATH, facts())).status).toBe(200);
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await put(PATH, facts({ version: 1 }), cookie)).status).toBe(403);
      expect((await remove(PATH, cookie)).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    expect(await refusal(await remove(CONTRACT))).toEqual([409, undefined, 'has-claims']);
    expect((await remove(PATH)).status).toBe(200);
    expect((await remove(CONTRACT)).status).toBe(200);
  });

  it('gives a supervisor the days, never the fine, the last payment or a site’s name', async () => {
    await mark();
    await weather(addDays(today, -5));
    await put(PATH, facts({ stoppages: [{ from: early }], balancePaidOn: late }));
    await put(CLAIM, {
      projectId: PROJECT,
      version: 0,
      label: '1',
      amountCents: 12_345_678,
      receivedOn: addDays(today, -99),
      slowNoticeOn: late,
    });
    const supervisor = await signIn(DEMO.supervisor);
    const text = await (
      await call(`/api/v1/worksites/${SITE}/public-contract`, { cookie: supervisor })
    ).text();
    expect(JSON.parse(text)).toMatchObject({
      claims: [{ slowNoticeOn: late }],
      term: {
        term: { termCount: 40, stoppages: [{ from: early, restartedOn: null }] },
        weather: [{ kind: 'stopped' }],
        daysOff: [],
      },
    });
    expect(text).not.toMatch(/12345678|valueCents|termCriterion|balancePaidOn|siteLabel/);
  });

  it('keeps the day of a notice with its claim, and refuses one before the claim', async () => {
    await mark();
    const claim = {
      projectId: PROJECT,
      version: 0,
      label: '1',
      amountCents: 100,
      receivedOn: late,
    };
    expect(await refusal(await put(CLAIM, { ...claim, slowNoticeOn: early }))).toEqual([
      422,
      'slowNoticeOn',
      'order',
    ]);
    expect(await json(await put(CLAIM, { ...claim, slowNoticeOn: late }))).toMatchObject({
      claim: { slowNoticeOn: late, version: 1 },
    });
  });
});
