import { beforeEach, describe, expect, it } from 'vitest';
import { env } from 'cloudflare:workers';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

/** The customer's own visit routes (BC18, ADR 0028), wired through a customer session. */

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const OTHER_PROJECT = 'c0ffee00-0000-4000-8000-0000000000b1';
const OTHER_SITE = 'c0ffee00-0000-4000-8000-0000000000b2';

interface CustomerVisit {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly window: string;
  readonly state: string;
  readonly prepareNote: string | null;
  readonly movedFrom: { readonly date: string; readonly window: string } | null;
  readonly myFlag: { readonly note: string; readonly createdAt: string } | null;
}

let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const at = '2026-01-01T00:00:00.000Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other project (demo)', ?, ?)",
    ).bind(OTHER_PROJECT, at, at),
    env.DB.prepare(
      "INSERT INTO worksites (id, project_id, label, address, timezone, created_at, updated_at) VALUES (?, ?, 'Other site (demo)', '9 Other Road', 'Europe/Brussels', ?, ?)",
    ).bind(OTHER_SITE, OTHER_PROJECT, at, at),
  ]);
});

/** A customer with access to the seeded project only, signed in. Returns the session cookie. */
async function customer(name = 'Jo Homeowner (demo)'): Promise<string> {
  const customerId = crypto.randomUUID();
  expect(
    (
      await call('/api/v1/customers', {
        method: 'POST',
        cookie: admin,
        body: { id: customerId, displayName: name, email: 'jo@example.invalid' },
      })
    ).status,
  ).toBe(201);
  expect(
    (
      await call(`/api/v1/customers/${customerId}/projects`, {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), projectId: PROJECT, startsOn: '2000-01-01' },
      })
    ).status,
  ).toBe(201);
  const signedIn = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId },
  });
  expect(signedIn.status).toBe(204);
  return (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function visit(
  fields: Record<string, unknown> = {},
  project = PROJECT,
  worksiteId = SITE,
): Promise<{ id: string; version: number }> {
  const response = await call(`/api/v1/projects/${project}/visits`, {
    method: 'POST',
    cookie: admin,
    body: {
      id: crypto.randomUUID(),
      worksiteId,
      date: '2099-01-12',
      window: 'morning',
      state: 'confirmed',
      prepareNote: 'Clear the hallway',
      ...fields,
    },
  });
  expect(response.status).toBe(201);
  return json<{ id: string; version: number }>(response);
}

async function visitsOf(cookie: string, project = PROJECT): Promise<Response> {
  return call(`/api/v1/customer/projects/${project}/visits`, { cookie });
}

function flag(
  cookie: string,
  visitId: string,
  id: string = crypto.randomUUID(),
): Promise<Response> {
  return call(`/api/v1/customer/visits/${visitId}/flags`, {
    method: 'POST',
    cookie,
    body: { id, note: 'Away that morning' },
  });
}

describe('a customer reading visits', () => {
  it('sees confirmed visits with the move, never planned ones or staff details', async () => {
    const cookie = await customer();
    const confirmed = await visit();
    await visit({ state: 'planned', date: '2099-01-13' });
    const moved = await call(`/api/v1/visits/${confirmed.id}/actions`, {
      method: 'POST',
      cookie: admin,
      body: {
        mutationId: crypto.randomUUID(),
        expectedVersion: confirmed.version,
        action: { type: 'move', date: '2099-01-14', window: 'afternoon' },
      },
    });
    expect(moved.status).toBe(200);

    const response = await visitsOf(cookie);
    expect(response.status).toBe(200);
    const body = await json<{ visits: CustomerVisit[] }>(response);
    expect(body.visits).toHaveLength(1);
    const [only] = body.visits;
    expect(only).toMatchObject({
      id: confirmed.id,
      date: '2099-01-14',
      window: 'afternoon',
      state: 'confirmed',
      prepareNote: 'Clear the hallway',
      movedFrom: { date: '2099-01-12', window: 'morning' },
      myFlag: null,
    });
    expect(Object.keys(only ?? {}).sort()).toEqual(
      ['date', 'id', 'movedFrom', 'myFlag', 'prepareNote', 'siteLabel', 'state', 'window'].sort(),
    );
  });

  it('gets not found for a project without access, and a member gets 401', async () => {
    const cookie = await customer();
    await visit({}, OTHER_PROJECT, OTHER_SITE);
    expect((await visitsOf(cookie, OTHER_PROJECT)).status).toBe(404);
    expect((await visitsOf(admin)).status).toBe(401);
    expect((await visitsOf('')).status).toBe(401);
  });
});

describe('a customer saying they cannot be there', () => {
  it('records the flag once, replays the same id and shows it to the office', async () => {
    const cookie = await customer();
    const target = await visit();
    const id = crypto.randomUUID();
    expect((await flag(cookie, target.id, id)).status).toBe(201);
    expect((await flag(cookie, target.id, id)).status).toBe(201);
    expect((await flag(cookie, target.id)).status).toBe(409);

    const mine = await json<{ visits: CustomerVisit[] }>(await visitsOf(cookie));
    expect(mine.visits[0]?.myFlag?.note).toBe('Away that morning');

    const office = await json<{ visits: { flags: { customerName: string }[] }[] }>(
      await call(`/api/v1/projects/${PROJECT}/visits`, { cookie: admin }),
    );
    expect(office.visits[0]?.flags.map((f) => f.customerName)).toEqual(['Jo Homeowner (demo)']);
  });

  it('cannot flag a visit on another project or with a member session', async () => {
    const cookie = await customer();
    const foreign = await visit({}, OTHER_PROJECT, OTHER_SITE);
    expect((await flag(cookie, foreign.id)).status).toBe(404);
    expect((await flag(admin, foreign.id)).status).toBe(401);
  });
});
