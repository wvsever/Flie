import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC36 with BC4, ADR 0031 amendment of 23 December 2026: the day the company saw a posted
// worker's Limosa receipt, recorded only while the company's choice is on.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function choose(limosaSeen: boolean): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, limosaSeen },
  });
  expect(saved.status, await saved.clone().text()).toBe(200);
}

const version = async (): Promise<number> =>
  (
    await env.DB.prepare('SELECT version FROM engagements WHERE id = ?')
      .bind(ENGAGEMENT)
      .first<{ version: number }>()
  )?.version ?? 0;

async function posting(postingStatus: string): Promise<void> {
  const saved = await call(`/api/v1/engagements/${ENGAGEMENT}/posting`, {
    method: 'PUT',
    cookie: admin,
    body: { version: await version(), postingStatus },
  });
  expect(saved.status).toBe(200);
}

const see = (seenOn: unknown, at: number, cookie = admin, id = ENGAGEMENT) =>
  call(`/api/v1/engagements/${id}/limosa-seen`, {
    method: 'PUT',
    cookie,
    body: { version: at, seenOn },
  });

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

const seen = async (): Promise<unknown> =>
  (await json<{ limosaSeen: unknown }>(await call('/api/v1/dossier', { cookie: admin })))
    .limosaSeen;

const stored = async (): Promise<string | null | undefined> =>
  (
    await env.DB.prepare('SELECT limosa_seen_on FROM engagements WHERE id = ?')
      .bind(ENGAGEMENT)
      .first<{ limosa_seen_on: string | null }>()
  )?.limosa_seen_on;

describe('the day a Limosa receipt was seen', () => {
  it('is refused and left out until the company switches it on, and hidden again when off', async () => {
    await posting('posted');
    const off = await see('2026-01-05', await version());
    expect(off.status).toBe(409);
    expect(await reason(off)).toBe('choice-off');
    expect(await seen()).toBeNull();

    await choose(true);
    expect(await seen()).toEqual([]);
    const at = await version();
    const saved = await see('2026-01-05', at);
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(saved)).toEqual({
      engagementId: ENGAGEMENT,
      seenOn: '2026-01-05',
      version: at + 1,
    });
    // The same request again answers the stored day; another day on the old version is refused.
    expect(await json(await see('2026-01-05', at))).toMatchObject({ version: at + 1 });
    expect(await reason(await see('2026-01-06', at))).toBe('stale-version');
    expect(await seen()).toEqual([{ engagementId: ENGAGEMENT, seenOn: '2026-01-05' }]);

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'engagement.limosa-seen.set'",
    ).all<{ metadata: string }>();
    expect(audit.results).toEqual([{ metadata: '{}' }]);

    // Switching off hides the day and deletes nothing; it can still be cleared.
    await choose(false);
    expect(await seen()).toBeNull();
    expect(await stored()).toBe('2026-01-05');
    expect((await see(null, at + 1)).status).toBe(200);
    expect(await stored()).toBeNull();
  });

  it('is for administrators, for posted workers and never for a day to come', async () => {
    await choose(true);
    const at = await version();
    for (const cookie of [supervisor, worker])
      expect((await see('2026-01-05', at, cookie)).status).toBe(403);
    expect(await reason(await see('2026-01-05', at))).toBe('not-posted');
    await posting('posted');
    const posted = await version();
    expect(await reason(await see('2999-01-01', posted))).toBe('future');
    for (const day of ['5 January', undefined, 5])
      expect((await see(day, posted)).status).toBe(422);
    const unknown = '00000000-0000-4000-8000-000000000000';
    expect((await see('2026-01-05', 1, admin, unknown)).status).toBe(404);
  });

  it('goes when the engagement is no longer recorded as posted', async () => {
    await choose(true);
    await posting('posted');
    await see('2026-01-05', await version());
    await posting('posted');
    expect(await stored()).toBe('2026-01-05');
    await posting('domestic');
    expect(await stored()).toBeNull();
  });

  it("is in the person's data export, also while switched off, and goes on erasure", async () => {
    await choose(true);
    await posting('posted');
    await see('2026-01-05', await version());
    await choose(false);
    const exported = await json<{ sections: { engagements: unknown[] } }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections.engagements).toEqual([
      expect.objectContaining({ limosaSeenOn: '2026-01-05' }),
    ]);

    await env.DB.batch([
      env.DB.prepare('UPDATE workers SET active = 0, user_id = NULL WHERE id = ?').bind(ROBIN),
      env.DB.prepare("UPDATE engagements SET ends_on = '2026-03-31' WHERE worker_id = ?").bind(
        ROBIN,
      ),
      env.DB.prepare("UPDATE assignments SET ends_on = '2026-03-31' WHERE worker_id = ?").bind(
        ROBIN,
      ),
    ]);
    const name = await env.DB.prepare('SELECT display_name FROM workers WHERE id = ?')
      .bind(ROBIN)
      .first<{ display_name: string }>();
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: ROBIN, confirmName: name?.display_name },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect(await stored()).toBeNull();
  });
});
