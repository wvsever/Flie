import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC69, ADR 0134: following up quotations without an answer. Synthetic quotations.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const PATH = '/api/v1/quotation-follow-ups';
const today = localDateIn(new Date(), 'Europe/Brussels');
const AT = '2026-06-08T08:00:00.000Z';

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

/** A quotation with these versions, oldest first. */
async function quotation(...states: ('draft' | 'in-review' | 'accepted' | 'rejected')[]) {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO quotations (id, project_id, created_by, created_at)
     SELECT ?1, ?2, id, ?3 FROM users ORDER BY id LIMIT 1`,
  )
    .bind(id, PROJECT, AT)
    .run();
  const revisions: string[] = [];
  for (const [index, state] of states.entries()) {
    const revision = crypto.randomUUID();
    revisions.push(revision);
    await env.DB.prepare(
      `INSERT INTO quotation_revisions (id, quotation_id, number, title, state, net_cents,
         tax_cents, gross_cents, created_by, created_at, updated_at, sent_at, decided_at)
       SELECT ?1, ?2, ?3, 'Roof (synthetic)', ?4, 1000, 210, 1210, id, ?5, ?5, ?6, ?7
       FROM users ORDER BY id LIMIT 1`,
    )
      .bind(
        revision,
        id,
        index + 1,
        state,
        AT,
        state === 'draft' ? null : AT,
        state === 'accepted' || state === 'rejected' ? AT : null,
      )
      .run();
  }
  return revisions;
}
const save = (id: string, body: unknown, cookie: string | null = admin) =>
  call(`/api/v1/quotation-revisions/${id}/follow-up`, { method: 'PUT', cookie, body });
const list = async () =>
  (await json<{ followUps: Record<string, unknown>[] }>(await call(PATH, { cookie: admin })))
    .followUps;
const toAsk = async () =>
  (
    await json<{ quotationsToAsk: number }>(
      await call('/api/v1/office-reminders', { cookie: admin }),
    )
  ).quotationsToAsk;
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};

describe('quotations without an answer', () => {
  it('gives one version’s days for its copy, also once accepted (ADR 0172)', async () => {
    const [accepted = ''] = await quotation('accepted');
    const read = async (id: string, cookie: string | null = admin) =>
      call(`/api/v1/quotation-revisions/${id}/follow-up`, { cookie });
    const empty = { validUntil: null, askAgainOn: null, lostReason: null };
    expect(await json(await read(accepted))).toEqual({
      revisionId: accepted,
      ...empty,
      version: 0,
    });
    await save(accepted, { ...empty, validUntil: '2027-01-31', version: 0 });
    expect(await json(await read(accepted))).toMatchObject({
      validUntil: '2027-01-31',
      version: 1,
    });
    expect((await read(crypto.randomUUID())).status).toBe(404);
    expect((await read(accepted, null)).status).toBe(401);
    expect((await read(accepted, await signIn(DEMO.supervisor))).status).toBe(403);
  });

  it('lists the newest version while it waits or was refused', async () => {
    const [waiting = ''] = await quotation('in-review');
    const [, refused = ''] = await quotation('rejected', 'rejected');
    await quotation('accepted');
    await quotation('rejected', 'draft');
    await quotation('draft');
    const listed = await list();
    expect(listed.map((row) => row['revisionId']).sort()).toEqual([waiting, refused].sort());
    expect(listed.find((row) => row['revisionId'] === waiting)).toMatchObject({
      title: 'Roof (synthetic)',
      number: 1,
      state: 'in-review',
      grossCents: 1210,
      validUntil: null,
      askAgainOn: null,
      lostReason: null,
      version: 0,
    });
  });

  it('saves the days against the version read, and leaves the list once accepted', async () => {
    const [id = ''] = await quotation('in-review');
    const body = { validUntil: addDays(today, 5), askAgainOn: today, version: 0 };
    expect((await save(id, body)).status).toBe(200);
    expect(await json(await save(id, body))).toEqual({
      revisionId: id,
      validUntil: body.validUntil,
      askAgainOn: today,
      lostReason: null,
      version: 1,
    });
    expect(await reasonOf(await save(id, { ...body, askAgainOn: null }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(await toAsk()).toBe(1);
    expect((await save(id, { ...body, askAgainOn: addDays(today, 1), version: 1 })).status).toBe(
      200,
    );
    expect(await toAsk()).toBe(0);
    await save(id, { ...body, version: 2 });
    expect(await toAsk()).toBe(1);
    await env.DB.prepare(
      "UPDATE quotation_revisions SET state = 'accepted', decided_at = ? WHERE id = ?",
    )
      .bind(AT, id)
      .run();
    expect(await list()).toEqual([]);
    expect(await toAsk()).toBe(0);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'quotation-revision.follow-up-saved' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { version: 1 },
      { version: 2 },
      { version: 3 },
    ]);
  });

  it('takes a reason only for a refused version, and refuses bad days', async () => {
    const [waiting = ''] = await quotation('in-review');
    const [refused = ''] = await quotation('rejected');
    expect(await reasonOf(await save(waiting, { lostReason: 'price', version: 0 }))).toEqual([
      422,
      'lostReason',
      'not-refused',
    ]);
    expect((await save(refused, { lostReason: 'price', version: 0 })).status).toBe(200);
    for (const [change, field] of [
      [{ lostReason: 'mood' }, 'lostReason'],
      [{ validUntil: 'soon' }, 'validUntil'],
      [{ askAgainOn: '2026-02-30' }, 'askAgainOn'],
      [{ version: null }, 'version'],
    ] as const)
      expect((await reasonOf(await save(waiting, { version: 0, ...change })))[1]).toBe(field);
    expect((await save(crypto.randomUUID(), { version: 0 })).status).toBe(404);
  });

  it('refuses supervisors, workers and visitors', async () => {
    const [id = ''] = await quotation('in-review');
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const) {
      expect((await call(PATH, { cookie })).status).toBe(status);
      expect((await save(id, { version: 0 }, cookie)).status).toBe(status);
    }
  });
});
