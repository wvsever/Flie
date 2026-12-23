import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC44, ADR 0065 amendment of 23 December 2026: the first-aid card on the worker's phone. Off by
// default, switched on and typed by an administrator only; the phone gets it with its own day.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const CARD = {
  reach: 'Ask the site manager.',
  boxPlace: 'In every van.',
  prevention: 'prevention@example.invalid',
  workRulesPlace: 'At the office.',
};
const EMPTY = { reach: '', boxPlace: '', prevention: '', workRulesPlace: '' };
const CHOICES = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
};

let admin = '';
let supervisor = '';
let robin = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const PATH = '/api/v1/first-aid-card';
const read = (cookie: string | null) => call(PATH, { cookie });
const save = (cookie: string | null, body: Record<string, unknown>) =>
  call(PATH, { method: 'PUT', cookie, body });
const turn = async (on: boolean, version: number): Promise<void> => {
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...CHOICES, workerFirstAid: on, version },
  });
  expect(saved.status, await saved.clone().text()).toBe(200);
};
const phone = async (cookie = robin): Promise<unknown> =>
  (await json<{ firstAidCard: unknown }>(await call('/api/v1/me/day', { cookie }))).firstAidCard;
const links = async (): Promise<number> =>
  (await env.DB.prepare('SELECT COUNT(*) AS n FROM first_aid_card_workers').first<{ n: number }>())
    ?.n ?? -1;

describe('the first-aid card', () => {
  it('reaches the phone only once it is switched on and says something', async () => {
    expect(await json(await read(admin))).toEqual({ ...EMPTY, people: [], version: 0 });
    // Switched on with nothing typed: no card.
    await turn(true, 0);
    expect(await phone()).toBeNull();
    expect((await save(admin, { ...CARD, workerIds: [KIM, ROBIN], version: 0 })).status).toBe(200);
    const card = await phone();
    expect(card).toEqual({
      ...CARD,
      people: ['Kim Roofer (demo, no login)', 'Robin Worker (demo)'],
    });
    expect(await phone(supervisor)).toEqual(card);
    // Switched off again, it is gone from the phone and kept for the administrator.
    await turn(false, 1);
    expect(await phone()).toBeNull();
    expect(await json(await read(admin))).toMatchObject({ ...CARD, version: 1 });
  });

  it('can be prepared while it is off, by an administrator only', async () => {
    for (const cookie of [supervisor, robin]) {
      expect((await read(cookie)).status).toBe(403);
      expect((await save(cookie, { ...CARD, workerIds: [], version: 0 })).status).toBe(403);
    }
    expect((await read(null)).status).toBe(401);
    expect((await save(admin, { ...CARD, workerIds: [], version: 0 })).status).toBe(200);
    expect(await phone()).toBeNull();
  });

  it('checks each value, the version and a repeated save, and audits without the content', async () => {
    const good = { ...CARD, workerIds: [ROBIN], version: 0 };
    for (const [field, value] of [
      ['reach', 'x'.repeat(301)],
      ['boxPlace', null],
      ['workerIds', [ROBIN, ROBIN]],
      ['workerIds', [crypto.randomUUID()]],
      ['workerIds', 'everyone'],
      ['version', -1],
    ] as const) {
      const refused = await save(admin, { ...good, [field]: value });
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field });
    }
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(KIM).run();
    expect((await save(admin, { ...good, workerIds: [KIM] })).status).toBe(422);

    expect(await json(await save(admin, good))).toMatchObject({ version: 1 });
    // The same request again answers what is stored; another one on the old version is refused.
    expect(await json(await save(admin, good))).toMatchObject({ version: 1 });
    expect((await save(admin, { ...good, reach: 'Else', workerIds: [] })).status).toBe(409);
    expect(await links()).toBe(1);
    expect(
      await json(await save(admin, { ...good, reach: 'Else', workerIds: [], version: 1 })),
    ).toMatchObject({ reach: 'Else', people: [], version: 2 });
    const audits = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'first-aid-card.update' ORDER BY metadata",
    ).all<{ metadata: string }>();
    expect(audits.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      { version: 1 },
      { version: 2 },
    ]);
  });

  it('loses a deactivated person at once, and the link on erasure', async () => {
    await turn(true, 0);
    await save(admin, { ...EMPTY, workerIds: [KIM], version: 0 });
    expect(await phone()).toMatchObject({ people: ['Kim Roofer (demo, no login)'] });
    const exported = await json<{ sections: { name: string; rows: unknown[] }[] }>(
      await call(`/api/v1/privacy/export?workerId=${KIM}`, { cookie: admin }),
    );
    expect(JSON.stringify(exported)).toContain('cardUpdatedAt');
    await env.DB.prepare(
      "UPDATE workers SET active = 0, updated_at = '2020-01-01T00:00:00.000Z' WHERE id = ?",
    )
      .bind(KIM)
      .run();
    expect(await phone()).toBeNull();
    // Only a former worker can be erased: nothing of theirs still runs.
    await env.DB.batch(
      ['engagements', 'assignments'].map((table) =>
        env.DB.prepare(
          `UPDATE ${table} SET starts_on = '2026-01-05', ends_on = '2026-06-30' WHERE worker_id = ?`,
        ).bind(KIM),
      ),
    );
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: KIM, confirmName: 'Kim Roofer (demo, no login)' },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect(await links()).toBe(0);
  });

  it('lets the retention run delete a former worker the card still names', async () => {
    const former = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO workers (id, display_name, active, created_at, updated_at)
         VALUES (?, 'Fay Former (synthetic)', 0, '2020-01-01T00:00:00.000Z', '2020-01-01T00:00:00.000Z')`,
      ).bind(former),
      env.DB.prepare('INSERT INTO first_aid_card_workers (worker_id, position) VALUES (?, 0)').bind(
        former,
      ),
    ]);
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { endedRecordYears: 1, version },
    });
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await links()).toBe(0);
    expect(
      await env.DB.prepare('SELECT 1 FROM workers WHERE id = ?').bind(former).first(),
    ).toBeNull();
  });
});
