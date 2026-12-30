import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC114, ADR 0224: finished works as references, for administrators. The five-year list and the
// sheet for a class are the browser's (reference-rules.spec.ts).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/project-references';
const ANSWER = `/api/v1/projects/${PROJECT}/reference-answer`;
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
const fields = (over: Fields = {}): Fields => ({
  projectId: PROJECT,
  title: 'School roof (synthetic)',
  client: 'Town of Example (synthetic)',
  category: 'D1',
  amountCents: 9_200_000,
  shareBasisPoints: 4000,
  startedOn: '2025-02-03',
  endedOn: '2025-11-28',
  certificateAskedOn: null,
  certificateReceivedOn: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string, path: string, body?: Fields, cookie = admin) =>
  call(path, { method, cookie, ...(body === undefined ? {} : { body }) });
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const finished = async (): Promise<Fields[]> =>
  (await json<{ projects: Fields[] }>(await send('GET', `${PATH}/finished`))).projects;
const contract = (over: Fields = {}) =>
  send('PUT', `/api/v1/projects/${PROJECT}/public-contract`, {
    version: 0,
    authority: 'Town of Example (synthetic)',
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
    category: 'D1',
    completedOn: '2025-11-28',
    provisionalOn: '2025-12-10',
    ...over,
  });

describe('finished works as references', () => {
  it('asks about a public contract once it is finally accepted', async () => {
    expect((await contract()).status).toBe(200);
    expect(await finished()).toEqual([]);
    expect((await contract({ version: 1, finalOn: addDays(today, -1) })).status).toBe(200);
    const project = {
      projectId: PROJECT,
      client: 'Town of Example (synthetic)',
      category: 'D1',
      amountCents: null,
      shareBasisPoints: null,
      endedOn: '2025-11-28',
      refused: false,
    };
    expect(await finished()).toMatchObject([project]);
    // A share in a partnership: the contract's value is that of the whole work.
    await env.DB.prepare(
      'UPDATE projects SET contract_value_excl_vat_cents = 18000000 WHERE id = ?',
    )
      .bind(PROJECT)
      .run();
    const shared = { version: 2, finalOn: addDays(today, -1), ownShareBasisPoints: 4000 };
    expect((await contract(shared)).status).toBe(200);
    expect(await finished()).toMatchObject([
      { ...project, amountCents: 18_000_000, shareBasisPoints: 4000 },
    ]);
    expect((await send('POST', PATH, { id: crypto.randomUUID(), ...fields() })).status).toBe(201);
    expect(await finished()).toEqual([]);
  });

  it('asks about another project by its own acceptance, without naming the customer', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    const saved = await send('PUT', `/api/v1/projects/${PROJECT}/acceptance`, {
      version: 0,
      provisionalOn: '2025-05-05',
      finalOn: '2026-05-05',
    });
    expect(saved.status).toBe(200);
    expect(await finished()).toMatchObject([{ client: null, endedOn: '2025-05-05' }]);
    expect(await json(await send('PUT', ANSWER, { refused: true }))).toEqual({ refused: true });
    expect((await send('PUT', ANSWER, { refused: true })).status).toBe(200);
    expect(await finished()).toMatchObject([{ projectId: PROJECT, refused: true }]);
    expect((await send('PUT', ANSWER, { refused: false })).status).toBe(200);
    expect(await finished()).toMatchObject([{ projectId: PROJECT, refused: false }]);
    const { results } = await env.DB.prepare(
      `SELECT action FROM audit_events WHERE action LIKE 'project.reference%' ORDER BY rowid`,
    ).all<{ action: string }>();
    expect(results.map(({ action }) => action)).toEqual([
      'project.reference-refused',
      'project.reference-refusal-undone',
    ]);
    expect(await refusal(await send('PUT', ANSWER, {}))).toEqual([422, 'refused', 'required']);
    const nowhere = '/api/v1/projects/00000000-0000-4000-8000-000000000000/reference-answer';
    expect((await send('PUT', nowhere, { refused: true })).status).toBe(404);
  });

  it('keeps one reference per project, and keeps it when the project goes', async () => {
    const id = crypto.randomUUID();
    expect((await send('POST', PATH, { id, ...fields() })).status).toBe(201);
    expect((await send('POST', PATH, { id, ...fields() })).status).toBe(200);
    expect(
      await refusal(await send('POST', PATH, { id: crypto.randomUUID(), ...fields() })),
    ).toEqual([409, undefined, 'already-recorded']);
    // A work from before Flie has no project, and there can be many.
    for (const title of ['One', 'Two'])
      expect(
        (
          await send('POST', PATH, {
            id: crypto.randomUUID(),
            ...fields({ title, projectId: null }),
          })
        ).status,
      ).toBe(201);
    const { records } = await json<{ records: Fields[] }>(await send('GET', PATH));
    expect(records).toHaveLength(3);
    const received = { certificateAskedOn: '2025-12-01', certificateReceivedOn: '2025-12-20' };
    const changed = await send('PUT', `${PATH}/${id}`, { ...fields(received), version: 1 });
    expect(await json(changed)).toMatchObject({ record: { ...received, version: 2 } });
    await env.DB.batch([
      env.DB.prepare('UPDATE worksites SET project_id = NULL WHERE project_id = ?').bind(PROJECT),
      env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(PROJECT),
    ]);
    const after = await json<{ records: Fields[] }>(await send('GET', PATH));
    expect(after.records.find((one) => one['id'] === id)).toMatchObject({
      projectId: null,
      title: 'School roof (synthetic)',
    });
    expect((await send('DELETE', `${PATH}/${id}`)).status).toBe(200);
  });

  it.each([
    [{ title: ' ' }, 'title', 'required'],
    [{ category: 'Z9' }, 'category', 'unknown'],
    [{ amountCents: 0 }, 'amountCents', 'range'],
    [{ shareBasisPoints: 10_001 }, 'shareBasisPoints', 'range'],
    [{ endedOn: null }, 'endedOn', 'required'],
    [{ endedOn: addDays(today, 1) }, 'endedOn', 'not-after-today'],
    [{ endedOn: '2025-01-01' }, 'endedOn', 'order'],
    [
      { certificateAskedOn: '2025-12-20', certificateReceivedOn: '2025-12-01' },
      'certificateReceivedOn',
      'order',
    ],
  ])('refuses %j', async (over: Fields, field, reason) => {
    const body = { id: crypto.randomUUID(), ...fields(over) };
    expect(await refusal(await send('POST', PATH, body))).toEqual([422, field, reason]);
  });

  it('is for administrators', async () => {
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      for (const [method, path, body] of [
        ['GET', PATH],
        ['GET', `${PATH}/finished`],
        ['POST', PATH, { id: crypto.randomUUID(), ...fields() }],
        ['PUT', ANSWER, { refused: true }],
      ] as const)
        expect((await send(method, path, body, cookie)).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
  });
});
