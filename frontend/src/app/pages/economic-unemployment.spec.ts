import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import type { CompanyChoices } from './company-choices';
import { EconomicUnemploymentPage } from './economic-unemployment';

// BC42 Part A, ADR 0064 and its amendment of 16 December 2026: worked out in the browser, nothing
// stored or sent. Synthetic names only.
const CHOICES: CompanyChoices = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
  workerInvoiceFields: false,
  economicNoticeCount: null,
  economicNoticeAdvice: null,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    payments: null,
    invoiceArchive: null,
    workerInvoiceFields: null,
    workerScreens: null,
    economicNotice: null,
    groundPlansNote: null,
    equipmentRegister: null,
    accidentLog: null,
    installerNotices: null,
    weatherList: null,
    limosaSeen: null,
    chainCheck: null,
  },
  version: 0,
};

const WORKERS = [
  {
    id: 'w-ann',
    displayName: 'Ann Example (demo)',
    userId: null,
    active: true,
    erased: false,
    version: 1,
    engagements: [],
  },
];

describe('EconomicUnemploymentPage (BC42 Part A)', () => {
  let fixture: ComponentFixture<EconomicUnemploymentPage>;
  let http: HttpTestingController;
  let root: HTMLElement;

  afterEach(() => {
    // Only the three reads are made: nothing typed on the page is ever sent.
    http.verify();
    fixture.destroy();
  });

  async function render(choices: CompanyChoices = CHOICES): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EconomicUnemploymentPage);
    fixture.detectChanges();
    http.expectOne('/api/v1/workers').flush({ workers: WORKERS });
    http.expectOne('/api/v1/company-choices').flush(choices);
    calendar();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  /** Answers every calendar read; the Thursday before 11 January 2027 is a company rest day. */
  function calendar(): void {
    for (const request of http.match((r) => r.url.startsWith('/api/v1/calendar?')))
      request.flush({
        entries: [
          {
            id: 'c1',
            kind: 'rest-day',
            name: 'Sector rest day (demo)',
            startsOn: '2027-01-07',
            endsOn: '2027-01-07',
            origin: null,
          },
        ],
      });
  }

  async function type(selector: string, value: string): Promise<void> {
    const input = root.querySelector<HTMLInputElement>(selector);
    if (input === null) throw new Error(`no ${selector}`);
    input.value = value;
    input.dispatchEvent(new Event('change'));
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    calendar();
    await settle(fixture);
  }

  const counts = (): Record<string, string> =>
    Object.fromEntries(
      [...root.querySelectorAll('[data-count]')].map((row) => [
        row.getAttribute('data-count') ?? '',
        row.querySelector('strong')?.textContent.trim() ?? '',
      ]),
    );

  it('shows both counts with their sources, a day earlier for the rest day, and refuses nothing', async () => {
    await render();
    await type('#economic-start', '2027-01-11');
    await type('#economic-end', '2027-01-22');
    expect(counts()).toEqual({
      'rva-e21': 'Last notice day, RVA count: Tuesday, 5 January 2027',
      weekdays: 'Last notice day, Monday-to-Friday count: Monday, 4 January 2027',
    });
    expect(root.textContent).toContain('leaflet E21, guidance, not law');
    expect(root.querySelector('[data-no-agency]')?.textContent).toContain('agency workers may not');
    expect(root.querySelector('[data-skipped]')?.textContent).toContain(
      'Thursday, 7 January 2027 (Sector rest day (demo))',
    );
    // Unknown by default: no count is the company's, and the earlier day meets both.
    expect(root.querySelector('[data-company-count]')).toBeNull();
    expect(root.querySelector('[data-unknown-count]')?.textContent).toContain(
      'A notice by Monday, 4 January 2027 meets both counts.',
    );
    expect(root.querySelector('[data-rva-prior]')?.textContent).toContain(
      'at the latest on Monday, 4 January 2027',
    );
    expect(root.textContent).toContain('The period runs 12 calendar days.');
    expect(root.querySelector('[data-over]')).toBeNull();
  });

  it('puts the company’s own count first, as its unvalidated value', async () => {
    await render({
      ...CHOICES,
      economicNoticeCount: 'rva-e21',
      economicNoticeAdvice: 'social-secretariat',
      changes: {
        ...CHOICES.changes,
        economicNotice: { at: '2026-12-16T09:00:00Z', byName: 'Alex Admin' },
      },
      version: 1,
    });
    await type('#economic-start', '2027-01-11');
    await type('#economic-end', '2027-02-14');
    expect(Object.keys(counts())).toEqual(['rva-e21', 'weekdays']);
    expect(root.querySelector('[data-company-count]')?.textContent).toContain(
      'on the advice of its social secretariat, not validated by Flie',
    );
    expect(root.querySelector('[data-unknown-count]')).toBeNull();
    // Five weeks: above the four-week limit from the 29th day.
    expect(root.querySelector('[data-over]')?.textContent).toContain(
      'Above the four-week limit from Monday, 8 February 2027 (the 29th day).',
    );
    expect(root.querySelector('[data-next-period]')?.textContent).toContain(
      'at the earliest on Monday, 22 February 2027',
    );
  });

  it('gives partial work seven calendar days, with the working day before', async () => {
    await render();
    root.querySelectorAll<HTMLInputElement>('input[name="economic-regime"]')[1]?.click();
    fixture.detectChanges();
    await type('#economic-start', '2027-01-11');
    await type('#economic-end', '2027-03-28');
    expect(root.querySelector('[data-partial-notice]')?.textContent).toContain(
      'Last notice day: Sunday, 3 January 2027',
    );
    expect(root.querySelector('[data-partial-notice]')?.textContent).toContain(
      'In practice, the working day before: Thursday, 31 December 2026.',
    );
    expect(root.querySelector('[data-partial-class]')?.textContent).toContain(
      'No day without work falls in the period.',
    );
  });

  it('says when the notice day has passed and gives the earliest start', async () => {
    await render();
    const today = localToday('Europe/Brussels');
    await type('#economic-start', shiftDays(today, 1));
    await type('#economic-end', shiftDays(today, 5));
    expect(root.textContent).toContain('The notice day has passed for this first day.');
    expect(root.textContent).toContain('Nothing is refused.');
  });

  it('prints each worker’s name and days from the page, with no national number', async () => {
    await render();
    await type('#economic-start', '2027-01-11');
    await type('#economic-end', '2027-01-15');
    const select = root.querySelector<HTMLSelectElement>('#economic-worker');
    if (select === null) throw new Error('no worker list');
    select.value = 'w-ann';
    select.dispatchEvent(new Event('change'));
    await type('#economic-typed', 'Bo Typed (demo)');
    root.querySelectorAll<HTMLButtonElement>('button').forEach((button) => {
      if (button.textContent.trim() === 'Add the name') button.click();
    });
    fixture.detectChanges();
    await settle(fixture);
    const printed = root.querySelector('.economic-print')?.textContent ?? '';
    expect(printed).toContain('Notice of economic unemployment, PC 124');
    expect(printed).toContain('From Monday, 11 January 2027 to Friday, 15 January 2027.');
    expect(printed).toContain('Ann Example (demo)');
    expect(printed).toContain('Bo Typed (demo)');
    expect(printed).toContain('5 days: Mon 11 Jan');
    expect(printed).not.toMatch(/INSZ|NISS|national number/i);
    expect(printed).toContain('Prepared with Flie; check it with your social secretariat.');
  });
});
