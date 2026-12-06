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
      providers: [{ id: 'default', name: null, brand: null, kind: null }],
      development: false,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
    });
    expect(buttons().map((button) => button.textContent.trim())).toEqual(['Sign in']);
  });

  it('shows a button per provider and starts sign-in with the chosen one', async () => {
    const { http, fixture, buttons } = await render({
      oidc: true,
      providers: [
        { id: 'first', name: 'First ID', brand: null, kind: null },
        { id: 'second', name: 'Second ID', brand: null, kind: null },
      ],
      development: false,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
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
      demoSignIn: null,
      developmentReviewer: false,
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
      demoSignIn: 'one-click',
      developmentReviewer: false,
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
    // One line says the names stand in for the company's own sign-in.
    expect(page.textContent).toContain('identity provider');
    expect(page.textContent).not.toContain('Sign in to record your work');
    // Workers come first, and each role says once what it does.
    const choices = [...page.querySelectorAll('.dev-accounts button')];
    expect(choices.map((b) => b.getAttribute('aria-label'))).toEqual([
      'Continue as Robin Worker (demo), Worker',
      'Continue as Alex Admin (demo), Administrator',
    ]);
    const titles = [...page.querySelectorAll('[role="heading"]')].map((t) => t.textContent);
    expect(titles[0]).toContain('Clock in');
    expect(titles).toHaveLength(2);
    expect(choices[0]?.querySelector('.role-avatar')?.textContent.trim()).toBe('RW');
  });

  it('shows three workers, one supervisor and one administrator in a demo, and everyone on request', async () => {
    const { http, fixture } = await render({
      oidc: false,
      providers: [],
      development: false,
      demo: true,
      demoSignIn: 'one-click',
      developmentReviewer: false,
    });
    const person = (id: string, role: string) => ({ id, displayName: `Person ${id}`, role });
    http.expectOne('/api/v1/dev/members').flush({
      members: [
        person('a1', 'admin'),
        person('s1', 'supervisor'),
        person('s2', 'supervisor'),
        person('w1', 'employee'),
        person('w2', 'employee'),
        person('w3', 'employee'),
        person('w4', 'employee'),
      ],
    });
    await settle(fixture);
    const page = fixture.nativeElement as HTMLElement;
    const people = (): string[] =>
      [...page.querySelectorAll('.role-name')].map((name) => name.textContent.trim());
    // In the order they were added, workers first.
    expect(people()).toEqual(['Person w1', 'Person w2', 'Person w3', 'Person s1', 'Person a1']);
    const more = [...page.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Show all 7 people'),
    );
    more?.click();
    await settle(fixture);
    expect(people()).toHaveLength(7);
    expect(page.textContent).not.toContain('Show all');
  });

  it('on the authenticated demo, offers only the providers and says what the account is for', async () => {
    const { http, fixture, buttons } = await render({
      oidc: true,
      providers: [
        { id: 'google', name: 'Google', brand: 'google', kind: null },
        { id: 'microsoft', name: 'Microsoft', brand: 'microsoft', kind: null },
        { id: 'other', name: 'Example ID', brand: null, kind: null },
        { id: 'code', name: 'Example code', brand: null, kind: 'email-code' },
      ],
      development: false,
      demo: true,
      demoSignIn: 'reviewer',
      developmentReviewer: false,
    });
    // No one-click people: reviewers sign in first and choose a person afterwards.
    http.expectNone('/api/v1/dev/members');
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent.trim()).toBe('Try Flie');
    expect(page.textContent).toContain('Other reviewers never see who you are');
    expect(page.querySelector('flie-persona-list')).toBeNull();
    // Google and Microsoft get their own branded buttons with their logos; any other provider
    // keeps the app's button.
    const branded = [...page.querySelectorAll<HTMLButtonElement>('button.btn-brand')];
    expect(branded.map((button) => button.textContent.trim())).toEqual([
      'Sign in with Google',
      'Sign in with Microsoft',
      'Sign in with a code by email',
    ]);
    // The email code gets the same outlined button with an envelope, not a different style.
    expect(branded[2]?.classList.contains('btn-email')).toBe(true);
    // An "or" sets the email code apart from the account providers, once.
    const or = [...page.querySelectorAll('.sign-in-or')];
    expect(or.map((line) => line.textContent.trim())).toEqual(['or']);
    expect(or[0]?.nextElementSibling?.classList.contains('btn-email')).toBe(true);
    expect(branded[0]?.classList.contains('btn-brand-google')).toBe(true);
    expect(branded[1]?.classList.contains('btn-brand-microsoft')).toBe(true);
    // A work or school Microsoft account may be refused by its organisation (D-Q): the hint sits
    // under the Microsoft button, which it describes, and names the other ways in.
    const hint = page.querySelector('#microsoft-hint');
    expect(hint?.textContent.trim()).toBe(
      "A work or school Microsoft account may need your organisation's approval. If it is refused, use Google or a code by email.",
    );
    expect(branded[1]?.nextElementSibling).toBe(hint);
    expect(branded[1]?.getAttribute('aria-describedby')).toBe('microsoft-hint');
    expect(branded[0]?.hasAttribute('aria-describedby')).toBe(false);
    for (const button of branded)
      expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    // An email-code provider is named by how it signs people in, in the page's own language.
    expect(buttons().map((button) => button.textContent.trim())).toEqual([
      'Sign in with Example ID',
    ]);
  });

  it('gives no Microsoft hint where there is no Google or email code to turn to', async () => {
    const { fixture } = await render({
      oidc: true,
      providers: [
        { id: 'microsoft', name: 'Microsoft', brand: 'microsoft', kind: null },
        { id: 'other', name: 'Example ID', brand: null, kind: null },
      ],
      development: false,
      demo: false,
      demoSignIn: null,
      developmentReviewer: false,
    });
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('button.btn-brand-microsoft')).not.toBeNull();
    expect(page.querySelector('#microsoft-hint')).toBeNull();
    expect(page.querySelector('button.btn-brand-microsoft')?.hasAttribute('aria-describedby')).toBe(
      false,
    );
  });

  it('gives no Microsoft hint when Microsoft is not offered', async () => {
    const { fixture } = await render({
      oidc: true,
      providers: [
        { id: 'google', name: 'Google', brand: 'google', kind: null },
        { id: 'code', name: 'Example code', brand: null, kind: 'email-code' },
      ],
      development: false,
      demo: true,
      demoSignIn: 'reviewer',
      developmentReviewer: false,
    });
    expect((fixture.nativeElement as HTMLElement).querySelector('#microsoft-hint')).toBeNull();
  });

  it('offers a local reviewer on loopback development of the authenticated demo', async () => {
    const { http, fixture } = await render({
      oidc: false,
      providers: [],
      development: false,
      demo: true,
      demoSignIn: 'reviewer',
      developmentReviewer: true,
    });
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).not.toContain('not set up');
    expect(page.textContent).toContain('Only on this computer');
    const local = [...page.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Sign in',
    );
    local?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/dev/reviewer' });
    request.flush(null, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
  });
});
