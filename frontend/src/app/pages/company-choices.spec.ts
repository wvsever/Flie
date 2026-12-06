import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { CompanyChoicesPage, type CompanyChoices } from './company-choices';

const DEFAULTS: CompanyChoices = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    invoiceArchive: null,
  },
  version: 0,
};

describe('CompanyChoicesPage', () => {
  let fixture: ComponentFixture<CompanyChoicesPage>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(choices: CompanyChoices = DEFAULTS): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CompanyChoicesPage);
    fixture.detectChanges();
    http.expectOne('/api/v1/company-choices').flush(choices);
    http.expectOne('/api/v1/retention-policy').flush({ receiptYears: 7 });
    http.expectOne('/api/v1/payroll-policy').flush({ agencyWorkers: 'leave-out', version: 0 });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const radio = (name: string, value: string): HTMLInputElement => {
    const input = root.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
    if (input === null) throw new Error(`no ${name}=${value}`);
    return input;
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows each question with the law, the default marked and who can answer it', async () => {
    await render();
    const headings = [...root.querySelectorAll('h2')].map((h) => h.textContent.trim());
    expect(headings).toEqual([
      'Declaration of works: “one single subcontractor”',
      'Official attendance of agency and posted workers',
      'Withholding checks: how long, and evidence',
      'Invoices: Flie as the company’s archive',
      'How long decided expense receipts are kept',
      'Agency workers in the payroll file',
    ]);
    expect(radio('subcontractorCounting', 'every-level').checked).toBe(true);
    expect(radio('subcontractorCounting', 'every-level').closest('label')?.textContent).toContain(
      'default',
    );
    expect(
      radio('subcontractorCounting', 'direct-only').closest('label')?.textContent,
    ).not.toContain('default');
    expect(root.textContent).toContain('Art. 30bis, § 1, 4°');
    expect(root.textContent).toContain('Who can answer this for your company');
    expect(root.textContent).toContain('Not changed yet: Flie uses the default.');
    expect(root.textContent).toContain('Now: 7 years after the year of the decision.');
    expect(root.textContent).toContain('Now: Leave them out and list them as paid by the agency');
    // The invoices for a period, on or off (ADR 0045 amendment).
    expect(root.querySelector('[data-invoice-export]')?.getAttribute('href')).toBe(
      '/settings/invoices',
    );
  });

  it('saves every choice against the version read and shows who changed it', async () => {
    await render();
    radio('subcontractorCounting', 'direct-only').click();
    radio('invoiceArchive', 'true').click();
    fixture.detectChanges();
    expect(root.querySelector('[data-archive-note]')?.textContent).toContain(
      'Keep paper originals',
    );
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toEqual({
      subcontractorCounting: 'direct-only',
      agencyAttendance: 'rsz-service',
      withholdingYears: 7,
      withholdingEvidence: 'optional',
      invoiceArchive: true,
      version: 0,
    });
    request.flush({
      ...DEFAULTS,
      subcontractorCounting: 'direct-only',
      invoiceArchive: true,
      changes: {
        ...DEFAULTS.changes,
        subcontractorCounting: { at: '2026-12-06T09:00:00Z', byName: 'Alex Admin' },
      },
      version: 1,
    });
    await settle(fixture);
    expect(root.textContent).toContain('Choices saved.');
    expect(root.textContent).toContain('by Alex Admin.');
    expect(root.textContent).toContain('Switching this off later deletes nothing');
  });

  it('does not save a period outside 1 to 30 years', async () => {
    await render();
    const years = root.querySelector<HTMLInputElement>('#withholding-years');
    if (years === null) throw new Error('no years');
    years.value = '31';
    years.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(true);
  });

  it('shows the stored choices again after someone else saved in between', async () => {
    await render();
    radio('agencyAttendance', 'flie').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    http
      .expectOne({ method: 'PUT', url: '/api/v1/company-choices' })
      .flush(
        { type: 'about:blank', status: 409, reason: 'stale-version' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    http.expectOne('/api/v1/company-choices').flush({ ...DEFAULTS, version: 2 });
    await settle(fixture);
    expect(radio('agencyAttendance', 'rsz-service').checked).toBe(true);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
  });
});
