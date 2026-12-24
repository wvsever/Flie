import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC22, ADR 0044 amendment of 23 December 2026: the letters to the social inspector on weekend
// and public-holiday work, recorded by administrators. Flie sends none.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/working-time/weekend-notices';
const days = [
  { date: '2026-05-02', kind: 'saturday', startsAt: '07:00', endsAt: '15:30', crew: 3 },
  { date: '2026-05-03', kind: 'sunday', startsAt: '08:00', endsAt: '12:00', crew: 2 },
];
const letter = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  worksiteId: HARBOUR,
  notifiedOn: '2026-05-01',
  notifiedTo: 'Synthetic inspection office',
  ground: 'Labour Act, art. 26',
  days,
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const list = (from: string, to: string, cookie = admin) =>
  call(`${PATH}?from=${from}&to=${to}`, { cookie });

describe('letters on weekend work', () => {
  it('records a letter once, lists it whole by any of its days and audits no text', async () => {
    const sent = letter();
    const created = await post(sent);
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({ ...sent, siteLabel: 'Harbour Lane 12 (demo)' });
    expect((await post(sent)).status).toBe(200);
    expect((await post({ ...sent, ground: 'Another' })).status).toBe(409);

    const found = await json<{ notices: unknown[] }>(await list('2026-05-03', '2026-05-10'));
    expect(found.notices).toHaveLength(1);
    expect(found.notices[0]).toMatchObject({ id: sent.id, days });
    expect(await json(await list('2026-05-04', '2026-05-10'))).toEqual({ notices: [] });

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'weekend-notice'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(JSON.parse(audit.results[0]?.metadata ?? '{}')).toEqual({
      worksiteId: HARBOUR,
      days: 2,
    });
  });

  it('removes a letter once, for all its days', async () => {
    const sent = letter();
    await post(sent);
    const remove = () => call(`${PATH}/${sent.id}`, { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await json(await list('2026-05-01', '2026-05-31'))).toEqual({ notices: [] });
    const audit = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'weekend-notice'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(2);
  });

  it('refuses an unknown site, a wrong day and too long a list', async () => {
    const unknown = await post(letter({ worksiteId: crypto.randomUUID() }));
    expect(unknown.status).toBe(422);
    expect(await json(unknown)).toMatchObject({ field: 'worksiteId', reason: 'unknown' });
    expect((await post(letter({ notifiedOn: '2999-01-01' }))).status).toBe(422);
    expect((await list('2025-01-01', '2026-12-31')).status).toBe(422);
    expect((await call(PATH, { cookie: admin })).status).toBe(422);
  });

  it('is for administrators only', async () => {
    for (const user of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(user);
      expect((await post(letter(), cookie)).status).toBe(403);
      expect((await list('2026-05-01', '2026-05-31', cookie)).status).toBe(403);
      expect(
        (await call(`${PATH}/${crypto.randomUUID()}`, { method: 'DELETE', cookie })).status,
      ).toBe(403);
    }
    expect((await call(`${PATH}?from=2026-05-01&to=2026-05-31`)).status).toBe(401);
  });

  it('records that the work rules provide for Saturday work as a company arrangement', async () => {
    const arrangement = {
      id: crypto.randomUUID(),
      kind: 'saturday-in-rules',
      workerId: null,
      startsOn: '2026-05-02',
      endsOn: null,
      weeklyMinutes: null,
      reference: null,
    };
    const path = '/api/v1/working-time/arrangements';
    expect((await call(path, { method: 'POST', cookie: admin, body: arrangement })).status).toBe(
      201,
    );
    // It belongs to the company, so it names no worker and supervisors read it.
    const robin = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
    const wrong = { ...arrangement, id: crypto.randomUUID(), workerId: robin };
    expect((await call(path, { method: 'POST', cookie: admin, body: wrong })).status).toBe(422);
    const supervisor = await signIn(DEMO.supervisor);
    expect(await json(await call(path, { cookie: supervisor }))).toEqual({
      arrangements: [arrangement],
    });
  });
});
