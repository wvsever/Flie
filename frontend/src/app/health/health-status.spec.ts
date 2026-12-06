import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HealthService, type ApiHealth } from '../api/health.service';
import { HealthStatus } from './health-status';

/** Test double: the component never touches HTTP in these tests. */
class FakeHealthService {
  results: ApiHealth[] = [];
  calls = 0;
  check(): Promise<ApiHealth> {
    this.calls += 1;
    return Promise.resolve(this.results.shift() ?? { state: 'unavailable' });
  }
}

describe('HealthStatus', () => {
  let fake: FakeHealthService;
  let fixture: ComponentFixture<HealthStatus>;

  async function render(...results: ApiHealth[]): Promise<HTMLElement> {
    fake.results = results;
    fixture = TestBed.createComponent(HealthStatus);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function statusText(root: HTMLElement): string {
    return root.querySelector('[role="status"]')?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  }

  beforeEach(() => {
    fake = new FakeHealthService();
    TestBed.configureTestingModule({
      imports: [HealthStatus],
      providers: [{ provide: HealthService, useValue: fake }],
    });
  });

  it('shows nothing while the service answers: the row is for trouble only', async () => {
    const root = await render({ state: 'available' });
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('shows the unavailable state without promising offline storage that does not exist yet', async () => {
    const root = await render({ state: 'unavailable' });
    expect(statusText(root)).toContain('Flie service unavailable');
    expect(statusText(root)).toContain('Check your connection');
    expect(statusText(root)).not.toMatch(/saved|not lost|synced/i);
  });

  it('checks again when the user asks, and goes once the service answers', async () => {
    const root = await render({ state: 'unavailable' }, { state: 'available' });
    expect(statusText(root)).toContain('unavailable');

    root.querySelector('button')?.click();
    await fixture.whenStable();

    expect(fake.calls).toBe(2);
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('says the phone is offline when it goes offline, and checks again when it is back', async () => {
    const root = await render({ state: 'available' }, { state: 'available' });
    expect(root.querySelector('[role="status"]')).toBeNull();
    const online = Object.getOwnPropertyDescriptor(Navigator.prototype, 'onLine');
    Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false });
    try {
      window.dispatchEvent(new Event('offline'));
      await fixture.whenStable();
      expect(statusText(root)).toContain('This phone is offline.');
      expect(root.querySelector('[role="status"]')?.getAttribute('data-tone')).toBe('warn');
    } finally {
      delete (navigator as { onLine?: boolean }).onLine;
      if (online !== undefined) Object.defineProperty(Navigator.prototype, 'onLine', online);
    }
    window.dispatchEvent(new Event('online'));
    await fixture.whenStable();
    expect(fake.calls).toBe(2);
    expect(root.querySelector('[role="status"]')).toBeNull();
  });

  it('announces status changes politely to assistive technology', async () => {
    const root = await render({ state: 'unavailable' });
    expect(root.querySelector('[role="status"]')?.getAttribute('aria-live')).toBe('polite');
  });

  it('colours the status only to repeat its words, and checks again from an icon button with a name', async () => {
    const root = await render({ state: 'unavailable' });
    const status = root.querySelector('[role="status"]');
    expect(status?.getAttribute('data-tone')).toBe('warn');
    expect(root.querySelector('button')?.getAttribute('aria-label')).toBe('Check again');
  });
});
