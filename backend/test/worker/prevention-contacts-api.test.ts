import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1OfficeRegisterStore } from '../../src/worker/adapters/d1-office-register-store';
import { D1PrivacyStore } from '../../src/worker/adapters/d1-privacy-store';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC110, ADR 0235: whom workers can turn to, encrypted, and when the yearly notice was printed.
// Every person, number and address here is invented.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const PATH = 'prevention-contacts';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
type Fields = Record<string, unknown>;
let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (
  method: string,
  path: string,
  body?: unknown,
  cookie = admin,
  key: string | null = KEY,
) =>
  call(`/api/v1/${path}`, {
    method,
    cookie,
    env: key === null ? {} : { OFFICIAL_ID_KEY: key },
    ...(body === undefined ? {} : { body }),
  });
const get = async <T = Fields>(path: string): Promise<T> => json<T>(await send('GET', path));
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const choose = async (on: boolean): Promise<void> => {
  const current = await get('company-choices');
  const saved = await send('PUT', 'company-choices', { ...current, preventionContacts: on });
  expect(saved.status).toBe(200);
};
const contact = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  kind: 'physician',
  name: 'Dr. Voorbeeld (demo)',
  phone: '02 000 00 00',
  email: null,
  workerId: null,
  ...over,
});
const count = () =>
  env.DB.prepare('SELECT count(*) AS n FROM sealed_company_records').first<number>('n');

describe('the contacts on the notice about the company doctor', () => {
  it('is off by default, changes against a version and can always be removed', async () => {
    const one = contact();
    expect(await get(PATH)).toEqual({ enabled: false, records: [] });
    expect(await reasonOf(await send('POST', PATH, one))).toEqual([409, undefined, 'choice-off']);
    await choose(true);
    expect((await send('POST', PATH, one)).status).toBe(201);
    expect((await send('POST', PATH, one)).status).toBe(200);
    expect(await get(PATH)).toEqual({ enabled: true, records: [{ ...one, version: 1 }] });
    const target = `${PATH}/${String(one['id'])}`;
    const changed = { ...one, phone: '02 000 00 01' };
    expect(await json(await send('PUT', target, { ...changed, version: 1 }))).toEqual({
      ...changed,
      version: 2,
    });
    expect((await send('PUT', target, { ...one, version: 1 })).status).toBe(409);
    await choose(false);
    expect((await send('DELETE', target, undefined, admin, null)).status).toBe(200);
    expect(await count()).toBe(0);
  });

  it('stores nothing readable, and needs the key to store or read', async () => {
    await choose(true);
    const missing = [503, undefined, 'personal-data-key-missing'];
    expect(await reasonOf(await send('POST', PATH, contact(), admin, null))).toEqual(missing);
    await send('POST', PATH, contact({ workerId: ROBIN, kind: 'confidential' }));
    expect(await reasonOf(await send('GET', PATH, undefined, admin, null))).toEqual(missing);
    const row = await env.DB.prepare('SELECT * FROM sealed_company_records').first<Fields>();
    expect(row?.['sealed']).toMatch(/^v1\.[\w-]{16}\.[\w-]+$/);
    for (const secret of ['Voorbeeld', '02 000', 'confidential'])
      expect(JSON.stringify(row)).not.toContain(secret);
    const events = await env.DB.prepare(
      "SELECT action || metadata AS line FROM audit_events WHERE resource_type = 'prevention-contact'",
    ).all<{ line: string }>();
    expect(events.results).toEqual([{ line: 'prevention-contact.add{}' }]);
  });

  it('asks for a way to reach somebody and for a known worker', async () => {
    await choose(true);
    const refused = async (over: Fields) => reasonOf(await send('POST', PATH, contact(over)));
    expect(await refused({ phone: null })).toEqual([422, 'phone', 'required']);
    expect(await refused({ phone: 'call me' })).toEqual([422, 'phone', 'phone']);
    expect(await refused({ email: 'nobody' })).toEqual([422, 'email', 'email']);
    expect(await refused({ kind: 'doctor' })).toEqual([422, 'kind', 'unknown']);
    expect(await refused({ workerId: crypto.randomUUID() })).toEqual([422, 'workerId', 'unknown']);
  });

  it('is for administrators only', async () => {
    await choose(true);
    const one = contact();
    await send('POST', PATH, one);
    for (const member of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(member);
      const target = `${PATH}/${String(one['id'])}`;
      expect((await send('GET', PATH, undefined, cookie)).status).toBe(403);
      expect((await send('POST', PATH, contact(), cookie)).status).toBe(403);
      expect((await send('PUT', target, { ...one, version: 1 }, cookie)).status).toBe(403);
      expect((await send('DELETE', target, undefined, cookie)).status).toBe(403);
    }
  });

  it('is in an own worker’s export and goes when they are erased, with its events', async () => {
    await choose(true);
    const one = contact({ workerId: ROBIN, kind: 'confidential' });
    await send('POST', PATH, one);
    await send('POST', PATH, contact());
    const exported = await get<{ sections: Record<string, Fields[]> }>(
      `privacy/export?workerId=${ROBIN}`,
    );
    expect(exported.sections['preventionContacts']).toEqual([
      expect.objectContaining({ id: one['id'], name: one['name'], phone: one['phone'] }),
    ]);
    await new D1PrivacyStore(env.DB).erase(
      { userId: null, workerId: ROBIN, userName: null, workerName: 'Erased', erased: false },
      DEMO.admin,
      new Date().toISOString(),
    );
    expect(await count()).toBe(1);
    const left = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'prevention-contact' AND resource_id = ?",
    )
      .bind(one['id'])
      .first<number>('n');
    expect(left).toBe(0);
  });

  it('goes at night once the own worker’s last engagement ended before the period', async () => {
    await choose(true);
    await send('POST', PATH, contact({ workerId: ROBIN }));
    await send('POST', PATH, contact());
    await env.DB.prepare("UPDATE engagements SET ends_on = '2026-12-31' WHERE worker_id = ?")
      .bind(ROBIN)
      .run();
    const sweep = (cutoff: string) =>
      new D1RetentionStore(env.DB).deleteEndedRecords(cutoff, `${cutoff}T00:00:00Z`, 100);
    await sweep('2026-12-31');
    expect(await count()).toBe(2);
    await sweep('2027-01-01');
    expect(await count()).toBe(1);
  });
});

describe('the yearly notice', () => {
  const today = localDateIn(new Date(), 'Europe/Brussels');
  const due = async (day: string) =>
    (await new D1OfficeRegisterStore(env.DB).due(day)).doctorNotice;

  it('asks again shortly before a year has passed, only while the choice is on', async () => {
    expect(await due(today)).toBe(0);
    await choose(true);
    expect(await due(today)).toBe(1);
    const notice = { id: crypto.randomUUID(), printedOn: '2026-02-05', contacts: 'abc123' };
    expect((await send('POST', 'prevention-notices', notice)).status).toBe(201);
    expect(await due('2027-01-05')).toBe(0);
    expect(await due('2027-01-06')).toBe(1);
    const again = { ...notice, id: crypto.randomUUID(), printedOn: today };
    expect((await send('POST', 'prevention-notices', again)).status).toBe(201);
    expect(await due('2027-01-06')).toBe(0);
    await choose(false);
    expect(await due('2029-01-01')).toBe(0);
  });

  it('refuses a day still to come', async () => {
    await choose(true);
    const notice = { id: crypto.randomUUID(), printedOn: addDays(today, 1), contacts: 'a' };
    expect(await reasonOf(await send('POST', 'prevention-notices', notice))).toEqual([
      422,
      'printedOn',
      'not-after-today',
    ]);
  });
});
