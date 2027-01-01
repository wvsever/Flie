import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC97, ADR 0222: the extra days asked of a customer and the answers, for administrators.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const NOWHERE = '00000000-0000-4000-8000-000000000000';
const PATH = '/api/v1/term-requests';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
const fields = (over: Fields = {}): Fields => ({
  projectId: PROJECT,
  askedOn: addDays(today, -5),
  days: 4,
  reason: 'Late choice of tiles (synthetic)',
  agreedDays: null,
  answeredOn: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string, path: string, body?: Fields, cookie = admin) =>
  call(path, { method, cookie, ...(body === undefined ? {} : { body }) });
const records = async (): Promise<Fields[]> =>
  (await json<{ records: Fields[] }>(await send('GET', PATH))).records;

describe('extra days asked of a customer', () => {
  it('keeps a request, its answer, and goes with the project', async () => {
    const id = crypto.randomUUID();
    expect((await send('POST', PATH, { id, ...fields() })).status).toBe(201);
    expect((await send('POST', PATH, { id, ...fields() })).status).toBe(200);
    expect(await records()).toEqual([expect.objectContaining({ id, ...fields(), version: 1 })]);
    const answer = { agreedDays: 0, answeredOn: today };
    const changed = await send('PUT', `${PATH}/${id}`, { ...fields(answer), version: 1 });
    expect(await json(changed)).toMatchObject({ record: { ...answer, version: 2 } });
    expect((await send('PUT', `${PATH}/${id}`, { ...fields(), version: 1 })).status).toBe(409);
    const { results } = await env.DB.prepare(
      `SELECT metadata FROM audit_events WHERE resource_type = 'term-request'`,
    ).all<{ metadata: string }>();
    expect(results).toHaveLength(2);
    expect(JSON.stringify(results)).not.toContain('tiles');
    await env.DB.batch([
      env.DB.prepare('UPDATE worksites SET project_id = NULL WHERE project_id = ?').bind(PROJECT),
      env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(PROJECT),
    ]);
    expect(await records()).toEqual([]);
  });

  it('removes a request', async () => {
    const id = crypto.randomUUID();
    expect((await send('POST', PATH, { id, ...fields() })).status).toBe(201);
    expect((await send('DELETE', `${PATH}/${id}`)).status).toBe(200);
    expect(await records()).toEqual([]);
  });

  it.each([
    [{ askedOn: null }, 'askedOn', 'required'],
    [{ askedOn: addDays(today, 1) }, 'askedOn', 'not-after-today'],
    [{ days: 0 }, 'days', 'range'],
    [{ agreedDays: 3 }, 'answeredOn', 'required'],
    [{ answeredOn: today }, 'agreedDays', 'required'],
    [{ agreedDays: 3, answeredOn: addDays(today, -6) }, 'answeredOn', 'order'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    const response = await send('POST', PATH, { id: crypto.randomUUID(), ...fields(over) });
    expect(response.status).toBe(422);
    expect(await json(response)).toMatchObject({ field, reason });
  });

  it('needs a project that exists', async () => {
    const response = await send('POST', PATH, {
      id: crypto.randomUUID(),
      ...fields({ projectId: NOWHERE }),
    });
    expect(response.status).toBe(422);
  });

  it('is for administrators', async () => {
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      const body = { id: crypto.randomUUID(), ...fields() };
      expect((await send('GET', PATH, undefined, cookie)).status).toBe(403);
      expect((await send('POST', PATH, body, cookie)).status).toBe(403);
    }
  });
});
