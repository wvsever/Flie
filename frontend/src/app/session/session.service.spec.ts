import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { adminOnly, demoReviewer, signedIn, signedOut } from './guards';
import type { ApiError } from '../api/api';
import { Api } from '../api/api';
import { Session } from './session.service';
import { soon } from '../testing/soon';
import { customerHint } from './customer-hint';

describe('Session and guards', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    customerHint(false);
  });

  async function guard(fn: typeof signedIn): Promise<unknown> {
    return TestBed.runInInjectionContext(() => fn({} as never, {} as never));
  }

  it('sends a signed-out visitor to the sign-in page without asking about a customer', async () => {
    const result = guard(signedIn);
    http.expectOne('/api/v1/session').flush({ user: null });
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
    // A device that never held a customer session makes no request that can only answer 401.
    http.expectNone('/api/v1/customer/session');
  });

  it('forgets the customer hint when the customer session has ended', async () => {
    customerHint(true);
    const result = guard(signedIn);
    http.expectOne('/api/v1/session').flush({ user: null });
    (await soon(http, '/api/v1/customer/session')).flush(
      { status: 401, reason: 'unauthenticated' },
      { status: 401, statusText: 'Unauthorized' },
    );
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
    expect(customerHint()).toBe(false);
  });

  it('sends a signed-in customer from staff pages and the sign-in page to the customer area', async () => {
    customerHint(true);
    const result = guard(signedIn);
    http.expectOne('/api/v1/session').flush({ user: null });
    (await soon(http, '/api/v1/customer/session')).flush({
      customerId: 'c1',
      displayName: 'Dana Homeowner',
    });
    const router = TestBed.inject(Router);
    expect(router.serializeUrl((await result) as never)).toBe('/customer');
    const fromSignIn = guard(signedOut);
    (await soon(http, '/api/v1/customer/session')).flush({
      customerId: 'c1',
      displayName: 'Dana Homeowner',
    });
    expect(router.serializeUrl((await fromSignIn) as never)).toBe('/customer');
    http.verify();
  });

  it('does not ask about a customer while the device is offline', async () => {
    const result = guard(signedIn);
    http.expectOne('/api/v1/session').error(new ProgressEvent('error'));
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
    http.expectNone('/api/v1/customer/session');
  });

  it('lets a worker in but keeps administration pages for administrators', async () => {
    const result = guard(signedIn);
    http
      .expectOne('/api/v1/session')
      .flush({ user: { id: 'u1', displayName: 'Robin Worker', role: 'employee' } });
    expect(await result).toBe(true);
    const admin = await guard(adminOnly);
    expect(TestBed.inject(Router).serializeUrl(admin as never)).toBe('/');
  });

  it('marks the session offline when the network is unavailable', async () => {
    const session = TestBed.inject(Session);
    const loaded = session.ensureLoaded();
    http.expectOne('/api/v1/session').error(new ProgressEvent('error'));
    await loaded;
    expect(session.user()).toBeNull();
    expect(session.offline()).toBe(true);
  });

  it('treats the service worker 504 without a problem body as offline', async () => {
    const session = TestBed.inject(Session);
    const loaded = session.ensureLoaded();
    http.expectOne('/api/v1/session').flush('', { status: 504, statusText: 'Gateway Timeout' });
    await loaded;
    expect(session.offline()).toBe(true);
  });

  it('clears the user on sign-out when the server cannot end the session', async () => {
    const session = TestBed.inject(Session);
    session.user.set({ id: 'u1', displayName: 'Robin', role: 'employee' });
    const out = session.signOut();
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/session' })
      .flush(
        { status: 503, reason: 'session-not-ended' },
        { status: 503, statusText: 'Service Unavailable' },
      );
    await expect(out).resolves.toBe('not-ended');
    expect(session.user()).toBeNull();
  });

  it('keeps the user signed in when sign-out has no connection', async () => {
    const session = TestBed.inject(Session);
    session.user.set({ id: 'u1', displayName: 'Robin', role: 'employee' });
    const out = session.signOut();
    http.expectOne({ method: 'DELETE', url: '/api/v1/session' }).error(new ProgressEvent('error'));
    await expect(out).resolves.toBe('offline');
    expect(session.user()?.id).toBe('u1');
  });

  describe('on the authenticated demo', () => {
    const REVIEWER = { reviewer: true, personaVersion: 0 };

    it('sends a reviewer without a persona to the persona picker, from anywhere', async () => {
      const result = guard(signedIn);
      http.expectOne('/api/v1/session').flush({ user: null, demo: REVIEWER });
      const router = TestBed.inject(Router);
      expect(router.serializeUrl((await result) as never)).toBe('/persona');
      expect(router.serializeUrl((await guard(signedOut)) as never)).toBe('/persona');
      expect(await guard(demoReviewer)).toBe(true);
    });

    it('keeps the persona picker for reviewers', async () => {
      const result = guard(demoReviewer);
      http.expectOne('/api/v1/session').flush({ user: null });
      expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
    });

    it('names the persona version on every request after choosing, and adopts the new one', async () => {
      const session = TestBed.inject(Session);
      const loaded = session.ensureLoaded();
      http.expectOne('/api/v1/session').flush({ user: null, demo: REVIEWER });
      await loaded;

      const chosen = session.selectPersona('w1');
      const select = http.expectOne({ method: 'POST', url: '/api/v1/demo/persona' });
      expect(select.request.body).toEqual({ userId: 'w1', expectedVersion: 0 });
      expect(select.request.headers.get('x-flie-persona-version')).toBe('0');
      select.flush({
        user: { id: 'w1', displayName: 'Robin Worker', role: 'employee' },
        personaVersion: 1,
      });
      await chosen;
      expect(session.user()?.id).toBe('w1');
      expect(session.demo()?.personaVersion).toBe(1);

      void session.refresh();
      const next = http.expectOne('/api/v1/session');
      expect(next.request.headers.get('x-flie-persona-version')).toBe('1');
      next.flush({
        user: { id: 'w1', displayName: 'Robin Worker', role: 'employee' },
        demo: { reviewer: true, personaVersion: 1 },
      });
    });

    it('re-reads the session when the server says another tab chose someone else', async () => {
      const session = TestBed.inject(Session);
      const loaded = session.ensureLoaded();
      http.expectOne('/api/v1/session').flush({
        user: { id: 'w1', displayName: 'Robin Worker', role: 'employee' },
        demo: { reviewer: true, personaVersion: 1 },
      });
      await loaded;

      const api = TestBed.inject(Api);
      const failed = api.send('POST', '/me/time-events', {}).catch((error: unknown) => error);
      http
        .expectOne({ method: 'POST', url: '/api/v1/me/time-events' })
        .flush({ status: 409, reason: 'persona-changed' }, { status: 409, statusText: 'Conflict' });
      expect(((await failed) as ApiError).messageKey()).toBe('error.persona-changed');
      expect(session.personaChanged()).toBe(true);
      http.expectOne('/api/v1/session').flush({
        user: { id: 'a1', displayName: 'Alex Admin', role: 'admin' },
        demo: { reviewer: true, personaVersion: 2 },
      });
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(session.user()?.role).toBe('admin');
    });

    it('forgets the persona at sign-out and stops naming a version', async () => {
      const session = TestBed.inject(Session);
      const loaded = session.ensureLoaded();
      http.expectOne('/api/v1/session').flush({ user: null, demo: REVIEWER });
      await loaded;
      const out = session.signOut();
      http.expectOne({ method: 'DELETE', url: '/api/v1/session' }).flush(null);
      await out;
      expect(session.demo()).toBeNull();
      expect(TestBed.inject(Api).personaVersion).toBeNull();
    });
  });
});
