import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Worksite } from '../api/models';
import { settle } from '../testing/settle';
import { SiteRegionCard } from './site-region';

const SITE: Worksite = {
  id: 's1',
  projectId: null,
  label: 'Harbour Lane 12',
  address: '12 Harbour Lane',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  region: null,
  country: 'BE',
  state: 'active',
  version: 4,
};

describe('SiteRegionCard', () => {
  let fixture: ComponentFixture<SiteRegionCard>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let saved: Worksite[];

  async function render(site: Worksite): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteRegionCard);
    fixture.componentRef.setInput('site', site);
    saved = [];
    fixture.componentInstance.saved.subscribe((value) => saved.push(value));
    fixture.detectChanges();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  async function choose(value: string): Promise<void> {
    const select = root.querySelector<HTMLSelectElement>('#site-region');
    if (select === null) throw new Error('no select');
    select.value = value;
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
  }

  const submit = (): HTMLButtonElement | null =>
    root.querySelector<HTMLButtonElement>('button[type="submit"]');

  afterEach(() => {
    fixture.destroy();
  });

  it('starts as not recorded, offers the three regions and saves the choice', async () => {
    await render(SITE);
    const options = [...root.querySelectorAll('#site-region option')].map((o) =>
      o.textContent.trim(),
    );
    expect(options).toEqual(['Not recorded', 'Flanders', 'Brussels-Capital', 'Wallonia']);
    // Nothing to save until the choice differs from what is stored.
    expect(submit()?.disabled).toBe(true);
    await choose('flanders');
    submit()?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/worksites/s1' });
    expect(request.request.body).toEqual({ region: 'flanders', version: 4 });
    request.flush({ ...SITE, region: 'flanders', version: 5 });
    await settle(fixture);
    expect(saved.map((site) => site.region)).toEqual(['flanders']);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Region saved.');
  });

  it('clears a recorded region back to not recorded', async () => {
    await render({ ...SITE, region: 'wallonia' });
    await choose('');
    submit()?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/worksites/s1');
    expect(request.request.body).toEqual({ region: null, version: 4 });
    request.flush({ ...SITE, region: null, version: 5 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Region removed.');
  });

  it('records a country outside Belgium, which has no region (BC28, ADR 0048)', async () => {
    await render({ ...SITE, region: 'flanders' });
    const country = root.querySelector<HTMLSelectElement>('#site-country');
    expect(country?.value).toBe('BE');
    // Belgium first, then the other A1 countries.
    expect(root.querySelector('#site-country option')?.textContent.trim()).toBe('Belgium');
    if (country === null) throw new Error('no country select');
    country.value = 'NL';
    country.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(root.querySelector('#site-region')).toBeNull();
    expect(root.textContent).toContain('has no Belgian region');
    submit()?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/worksites/s1');
    expect(request.request.body).toEqual({ country: 'NL', region: null, version: 4 });
    request.flush({ ...SITE, country: 'NL', region: null, version: 5 });
    await settle(fixture);
    expect(saved.map((site) => site.country)).toEqual(['NL']);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Country saved.');
  });

  it('shows the server’s refusal without changing the site', async () => {
    await render(SITE);
    await choose('brussels');
    submit()?.click();
    await settle(fixture);
    http
      .expectOne('/api/v1/worksites/s1')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(saved).toEqual([]);
    expect(root.querySelector('.notice-error')).not.toBeNull();
  });
});
