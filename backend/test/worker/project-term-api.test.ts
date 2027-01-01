import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC97, ADR 0222 amendment of 1 January 2027: the term of a contract with a private customer, for
// administrators. The count is the browser's (project-term.spec.ts).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = `/api/v1/projects/${PROJECT}/term`;
const today = localDateIn(new Date(), 'Europe/Brussels');
const start = addDays(today, -30);

type Fields = Record<string, unknown>;
const facts = (over: Fields = {}): Fields => ({
  version: 0,
  termCount: 40,
  termUnit: 'working',
  saturdays: false,
  startOn: start,
  extraDays: 0,
  completedOn: null,
  acceptedDays: [],
  delayCents: null,
  delayUnit: null,
  delayMaxCents: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const put = (body: Fields, cookie = admin, path = PATH) =>
  call(path, { method: 'PUT', cookie, body });
const read = async (): Promise<Fields> => json(await call(PATH, { cookie: admin }));
const running = async (): Promise<Fields[]> =>
  (await json<{ terms: Fields[] }>(await call('/api/v1/public-terms', { cookie: admin }))).terms;
const mark = (): Promise<Response> =>
  put(
    {
      version: 0,
      authority: 'Town of Example (synthetic)',
      guaranteeBasisPoints: 500,
      warrantyMonths: 12,
      processingDays: 30,
    },
    admin,
    `/api/v1/projects/${PROJECT}/public-contract`,
  );
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};

describe('the term of a private contract', () => {
  it('is kept with its version, and gives the bad weather since the start', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    const user = await env.DB.prepare('SELECT id FROM users LIMIT 1').first<{ id: string }>();
    for (const [id, day] of [
      ['stop-before', addDays(start, -1)],
      ['stop-after', addDays(start, 2)],
    ] as const)
      await env.DB.prepare(
        `INSERT INTO weather_stops (id, worksite_id, stop_date, weather, stopped_at, kept_available,
           withdrawn, version, recorded_by, recorded_at, updated_at, kind)
         VALUES (?, ?, ?, 'rain', '08:00', 0, 0, 1, ?, ?, ?, 'stopped')`,
      )
        .bind(id, SITE, day, user?.id, day, day)
        .run();
    expect(await read()).toMatchObject({ publicContract: false, term: null, weather: [] });

    const first = await json<{ term: Fields }>(await put(facts()));
    expect(first.term).toEqual({ ...facts(), projectId: PROJECT, version: 1 });
    // The same again changes nothing; an older version is refused.
    expect(await json(await put(facts({ version: 1 })))).toEqual(first);
    expect(await refusal(await put(facts({ termCount: 41 })))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const days = [addDays(start, 3), addDays(start, 2), addDays(start, 2)];
    expect((await put(facts({ version: 1, acceptedDays: days }))).status).toBe(200);
    expect(await read()).toMatchObject({
      term: { version: 2, acceptedDays: [addDays(start, 2), addDays(start, 3)] },
      weather: [{ day: addDays(start, 2), kind: 'stopped', planned: [] }],
      daysOff: [],
    });
    const { results } = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.term%' ORDER BY rowid",
    ).all();
    expect(results).toEqual([
      { action: 'project.term-saved', metadata: '{"version":1}' },
      { action: 'project.term-saved', metadata: '{"version":2}' },
    ]);
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(200);
    expect((await call(PATH, { method: 'DELETE', cookie: admin })).status).toBe(404);
  });

  it('stands on the Overview until the works are completed or the contract is a public one', async () => {
    await put(facts());
    expect(await running()).toMatchObject([
      { projectId: PROJECT, contract: 'private', term: { termCount: 40, stoppages: [] } },
    ]);
    await put(facts({ version: 1, completedOn: today }));
    expect(await running()).toEqual([]);
    await put(facts({ version: 2 }));
    expect(await running()).toHaveLength(1);

    expect((await mark()).status).toBe(200);
    expect(await running()).toEqual([]);
    expect(await read()).toMatchObject({ publicContract: true, term: { version: 3 } });
    expect(await refusal(await put(facts({ version: 3, termCount: 50 })))).toEqual([
      409,
      undefined,
      'public-contract',
    ]);
  });

  it('names the extra work the customer approved, in its newest accepted version', async () => {
    const at = `${today}T08:00:00.000Z`;
    const user = await env.DB.prepare('SELECT id FROM users LIMIT 1').first<{ id: string }>();
    const quote = async (id: string, extra: boolean, answers: (string | null)[]): Promise<void> => {
      await env.DB.prepare(
        'INSERT INTO quotations (id, project_id, created_by, created_at) VALUES (?, ?, ?, ?)',
      )
        .bind(id, PROJECT, user?.id, at)
        .run();
      if (extra)
        await env.DB.prepare(
          'INSERT INTO quotation_extras (quotation_id, created_at, updated_at) VALUES (?, ?, ?)',
        )
          .bind(id, at, at)
          .run();
      for (const [index, answer] of answers.entries()) {
        const revision = `${id}-${String(index + 1)}`;
        await env.DB.prepare(
          `INSERT INTO quotation_revisions (id, quotation_id, number, title, state, net_cents,
             tax_cents, gross_cents, created_by, created_at, updated_at, sent_at, decided_at)
           VALUES (?, ?, ?, ?, 'accepted', 0, 0, 0, ?, ?, ?, ?, ?)`,
        )
          .bind(revision, id, index + 1, `Work ${revision}`, user?.id, at, at, at, at)
          .run();
        if (answer !== null)
          await env.DB.prepare(
            `INSERT INTO quotation_answers (revision_id, answer, way, answered_on, recorded_by, created_at)
             VALUES (?, 'approved', 'paper', ?, ?, ?)`,
          )
            .bind(revision, answer, user?.id, at)
            .run();
      }
    };
    await quote('older', true, [addDays(today, -9), addDays(today, -4)]);
    await quote('newest', true, [addDays(today, -2)]);
    await quote('changed', true, [addDays(today, -3), null]);
    await quote('plain', false, [null]);
    expect(await read()).toMatchObject({
      extras: [
        { id: 'newest', title: 'Work newest-1', approvedOn: addDays(today, -2) },
        { id: 'older', title: 'Work older-2', approvedOn: addDays(today, -4) },
      ],
    });
  });

  it.each([
    [{ termCount: null }, 'termCount', 'required'],
    [{ termCount: 0 }, 'termCount', 'range'],
    [{ termUnit: null }, 'termUnit', 'required'],
    [{ startOn: null }, 'startOn', 'required'],
    [{ saturdays: null }, 'saturdays', 'required'],
    [{ extraDays: -1 }, 'extraDays', 'range'],
    [{ delayCents: 0, delayUnit: 'calendar' }, 'delayCents', 'range'],
    [{ delayCents: 5000 }, 'delayUnit', 'required'],
    [{ delayMaxCents: 90_000 }, 'delayCents', 'required'],
    [{ completedOn: addDays(start, -1) }, 'completedOn', 'order'],
    [{ completedOn: addDays(today, 1) }, 'completedOn', 'not-after-today'],
    [{ acceptedDays: [addDays(today, 1)] }, 'acceptedDays', 'not-after-today'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    expect(await refusal(await put(facts(over)))).toEqual([422, field, reason]);
  });

  it('gives the days to a supervisor of the site, and to no other', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    await put(facts({ delayCents: 5000, delayUnit: 'calendar', delayMaxCents: 90_000 }));
    expect(await read()).toMatchObject({
      term: { delayCents: 5000, delayUnit: 'calendar', delayMaxCents: 90_000 },
    });
    const path = `/api/v1/worksites/${SITE}/public-contract`;
    const cookie = await signIn(DEMO.supervisor);
    const site = () => call(path, { cookie });
    const { version, delayCents, delayUnit, delayMaxCents, ...days } = facts();
    expect([version, delayCents, delayUnit, delayMaxCents]).toEqual([0, null, null, null]);
    expect(await json(await site())).toEqual({
      contract: null,
      claims: [],
      term: null,
      privateTerm: { term: days, weather: [], daysOff: [] },
      subcontractors: [],
      recordsEvents: false,
    });
    expect((await call(path, { cookie: await signIn(DEMO.employee) })).status).toBe(403);
    // A public works contract shows its own term instead.
    expect((await mark()).status).toBe(200);
    expect(await json(await site())).toMatchObject({ term: null, privateTerm: null });
    await env.DB.prepare('DELETE FROM assignments WHERE worksite_id = ?').bind(SITE).run();
    expect((await site()).status).toBe(404);
  });

  it('is for administrators, and goes with its project', async () => {
    await put(facts());
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await put(facts({ version: 1 }), cookie)).status).toBe(403);
      expect((await call(PATH, { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    const nowhere = '/api/v1/projects/00000000-0000-4000-8000-000000000000/term';
    expect((await call(nowhere, { cookie: admin })).status).toBe(404);
    expect((await put(facts(), admin, nowhere)).status).toBe(404);

    const { id } = await json<{ id: string }>(
      await call('/api/v1/projects', {
        method: 'POST',
        cookie: admin,
        body: { label: 'Short-lived (synthetic)' },
      }),
    );
    expect((await put(facts(), admin, `/api/v1/projects/${id}/term`)).status).toBe(200);
    await env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(id).run();
    const left = await env.DB.prepare('SELECT project_id FROM project_terms').all();
    expect(left.results).toEqual([{ project_id: PROJECT }]);
  });
});
