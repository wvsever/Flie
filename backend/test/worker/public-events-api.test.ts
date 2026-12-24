import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC43, ADR 0097: what happened on a public contract, for administrators. Synthetic data; the
// server keeps the facts and works out no deadline.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const LIST = `/api/v1/projects/${PROJECT}/public-events`;
const CONTRACT = `/api/v1/projects/${PROJECT}/public-contract`;

let admin = '';
const put = (path: string, body: unknown, cookie = admin) =>
  call(path, { method: 'PUT', cookie, body });
const facts = (over: Record<string, unknown> = {}) => ({
  projectId: PROJECT,
  version: 0,
  kind: 'oral-order',
  occurredOn: '2026-01-05',
  occurredAt: '10:00',
  description: 'Move the  manhole (synthetic)',
  effect: null,
  answerBy: null,
  sentOn: null,
  figuresSentOn: null,
  ...over,
});
const events = async () =>
  (await json<{ events: Record<string, unknown>[] }>(await call(LIST, { cookie: admin }))).events;
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field ?? null, reason];
};
const mark = () =>
  put(CONTRACT, {
    version: 0,
    authority: 'Town (synthetic)',
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
  });

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('public events', () => {
  it('records an event once on a marked project, and changes it over the version read', async () => {
    const id = crypto.randomUUID();
    const path = `/api/v1/public-events/${id}`;
    expect(await refusal(await put(path, facts()))).toEqual([409, null, 'no-public-contract']);
    expect((await mark()).status).toBe(200);
    expect((await put(path, facts())).status).toBe(200);
    expect((await put(path, facts())).status).toBe(200);
    expect(await events()).toEqual([
      {
        ...facts({ version: 1, description: 'Move the manhole (synthetic)' }),
        id,
        worksiteId: null,
        siteLabel: null,
        photos: [],
      },
    ]);
    expect(await refusal(await put(path, facts({ description: 'Other' })))).toEqual([
      409,
      null,
      'stale-version',
    ]);
    // Another kind drops what only an oral order has.
    const changed = facts({ version: 1, kind: 'authority', sentOn: '2026-01-06' });
    expect((await put(path, changed)).status).toBe(200);
    expect((await events())[0]).toMatchObject({
      version: 2,
      occurredAt: null,
      sentOn: '2026-01-06',
    });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'project.public-event-saved' ORDER BY rowid DESC LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      eventId: id,
      kind: 'authority',
      version: 2,
    });
  });

  it('refuses days to come, days before it happened and a wrong time', async () => {
    await mark();
    const path = `/api/v1/public-events/${crypto.randomUUID()}`;
    for (const [over, field, reason] of [
      [{ occurredOn: '2999-01-01' }, 'occurredOn', 'future'],
      [{ sentOn: '2026-01-04' }, 'sentOn', 'order'],
      [{ occurredAt: '24:00' }, 'occurredAt', 'time'],
      [{ kind: 'other' }, 'kind', 'unknown'],
      [{ description: ' ' }, 'description', 'required'],
      [{ kind: 'failure-record', answerBy: '2026-01-01' }, 'answerBy', 'order'],
    ] as const)
      expect(await refusal(await put(path, facts(over)))).toEqual([422, field, reason]);
    expect(await events()).toEqual([]);
  });

  it('keeps the marking while there are events, and goes with the contract', async () => {
    await mark();
    const path = `/api/v1/public-events/${crypto.randomUUID()}`;
    await put(path, facts());
    const unmark = () => call(CONTRACT, { method: 'DELETE', cookie: admin });
    expect((await unmark()).status).toBe(409);
    expect(await events()).toHaveLength(1);
    await env.DB.prepare('DELETE FROM public_contracts').run();
    expect(await events()).toEqual([]);
    await mark();
    await put(path, facts());
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(path, { method: 'DELETE', cookie: admin })).status).toBe(404);
    expect((await unmark()).status).toBe(200);
  });

  it('is for administrators only', async () => {
    await mark();
    const path = `/api/v1/public-events/${crypto.randomUUID()}`;
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      expect((await call(LIST, { cookie })).status).toBe(403);
      expect((await put(path, facts(), cookie)).status).toBe(403);
      expect((await call(path, { method: 'DELETE', cookie })).status).toBe(403);
    }
  });
});

describe('public events recorded on site', () => {
  const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
  const siteEvents = (id: string): string => `/api/v1/worksites/${id}/public-events`;
  let supervisor = '';
  const post = (body: unknown, cookie = supervisor, site = SITE) =>
    call(siteEvents(site), { method: 'POST', cookie, body });
  const page = async (cookie = supervisor) =>
    json<{ enabled: boolean; decree: string | null; events: Record<string, unknown>[] }>(
      await call(siteEvents(SITE), { cookie }),
    );
  const choose = async (publicSiteEvents: boolean): Promise<void> => {
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    expect((await put('/api/v1/company-choices', { ...current, publicSiteEvents })).status).toBe(
      200,
    );
  };
  const seen = (id: string, over: Record<string, unknown> = {}) => ({
    id,
    kind: 'oral-order',
    occurredOn: '2026-01-05',
    occurredAt: '10:00',
    description: 'Extra drain (synthetic)',
    effect: 'One day (synthetic)',
    answerBy: null,
    ...over,
  });

  beforeEach(async () => {
    supervisor = await signIn(DEMO.supervisor);
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
  });

  it('is refused until the company chose it and the project is public works', async () => {
    const id = crypto.randomUUID();
    await mark();
    expect(await page()).toMatchObject({ enabled: false, decree: null, events: [] });
    expect(await refusal(await post(seen(id)))).toEqual([409, null, 'switched-off']);
    await choose(true);
    expect((await call(CONTRACT, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect(await page()).toMatchObject({ enabled: true, decree: null, events: [] });
    expect(await refusal(await post(seen(id)))).toEqual([409, null, 'no-public-contract']);
    expect((await mark()).status).toBe(200);
    expect(await refusal(await post(seen(id, { occurredOn: '2999-01-01' })))).toEqual([
      422,
      'occurredOn',
      'future',
    ]);
    expect(await events()).toEqual([]);
  });

  it('arrives once, reaches the office with its site, and stays the office’s to change', async () => {
    await mark();
    await choose(true);
    const id = crypto.randomUUID();
    // What the office sent is not the site's to say.
    const first = await post(seen(id, { sentOn: '2026-01-06' }));
    expect(first.status).toBe(201);
    expect((await post(seen(id))).status).toBe(200);
    expect(await events()).toEqual([
      expect.objectContaining({
        id,
        version: 1,
        sentOn: null,
        worksiteId: SITE,
        siteLabel: expect.any(String) as string,
      }),
    ]);
    const own = crypto.randomUUID();
    expect((await put(`/api/v1/public-events/${own}`, facts())).status).toBe(200);
    const changed = facts({ version: 1, sentOn: '2026-01-06' });
    expect((await put(`/api/v1/public-events/${id}`, changed)).status).toBe(200);
    // A late repeat from the phone changes nothing the office wrote.
    expect(await json(await post(seen(id)))).toMatchObject({
      replayed: true,
      event: { sentOn: '2026-01-06' },
    });
    expect(await refusal(await post(seen(own)))).toEqual([409, null, 'mutation-reused']);
    // The site reads its own events, not what the office recorded.
    const { events: shown } = await page();
    expect(shown).toHaveLength(1);
    expect(shown[0]).toEqual({
      ...seen(id, { description: 'Move the manhole (synthetic)', effect: null }),
      sentOn: '2026-01-06',
      photos: [],
    });
    // Switched off, the site reads and adds nothing; a repeat is still confirmed.
    await choose(false);
    expect((await page()).events).toEqual([]);
    expect((await post(seen(id))).status).toBe(200);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'project.public-event-saved' AND metadata LIKE '%drain%'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(0);
  });

  it('is for the site’s supervisor and administrators only', async () => {
    await mark();
    await choose(true);
    const worker = await signIn(DEMO.employee);
    for (const [cookie, site, status] of [
      [supervisor, YARD, 404],
      [worker, SITE, 403],
      [admin, SITE, 201],
    ] as const)
      expect((await post(seen(crypto.randomUUID()), cookie, site)).status).toBe(status);
    expect((await call(siteEvents(SITE), { cookie: worker })).status).toBe(403);
    expect((await call(siteEvents(YARD), { cookie: supervisor })).status).toBe(404);
    expect((await call(siteEvents(SITE))).status).toBe(401);
  });
});
