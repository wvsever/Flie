import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Invite } from './invite';
import { settle } from '../testing/settle';

describe('Invite', () => {
  afterEach(() => {
    history.replaceState(null, '', '/');
  });

  it('reads the token from the fragment, removes it from the address bar and sends it in the body', async () => {
    history.replaceState(null, '', '/invite#token=synthetic-token-value-that-is-long-enough-123');
    TestBed.configureTestingModule({
      imports: [Invite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invite);
    fixture.detectChanges();
    expect(window.location.hash).toBe('');
    const preview = http.expectOne({ method: 'POST', url: '/api/v1/invitations/preview' });
    expect(preview.request.body).toEqual({
      token: 'synthetic-token-value-that-is-long-enough-123',
    });
    preview.flush({ displayName: 'Casey New', role: 'employee', status: 'pending' });
    await settle(fixture);
    http.expectOne('/api/v1/auth/methods').flush({
      oidc: true,
      providers: [{ id: 'default', name: null }],
      development: false,
      demo: false,
    });
    await settle(fixture);
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('Casey New');
    expect(page.querySelector('button.btn-primary')?.textContent).toContain('Accept and sign in');
  });

  it('offers each configured provider and sends the chosen one with the token', async () => {
    history.replaceState(null, '', '/invite#token=synthetic-token-value-that-is-long-enough-123');
    TestBed.configureTestingModule({
      imports: [Invite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invite);
    fixture.detectChanges();
    http
      .expectOne({ method: 'POST', url: '/api/v1/invitations/preview' })
      .flush({ displayName: 'Casey New', role: 'employee', status: 'pending' });
    await settle(fixture);
    http.expectOne('/api/v1/auth/methods').flush({
      oidc: true,
      providers: [
        { id: 'first', name: 'First ID' },
        { id: 'second', name: 'Second ID' },
      ],
      development: false,
      demo: false,
    });
    await settle(fixture);
    const buttons = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
        'button.btn-primary',
      ),
    ];
    expect(buttons.map((button) => button.textContent.trim())).toEqual([
      'Accept and sign in with First ID',
      'Accept and sign in with Second ID',
    ]);
    buttons[1]?.click();
    const login = http.expectOne({ method: 'POST', url: '/api/v1/auth/login' });
    expect(login.request.body).toEqual({
      invitationToken: 'synthetic-token-value-that-is-long-enough-123',
      provider: 'second',
    });
    // Answer with an error so the test does not navigate away.
    login.flush(
      { title: 'Conflict', reason: 'invitation-unusable' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
  });

  it('explains an invalid link without calling the server', async () => {
    history.replaceState(null, '', '/invite');
    TestBed.configureTestingModule({
      imports: [Invite],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Invite);
    fixture.detectChanges();
    await settle(fixture);
    http.expectNone('/api/v1/invitations/preview');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('not valid');
  });
});
