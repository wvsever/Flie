import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC60, ADR 0128: letters about a fine on a company vehicle, a company choice that is off by
// default. All vehicles and letters here are invented.
const PATH = '/api/v1/vehicle-letters';
const VAN = 'aaaaaaaa-1111-4222-8333-000000000060';
const today = localDateIn(new Date(), 'Europe/Brussels');
const facts = addDays(today, -20);
const at = '2026-01-05T08:00:00.000Z';

let admin = '';
let workerId = '';
let workerName = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const row = await env.DB.prepare(
    'SELECT id, display_name FROM workers WHERE user_id IS NULL ORDER BY id LIMIT 1',
  ).first<{ id: string; display_name: string }>();
  workerId = row?.id ?? '';
  workerName = row?.display_name ?? '';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO vehicles (id, label, plate, odometer_unit, created_at, updated_at) VALUES (?, 'Van 2 (demo)', '1-SYN-002', 'km', ?, ?)",
    ).bind(VAN, at, at),
    env.DB.prepare(
      'INSERT INTO vehicle_assignments (id, vehicle_id, worker_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), VAN, workerId, facts, facts, at, at),
  ]);
});

const slip = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  vehicleId: VAN,
  factsOn: facts,
  factsAt: '07:45',
  sender: 'federal',
  holder: 'company',
  sentOn: addDays(facts, 7),
  receivedOn: addDays(facts, 11),
  notifiedOn: null,
  reference: ' SYNTH  60 ',
  workerId: null,
  outcome: 'open',
  answeredOn: null,
  closedOn: null,
  ...over,
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const put = (id: string, body: unknown, cookie = admin) =>
  call(`${PATH}/${id}`, { method: 'PUT', cookie, body });
interface Listed {
  enabled: boolean;
  days: number;
  years: number;
  letters: (Record<string, unknown> & { people: unknown[]; version: number })[];
}
const list = async () => json<Listed>(await call(PATH, { cookie: admin }));
const due = async () =>
  json<{ letters: Record<string, unknown>[] }>(await call(`${PATH}/due`, { cookie: admin }));
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(change: Record<string, unknown>): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...change },
  });
  expect(saved.status).toBe(200);
}
async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}
const audits = async (type: string) =>
  (
    await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_type = ? ORDER BY rowid',
    )
      .bind(type)
      .all<{ action: string; metadata: string }>()
  ).results.map((row) => [row.action, JSON.parse(row.metadata) as unknown]);
/** Moves an answer into the past, which the API itself refuses before the day of the facts. */
const answered = (id: string, daysAgo: number, factsAgo = daysAgo + 1) =>
  env.DB.prepare(
    "UPDATE vehicle_letters SET facts_on = ?, sent_on = NULL, received_on = NULL, outcome = 'driver-named', answered_on = ?, worker_id = ? WHERE id = ?",
  )
    .bind(addDays(today, -factsAgo), addDays(today, -daysAgo), workerId, id)
    .run();

describe('letters about a vehicle fine', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    expect(await list()).toEqual({ enabled: false, days: 90, years: 3, letters: [] });
    expect(await reasonOf(await post(slip()))).toEqual([409, undefined, 'switched-off']);
    await choose({ vehicleLetters: true });
    const one = slip();
    expect((await post(one)).status).toBe(201);
    expect((await due()).letters).toHaveLength(1);
    await choose({ vehicleLetters: false });
    expect((await list()).letters).toEqual([]);
    expect((await due()).letters).toEqual([]);
    expect(await reasonOf(await put(one.id, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect((await call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin })).status).toBe(200);
  });

  it('shows who had the vehicle that day without filling anybody in, and audits without names', async () => {
    await choose({ vehicleLetters: true });
    const one = slip();
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, factsAt: '08:00' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const elsewhere = slip({ factsOn: addDays(facts, -1), sender: 'wallonia' });
    expect((await post(elsewhere)).status).toBe(201);
    const [latest, earlier] = (await list()).letters;
    expect(latest).toMatchObject({
      reference: 'SYNTH 60',
      workerId: null,
      linkEndsOn: null,
      people: [{ source: 'assignment', workerId, workerName }],
    });
    expect(earlier?.people).toEqual([]);

    const named = { ...one, workerId, outcome: 'driver-named', answeredOn: today, version: 1 };
    expect((await put(one.id, named)).status).toBe(200);
    expect(await reasonOf(await put(one.id, { ...named, factsAt: null }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await list()).letters[0]).toMatchObject({
      workerId,
      version: 2,
      linkEndsOn: addDays(today, 90),
    });
    expect(await audits('vehicle-letter')).toEqual([
      ['vehicle-letter.added', { version: 1 }],
      ['vehicle-letter.added', { version: 1 }],
      ['vehicle-letter.changed', { version: 2 }],
    ]);
    expect(await audits('vehicle-letters')).toEqual([
      ['vehicle-letters.viewed', { letters: 2 }],
      ['vehicle-letters.viewed', { letters: 2 }],
    ]);
  });

  it('gives the Overview the vehicle and days only, for what is open or contested', async () => {
    await choose({ vehicleLetters: true });
    const open = slip({ workerId });
    await post(open);
    await post(slip({ outcome: 'contested', answeredOn: today, sender: 'brussels-zone' }));
    await post(slip({ outcome: 'passed-on', answeredOn: today }));
    await post(slip({ outcome: 'contested', answeredOn: today, closedOn: today }));
    const { letters } = await due();
    expect(letters.map((letter) => letter['outcome']).sort()).toEqual(['contested', 'open']);
    expect(Object.keys(letters[0] ?? {}).sort()).toEqual([
      'factsOn',
      'holder',
      'id',
      'notifiedOn',
      'outcome',
      'receivedOn',
      'sender',
      'sentOn',
      'vehicleId',
    ]);
  });

  it('refuses what cannot be right', async () => {
    await choose({ vehicleLetters: true });
    for (const [change, field, reason] of [
      [{ vehicleId: crypto.randomUUID() }, 'vehicleId', 'unknown'],
      [{ workerId: crypto.randomUUID() }, 'workerId', 'unknown'],
      [{ factsOn: addDays(today, 1) }, 'factsOn', 'not-after-today'],
      [
        { factsOn: addDays(today, -1200), sentOn: null, receivedOn: null },
        'factsOn',
        'past-period',
      ],
      [{ factsAt: '24:00' }, 'factsAt', 'time'],
      [{ sender: 'police' }, 'sender', 'unknown'],
      [{ holder: 'driver' }, 'holder', 'unknown'],
      [{ sentOn: addDays(facts, -1) }, 'sentOn', 'before-facts'],
      [{ receivedOn: addDays(facts, 1) }, 'receivedOn', 'before-sent'],
      [{ answeredOn: today }, 'answeredOn', 'not-allowed'],
      [{ outcome: 'driver-named' }, 'answeredOn', 'required'],
      [{ outcome: 'passed-on', answeredOn: today, closedOn: today }, 'closedOn', 'not-allowed'],
      [{ reference: 'x'.repeat(61) }, 'reference', 'length'],
    ] as const)
      expect(await reasonOf(await post(slip(change)))).toEqual([422, field, reason]);
  });

  it('refuses supervisors, workers and visitors', async () => {
    await choose({ vehicleLetters: true });
    const one = slip();
    await post(one);
    for (const member of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(member);
      for (const response of [
        await call(PATH, { cookie }),
        await call(`${PATH}/due`, { cookie }),
        await post(slip(), cookie),
        await put(one.id, { ...one, version: 1 }, cookie),
        await call(`${PATH}/${one.id}`, { method: 'DELETE', cookie }),
      ])
        expect(response.status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
  });

  it('ends the link after the chosen days, for good, and shows nobody from then on', async () => {
    await choose({ vehicleLetters: true });
    const kept = slip();
    const gone = slip();
    const contested = slip();
    for (const one of [kept, gone, contested]) await post(one);
    await answered(kept.id, 90);
    await answered(gone.id, 91);
    await answered(contested.id, 200);
    await env.DB.prepare("UPDATE vehicle_letters SET outcome = 'contested' WHERE id = ?")
      .bind(contested.id)
      .run();
    await env.DB.prepare('UPDATE vehicle_assignments SET starts_on = ?, ends_on = NULL')
      .bind(addDays(today, -400))
      .run();
    const shown = async (): Promise<Record<string, unknown[]>> =>
      Object.fromEntries(
        (await list()).letters.map((letter) => [
          String(letter['id']),
          [letter['workerId'], letter.people.length],
        ]),
      );
    const expected = {
      [kept.id]: [workerId, 1],
      [gone.id]: [null, 0],
      [contested.id]: [workerId, 1],
    };
    // Already hidden before the nightly run removes it.
    expect(await shown()).toEqual(expected);
    // The periods keep running while the choice is off.
    await choose({ vehicleLetters: false });
    await runMaintenance();
    const stored = await env.DB.prepare(
      'SELECT worker_id, link_ended_on, version FROM vehicle_letters WHERE id = ?',
    )
      .bind(gone.id)
      .first();
    expect(stored).toEqual({ worker_id: null, link_ended_on: today, version: 2 });
    // A longer period later does not bring anybody back.
    await choose({ vehicleLetters: true, vehicleLetterDays: 365 });
    expect(await shown()).toEqual(expected);
    const back = (await list()).letters.find((letter) => letter['id'] === gone.id);
    expect(await reasonOf(await put(gone.id, { ...back, workerId }))).toEqual([
      422,
      'workerId',
      'link-ended',
    ]);
    expect((await put(gone.id, { ...back, reference: 'SYNTH-61' })).status).toBe(200);
  });

  it('is in the person’s export, and forgets them for good when they are erased', async () => {
    await choose({ vehicleLetters: true });
    const one = slip({ workerId });
    await post(one);
    await choose({ vehicleLetters: false });
    const exported = await json<{ sections: Record<string, Record<string, unknown>[]> }>(
      await call(`/api/v1/privacy/export?workerId=${workerId}`, { cookie: admin }),
    );
    expect(exported.sections['vehicleLetters']).toMatchObject([
      { vehicle: 'Van 2 (demo)', factsOn: facts, reference: 'SYNTH 60' },
    ]);
    const past = '2020-01-01';
    await env.DB.batch([
      env.DB.prepare('DELETE FROM shifts WHERE worker_id = ?').bind(workerId),
      env.DB.prepare(
        'UPDATE engagements SET starts_on = ?2, ends_on = ?2 WHERE worker_id = ?1',
      ).bind(workerId, past),
      env.DB.prepare(
        'UPDATE assignments SET starts_on = ?2, ends_on = ?2 WHERE worker_id = ?1',
      ).bind(workerId, past),
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(workerId),
    ]);
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: workerName },
    });
    expect(erased.status).toBe(200);
    await choose({ vehicleLetters: true });
    // The assignment of that day is still there under the label, and is no longer shown here.
    expect((await list()).letters).toMatchObject([
      { workerId: null, linkEndedOn: expect.any(String) as string, people: [], version: 2 },
    ]);
  });

  it('deletes a letter three years after the facts, with the events about it', async () => {
    await choose({ vehicleLetters: true });
    const edge = slip();
    const old = slip();
    await post(edge);
    await post(old);
    const threeYears = (day: string): string =>
      `${String(Number(day.slice(0, 4)) - 3)}${day.slice(4)}`.replace(/-02-29$/, '-03-01');
    for (const [id, day] of [
      [edge.id, threeYears(today)],
      [old.id, addDays(threeYears(today), -1)],
    ])
      await env.DB.prepare('UPDATE vehicle_letters SET facts_on = ? WHERE id = ?')
        .bind(day, id)
        .run();
    await runMaintenance();
    expect((await list()).letters.map((letter) => letter['id'])).toEqual([edge.id]);
    expect(await audits('vehicle-letter')).toEqual([['vehicle-letter.added', { version: 1 }]]);
  });
});
