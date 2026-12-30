import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC40, ADR 0216: what is still open before a project or a site is archived.
const AT = '2026-01-05T08:00:00Z';
const PROJECT = 'e1d2e3f4-0000-4000-8000-0000000000a1';
const SITE = 'e1d2e3f4-0000-4000-8000-0000000000b1';
const OLD_SITE = 'e1d2e3f4-0000-4000-8000-0000000000b2';

const insert = (table: string, fields: Record<string, unknown>) =>
  env.DB.prepare(
    `INSERT INTO ${table} (${Object.keys(fields).join(', ')}) VALUES (${Object.keys(fields)
      .map(() => '?')
      .join(', ')})`,
  ).bind(...Object.values(fields));
const stamps = { created_at: AT, updated_at: AT };

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  await env.DB.batch([
    insert('projects', { id: PROJECT, label: 'Quay (synthetic)', ...stamps }),
    ...[SITE, OLD_SITE].map((id) =>
      insert('worksites', {
        id,
        project_id: PROJECT,
        label: `Site ${id.slice(-1)}`,
        timezone: 'Europe/Brussels',
        state: id === SITE ? 'active' : 'archived',
        ...stamps,
      }),
    ),
  ]);
});

const open = async (path: string) =>
  (
    await json<{ open: { kind: string; count: number }[] }>(
      await call(`/api/v1${path}/open-ends`, { cookie: admin }),
    )
  ).open;

describe('what is still open before archiving', () => {
  it('counts what is open on the project and its active sites only', async () => {
    const snag = (site: string, state: string) =>
      insert('snags', {
        id: crypto.randomUUID(),
        worksite_id: site,
        location: 'Hall',
        description: 'Paint',
        state,
        recorded_by: DEMO.admin,
        recorded_at: AT,
        updated_at: AT,
      });
    const order = (state: string) =>
      insert('work_orders', {
        id: crypto.randomUUID(),
        worksite_id: SITE,
        title: 'Door',
        planned_on: '2026-02-02',
        state,
        created_by: DEMO.admin,
        ...stamps,
      });
    const tool = (goneOn: string | null) =>
      insert('tools', {
        id: crypto.randomUUID(),
        kind: 'machine',
        name: 'Lift',
        ownership: 'hired',
        worksite_id: SITE,
        gone_on: goneOn,
        conformity: 'unknown',
        ...stamps,
      });
    const held = (id: string) =>
      insert('held_amounts', {
        id,
        project_id: PROJECT,
        side: 'ours',
        party: 'Buyer (synthetic)',
        form: 'money',
        amount_cents: 1_000,
        rule: 'contract',
        ...stamps,
      });
    const [back, kept] = [crypto.randomUUID(), crypto.randomUUID()];
    await env.DB.batch([
      snag(SITE, 'open'),
      snag(SITE, 'fixed'),
      snag(SITE, 'accepted'),
      snag(OLD_SITE, 'open'),
      order('draft'),
      tool(null),
      tool('2026-03-01'),
      held(back),
      held(kept),
      insert('held_releases', {
        id: crypto.randomUUID(),
        held_id: back,
        part: 'other',
        amount_cents: 1_000,
        asked_on: '2026-02-01',
        released_on: '2026-02-03',
        created_at: AT,
      }),
      insert('held_releases', {
        id: crypto.randomUUID(),
        held_id: kept,
        part: 'other',
        amount_cents: 1_000,
        asked_on: '2026-02-01',
        released_on: null,
        created_at: AT,
      }),
    ]);
    const onSite = [
      { kind: 'work-orders', count: 1 },
      { kind: 'snags', count: 2 },
      { kind: 'tools', count: 1 },
    ];
    expect(await open(`/projects/${PROJECT}`)).toEqual([
      { kind: 'sites', count: 1 },
      ...onSite,
      { kind: 'held-amounts', count: 1 },
    ]);
    expect(await open(`/worksites/${SITE}`)).toEqual(onSite);
  });

  it('answers administrators only, and nothing for an unknown record', async () => {
    for (const path of [`/projects/${PROJECT}`, `/worksites/${SITE}`]) {
      const url = `/api/v1${path}/open-ends`;
      expect((await call(url)).status).toBe(401);
      expect((await call(url, { cookie: await signIn(DEMO.supervisor) })).status).toBe(403);
    }
    for (const kind of ['projects', 'worksites'])
      expect(
        (await call(`/api/v1/${kind}/${crypto.randomUUID()}/open-ends`, { cookie: admin })).status,
      ).toBe(404);
  });
});
