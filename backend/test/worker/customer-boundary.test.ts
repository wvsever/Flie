import { beforeEach, describe, expect, it } from 'vitest';
import { ROUTE_TABLE, isCustomerRoute, type RouteId } from '../../src/worker/routes';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

beforeEach(resetDatabase);

const SEED_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SEED_WORKSITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const SEED_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const SEED_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';

/**
 * Staff routes that answer 2xx without any session: the health check, the company name on the
 * sign-in page, "who am I", sign-out, the sign-in methods and the development member list.
 * A customer session must get exactly what an anonymous request gets there, and nothing more.
 */
const PUBLIC_2XX: ReadonlySet<RouteId> = new Set<RouteId>([
  'health',
  'company.get',
  'session.get',
  'session.delete',
  'auth.methods',
  'dev.members',
]);

interface Fixture {
  readonly customerId: string;
  readonly accessId: string;
  readonly invitationId: string;
  readonly cookie: string;
}

/** A customer with project access, a pending invitation and a live customer session. */
async function customerFixture(): Promise<Fixture> {
  const admin = await signIn(DEMO.admin);
  const customerId = crypto.randomUUID();
  const created = await call('/api/v1/customers', {
    method: 'POST',
    cookie: admin,
    body: { id: customerId, displayName: 'Jo Homeowner (demo)', email: 'jo@example.invalid' },
  });
  expect(created.status).toBe(201);
  const access = await call(`/api/v1/customers/${customerId}/projects`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), projectId: SEED_PROJECT, startsOn: '2000-01-01' },
  });
  expect(access.status).toBe(201);
  const invitation = await call(`/api/v1/customers/${customerId}/invitations`, {
    method: 'POST',
    cookie: admin,
    body: {},
  });
  expect(invitation.status).toBe(201);
  const signedIn = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId },
  });
  expect(signedIn.status).toBe(204);
  return {
    customerId,
    accessId: (await json<{ accessId: string }>(access)).accessId,
    invitationId: (await json<{ invitationId: string }>(invitation)).invitationId,
    cookie: (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '',
  };
}

/** Real identifiers where the path names a record, so a refusal cannot be a mere 404. */
function concretePath(path: string, fixture: Fixture): string {
  const first = path.split('/')[1] ?? '';
  const ids: Readonly<Record<string, string>> = {
    customers: fixture.customerId,
    'customer-project-access': fixture.accessId,
    'customer-invitations': fixture.invitationId,
    projects: SEED_PROJECT,
    worksites: SEED_WORKSITE,
    workers: SEED_WORKER,
    employers: SEED_EMPLOYER,
    members: DEMO.employee,
  };
  return `/api/v1${path
    .replace(':id', ids[first] ?? crypto.randomUUID())
    .replace(/:(?:photoId|documentId|reportId)/g, () => crypto.randomUUID())}`;
}

describe('the customer boundary (BC18, ADR 0029)', () => {
  it('gives a customer session nothing on any staff route that an anonymous request lacks', async () => {
    const fixture = await customerFixture();
    const staff = ROUTE_TABLE.filter((entry) => !isCustomerRoute(entry.route));
    expect(staff.length).toBeGreaterThan(100);
    // Over 200 routes, each asked twice: sent all at once rather than one by one, because on a
    // busy machine every sequential request waits for a core and the test passed its time limit.
    // Every one of them is refused or public, and the session is checked afterwards, so their
    // order does not matter.
    const answers = await Promise.all(
      staff.map(async (entry) => {
        const path = concretePath(entry.path, fixture);
        const body = entry.method === 'GET' ? undefined : {};
        const [asCustomer, anonymous] = await Promise.all([
          call(path, { method: entry.method, body, cookie: fixture.cookie }),
          call(path, { method: entry.method, body, cookie: null }),
        ]);
        return { entry, asCustomer, anonymous };
      }),
    );
    const succeeded: RouteId[] = [];
    for (const { entry, asCustomer, anonymous } of answers) {
      const label = `${entry.method} ${entry.path} (${entry.route})`;
      expect(asCustomer.status, label).toBe(anonymous.status);
      if (asCustomer.status >= 200 && asCustomer.status < 300) succeeded.push(entry.route);
      else expect(PUBLIC_2XX.has(entry.route), label).toBe(false);
      if (entry.route === 'session.get')
        expect(await json(asCustomer), label).toEqual({ user: null });
    }
    expect(new Set(succeeded)).toEqual(PUBLIC_2XX);

    // The session was valid throughout: the refusals were not an expired cookie.
    const still = await call('/api/v1/customer/session', { cookie: fixture.cookie });
    expect(still.status).toBe(200);
    expect(await json(still)).toMatchObject({ customerId: fixture.customerId });
  });

  it('lists only customer routes under the customer path, and only they resolve a customer', () => {
    for (const entry of ROUTE_TABLE) {
      const underCustomerPath = entry.path.startsWith('/customer/');
      expect(isCustomerRoute(entry.route), `${entry.method} ${entry.path}`).toBe(underCustomerPath);
    }
  });

  it('refuses member sessions on every customer route', async () => {
    const fixture = await customerFixture();
    const customerRoutes = ROUTE_TABLE.filter((entry) => isCustomerRoute(entry.route));
    expect(customerRoutes.length).toBeGreaterThanOrEqual(3);
    for (const role of ['admin', 'supervisor', 'employee'] as const) {
      const member = await signIn(DEMO[role]);
      for (const entry of customerRoutes) {
        const response = await call(concretePath(entry.path, fixture), {
          method: entry.method,
          body: entry.method === 'GET' || entry.method === 'DELETE' ? undefined : {},
          cookie: member,
        });
        expect(response.status, `${role} ${entry.method} ${entry.path}`).toBe(401);
      }
    }
  });
});
