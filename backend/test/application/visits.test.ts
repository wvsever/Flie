import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import type { CustomerAccessPort, CustomerActor } from '../../src/application/customer-ports';
import {
  flagVisit,
  listCustomerVisits,
  type CustomerVisitDeps,
} from '../../src/application/visits';
import type { VisitFields } from '../../src/application/visits-ports';
import type { VisitState, VisitWindow } from '../../src/domain/visits';
import { D1VisitStore } from '../../src/worker/adapters/d1-visit-store';
import { DEMO, resetDatabase } from '../support/api';

// Customer use cases over the D1 store, with an in-memory access check in place of the customer
// session work (ADR 0028): the functions must answer not-found for any project the port refuses.

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const OTHER_PROJECT = 'c0ffee00-0000-4000-8000-000000000001';
const OTHER_SITE = 'c0ffee00-0000-4000-8000-000000000002';
const TODAY = '2026-12-03';
const NOW = '2026-12-03T10:00:00.000Z';

const ann: CustomerActor = {
  customerId: 'c0ffee00-0000-4000-8000-0000000000a1',
  displayName: 'Ann Customer (demo)',
  sessionHash: 'hash-ann',
};
const bob: CustomerActor = {
  customerId: 'c0ffee00-0000-4000-8000-0000000000b1',
  displayName: 'Bob Customer (demo)',
  sessionHash: 'hash-bob',
};

/** Which customer may see which project; dates are ignored here, the real port checks them. */
class FakeAccess implements CustomerAccessPort {
  readonly grants = new Set<string>();
  readonly calls: string[] = [];
  grant(customer: CustomerActor, projectId: string): void {
    this.grants.add(`${customer.customerId}/${projectId}`);
  }
  revoke(customer: CustomerActor, projectId: string): void {
    this.grants.delete(`${customer.customerId}/${projectId}`);
  }
  canSeeProject(customerId: string, projectId: string, today: string): Promise<boolean> {
    this.calls.push(today);
    return Promise.resolve(this.grants.has(`${customerId}/${projectId}`));
  }
}

let access: FakeAccess;
let deps: CustomerVisitDeps;
const store = (): D1VisitStore => new D1VisitStore(env.DB);

async function addVisit(
  date: string,
  window: VisitWindow,
  state: VisitState,
  extra: Partial<VisitFields> = {},
): Promise<string> {
  const id = crypto.randomUUID();
  const at = '2026-11-01T08:00:00.000Z';
  const result = await store().create(
    {
      id,
      projectId: PROJECT,
      worksiteId: SITE,
      date,
      window,
      state,
      prepareNote: null,
      movedFrom: null,
      version: 1,
      createdAt: at,
      updatedAt: at,
      ...extra,
    },
    {
      id,
      visitId: id,
      action: 'create',
      actorUserId: DEMO.admin,
      versionAfter: 1,
      stateBefore: null,
      stateAfter: state,
      before: null,
      after: { date, window },
      noteAfter: null,
      occurredAt: at,
    },
  );
  expect(result).toBe('created');
  return id;
}

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-11-01T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other project (demo)', ?, ?)",
    ).bind(OTHER_PROJECT, at, at),
    env.DB.prepare(
      "INSERT INTO worksites (id, project_id, label, address, timezone, created_at, updated_at) VALUES (?, ?, 'Other site (demo)', '9 Other Road', 'Europe/Brussels', ?, ?)",
    ).bind(OTHER_SITE, OTHER_PROJECT, at, at),
    ...[ann, bob].map((c) =>
      env.DB.prepare(
        "INSERT INTO customers (id, display_name, email, state, created_by, created_at, updated_at) VALUES (?, ?, 'customer@example.invalid', 'active', ?, ?, ?)",
      ).bind(c.customerId, c.displayName, DEMO.admin, at, at),
    ),
  ]);
  access = new FakeAccess();
  access.grant(ann, PROJECT);
  access.grant(bob, OTHER_PROJECT);
  deps = {
    visits: store(),
    customerAccess: access,
    companyTimeZone: () => Promise.resolve('Europe/Brussels'),
  };
});

describe('listCustomerVisits', () => {
  it('shows confirmed, done and cancelled visits from 30 days ago, in order, and nothing internal', async () => {
    await addVisit('2026-12-10', 'afternoon', 'confirmed');
    await addVisit('2026-12-10', 'morning', 'confirmed', {
      prepareNote: 'Please move the car',
      movedFrom: { date: '2026-12-08', window: 'morning' },
    });
    await addVisit('2026-12-09', 'day', 'planned');
    await addVisit('2026-11-20', 'day', 'done');
    await addVisit('2026-11-02', 'day', 'done');
    await addVisit('2026-12-12', 'day', 'cancelled');

    const result = await listCustomerVisits(deps, ann, PROJECT, TODAY);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.map((v) => `${v.date} ${v.window} ${v.state}`)).toEqual([
      '2026-11-20 day done',
      '2026-12-10 morning confirmed',
      '2026-12-10 afternoon confirmed',
      '2026-12-12 day cancelled',
    ]);
    const moved = result.value[1];
    expect(moved).toEqual({
      id: expect.any(String) as string,
      siteLabel: 'Harbour Lane 12 (demo)',
      date: '2026-12-10',
      window: 'morning',
      state: 'confirmed',
      prepareNote: 'Please move the car',
      movedFrom: { date: '2026-12-08', window: 'morning' },
      myFlag: null,
    });
    // Never the address, worker names, times or the version.
    expect(JSON.stringify(result.value)).not.toMatch(/Exampletown|address|version/);
    expect(access.calls).toEqual([TODAY]);
  });

  it("answers not-found for another customer's project and a project the customer lost", async () => {
    await addVisit('2026-12-10', 'day', 'confirmed');
    expect(await listCustomerVisits(deps, bob, PROJECT, TODAY)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    access.revoke(ann, PROJECT);
    expect(await listCustomerVisits(deps, ann, PROJECT, TODAY)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    expect(await listCustomerVisits(deps, ann, 'not-a-uuid', TODAY)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
  });
});

describe('flagVisit', () => {
  const body = (note = 'Away that morning') => ({ id: crypto.randomUUID(), note });

  it('records a flag, shows it as mine, and returns the same flag for a replayed id', async () => {
    const visit = await addVisit('2026-12-10', 'morning', 'confirmed');
    const request = body();
    const first = await flagVisit(deps, ann, visit, request, NOW);
    expect(first).toEqual({
      ok: true,
      value: { id: request.id, note: 'Away that morning', createdAt: NOW },
    });
    const again = await flagVisit(deps, ann, visit, request, '2026-12-03T11:00:00.000Z');
    expect(again).toEqual(first);

    const listed = await listCustomerVisits(deps, ann, PROJECT, TODAY);
    expect(listed.ok && listed.value[0]?.myFlag).toEqual({
      note: 'Away that morning',
      createdAt: NOW,
    });
    const audit = await env.DB.prepare(
      "SELECT actor_user_id, metadata FROM audit_events WHERE action = 'visit-flag.create'",
    ).all<{ actor_user_id: string | null; metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.actor_user_id).toBeNull();
    // The visit itself does not change.
    const stored = await store().get(visit);
    expect(stored).toMatchObject({ state: 'confirmed', version: 1 });
  });

  it('refuses a second open flag on the same visit and a reused id with another note', async () => {
    const visit = await addVisit('2026-12-10', 'morning', 'confirmed');
    const request = body();
    expect((await flagVisit(deps, ann, visit, request, NOW)).ok).toBe(true);
    expect(await flagVisit(deps, ann, visit, body('Still away'), NOW)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'flag-open' },
    });
    expect(await flagVisit(deps, ann, visit, { ...request, note: 'Other' }, NOW)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'mutation-reused' },
    });
  });

  it('refuses a past, done or cancelled visit, and hides planned ones', async () => {
    const past = await addVisit('2026-12-02', 'day', 'confirmed');
    const done = await addVisit('2026-12-03', 'day', 'done');
    const cancelled = await addVisit('2026-12-10', 'day', 'cancelled');
    const planned = await addVisit('2026-12-10', 'day', 'planned');
    const today = await addVisit('2026-12-03', 'afternoon', 'confirmed');
    expect(await flagVisit(deps, ann, past, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'visit-past' },
    });
    expect(await flagVisit(deps, ann, done, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'visit-not-confirmed' },
    });
    expect(await flagVisit(deps, ann, cancelled, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'visit-not-confirmed' },
    });
    expect(await flagVisit(deps, ann, planned, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    expect((await flagVisit(deps, ann, today, body(), NOW)).ok).toBe(true);
  });

  it("answers not-found on another customer's project and after access ends", async () => {
    const visit = await addVisit('2026-12-10', 'day', 'confirmed');
    expect(await flagVisit(deps, bob, visit, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    access.revoke(ann, PROJECT);
    expect(await flagVisit(deps, ann, visit, body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    expect(await flagVisit(deps, ann, crypto.randomUUID(), body(), NOW)).toEqual({
      ok: false,
      failure: { kind: 'not-found' },
    });
    const rows = await env.DB.prepare('SELECT COUNT(*) AS n FROM visit_flags').first<{
      n: number;
    }>();
    expect(rows?.n).toBe(0);
  });

  it('validates the id and the note', async () => {
    const visit = await addVisit('2026-12-10', 'day', 'confirmed');
    expect(await flagVisit(deps, ann, visit, { id: 'x', note: 'n' }, NOW)).toEqual({
      ok: false,
      failure: { kind: 'invalid', field: 'id', reason: 'uuid' },
    });
    expect(await flagVisit(deps, ann, visit, body('  '), NOW)).toEqual({
      ok: false,
      failure: { kind: 'invalid', field: 'note', reason: 'required' },
    });
    expect(await flagVisit(deps, ann, visit, body('x'.repeat(501)), NOW)).toEqual({
      ok: false,
      failure: { kind: 'invalid', field: 'note', reason: 'too-long' },
    });
  });

  it('lets the customer flag again once the office resolved the earlier flag', async () => {
    const visit = await addVisit('2026-12-10', 'day', 'confirmed');
    const first = body();
    expect((await flagVisit(deps, ann, visit, first, NOW)).ok).toBe(true);
    expect(await store().resolveFlag(first.id, DEMO.admin, crypto.randomUUID(), NOW)).toBe(
      'resolved',
    );
    const listed = await listCustomerVisits(deps, ann, PROJECT, TODAY);
    expect(listed.ok && listed.value[0]?.myFlag).toBeNull();
    expect((await flagVisit(deps, ann, visit, body('Away again'), NOW)).ok).toBe(true);
  });
});
