import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { PersonaPicker } from './persona';

const PEOPLE = [
  { id: 'a1', displayName: 'Alex Admin (demo)', role: 'admin' },
  { id: 's1', displayName: 'Sam Supervisor (demo)', role: 'supervisor' },
  { id: 'w1', displayName: 'Robin Worker (demo)', role: 'employee' },
  { id: 'w2', displayName: 'Jo Worker (demo)', role: 'employee' },
];

async function render(
  options: {
    current?: (typeof PEOPLE)[number];
    version?: number;
    people?: readonly (typeof PEOPLE)[number][];
  } = {},
) {
  const device = new MemoryDeviceStore(true);
  TestBed.configureTestingModule({
    imports: [PersonaPicker],
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      { provide: DEVICE_STORE, useValue: Promise.resolve(device) },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const session = TestBed.inject(Session);
  const version = options.version ?? (options.current === undefined ? 0 : 1);
  session.demo.set({ reviewer: true, personaVersion: version });
  session.user.set(
    options.current === undefined
      ? null
      : { ...options.current, role: options.current.role as 'admin' | 'supervisor' | 'employee' },
  );
  const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
  const fixture = TestBed.createComponent(PersonaPicker);
  fixture.detectChanges();
  http.expectOne('/api/v1/demo/personas').flush({
    personas: options.people ?? PEOPLE,
    current: options.current?.id ?? null,
    personaVersion: version,
  });
  await settle(fixture);
  const page = fixture.nativeElement as HTMLElement;
  const names = (): string[] =>
    [...page.querySelectorAll('.role-name')].map((name) => name.textContent.trim());
  return { http, fixture, page, names, session, navigate, device };
}

describe('PersonaPicker', () => {
  it('shows one role at a time, workers first, and switches role with the tabs', async () => {
    const { fixture, page, names } = await render();
    expect(page.querySelector('h1')?.textContent.trim()).toBe('Choose who to be');
    expect(names()).toEqual(['Robin Worker (demo)', 'Jo Worker (demo)']);
    expect(page.textContent).toContain('Clock in, log work and add photos.');
    const supervisor = [...page.querySelectorAll<HTMLInputElement>('input[type="radio"]')].find(
      (input) => input.value === 'supervisor',
    );
    supervisor?.click();
    await settle(fixture);
    expect(names()).toEqual(['Sam Supervisor (demo)']);
    // Short lists need no search.
    expect(page.querySelector('input[type="search"]')).toBeNull();
  });

  it("opens on the current person's role", async () => {
    const { names } = await render({ current: PEOPLE[0] });
    expect(names()).toEqual(['Alex Admin (demo)']);
  });

  it('shows five of a long role, the current person included, with search and show all', async () => {
    const workers = Array.from({ length: 10 }, (_, n) => ({
      id: `w${String(n)}`,
      displayName: `Worker ${String(n)}`,
      role: 'employee',
    }));
    const { fixture, page, names } = await render({ current: workers[7], people: workers });
    expect(names()).toEqual(['Worker 0', 'Worker 1', 'Worker 2', 'Worker 3', 'Worker 7']);
    const search = page.querySelector<HTMLInputElement>('input[type="search"]');
    expect(search).not.toBeNull();
    if (search !== null) {
      search.value = 'worker 8';
      search.dispatchEvent(new Event('input'));
    }
    await settle(fixture);
    expect(names()).toEqual(['Worker 8']);
    if (search !== null) {
      search.value = '';
      search.dispatchEvent(new Event('input'));
    }
    await settle(fixture);
    [...page.querySelectorAll('button')]
      .find((b) => b.textContent.includes('Show all 10'))
      ?.click();
    await settle(fixture);
    expect(names()).toHaveLength(10);
  });

  it('acts as the chosen person and opens their Today', async () => {
    const { http, fixture, page, session, navigate } = await render();
    [...page.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
      .find((input) => input.value === 'supervisor')
      ?.click();
    await settle(fixture);
    page.querySelector<HTMLButtonElement>('button[aria-label^="Continue as Sam"]')?.click();
    const select = http.expectOne({ method: 'POST', url: '/api/v1/demo/persona' });
    expect(select.request.body).toEqual({ userId: 's1', expectedVersion: 0 });
    select.flush({ user: PEOPLE[1], personaVersion: 1 });
    await settle(fixture);
    expect(session.user()?.id).toBe('s1');
    expect(navigate).toHaveBeenCalledWith('/');
  });

  it('marks the current person and offers to go back to them', async () => {
    const { page } = await render({ current: PEOPLE[2] });
    const current = page.querySelector('button[aria-current="true"]');
    expect(current?.getAttribute('aria-label')).toBe(
      'Continue as Robin Worker (demo), Worker, Current',
    );
    expect(page.textContent).toContain('Continue as Robin Worker (demo)');
    expect(page.textContent).toContain('Sign out of the demo');
  });

  it('says so and shows the newer choice when another tab chose first', async () => {
    const { http, fixture, page, session } = await render({ current: PEOPLE[2] });
    page.querySelector<HTMLButtonElement>('button[aria-label^="Continue as Jo"]')?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/demo/persona' })
      .flush({ status: 409, reason: 'persona-changed' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    // The answer itself asks the session to re-read who this tab acts as.
    for (const request of http.match('/api/v1/session'))
      request.flush({ user: PEOPLE[1], demo: { reviewer: true, personaVersion: 2 } });
    await settle(fixture);
    expect(session.user()?.id).toBe('s1');
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Another tab chose');
  });

  it('will not switch while changes made as the current person are unsent', async () => {
    const { fixture, page, http } = await render({ current: PEOPLE[2] });
    await TestBed.inject(Outbox).add('/me/time-events', { id: 'e1', kind: 'start' });
    await settle(fixture);
    expect(page.textContent).toContain('1 change(s) made as Robin Worker (demo)');
    const choices = [...page.querySelectorAll<HTMLButtonElement>('.role-choice')];
    expect(choices.every((choice) => choice.disabled)).toBe(true);
    choices[0]?.click();
    http.expectNone({ method: 'POST', url: '/api/v1/demo/persona' });

    vi.spyOn(window, 'confirm').mockReturnValue(true);
    [...page.querySelectorAll('button')]
      .find((button) => button.textContent.includes('Discard them'))
      ?.click();
    await settle(fixture);
    expect(page.textContent).not.toContain('not been sent yet');
    expect(
      [...page.querySelectorAll<HTMLButtonElement>('.role-choice')].some((c) => c.disabled),
    ).toBe(false);
  });
});
