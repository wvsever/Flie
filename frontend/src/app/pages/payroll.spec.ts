import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { PayrollMapping, PayrollWeek } from '../shared/payroll';
import { REFERENCE_MAPPING, REFERENCE_WEEK } from '../testing/payroll-week';
import { settle } from '../testing/settle';
import { Payroll } from './payroll';

const EARLIER: PayrollMapping = {
  ...REFERENCE_MAPPING,
  version: 2,
  effectiveFrom: '2026-05-04',
  codes: { ...REFERENCE_MAPPING.codes, training: null },
};

describe('Payroll', () => {
  let fixture: ComponentFixture<Payroll>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(
    week: PayrollWeek,
    mappings: PayrollMapping[] = [REFERENCE_MAPPING, EARLIER],
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Payroll);
    fixture.detectChanges();
    // The links to the pay records (BC35, ADR 0118); all off here.
    http.expectOne('/api/v1/company-choices').flush({});
    http.expectOne('/api/v1/payroll/mappings').flush({ mappings });
    await settle(fixture);
    http.expectOne((req) => req.url.startsWith('/api/v1/payroll/week?week=')).flush(week);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const download = (): HTMLButtonElement | null =>
    [...root.querySelectorAll<HTMLButtonElement>('button')].find(
      (button) => button.textContent.trim() === 'Download payroll file',
    ) ?? null;

  afterEach(() => {
    // The mark for weeks given to payroll asks once the week can be downloaded (ADR 0199).
    http.match((req) => req.url.startsWith('/api/v1/payroll/given'));
    http.verify();
    fixture.destroy();
  });

  it('names a day whose recorded travel is in no line, and still builds the file (BC35)', async () => {
    const [first, ...others] = REFERENCE_WEEK.workers;
    if (first === undefined) throw new Error('no worker');
    await render({
      ...REFERENCE_WEEK,
      workers: [
        { ...first, travel: [{ date: '2026-06-06', role: 'own', kilometres: 12 }] },
        ...others,
      ],
    });
    const note = root.querySelector('[data-facts-left-out]')?.textContent;
    expect(note).toContain('so they are not in it');
    expect(note).toContain('Ana Example');
    expect(download()?.disabled).toBe(false);
  });

  it('shows a matching reconciliation and builds the file on this device', async () => {
    await render(REFERENCE_WEEK);
    expect(root.textContent).toContain('Mapping version 3 (Example payroll CSV)');
    expect(root.textContent).toContain(
      'The file matches the approved hours and leave to the minute.',
    );
    expect(root.textContent).toContain(
      'Not in the file because their hours are not approved yet: Dee Example.',
    );
    const rows = [...root.querySelectorAll('tbody tr')].map((row) => row.textContent);
    expect(rows).toHaveLength(6);
    expect(rows[0]).toContain('Ana Example');
    expect(rows[0]).toContain('Hours worked');
    expect(rows[0]).toContain('28:20');
    expect(rows[0]).toContain('matches');

    let written: Blob | null = null;
    const create = vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      written = blob as Blob;
      return 'blob:payroll';
    });
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);
    expect(download()?.disabled).toBe(false);
    download()?.click();
    expect(create).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
    const csv = await (written as Blob | null)?.text();
    expect(csv?.split('\r\n')[0]).toContain('"mapping_version"');
    expect(csv).toContain('"Ana Example","2026-06-04","holiday","EX-200","1440","24:00","yes","3"');
    expect(csv).not.toContain('Dee Example');
  });

  it('names a used kind that has no code once, and still lets the file be downloaded', async () => {
    await render({
      ...REFERENCE_WEEK,
      mapping: EARLIER,
    });
    expect(root.textContent).toContain(
      'These kinds of hours have no code in mapping version 2: Training (4:00).',
    );
    // Advice, not an error: the file matches and can be downloaded (D-935cac80).
    expect(root.querySelector('.notice-error')).toBeNull();
    expect(root.textContent).toContain(
      'The file matches the approved hours and leave to the minute.',
    );
    expect(download()?.disabled).toBe(false);
  });

  it('says when no mapping is in force, and builds an earlier file with a chosen version', async () => {
    await render({ ...REFERENCE_WEEK, mapping: null });
    expect(root.textContent).toContain('No payroll mapping is in force for this week');
    expect(download()?.disabled).toBe(false);

    const select = root.querySelector<HTMLSelectElement>('#payroll-version');
    if (select === null) throw new Error('no version select');
    select.value = '2';
    select.dispatchEvent(new Event('change'));
    const request = http.expectOne((req) => req.url.endsWith('&version=2'));
    request.flush({ ...REFERENCE_WEEK, mapping: EARLIER });
    await settle(fixture);
    expect(root.textContent).toContain('Mapping version 2');
  });

  describe('with an agency worker (ADR 0038, amendment of 3 December 2026)', () => {
    const AGENCY = {
      employerId: '00000000-0000-4000-8000-0000000000e2',
      employerName: 'Example Interim',
      temporaryAgency: true,
    };
    const OWN = {
      ...AGENCY,
      employerId: '00000000-0000-4000-8000-0000000000e1',
      employerName: 'Example Builders',
      temporaryAgency: false,
    };
    const eight = 8 * 3_600_000;
    const pat = {
      workerId: '00000000-0000-4000-8000-00000000000e',
      workerName: 'Pat Example',
      timesheet: 'approved' as const,
      revision: '3.1.0',
      approvedAt: '2026-06-08T07:00:00.000Z',
      dailyMs: [eight, eight, eight, eight, eight, 0, 0],
      totalMs: 5 * eight,
      absences: [],
      engagements: [{ ...AGENCY, startsOn: '2026-05-04', endsOn: null }],
    };
    // Engaged by the agency Monday and Tuesday, then by the company.
    const lou = {
      ...pat,
      workerId: '00000000-0000-4000-8000-00000000000f',
      workerName: 'Lou Example',
      engagements: [
        { ...AGENCY, startsOn: '2026-05-04', endsOn: '2026-06-02' },
        { ...OWN, startsOn: '2026-06-03', endsOn: null },
      ],
    };
    const withAgency = (choice: PayrollWeek['agencyWorkers']): PayrollWeek => ({
      ...REFERENCE_WEEK,
      agencyWorkers: choice,
      workers: [...REFERENCE_WEEK.workers, pat, lou],
    });

    const agencyRows = (): string[] =>
      [...root.querySelectorAll('.payroll-agency tbody tr')].map((row) => row.textContent);

    it('leaves the agency days out, lists them as paid by the agency and still matches', async () => {
      await render(withAgency('leave-out'));
      expect(root.textContent).toContain(
        'Agency workers: days paid by a temporary work agency are left out of this file and listed below.',
      );
      expect(root.textContent).toContain('Paid by a temporary work agency');
      expect(root.textContent).toContain('so these hours are not in the payroll file');
      const rows = agencyRows();
      expect(rows).toHaveLength(2);
      expect(rows[0]).toContain('Pat Example');
      expect(rows[0]).toContain('Example Interim');
      expect(rows[0]).toContain('only with the agency this week');
      expect(rows[0]).toContain('40:00');
      expect(rows[1]).toContain('Lou Example');
      expect(rows[1]).toContain('16:00');
      expect(root.textContent).toContain(
        'The file matches the approved hours and leave to the minute.',
      );
      const reconciled = [
        ...root.querySelectorAll('.payroll-table:not(.payroll-agency) tbody tr'),
      ].map((row) => row.textContent);
      expect(reconciled.some((row) => row.includes('Pat Example'))).toBe(false);
      expect(reconciled.find((row) => row.includes('Lou Example'))).toContain('24:00');

      let written: Blob | null = null;
      vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
        written = blob as Blob;
        return 'blob:payroll';
      });
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
      download()?.click();
      const csv = (await (written as Blob | null)?.text()) ?? '';
      expect(csv).not.toContain('Pat Example');
      expect(csv).not.toContain('"Lou Example","2026-06-01"');
      expect(csv).toContain('"Lou Example","2026-06-03"');
      expect(csv.split('\r\n')[0]).not.toContain('agency');
    });

    it('marks the agency days in an extra column when the company chose so', async () => {
      await render(withAgency('mark'));
      expect(root.textContent).toContain('with the agency in an extra “agency” column');
      expect(agencyRows()).toHaveLength(2);
      expect(root.textContent).toContain('These hours are in the file, marked with the agency');
      let written: Blob | null = null;
      vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
        written = blob as Blob;
        return 'blob:payroll';
      });
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
      download()?.click();
      const csv = (await (written as Blob | null)?.text()) ?? '';
      expect(csv.split('\r\n')[0]).toContain('"agency"');
      expect(csv).toContain('"Pat Example","2026-06-01","worked","EX-100","480"');
      expect(csv).toContain('"Example Interim"');
    });

    it('includes them like anyone else, with no listing, when the company chose so', async () => {
      await render(withAgency('include'));
      expect(root.textContent).toContain('are in this file like any other day');
      expect(agencyRows()).toHaveLength(0);
      expect(root.textContent).toContain(
        'The file matches the approved hours and leave to the minute.',
      );
    });
  });

  it('builds the whole month from its weeks on this device, with empty codes where none is set', async () => {
    await render(REFERENCE_WEEK);
    const month = root.querySelector<HTMLInputElement>('#payroll-month');
    if (month === null) throw new Error('no month field');
    month.value = '2026-06';
    month.dispatchEvent(new Event('input'));
    await settle(fixture);
    let written: Blob | null = null;
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      written = blob as Blob;
      return 'blob:payroll';
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    const button = [...root.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
      b.textContent.includes('Download the file for the month'),
    );
    button?.click();
    await settle(fixture);
    const asked = http.match((req) => req.url.startsWith('/api/v1/payroll/week?week='));
    expect(asked.map((req) => req.request.url)).toEqual([
      '/api/v1/payroll/week?week=2026-06-01',
      '/api/v1/payroll/week?week=2026-06-08',
      '/api/v1/payroll/week?week=2026-06-15',
      '/api/v1/payroll/week?week=2026-06-22',
      '/api/v1/payroll/week?week=2026-06-29',
    ]);
    asked.forEach((req, index) => {
      req.flush(
        index === 0
          ? REFERENCE_WEEK
          : { ...REFERENCE_WEEK, week: req.request.url.slice(-10), workers: [] },
      );
    });
    await settle(fixture);
    expect(root.textContent).toContain('File built with');
    const csv = await (written as Blob | null)?.text();
    expect(csv).toContain('"Ana Example","2026-06-04","holiday","EX-200"');
    // The approved weeks that end in this month can be marked as given (ADR 0199).
    expect(root.textContent).toContain('Mark as given to payroll: 2');

    button?.click();
    await settle(fixture);
    http
      .match((req) => req.url.startsWith('/api/v1/payroll/week?week='))
      .forEach((req, index) => {
        req.flush({
          ...REFERENCE_WEEK,
          week: req.request.url.slice(-10),
          mapping: index === 1 ? null : REFERENCE_MAPPING,
          workers: index === 1 ? REFERENCE_WEEK.workers : [],
        });
      });
    await settle(fixture);
    // A week without a mapping is in the file with empty codes, named once (ADR 0023).
    expect(root.textContent).toContain('File built with');
    expect(root.textContent).toContain('have an empty code');
  });

  it('builds a pay period from presets or any dates, and only notes a period longer than 16 days', async () => {
    await render(REFERENCE_WEEK);
    const from = root.querySelector<HTMLInputElement>('#payroll-period-from');
    const to = root.querySelector<HTMLInputElement>('#payroll-period-to');
    if (from === null || to === null) throw new Error('no pay-period fields');
    const buttonNamed = (text: string): HTMLButtonElement | undefined =>
      [...root.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
        b.textContent.includes(text),
      );
    expect(root.textContent).toContain('Hours a worker takes as catch-up rest are paid when');
    from.value = '2026-05-03';
    from.dispatchEvent(new Event('input'));
    buttonNamed('16th to the end of the month')?.click();
    await settle(fixture);
    expect(from.value).toBe('2026-05-16');
    expect(to.value).toBe('2026-05-31');
    expect(root.textContent).toContain(': 16 days.');
    expect(root.textContent).not.toContain('This period is longer than 16 days');
    let written: Blob | null = null;
    let name = '';
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      written = blob as Blob;
      return 'blob:payroll';
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      name = this.download;
    });
    const button = buttonNamed('Download the file for the pay period');
    button?.click();
    await settle(fixture);
    const asked = http.match((req) => req.url.startsWith('/api/v1/payroll/week?week='));
    expect(asked.map((req) => req.request.url)).toEqual([
      '/api/v1/payroll/week?week=2026-05-11',
      '/api/v1/payroll/week?week=2026-05-18',
      '/api/v1/payroll/week?week=2026-05-25',
    ]);
    asked.forEach((req) => {
      req.flush({ ...REFERENCE_WEEK, week: req.request.url.slice(-10), workers: [] });
    });
    await settle(fixture);
    expect(root.textContent).toContain('No approved hours or leave in this period yet.');
    expect(written).toBeNull();

    // A last day before the first is the one thing that cannot build.
    from.value = '2026-06-10';
    from.dispatchEvent(new Event('input'));
    to.value = '2026-06-09';
    to.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(button?.disabled).toBe(true);
    expect(root.textContent).toContain('Choose a first day and a last day on or after it.');

    // A company-set period longer than 16 days still builds, with the note once.
    from.value = '2026-06-01';
    from.dispatchEvent(new Event('input'));
    to.value = '2026-06-30';
    to.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(button?.disabled).toBe(false);
    expect(root.textContent.split('This period is longer than 16 days')).toHaveLength(2);
    expect(root.textContent).toContain('the seventh working day after the period');
    button?.click();
    await settle(fixture);
    http
      .match((req) => req.url.startsWith('/api/v1/payroll/week?week='))
      .forEach((req, index) => {
        req.flush(
          index === 0
            ? REFERENCE_WEEK
            : { ...REFERENCE_WEEK, week: req.request.url.slice(-10), workers: [] },
        );
      });
    await settle(fixture);
    expect(name).toBe('flie-payroll-2026-06-01-to-2026-06-30.csv');
    const csv = (await (written as Blob | null)?.text()) ?? '';
    expect(csv).toContain('"Ana Example","2026-06-04","holiday","EX-200"');
    expect(root.textContent).toContain('File built with');
  });
});

describe('PayrollMappingEditor through the page', () => {
  let fixture: ComponentFixture<Payroll>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Payroll);
    fixture.detectChanges();
    // The links to the pay records (BC35, ADR 0118); all off here.
    http.expectOne('/api/v1/company-choices').flush({});
    http.expectOne('/api/v1/payroll/mappings').flush({ mappings: [REFERENCE_MAPPING] });
    await settle(fixture);
    http.expectOne((req) => req.url.startsWith('/api/v1/payroll/week')).flush(REFERENCE_WEEK);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    // The mark for weeks given to payroll asks once the week can be downloaded (ADR 0199).
    http.match((req) => req.url.startsWith('/api/v1/payroll/given'));
    http.verify();
    fixture.destroy();
  });

  const input = (id: string): HTMLInputElement => {
    const found = root.querySelector<HTMLInputElement>(`#${id}`);
    if (found === null) throw new Error(`no #${id}`);
    return found;
  };

  const submit = async (): Promise<void> => {
    root.querySelector<HTMLFormElement>('flie-payroll-mapping form')?.requestSubmit();
    await settle(fixture);
  };

  it('lists versions and starts the next one from the latest, a week after it starts', () => {
    expect(root.textContent).toContain('Version 3 · from');
    expect(root.textContent).toContain('Other leave: not mapped');
    expect(input('payroll-code-worked').value).toBe('EX-100');
    expect(input('payroll-format').value).toBe('Example payroll CSV');
    expect(input('payroll-effective').value >= '2026-06-01').toBe(true);
    // Every code field has a visible label.
    expect(root.querySelector('label[for="payroll-code-other-leave"]')?.textContent).toContain(
      'Other leave',
    );
  });

  it('saves a new version on top of the latest and keeps the id while a save is unanswered', async () => {
    const field = input('payroll-code-other-leave');
    field.value = 'EX-700';
    field.dispatchEvent(new Event('input'));
    await submit();
    const first = http.expectOne('/api/v1/payroll/mappings');
    const body = first.request.body as Record<string, unknown>;
    expect(body).toMatchObject({
      basedOnVersion: 3,
      formatName: 'Example payroll CSV',
      codes: { worked: 'EX-100', 'other-leave': 'EX-700', 'unpaid-leave': 'EX-600' },
    });
    first.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    expect(root.querySelector('flie-payroll-mapping [role="alert"]')).not.toBeNull();

    await submit();
    const again = http.expectOne('/api/v1/payroll/mappings');
    expect((again.request.body as Record<string, unknown>)['mutationId']).toBe(body['mutationId']);
    again.flush(
      { mapping: { ...REFERENCE_MAPPING, version: 4 }, replayed: false },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    expect(root.textContent).toContain('Version 4 saved.');
    http.expectOne('/api/v1/payroll/mappings').flush({ mappings: [REFERENCE_MAPPING] });
    await settle(fixture);
    http.expectOne((req) => req.url.startsWith('/api/v1/payroll/week')).flush(REFERENCE_WEEK);
    await settle(fixture);
  });

  it('explains a version saved in the meantime and a code the server refuses', async () => {
    await submit();
    http
      .expectOne('/api/v1/payroll/mappings')
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.textContent).toContain('Someone saved another version in the meantime.');
    http.expectOne('/api/v1/payroll/mappings').flush({ mappings: [REFERENCE_MAPPING] });
    await settle(fixture);
    http.expectOne((req) => req.url.startsWith('/api/v1/payroll/week')).flush(REFERENCE_WEEK);
    await settle(fixture);

    await submit();
    http
      .expectOne('/api/v1/payroll/mappings')
      .flush(
        { status: 422, field: 'codes.worked', reason: 'characters' },
        { status: 422, statusText: 'Unprocessable Content' },
      );
    await settle(fixture);
    expect(root.textContent).toContain('A code has at most 20 letters');
  });
});
