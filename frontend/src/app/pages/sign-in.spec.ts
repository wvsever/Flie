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
    const { fixture, buttons } = await render({ oidc: false, providers: [], development: false });
    expect(buttons()).toEqual([]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('not set up');
  });
});
