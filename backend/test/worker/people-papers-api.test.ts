import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADRs 0202 and 0203: people at a company, and what the ready-to-start check asks about a Dimona
// reference and a permit that ended. Every person, number and day here is invented.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const today = localDateIn(new Date(), 'Europe/Brussels');
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
/** Kim works for another company. */
const OTHER_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
type Fields = Record<string, unknown>;

let admin = '';
let subcontractor = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  subcontractor =
    (await env.DB.prepare('SELECT employer_id FROM engagements WHERE id = ?')
      .bind(OTHER_ENGAGEMENT)
      .first<string>('employer_id')) ?? '';
});

const send = (method: string, path: string, body?: unknown, cookie = admin, key?: string | null) =>
  call(`/api/v1/${path}`, {
    method,
    cookie,
    env: key === null ? {} : { OFFICIAL_ID_KEY: key ?? KEY },
    ...(body === undefined ? {} : { body }),
  });
const get = async <T = Fields>(path: string, cookie = admin): Promise<T> => {
  const response = await send('GET', path, undefined, cookie);
  expect(response.status).toBe(200);
  return json<T>(response);
};
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
const choose = async (change: Fields): Promise<void> => {
  const current = await get('company-choices');
  expect((await send('PUT', 'company-choices', { ...current, ...change })).status).toBe(200);
};
const count = async (): Promise<number | null> =>
  env.DB.prepare('SELECT count(*) AS n FROM sealed_employer_records').first<number>('n');
const sweep = (cutoff: string) =>
  new D1RetentionStore(env.DB).deleteEndedRecords(cutoff, `${cutoff}T00:00:00Z`, 100);

const partner = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  employerId: subcontractor,
  name: 'Ilse Voorbeeld',
  role: 'partner',
  startsOn: '2026-02-02',
  endsOn: null,
  registeredOn: '2026-01-30',
  ...over,
});
const contact = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  employerId: subcontractor,
  name: 'Marek Voorbeeld',
  task: 'Site manager',
  phone: '+32 2 000 00 00',
  email: 'marek@subcontractor.example.invalid',
  forPosting: true,
  ...over,
});
const REGISTERS = [
  {
    path: 'working-partners',
    choice: 'workingPartners',
    type: 'working-partner',
    make: partner,
    change: { role: 'helper' },
    secrets: ['Ilse', '2026-01-30', 'role'],
  },
  {
    path: 'company-contacts',
    choice: 'companyContacts',
    type: 'company-contact',
    make: contact,
    change: { phone: null },
    secrets: ['Marek', '000 00', 'example.invalid'],
  },
] as const;

describe.each(REGISTERS)('the register $path (ADR 0203)', (register) => {
  const { path, choice, type, make, change, secrets } = register;

  it('is off by default, changes against a version and can always be removed', async () => {
    const one = make();
    expect(await get(path)).toEqual({ enabled: false, records: [] });
    expect(await reasonOf(await send('POST', path, one))).toEqual([409, undefined, 'choice-off']);
    await choose({ [choice]: true });
    expect((await send('POST', path, one)).status).toBe(201);
    expect((await send('POST', path, one)).status).toBe(200);
    expect(await get(path)).toEqual({ enabled: true, records: [{ ...one, version: 1 }] });
    const target = `${path}/${String(one['id'])}`;
    const changed = await send('PUT', target, { ...one, ...change, version: 1 });
    expect(await json(changed)).toEqual({ ...one, ...change, version: 2 });
    expect(await reasonOf(await send('PUT', target, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    await choose({ [choice]: false });
    expect(await get(path)).toEqual({ enabled: false, records: [] });
    expect(await count()).toBe(1);
    // Removing needs neither the choice nor the key.
    expect((await send('DELETE', target, undefined, admin, null)).status).toBe(200);
    expect((await send('DELETE', target)).status).toBe(404);
    expect(await count()).toBe(0);
  });

  it('stores nothing readable, and refuses to store or read without the key', async () => {
    await choose({ [choice]: true });
    const missing = [503, undefined, 'personal-data-key-missing'];
    expect(await reasonOf(await send('POST', path, make(), admin, null))).toEqual(missing);
    expect(await count()).toBe(0);
    await send('POST', path, make());
    expect(await reasonOf(await send('GET', path, undefined, admin, null))).toEqual(missing);
    const row = await env.DB.prepare('SELECT * FROM sealed_employer_records').first<Fields>();
    expect(row?.['sealed']).toMatch(/^v1\.[\w-]{16}\.[\w-]+$/);
    for (const secret of secrets) expect(JSON.stringify(row)).not.toContain(secret);
    const events = await env.DB.prepare(
      'SELECT action || metadata AS line FROM audit_events WHERE resource_type = ?',
    )
      .bind(type)
      .all<{ line: string }>();
    expect(events.results).toEqual([{ line: `${type}.add{}` }]);
  });

  it('is for administrators only', async () => {
    await choose({ [choice]: true });
    const one = make();
    await send('POST', path, one);
    for (const member of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(member);
      expect((await send('GET', path, undefined, cookie)).status).toBe(403);
      expect((await send('POST', path, make(), cookie)).status).toBe(403);
      const target = `${path}/${String(one['id'])}`;
      expect((await send('PUT', target, { ...one, version: 1 }, cookie)).status).toBe(403);
      expect((await send('DELETE', target, undefined, cookie)).status).toBe(403);
    }
  });

  it('takes a known, active company, and goes once that one is archived for the period', async () => {
    await choose({ [choice]: true });
    const unknown = [422, 'employerId', 'unknown'];
    const nobody = make({ employerId: crypto.randomUUID() });
    expect(await reasonOf(await send('POST', path, nobody))).toEqual(unknown);
    await send('POST', path, make());
    await sweep('2099-01-01');
    expect(await count()).toBe(1);
    await env.DB.prepare(
      "UPDATE employers SET state = 'archived', updated_at = '2026-12-31T10:00:00Z' WHERE id = ?",
    )
      .bind(subcontractor)
      .run();
    expect(await reasonOf(await send('POST', path, make()))).toEqual(unknown);
    await sweep('2026-12-31');
    expect(await count()).toBe(1);
    await sweep('2027-01-01');
    expect(await count()).toBe(0);
  });
});

it('deletes a working partner once the activity ended before the cutoff', async () => {
  await choose({ workingPartners: true });
  await send('POST', 'working-partners', partner({ endsOn: '2026-06-30' }));
  await send('POST', 'working-partners', partner());
  await sweep('2026-06-30');
  expect(await count()).toBe(2);
  await sweep('2026-07-01');
  expect(await count()).toBe(1);
});

describe('the ready-to-start check (ADR 0202)', () => {
  interface Answer {
    readonly dimonaMissing?: readonly string[];
    readonly permitRenewals?: readonly Fields[];
    readonly fitnessLook?: readonly string[];
    readonly documents: readonly Fields[];
  }
  const check = (cookie = admin) => get<Answer>(`ready-check?date=${today}`, cookie);
  const plan = (workerId: string) =>
    env.DB.prepare(
      "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?1, ?2, ?3, ?4, '07:00', '15:00', '', ?5, ?4 || 'T00:00:00Z')",
    )
      .bind(crypto.randomUUID(), workerId, HARBOUR, today, DEMO.admin)
      .run();
  beforeEach(async () => {
    await env.DB.prepare('DELETE FROM shifts').run();
    await plan(ROBIN);
    await plan(KIM);
  });

  it('names an own worker without a Dimona reference, only while the choice is on', async () => {
    expect(await check()).not.toHaveProperty('dimonaMissing');
    await choose({ dimonaReferences: true });
    // Kim's own employer declares Kim.
    expect((await check()).dimonaMissing).toEqual([ROBIN]);
    const other = { id: crypto.randomUUID(), workerId: KIM, engagementId: OTHER_ENGAGEMENT };
    const saved = await send('POST', 'dimona-references', { ...other, reference: 'DEMO-9' });
    expect(saved.status).toBe(201);
    expect((await check()).dimonaMissing).toEqual([ROBIN]);
    await send('POST', 'dimona-references', {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      engagementId: ENGAGEMENT,
      reference: 'DEMO-1',
    });
    expect((await check()).dimonaMissing).toEqual([]);
    expect(await check(await signIn(DEMO.supervisor))).not.toHaveProperty('dimonaMissing');
    // Without the key nobody could record one, so nobody is asked for it.
    const bare = await send('GET', `ready-check?date=${today}`, undefined, admin, null);
    expect(await json(bare)).not.toHaveProperty('dimonaMissing');
  });

  it('asks administrators for a look at a health decision, and never says why (ADR 0210)', async () => {
    expect(await check()).not.toHaveProperty('fitnessLook');
    await choose({ fitnessDecisions: true });
    expect((await check()).fitnessLook).toEqual([]);
    const about = { workerId: ROBIN, engagementId: ENGAGEMENT, decidedOn: addDays(today, -10) };
    const one = { ...about, id: crypto.randomUUID(), outcome: 'fit', nextOn: today };
    expect((await send('POST', 'fitness-decisions', one)).status).toBe(201);
    expect((await check()).fitnessLook).toEqual([]);
    const adapted = { ...one, outcome: 'adapted', version: 1 };
    expect((await send('PUT', `fitness-decisions/${one.id}`, adapted)).status).toBe(200);
    const answer = await check();
    expect(answer.fitnessLook).toEqual([ROBIN]);
    expect(JSON.stringify(answer)).not.toContain('adapted');
    // Another employer follows its own workers' health.
    const other = {
      ...one,
      id: crypto.randomUUID(),
      workerId: KIM,
      engagementId: OTHER_ENGAGEMENT,
    };
    expect((await send('POST', 'fitness-decisions', other)).status).toBe(422);
    expect(await check(await signIn(DEMO.supervisor))).not.toHaveProperty('fitnessLook');
    const bare = await send('GET', `ready-check?date=${today}`, undefined, admin, null);
    expect(await json(bare)).not.toHaveProperty('fitnessLook');
    await choose({ fitnessDecisions: false });
    expect(await check()).not.toHaveProperty('fitnessLook');
  });

  it('gives administrators the permits and their renewal, only while the choice is on', async () => {
    const permit = {
      id: crypto.randomUUID(),
      workerId: KIM,
      kind: 'work-permit',
      reference: 'DEMO',
      validFrom: '2025-01-01',
      validUntil: addDays(today, -1),
    };
    expect((await send('POST', 'dossier-documents', permit)).status).toBe(201);
    const permits = (answer: Answer) =>
      answer.documents.filter((document) => document['kind'] === 'work-permit');
    expect(permits(await check())).toEqual([]);
    expect(await check()).not.toHaveProperty('permitRenewals');
    await choose({ permitRenewals: true });
    expect(permits(await check())).toHaveLength(1);
    expect((await check()).permitRenewals).toEqual([]);
    await send('POST', 'permit-renewals', {
      id: crypto.randomUUID(),
      workerId: KIM,
      engagementId: OTHER_ENGAGEMENT,
      askedOn: addDays(today, -60),
      temporaryUntil: addDays(today, 5),
    });
    expect((await check()).permitRenewals).toEqual([
      { workerId: KIM, askedOn: addDays(today, -60), temporaryUntil: addDays(today, 5) },
    ]);
    const supervisor = await check(await signIn(DEMO.supervisor));
    expect(supervisor).not.toHaveProperty('permitRenewals');
    expect(permits(supervisor)).toEqual([]);
    // Another key does not open the renewal; the check still answers.
    const other = btoa('x'.repeat(32));
    const closed = await send('GET', `ready-check?date=${today}`, undefined, admin, other);
    const answer = await json<Answer>(closed);
    expect(answer.permitRenewals).toEqual([]);
    expect(permits(answer)).toEqual([]);
  });
});
