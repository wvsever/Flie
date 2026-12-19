import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC29, ADR 0050 amendment accepted by the owner on 16 December 2026 (owner checklist item 178):
// manual or not, per engagement. Synthetic rows only.

const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ROBIN_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
const KIM_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03';
const AT = '2026-03-03T07:00:00.000Z';

interface Engagement {
  id: string;
  workerCategory: string;
  version: number;
}
interface Categories {
  engagements: { workerId: string; workerCategory: string }[];
  manualCommittee: { committee: string | null; startsOn: string }[];
}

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

const set = (engagementId: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1/engagements/${engagementId}/worker-category`, { method: 'PUT', cookie, body });

/** A worker on the yard only, a site the demo supervisor does not supervise. */
async function yardWorker(): Promise<{ workerId: string; engagementId: string }> {
  const workerId = crypto.randomUUID();
  const engagementId = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?, 'Yard Hand (synthetic)', ?, ?)",
    ).bind(workerId, AT, AT),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, worker_category, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', 'manual', ?, ?)",
    ).bind(engagementId, workerId, EMPLOYER, AT, AT),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', ?, ?)",
    ).bind(crypto.randomUUID(), workerId, YARD, AT, AT),
  ]);
  return { workerId, engagementId };
}

describe('manual or not, per engagement', () => {
  it('starts unknown and is recorded by an administrator, with an audit event', async () => {
    const before = await json<{ workers: { id: string; engagements: Engagement[] }[] }>(
      await call('/api/v1/workers', { cookie: admin }),
    );
    const robin = before.workers.find((w) => w.id === ROBIN)?.engagements[0];
    expect(robin?.workerCategory).toBe('unknown');

    const saved = await set(ROBIN_ENGAGEMENT, { workerCategory: 'manual', version: 1 });
    expect(saved.status).toBe(200);
    expect(await json<Engagement>(saved)).toMatchObject({ workerCategory: 'manual', version: 2 });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'engagement.worker-category.set' AND resource_id = ?",
    )
      .bind(ROBIN_ENGAGEMENT)
      .first<{ metadata: string }>();
    expect(audit?.metadata).toBe('{}');
  });

  it('answers a repeated save with the stored engagement, and refuses a stale one', async () => {
    expect((await set(ROBIN_ENGAGEMENT, { workerCategory: 'manual', version: 1 })).status).toBe(
      200,
    );
    const again = await set(ROBIN_ENGAGEMENT, { workerCategory: 'manual', version: 1 });
    expect(again.status).toBe(200);
    expect((await json<Engagement>(again)).version).toBe(2);
    const stale = await set(ROBIN_ENGAGEMENT, { workerCategory: 'other', version: 1 });
    expect(stale.status).toBe(409);
    expect((await json<{ reason: string }>(stale)).reason).toBe('stale-version');
    const events = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'engagement.worker-category.set'",
    ).first<{ n: number }>();
    expect(events?.n).toBe(1);
  });

  it('refuses an unknown value, an unknown engagement, supervisors and workers', async () => {
    expect((await set(ROBIN_ENGAGEMENT, { workerCategory: 'office', version: 1 })).status).toBe(
      422,
    );
    expect((await set(crypto.randomUUID(), { workerCategory: 'manual', version: 1 })).status).toBe(
      404,
    );
    for (const cookie of [supervisor, worker])
      expect(
        (await set(ROBIN_ENGAGEMENT, { workerCategory: 'manual', version: 1 }, cookie)).status,
      ).toBe(403);
    expect((await set(ROBIN_ENGAGEMENT, { workerCategory: 'manual', version: 1 }, '')).status).toBe(
      401,
    );
  });

  it("lets a supervisor read only the categories of their sites' workers, and refuses workers", async () => {
    const yard = await yardWorker();
    await set(KIM_ENGAGEMENT, { workerCategory: 'other', version: 1 });
    await call('/api/v1/joint-committees', {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        staffGroup: 'manual',
        committee: '124',
        startsOn: '2026-01-01',
      },
    });

    const all = await json<Categories>(await call('/api/v1/worker-categories', { cookie: admin }));
    expect(all.engagements.map((e) => e.workerId)).toContain(yard.workerId);
    expect(all.manualCommittee).toEqual([{ committee: '124', startsOn: '2026-01-01' }]);

    const own = await json<Categories>(
      await call('/api/v1/worker-categories', { cookie: supervisor }),
    );
    expect(own.engagements.map((e) => e.workerId)).not.toContain(yard.workerId);
    expect(
      own.engagements.find((e) => e.workerId !== ROBIN && e.workerCategory === 'other'),
    ).toBeDefined();
    expect(own.manualCommittee).toEqual([{ committee: '124', startsOn: '2026-01-01' }]);

    expect((await call('/api/v1/worker-categories', { cookie: worker })).status).toBe(403);
    expect((await call('/api/v1/worker-categories')).status).toBe(401);
  });

  it("is in the person's data export and goes on erasure", async () => {
    const yard = await yardWorker();
    const exported = await json<{ sections: { engagements: { workerCategory: string }[] } }>(
      await call(`/api/v1/privacy/export?workerId=${yard.workerId}`, { cookie: admin }),
    );
    expect(exported.sections.engagements).toEqual([
      expect.objectContaining({ workerCategory: 'manual' }),
    ]);

    await env.DB.batch([
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(yard.workerId),
      env.DB.prepare("UPDATE engagements SET ends_on = '2026-03-31' WHERE id = ?").bind(
        yard.engagementId,
      ),
      env.DB.prepare("UPDATE assignments SET ends_on = '2026-03-31' WHERE worker_id = ?").bind(
        yard.workerId,
      ),
    ]);
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: yard.workerId, confirmName: 'Yard Hand (synthetic)' },
    });
    expect(erased.status).toBe(200);
    const row = await env.DB.prepare('SELECT worker_category FROM engagements WHERE id = ?')
      .bind(yard.engagementId)
      .first<{ worker_category: string }>();
    expect(row?.worker_category).toBe('unknown');
  });
});
