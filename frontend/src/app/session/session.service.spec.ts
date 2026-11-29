import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { adminOnly, signedIn } from './guards';
import { Session } from './session.service';

describe('Session and guards', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
  });

  async function guard(fn: typeof signedIn): Promise<unknown> {
    return TestBed.runInInjectionContext(() => fn({} as never, {} as never));
  }

  it('sends a signed-out visitor to the sign-in page', async () => {
    const result = guard(signedIn);
    http.expectOne('/api/v1/session').flush({ user: null });
    expect(TestBed.inject(Router).serializeUrl((await result) as never)).toBe('/sign-in');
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

  it('clears the user on sign-out even if the request fails', async () => {
    const session = TestBed.inject(Session);
    session.user.set({ id: 'u1', displayName: 'Robin', role: 'employee' });
    const out = session.signOut();
    http.expectOne({ method: 'DELETE', url: '/api/v1/session' }).error(new ProgressEvent('error'));
    await expect(out).rejects.toBeTruthy();
    expect(session.user()).toBeNull();
  });
});
