import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// Official rates of interest that this version does not know yet (BC66, BC68, ADR 0177).
let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const save = (body: unknown, cookie: string | null = admin) =>
  call('/api/v1/interest-rates', { method: 'PUT', cookie, body });
const HALF = { kind: 'commercial', startsOn: '2027-01-01', rateBp: 1050 };

describe('rates of interest', () => {
  it('keeps one rate per period, corrects it and removes it', async () => {
    const year = { kind: 'legal', startsOn: '2027-01-01', rateBp: 425 };
    expect((await save(HALF)).status).toBe(200);
    expect((await save(HALF)).status).toBe(200);
    await save(year);
    const corrected = await save({ ...HALF, rateBp: 1000 });
    expect(await json(corrected)).toEqual({ rates: [{ ...HALF, rateBp: 1000 }, year] });
    await save({ ...HALF, rateBp: null });
    await save({ ...HALF, rateBp: null });
    const listed = await call('/api/v1/interest-rates', { cookie: admin });
    expect(await json(listed)).toEqual({ rates: [year] });
    const audit = await env.DB.prepare(
      "SELECT action, resource_id AS id, metadata FROM audit_events WHERE resource_type = 'interest-rate' ORDER BY rowid",
    ).all<{ action: string; id: string; metadata: string }>();
    expect(audit.results.map((row) => `${row.action} ${row.id} ${row.metadata}`)).toEqual([
      'interest-rate.saved commercial:2027-01-01 {"rateBp":1050}',
      'interest-rate.saved legal:2027-01-01 {"rateBp":425}',
      'interest-rate.saved commercial:2027-01-01 {"rateBp":1000}',
      'interest-rate.removed commercial:2027-01-01 {"rateBp":null}',
    ]);
  });

  it('refuses a period or a rate that cannot be right', async () => {
    for (const [change, field, reason] of [
      [{ kind: 'other' }, 'kind', 'required'],
      [{ startsOn: '2027-02-01' }, 'startsOn', 'range'],
      [{ kind: 'legal', startsOn: '2027-07-01' }, 'startsOn', 'range'],
      [{ rateBp: 0 }, 'rateBp', 'range'],
      [{ rateBp: 10.5 }, 'rateBp', 'range'],
      [{ rateBp: 5001 }, 'rateBp', 'range'],
      [{ rateBp: undefined }, 'rateBp', 'range'],
    ] as const) {
      const response = await save({ ...HALF, ...change });
      expect(response.status).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason });
    }
  });

  it('is for administrators only', async () => {
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const) {
      expect((await save(HALF, cookie)).status).toBe(status);
      expect((await call('/api/v1/interest-rates', { cookie })).status).toBe(status);
    }
  });
});
