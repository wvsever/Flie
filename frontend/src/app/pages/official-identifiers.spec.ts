import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { OfficialIdentifiers as Identifiers } from '../api/models';
import { settle } from '../testing/settle';
import {
  OfficialIdentifiers,
  enterpriseNumberLooksValid,
  nationalNumberLooksValid,
} from './official-identifiers';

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

  async function render(summary: Identifiers = SUMMARY): Promise<void> {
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
    http.expectOne('/api/v1/employers').flush({ employers: [] });
    http.expectOne('/api/v1/worksites').flush({ worksites: [] });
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
});
