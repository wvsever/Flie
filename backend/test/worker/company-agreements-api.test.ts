import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC30, ADR 0074 amendment of 24 December 2026: agreements the company adds itself. Synthetic.
const PATH = '/api/v1/company-agreements';

const agreement = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  title: 'Company agreement on travel time',
  number: 'EX-0001/CO/124',
  concludedOn: '2026-07-02',
  startsOn: '2026-07-02',
  endsOn: null,
  noticeOn: '2026-09-01',
  decreeSignedOn: null,
  decreePublishedOn: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = async () =>
  (await json<{ agreements: unknown[] }>(await call(PATH, { cookie: admin }))).agreements;
const refusal = async (response: Response) => {
  const { reason } = await json<{ reason: string }>(response);
  return [response.status, reason];
};

describe('agreements a company adds', () => {
  it('adds, replays a repeat, refuses a second line with the number and removes', async () => {
    const one = agreement();
    expect((await post({ ...one, title: '  Company agreement  on travel time ' })).status).toBe(
      201,
    );
    expect((await post(one)).status).toBe(200);
    expect(await refusal(await post({ ...one, endsOn: '2027-07-01' }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await refusal(await post(agreement()))).toEqual([409, 'number-taken']);
    expect(await list()).toEqual([one]);
    const remove = () => call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await list()).toEqual([]);
    // The audit names the number and the start, never the title the office typed.
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'company-agreement' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    const metadata = { number: 'EX-0001/CO/124', startsOn: '2026-07-02' };
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['company.agreement-added', metadata],
      ['company.agreement-removed', metadata],
    ]);
  });

  it('keeps several without a number, newest start first, up to a hundred', async () => {
    const older = agreement({ number: null, startsOn: '2026-01-01' });
    const newer = agreement({ number: ' ', startsOn: '2027-01-01' });
    expect((await post(older)).status).toBe(201);
    expect((await post(newer)).status).toBe(201);
    expect(await list()).toEqual([{ ...newer, number: null }, older]);
    await env.DB.prepare(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 98)
       INSERT INTO company_agreements (id, title, concluded_on, starts_on, created_at)
       SELECT 'filler-' || i, 'Filler', '2026-01-01', '2026-01-01', '2026-01-01T00:00:00.000Z' FROM n`,
    ).run();
    expect(await refusal(await post(agreement()))).toEqual([409, 'too-many-agreements']);
  });

  it.each([
    [{ id: 'x' }, 'id'],
    [{ title: ' ' }, 'title'],
    [{ title: 'x'.repeat(161) }, 'title'],
    [{ number: 'x'.repeat(41) }, 'number'],
    [{ concludedOn: null }, 'concludedOn'],
    [{ startsOn: '2026-02-30' }, 'startsOn'],
    [{ endsOn: '2026-07-01' }, 'endsOn'],
    [{ decreeSignedOn: '2027-01-01' }, 'decreePublishedOn'],
    [{ decreePublishedOn: '2027-01-01' }, 'decreeSignedOn'],
    [{ decreeSignedOn: '2027-01-02', decreePublishedOn: '2027-01-01' }, 'decreePublishedOn'],
  ])('refuses %j', async (over, field) => {
    const response = await post(agreement(over));
    expect(response.status).toBe(422);
    expect((await json<{ field: string }>(response)).field).toBe(field);
  });

  it('is for administrators', async () => {
    for (const person of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(person);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await post(agreement(), cookie)).status).toBe(403);
      const one = `${PATH}/${crypto.randomUUID()}`;
      expect((await call(one, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
  });
});
