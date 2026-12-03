import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { CustomerInvite } from './customer-invite';

const TOKEN = 'synthetic-customer-token-that-is-long-enough-123';

describe('CustomerInvite', () => {
  function open(hash: string) {
    history.replaceState(null, '', `/customer-invite${hash}`);
    TestBed.configureTestingModule({
      imports: [CustomerInvite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CustomerInvite);
    fixture.detectChanges();
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('previews the invitation from the fragment and starts sign-in with the customer token', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    expect(window.location.hash).toBe('');
    const preview = http.expectOne({ method: 'POST', url: '/api/v1/customer-invitations/preview' });
    expect(preview.request.body).toEqual({ token: TOKEN });
    preview.flush({ displayName: 'Dana Homeowner', expiresAt: '2026-12-10T10:00:00Z' });
    await settle(fixture);
    http.expectOne('/api/v1/auth/methods').flush({
      oidc: true,
      providers: [
        { id: 'google', name: 'Google', brand: 'google' },
        { id: 'code', name: 'Email', brand: null, kind: 'email-code' },
      ],
      development: false,
      demo: false,
    });
    await settle(fixture);
    expect(root.textContent).toContain('Dana Homeowner');
    expect(root.textContent).toContain('what to prepare');
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('button.btn-primary')];
    expect(buttons.map((button) => button.textContent.trim())).toEqual([
      'Accept and sign in with Google',
      'Sign in with a code by email',
    ]);
    buttons[1]?.click();
    const login = http.expectOne({ method: 'POST', url: '/api/v1/auth/login' });
    expect(login.request.body).toEqual({ customerInvitationToken: TOKEN, provider: 'code' });
    // Answer with an error so the test does not navigate away.
    login.flush(
      { status: 409, reason: 'invitation-unusable' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('can no longer be used');
  });

  it('explains an unknown, expired, used or revoked invitation (404)', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http
      .expectOne('/api/v1/customer-invitations/preview')
      .flush({ status: 404 }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    http.expectNone('/api/v1/auth/methods');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('not valid');
  });

  it('explains a missing token without calling the server', async () => {
    const { http, fixture, root } = open('');
    await settle(fixture);
    http.expectNone('/api/v1/customer-invitations/preview');
    expect(root.textContent).toContain('not valid');
  });

  it('shows a rate limit as an error, not as an invalid link', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http
      .expectOne('/api/v1/customer-invitations/preview')
      .flush({ status: 429 }, { status: 429, statusText: 'Too Many Requests' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Too many requests');
    expect(root.textContent).not.toContain('not valid');
  });
});
