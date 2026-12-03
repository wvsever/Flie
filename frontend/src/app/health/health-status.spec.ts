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

  it('shows the available state in text, not only colour', async () => {
    const root = await render({ state: 'available' });
    expect(statusText(root)).toContain('Flie service available');
    expect(root.querySelector('[role="status"]')?.getAttribute('data-state')).toBe('available');
  });

  it('shows the unavailable state without promising offline storage that does not exist yet', async () => {
    const root = await render({ state: 'unavailable' });
    expect(statusText(root)).toContain('Flie service unavailable');
    expect(statusText(root)).toContain('Check your connection');
    expect(statusText(root)).not.toMatch(/saved|not lost|synced/i);
  });

  it('checks again when the user asks', async () => {
    const root = await render({ state: 'unavailable' }, { state: 'available' });
    expect(statusText(root)).toContain('unavailable');

    root.querySelector('button')?.click();
    await fixture.whenStable();

    expect(fake.calls).toBe(2);
    expect(statusText(root)).toContain('Flie service available');
  });

  it('announces status changes politely to assistive technology', async () => {
    const root = await render({ state: 'available' });
    expect(root.querySelector('[role="status"]')?.getAttribute('aria-live')).toBe('polite');
  });

  it('colours the status only to repeat its words, and checks again from an icon button with a name', async () => {
    const root = await render({ state: 'unavailable' });
    const status = root.querySelector('[role="status"]');
    expect(status?.getAttribute('data-tone')).toBe('warn');
    expect(root.querySelector('button')?.getAttribute('aria-label')).toBe('Check again');
  });
});
