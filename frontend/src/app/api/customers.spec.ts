import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiError } from './api';
import { CustomerApi } from './customers';

describe('CustomerApi', () => {
  let api: CustomerApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(CustomerApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  /** Runs a call, answers the one request it makes, and returns the request and result. */
  async function call<T>(
    run: () => Promise<T>,
    method: string,
    url: string,
    answer: object | null = {},
    status = 200,
  ): Promise<{ body: unknown; result: T }> {
    const pending = run();
    const request = http.expectOne({ method, url: `/api/v1${url}` });
    request.flush(answer, { status, statusText: 'OK' });
    return { body: request.request.body, result: await pending };
  }

  it('manages customers with client ids and expected versions', async () => {
    expect(
      (await call(() => api.listCustomers(), 'GET', '/customers', { customers: [] })).result,
    ).toEqual([]);
    expect(
      (
        await call(
          () =>
            api.createCustomer({ id: 'c1', displayName: 'Dana', email: 'dana@example.invalid' }),
          'POST',
          '/customers',
          {},
          201,
        )
      ).body,
    ).toEqual({ id: 'c1', displayName: 'Dana', email: 'dana@example.invalid' });
    expect(
      (
        await call(
          () => api.updateCustomer('c1', { expectedVersion: 2, email: 'd@example.invalid' }),
          'PATCH',
          '/customers/c1',
        )
      ).body,
    ).toEqual({ expectedVersion: 2, email: 'd@example.invalid' });
    expect(
      (await call(() => api.deactivateCustomer('c1', 3), 'POST', '/customers/c1/deactivate')).body,
    ).toEqual({ expectedVersion: 3 });
  });

  it('creates and revokes invitations, and grants and ends project access', async () => {
    const created = await call(
      () => api.createInvitation('c1'),
      'POST',
      '/customers/c1/invitations',
      { invitationId: 'i1', token: 'synthetic-token', expiresAt: '2026-12-10T10:00:00Z' },
      201,
    );
    expect(created.body).toEqual({});
    expect(created.result.token).toBe('synthetic-token');
    await call(() => api.revokeInvitation('i1'), 'DELETE', '/customer-invitations/i1', null, 204);
    expect(
      (
        await call(
          () =>
            api.grantProject('c1', {
              id: 'a1',
              projectId: 'p1',
              startsOn: '2026-12-03',
              endsOn: null,
            }),
          'POST',
          '/customers/c1/projects',
          {},
          201,
        )
      ).body,
    ).toEqual({ id: 'a1', projectId: 'p1', startsOn: '2026-12-03', endsOn: null });
    expect(
      (
        await call(
          () => api.setAccessEnd('a1', { expectedVersion: 1, endsOn: '2026-12-31' }),
          'PATCH',
          '/customer-project-access/a1',
        )
      ).body,
    ).toEqual({ expectedVersion: 1, endsOn: '2026-12-31' });
  });

  it('previews an invitation and starts sign-in with the customer invitation token', async () => {
    expect(
      (
        await call(() => api.previewInvitation('t'), 'POST', '/customer-invitations/preview', {
          displayName: 'Dana',
          expiresAt: '2026-12-10T10:00:00Z',
        })
      ).body,
    ).toEqual({ token: 't' });
    const login = await call(() => api.startSignIn('t', 'google'), 'POST', '/auth/login', {
      authorizationUrl: 'https://id.example.invalid/authorize',
    });
    expect(login.body).toEqual({ customerInvitationToken: 't', provider: 'google' });
    expect(login.result).toBe('https://id.example.invalid/authorize');
  });

  it('reads the customer session, projects and visits, and sends a flag', async () => {
    await call(() => api.customerSession(), 'GET', '/customer/session', {
      customerId: 'c1',
      displayName: 'Dana',
    });
    await call(() => api.endCustomerSession(), 'DELETE', '/customer/session', null, 204);
    expect(
      (
        await call(() => api.customerProjects(), 'GET', '/customer/projects', {
          projects: [{ id: 'p1', label: 'Kitchen' }],
        })
      ).result,
    ).toEqual([{ id: 'p1', label: 'Kitchen' }]);
    await call(() => api.customerVisits('p1'), 'GET', '/customer/projects/p1/visits', {
      visits: [],
    });
    expect(
      (
        await call(
          () => api.flagVisit('v1', { id: 'f1', note: 'Away' }),
          'POST',
          '/customer/visits/v1/flags',
          {},
          201,
        )
      ).body,
    ).toEqual({ id: 'f1', note: 'Away' });
  });

  it('manages visits with mutation ids and expected versions', async () => {
    await call(() => api.projectVisits('p1'), 'GET', '/projects/p1/visits', { visits: [] });
    expect(
      (
        await call(
          () =>
            api.createVisit('p1', {
              id: 'v1',
              worksiteId: 's1',
              date: '2026-12-10',
              window: 'morning',
              prepareNote: null,
              state: 'planned',
            }),
          'POST',
          '/projects/p1/visits',
          {},
          201,
        )
      ).body,
    ).toEqual({
      id: 'v1',
      worksiteId: 's1',
      date: '2026-12-10',
      window: 'morning',
      prepareNote: null,
      state: 'planned',
    });
    expect(
      (
        await call(
          () =>
            api.visitAction('v1', {
              mutationId: 'm1',
              expectedVersion: 1,
              action: { type: 'move', date: '2026-12-11', window: 'afternoon' },
            }),
          'POST',
          '/visits/v1/actions',
        )
      ).body,
    ).toEqual({
      mutationId: 'm1',
      expectedVersion: 1,
      action: { type: 'move', date: '2026-12-11', window: 'afternoon' },
    });
    expect(
      (await call(() => api.resolveFlag('f1', 'm2'), 'POST', '/visit-flags/f1/resolve')).body,
    ).toEqual({ mutationId: 'm2' });
  });

  it('reports 401, 404 and 409 as API errors', async () => {
    for (const [status, reason] of [
      [401, 'unauthenticated'],
      [404, null],
      [409, 'stale-version'],
    ] as const) {
      const failed = api.customerVisits('p1').catch((error: unknown) => error);
      http
        .expectOne('/api/v1/customer/projects/p1/visits')
        .flush({ status, reason }, { status, statusText: 'Error' });
      const error = (await failed) as ApiError;
      expect(error).toBeInstanceOf(ApiError);
      expect(error.status).toBe(status);
    }
  });

  it('escapes identifiers in paths', async () => {
    await call(() => api.projectVisits('a/b'), 'GET', '/projects/a%2Fb/visits', { visits: [] });
  });
});
