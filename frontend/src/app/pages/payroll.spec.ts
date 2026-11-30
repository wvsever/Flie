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
    http.verify();
    fixture.destroy();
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

  it('refuses the download and names a used kind that has no code', async () => {
    await render({
      ...REFERENCE_WEEK,
      mapping: EARLIER,
    });
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'These kinds of hours have no code in mapping version 2: Training (4:00).',
    );
    expect(root.textContent).toContain('Totals that differ from the approved figures: 1.');
    expect(root.textContent).toContain('-4:00');
    expect(download()?.disabled).toBe(true);
  });

  it('says when no mapping is in force, and builds an earlier file with a chosen version', async () => {
    await render({ ...REFERENCE_WEEK, mapping: null });
    expect(root.textContent).toContain('No payroll mapping is in force for this week.');
    expect(download()?.disabled).toBe(true);

    const select = root.querySelector<HTMLSelectElement>('#payroll-version');
    if (select === null) throw new Error('no version select');
    select.value = '2';
    select.dispatchEvent(new Event('change'));
    const request = http.expectOne((req) => req.url.endsWith('&version=2'));
    request.flush({ ...REFERENCE_WEEK, mapping: EARLIER });
    await settle(fixture);
    expect(root.textContent).toContain('Mapping version 2');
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
    http.expectOne('/api/v1/payroll/mappings').flush({ mappings: [REFERENCE_MAPPING] });
    await settle(fixture);
    http.expectOne((req) => req.url.startsWith('/api/v1/payroll/week')).flush(REFERENCE_WEEK);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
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
