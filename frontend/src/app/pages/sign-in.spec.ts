import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { SignInMethods } from '../api/models';
import { settle } from '../testing/settle';
import { SignIn } from './sign-in';

async function render(methods: SignInMethods) {
  TestBed.configureTestingModule({
    imports: [SignIn],
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SignIn);
  fixture.detectChanges();
  http.expectOne('/api/v1/auth/methods').flush(methods);
  await settle(fixture);
  const buttons = (): HTMLButtonElement[] => [
    ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
      'button.btn-primary',
    ),
  ];
  return { http, fixture, buttons };
}

describe('SignIn', () => {
  it('shows one plain button for a single unnamed provider', async () => {
    const { buttons } = await render({
      oidc: true,
      providers: [{ id: 'default', name: null }],
      development: false,
      demo: false,
    });
    expect(buttons().map((button) => button.textContent.trim())).toEqual(['Sign in']);
  });

  it('shows a button per provider and starts sign-in with the chosen one', async () => {
    const { http, fixture, buttons } = await render({
      oidc: true,
      providers: [
        { id: 'first', name: 'First ID' },
        { id: 'second', name: 'Second ID' },
      ],
      development: false,
      demo: false,
    });
    expect(buttons().map((button) => button.textContent.trim())).toEqual([
      'Sign in with First ID',
      'Sign in with Second ID',
    ]);
    buttons()[1]?.click();
    const login = http.expectOne({ method: 'POST', url: '/api/v1/auth/login' });
    expect(login.request.body).toEqual({ provider: 'second' });
    // Answer with an error so the test does not navigate away.
    login.flush(
      { title: 'Service Unavailable', reason: 'sign-in-not-configured' },
      { status: 503, statusText: 'Service Unavailable' },
    );
    await settle(fixture);
  });

  it('says sign-in is not set up when no provider is offered', async () => {
    const { fixture, buttons } = await render({
      oidc: false,
      providers: [],
      development: false,
      demo: false,
    });
    expect(buttons()).toEqual([]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('not set up');
  });

  it('offers one-click roles in a public demo instead of saying sign-in is not set up', async () => {
    const { http, fixture } = await render({
      oidc: false,
      providers: [],
      development: false,
      demo: true,
    });
    http.expectOne('/api/v1/dev/members').flush({
      members: [
        { id: 'a', displayName: 'Alex Admin (demo)', role: 'admin' },
        { id: 'w', displayName: 'Robin Worker (demo)', role: 'employee' },
      ],
    });
    await settle(fixture);
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent.trim()).toBe('Try Flie');
    expect(page.querySelector('h1')?.classList.contains('visually-hidden')).toBe(true);
    expect(page.textContent).not.toContain('not set up');
    expect(page.textContent).not.toContain('Only on this computer');
    // The role cards explain the demo; no separate description.
    expect(page.textContent).not.toContain('No account is needed');
    expect(page.textContent).not.toContain('Sign in to record your work');
    // The worker comes first, and each choice says what that role does.
    const choices = [...page.querySelectorAll('.dev-accounts button')];
    expect(choices.map((b) => b.getAttribute('aria-label'))).toEqual([
      'Continue as Robin Worker (demo), Worker',
      'Continue as Alex Admin (demo), Administrator',
    ]);
    expect(choices[0]?.textContent).toContain('Clock in');
    expect(choices[0]?.querySelector('.role-avatar')?.textContent.trim()).toBe('RW');
  });
});
