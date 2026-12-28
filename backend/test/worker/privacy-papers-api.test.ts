import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC63, ADR 0119: the settings behind the company's privacy papers, what it filled in, and its log
// of requests and incidents.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const PAPERS = '/api/v1/privacy-papers';
const LOG = '/api/v1/privacy-log';
const CHOICES = '/api/v1/company-choices';

interface Papers {
  settings: Record<string, unknown>;
  answers: { contact: string; bases: Record<string, string> };
  draft: { settings: Record<string, unknown>; at: string; byName: string | null } | null;
  version: number;
}

async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const papers = async () => json<Papers>(await call(PAPERS, { cookie: admin }));
const save = (body: unknown) => call(PAPERS, { method: 'PUT', cookie: admin, body });
const choose = async (values: Readonly<Record<string, unknown>>): Promise<void> => {
  const current = await json<object>(await call(CHOICES, { cookie: admin }));
  const saved = await call(CHOICES, {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...values },
  });
  expect(saved.status).toBe(200);
};
const reason = async (response: Response): Promise<unknown[]> => {
  const { reason } = await json<{ reason: string }>(response);
  return [response.status, reason];
};

describe('privacy papers', () => {
  it('names the settings, and remembers which ones a draft was made from', async () => {
    const before = await papers();
    expect(before).toMatchObject({ draft: null, version: 0 });
    expect(before.settings).toMatchObject({
      'choice.workerTrips': false,
      'choice.accidentLog': false,
      'period.time': null,
      'period.receipts': 7,
      'period.photoDays': 730,
      'holds.mileage': false,
      'holds.customers': false,
      'service.photos': true,
    });
    expect(before.settings).not.toHaveProperty('choice.regionalDust');

    const answers = { contact: 'Office, office@example.invalid', bases: { time: 'Legal duty' } };
    const kept = await save({ answers, draftOf: before.settings, version: 0 });
    expect(kept.status).toBe(200);
    expect(await kept.json()).toMatchObject({
      answers,
      draft: { settings: before.settings, byName: 'Alex Admin (demo)' },
      version: 1,
    });

    await choose({ workerTrips: true });
    const after = await papers();
    expect(after.settings['choice.workerTrips']).toBe(true);
    expect(after.draft?.settings['choice.workerTrips']).toBe(false);

    // A draft of what the page showed earlier is not what the settings say now.
    expect(await reason(await save({ answers, draftOf: before.settings, version: 1 }))).toEqual([
      409,
      'settings-changed',
    ]);
    // Saving answers alone keeps the last draft.
    const more = { ...answers, contact: 'Someone else' };
    expect((await save({ answers: more, version: 1 })).status).toBe(200);
    expect(await papers()).toMatchObject({ answers: more, draft: after.draft, version: 2 });
    expect(await reason(await save({ answers, version: 1 }))).toEqual([409, 'stale-version']);
    expect((await save({ answers: { bases: { x: 'y' } }, version: 2 })).status).toBe(422);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'privacy-papers' ORDER BY rowid",
    ).all();
    expect(audit.results).toEqual([
      { action: 'privacy-papers.draft', metadata: '{}' },
      { action: 'privacy-papers.update', metadata: '{}' },
    ]);
  });

  it('keeps who else gets the data, also for a page that does not know the list', async () => {
    const recipients = [
      {
        name: 'Payroll (demo)',
        purpose: 'Wages',
        about: 'workers',
        role: 'processor',
        agreementOn: '2026-01-12',
      },
    ];
    expect((await save({ answers: { recipients }, version: 0 })).status).toBe(200);
    expect((await save({ answers: { contact: 'Desk 1' }, version: 1 })).status).toBe(200);
    expect(await papers()).toMatchObject({ answers: { contact: 'Desk 1', recipients } });
    expect((await save({ answers: { recipients: [{ name: 'x' }] }, version: 2 })).status).toBe(422);
    expect((await save({ answers: { recipients: [] }, version: 2 })).status).toBe(200);
    expect(await papers()).toMatchObject({ answers: { recipients: [] } });
  });

  it('sees records that exist while their choice is off', async () => {
    await env.DB.prepare(
      "INSERT INTO own_tools (id, worker_id, trade, starts_on, created_at) VALUES (?, ?, 'joinery', '2026-01-01', '2026-01-01T00:00:00Z')",
    )
      .bind(crypto.randomUUID(), ROBIN)
      .run();
    expect((await papers()).settings).toMatchObject({
      'choice.payOwnTools': false,
      'holds.payRecords': true,
    });
  });
});

describe('the privacy log', () => {
  const request = (overrides: Readonly<Record<string, unknown>> = {}) => ({
    id: crypto.randomUUID(),
    kind: 'request',
    receivedOn: '2025-03-10',
    requestType: 'access',
    workerId: ROBIN,
    who: null,
    extended: false,
    note: 'By letter',
    closedOn: null,
    ...overrides,
  });
  const incident = (overrides: Readonly<Record<string, unknown>> = {}) => ({
    id: crypto.randomUUID(),
    kind: 'incident',
    noticedAt: '2025-03-10T08:00:00.000Z',
    authority: 'open',
    authorityAt: null,
    peopleToldOn: null,
    note: 'A phone was lost',
    closedOn: null,
    ...overrides,
  });
  const post = (body: unknown, cookie = admin) => call(LOG, { method: 'POST', cookie, body });
  const put = (id: string, body: unknown) =>
    call(`${LOG}/${id}`, { method: 'PUT', cookie: admin, body });
  const list = async () =>
    json<{ enabled: boolean; years: number; entries: { id: string; version: number }[] }>(
      await call(LOG, { cookie: admin }),
    );

  it('records, changes and removes lines only while the company keeps the log', async () => {
    const one = request();
    expect(await reason(await post(one))).toEqual([409, 'choice-off']);
    await choose({ privacyLog: true });
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reason(await post({ ...one, note: null }))).toEqual([409, 'mutation-reused']);
    const two = incident();
    expect((await post(two)).status).toBe(201);
    const listed = (await list()).entries;
    expect(listed).toHaveLength(2);
    expect(listed).toContainEqual(expect.objectContaining({ ...one, version: 1 }));
    expect(listed).toContainEqual(expect.objectContaining({ ...two, version: 1 }));

    const answered = { ...one, closedOn: '2025-04-01', version: 1 };
    expect((await put(one.id, answered)).status).toBe(200);
    expect(await reason(await put(one.id, { ...answered, note: 'Again' }))).toEqual([
      409,
      'stale-version',
    ]);
    // A request does not turn into an incident.
    expect((await put(one.id, { ...two, version: 2 })).status).toBe(422);
    expect((await put(crypto.randomUUID(), answered)).status).toBe(404);
    // An open line comes before a closed one.
    expect((await list()).entries.map((entry) => entry.id)).toEqual([two.id, one.id]);

    await choose({ privacyLog: false });
    expect(await list()).toEqual({ enabled: false, years: 5, entries: [] });
    expect(await reason(await put(two.id, { ...two, version: 1 }))).toEqual([409, 'choice-off']);
    await choose({ privacyLog: true });
    const gone = await call(`${LOG}/${two.id}`, { method: 'DELETE', cookie: admin });
    expect(gone.status).toBe(200);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'privacy-log' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['privacy-log.added', { kind: 'request', version: 1 }],
      ['privacy-log.added', { kind: 'incident', version: 1 }],
      ['privacy-log.changed', { kind: 'request', version: 2 }],
      ['privacy-log.removed', { kind: 'incident', version: 1 }],
    ]);
  });

  it('refuses supervisors, workers and visitors', async () => {
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      expect((await call(PAPERS, { cookie })).status).toBe(403);
      expect(
        (await call(PAPERS, { method: 'PUT', cookie, body: { answers: {}, version: 0 } })).status,
      ).toBe(403);
      expect((await call(LOG, { cookie })).status).toBe(403);
      expect((await post(request(), cookie)).status).toBe(403);
      const path = `${LOG}/${crypto.randomUUID()}`;
      expect((await call(path, { method: 'PUT', cookie, body: {} })).status).toBe(403);
      expect((await call(path, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PAPERS)).status).toBe(401);
    expect((await call(LOG)).status).toBe(401);
  });

  it('deletes closed lines after the company’s years, and never an open one', async () => {
    await choose({ privacyLog: true, privacyLogYears: 2 });
    const year = new Date().getFullYear();
    const on = (back: number, day: string) => `${String(year - back)}-${day}`;
    const old = request({ receivedOn: on(4, '01-10'), closedOn: on(4, '02-01') });
    const recent = request({ receivedOn: on(4, '01-10'), closedOn: on(1, '02-01') });
    const open = request({ receivedOn: on(4, '01-10') });
    for (const line of [old, recent, open]) expect((await post(line)).status).toBe(201);
    await choose({ privacyLog: false });
    await runMaintenance();
    const left = await env.DB.prepare('SELECT id FROM privacy_log').all<{ id: string }>();
    expect(left.results.map((r) => r.id).sort()).toEqual([recent.id, open.id].sort());
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      privacyLog: { entries: 1, auditEvents: 1 },
      years: { privacyLogYears: 2 },
    });
  });
});
