import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { LowEmissionZone } from '../api/models';
import { settle } from '../testing/settle';
import { LowEmissionZones } from './low-emission-zones';

// BC21, ADR 0035: zones and versions of their criteria, recorded by an administrator.

const ZONE: LowEmissionZone = {
  id: 'z1',
  name: 'Exampletown (synthetic)',
  state: 'active',
  region: null,
  version: 1,
  worksiteIds: ['s1'],
  rules: [
    {
      id: 'r1',
      zoneId: 'z1',
      effectiveFrom: '2026-01-01',
      sourceTitle: 'Exampletown notice (synthetic)',
      sourceUrl: 'https://exampletown.example.invalid/lez',
      sourceCheckedOn: '2026-11-02',
      criteria: [
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6' },
        { fuel: 'electric', categories: ['n1'], access: 'allowed', minimumEuro: null },
      ],
      dayPassesPerYear: null,
      recordedAt: '2026-11-02T09:00:00.000Z',
    },
  ],
};

describe('LowEmissionZones', () => {
  let fixture: ComponentFixture<LowEmissionZones>;
  let http: HttpTestingController;
  let root: HTMLElement;

  function flushLoad(zones: LowEmissionZone[]): void {
    http.expectOne('/api/v1/low-emission-zones').flush({ zones });
    http
      .expectOne('/api/v1/worksites')
      .flush({ worksites: [{ id: 's1', label: 'Harbour Lane 12 (demo)' }] });
  }

  async function render(zones: LowEmissionZone[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(LowEmissionZones);
    fixture.detectChanges();
    flushLoad(zones);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says that nothing is checked until a zone is recorded', async () => {
    await render([]);
    expect(root.textContent).toContain('No zones recorded. Without one, nothing is checked.');
  });

  it('lists each version with its source and criteria in words, and the sites in the zone', async () => {
    await render([ZONE]);
    expect(root.textContent).toContain('Sites in this zone: Harbour Lane 12 (demo)');
    expect(root.textContent).toContain('Diesel — Car (M1), Van (N1): from Euro 6');
    expect(root.textContent).toContain('Electric — Van (N1): may enter');
    expect(root.textContent).toContain('Day passes per vehicle and year: not recorded');
    expect(root.textContent).toContain('Region not recorded');
    const source = root.querySelector<HTMLAnchorElement>(
      'a[href="https://exampletown.example.invalid/lez"]',
    );
    expect(source?.textContent).toContain('Source: Exampletown notice (synthetic)');
    expect(source?.rel).toBe('noopener noreferrer');
  });

  it('records a new version with its source and criteria', async () => {
    await render([ZONE]);
    const details = root.querySelector<HTMLDetailsElement>('details');
    if (details === null) throw new Error('no form');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    await settle(fixture);
    type('#rule-from', '2028-01-01');
    type('#rule-checked', '2026-11-20');
    type('#rule-title', 'Exampletown notice 2028 (synthetic)');
    type('#rule-url', 'https://exampletown.example.invalid/lez-2028');
    type('#crit-euro-0', 'euro-6d');
    type('#rule-passes', '12');
    await settle(fixture);
    [...root.querySelectorAll<HTMLButtonElement>('button[type="submit"]')]
      .find((button) => button.textContent.trim() === 'Save version')
      ?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/low-emission-zones/z1/rules' });
    expect(request.request.body).toEqual({
      effectiveFrom: '2028-01-01',
      sourceTitle: 'Exampletown notice 2028 (synthetic)',
      sourceUrl: 'https://exampletown.example.invalid/lez-2028',
      sourceCheckedOn: '2026-11-20',
      criteria: [
        { fuel: 'diesel', categories: ['m1', 'n1'], access: 'minimum', minimumEuro: 'euro-6d' },
      ],
      dayPassesPerYear: 12,
    });
    request.flush({}, { status: 201, statusText: 'Created' });
    await settle(fixture);
    flushLoad([ZONE]);
    await settle(fixture);
    expect(root.textContent).toContain('Rule version saved.');
  });

  it('explains why a zone with an active site cannot be archived', async () => {
    await render([ZONE]);
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Archive: Exampletown (synthetic)"]')
      ?.click();
    http
      .expectOne({ method: 'PATCH', url: '/api/v1/low-emission-zones/z1' })
      .flush({ status: 409, reason: 'zone-in-use' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    flushLoad([ZONE]);
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'An active site still lies in this zone.',
    );
  });
});
