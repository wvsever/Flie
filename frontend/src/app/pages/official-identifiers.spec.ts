import { enterpriseNumberLooksValid } from '../shared/enterprise-number';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { OfficialIdentifiers as Identifiers } from '../api/models';
import { settle } from '../testing/settle';
import { OfficialIdentifiers, nationalNumberLooksValid } from './official-identifiers';

/** Synthetic: birth month 13 is used by no Belgian numbering scheme. */
const NATIONAL = '99.13.99-001.72';

const SUMMARY: Identifiers = {
  workers: [{ workerId: 'w2', last4: '0172', updatedAt: '2026-11-30T08:00:00Z' }],
  employers: [],
  sites: [],
  canStoreNationalNumbers: true,
};

describe('identifier checks on the page', () => {
  it('checks the digits like the server', () => {
    expect(nationalNumberLooksValid(NATIONAL)).toBe(true);
    expect(nationalNumberLooksValid('99139900173')).toBe(false);
    expect(enterpriseNumberLooksValid('0123.456.749')).toBe(true);
    expect(enterpriseNumberLooksValid('0123456700')).toBe(false);
  });
});

describe('OfficialIdentifiers', () => {
  let fixture: ComponentFixture<OfficialIdentifiers>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(
    summary: Identifiers = SUMMARY,
    data: {
      employers?: unknown[];
      worksites?: unknown[];
      counterparties?: { companyNumber: string; name: string }[];
    } = {},
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OfficialIdentifiers);
    fixture.detectChanges();
    http.expectOne('/api/v1/workers').flush({
      workers: [
        { id: 'w1', displayName: 'Sam Supervisor', active: true },
        { id: 'w2', displayName: 'Robin Worker', active: true },
      ],
    });
    http.expectOne('/api/v1/employers').flush({ employers: data.employers ?? [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: data.worksites ?? [] });
    http.expectOne('/api/v1/withholding-checks').flush({
      checks: [],
      counterparties: data.counterparties ?? [],
      staleAfterDays: 7,
      settingsVersion: 0,
    });
    await settle(fixture);
    http.expectOne('/api/v1/official-identifiers').flush(summary);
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
    fixture.destroy();
  });

  it('shows only the last four digits of a stored number', async () => {
    await render();
    const text = root.textContent;
    expect(text).toContain('Set, ending in 0172');
    expect(text).toContain('Not set');
  });

  it('refuses a wrong number before sending, and clears a stored one from the page', async () => {
    await render();
    type('#ids-worker', 'w1');
    type('#ids-national', '99139900173');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    await settle(fixture);
    http.expectNone({ method: 'PUT' });
    expect(root.textContent).toContain('This is not a valid national number');

    type('#ids-national', NATIONAL);
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/workers/w1/national-number' });
    expect(request.request.body).toEqual({ nationalNumber: NATIONAL });
    request.flush({ last4: '0172' });
    await settle(fixture);
    http.expectOne('/api/v1/official-identifiers').flush(SUMMARY);
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#ids-national')?.value).toBe('');
    expect(root.textContent).toContain('The number ending in 0172 is stored encrypted.');
  });

  it('says plainly when the installation cannot store national numbers', async () => {
    await render({ ...SUMMARY, workers: [], canStoreNationalNumbers: false });
    expect(root.textContent).toContain('ask whoever runs Flie to add the key');
    expect(root.textContent).not.toContain('OFFICIAL_ID_KEY');
  });

  const site = (over: Record<string, unknown>) => ({
    id: 's1',
    projectId: null,
    label: 'Harbour Lane',
    address: 'Voorbeeldstraat 12 bus 3, 9000 Gent',
    timezone: 'Europe/Brussels',
    latitude: 51.05,
    longitude: 3.72,
    officialAttendanceUrl: null,
    region: null,
    state: 'active',
    version: 1,
    ...over,
  });

  it('fills in a site’s place from its address and position', async () => {
    await render(SUMMARY, { worksites: [site({})] });
    type('#ids-site', 's1');
    await settle(fixture);
    const value = (selector: string): string =>
      root.querySelector<HTMLInputElement>(selector)?.value ?? '';
    expect(value('#ids-post')).toBe('9000');
    expect(value('#ids-municipality')).toBe('Gent');
    expect(value('#ids-street')).toBe('Voorbeeldstraat');
    expect(value('#ids-house')).toBe('12');
    expect(value('#ids-box')).toBe('3');
    expect(root.querySelector('[data-prefilled="place"]')).not.toBeNull();
    // Its position too, when coordinates are chosen instead.
    type('#ids-place-kind', 'coordinates');
    await settle(fixture);
    expect(value('#ids-lat')).toBe('51.05');
    expect(value('#ids-lon')).toBe('3.72');
  });

  it('falls back to the position when the address cannot be read', async () => {
    await render(SUMMARY, { worksites: [site({ address: 'Behind the depot' })] });
    type('#ids-site', 's1');
    await settle(fixture);
    expect(root.querySelector<HTMLSelectElement>('#ids-place-kind')?.value).toBe('coordinates');
    expect(root.querySelector<HTMLInputElement>('#ids-lat')?.value).toBe('51.05');
  });

  it('offers an employer the company number its chain line records', async () => {
    await render(SUMMARY, {
      employers: [
        {
          id: 'e1',
          displayName: 'Roofing Example (synthetic)',
          ownCompany: false,
          temporaryAgency: false,
          state: 'active',
          version: 1,
        },
      ],
      counterparties: [{ companyNumber: '0876543270', name: 'roofing example  (synthetic)' }],
    });
    type('#ids-employer', 'e1');
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('#ids-employer-number')?.value).toBe(
      '0876.543.270',
    );
    expect(root.querySelector('[data-prefilled="employer"]')).not.toBeNull();
  });
});
