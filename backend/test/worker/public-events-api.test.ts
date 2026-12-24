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
      { ...facts({ version: 1, description: 'Move the manhole (synthetic)' }), id },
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
