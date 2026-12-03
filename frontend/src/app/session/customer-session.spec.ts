import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { CustomerSession, customerSignedIn } from './customer-session';
import { soon } from '../testing/soon';
import { customerHint } from './customer-hint';

describe('Customer session and guard', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  function guard(): Promise<unknown> {
    return TestBed.runInInjectionContext(
      () => customerSignedIn({} as never, {} as never) as Promise<unknown>,
    );
  }

  it('opens the customer area for a customer session', async () => {
    const result = guard();
    (await soon(http, '/api/v1/customer/session')).flush({
      customerId: 'c1',
      displayName: 'Dana Homeowner',
    });
    expect(await result).toBe(true);
    expect(TestBed.inject(CustomerSession).customer()?.displayName).toBe('Dana Homeowner');
    // Staff pages on this device now ask about the customer session (guards.ts).
    expect(customerHint()).toBe(true);
  });

  it('sends a visitor without a customer session (401) to sign in', async () => {
    customerHint(true);
    const result = guard();
    (await soon(http, '/api/v1/customer/session')).flush(
      { status: 401, reason: 'unauthenticated' },
      { status: 401, statusText: 'Unauthorized' },
    );
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
    expect(TestBed.inject(CustomerSession).failure()).toBeNull();
    expect(customerHint()).toBe(false);
  });

  it('opens the area with a retry when the check fails for another reason, and checks again next time', async () => {
    const session = TestBed.inject(CustomerSession);
    const result = guard();
    (await soon(http, '/api/v1/customer/session')).flush(
      { status: 503 },
      { status: 503, statusText: 'Service Unavailable' },
    );
    expect(await result).toBe(true);
    expect(session.customer()).toBeNull();
    expect(session.failure()?.status).toBe(503);

    const again = session.ensureLoaded();
    http
      .expectOne('/api/v1/customer/session')
      .flush({ customerId: 'c1', displayName: 'Dana Homeowner' });
    await again;
    expect(session.failure()).toBeNull();
    expect(session.customer()?.customerId).toBe('c1');
  });

  it('signs the customer out on this device even when the server cannot end the session', async () => {
    customerHint(true);
    const session = TestBed.inject(CustomerSession);
    session.customer.set({ customerId: 'c1', displayName: 'Dana Homeowner' });
    const out = session.signOut();
    http
      .expectOne({ method: 'DELETE', url: '/api/v1/customer/session' })
      .flush({ status: 503 }, { status: 503, statusText: 'Service Unavailable' });
    expect(await out).toBe(false);
    expect(session.customer()).toBeNull();
    expect(customerHint()).toBe(false);
    // Known to be signed out: no further check.
    await session.ensureLoaded();
    http.expectNone('/api/v1/customer/session');
  });
});
