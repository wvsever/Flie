import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { RetentionSettings } from './retention-settings';

const UNSET = {
  timeRecordYears: null,
  planYears: null,
  workOrderYears: null,
  auditYears: null,
  endedRecordYears: null,
  officialSubmissionYears: null,
  mileageYears: null,
  receiptYears: 7,
  coordinatorLinkDays: 365,
  version: 0,
};

describe('RetentionSettings', () => {
  let fixture: ComponentFixture<RetentionSettings>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(policy: Record<string, number | null>): Promise<void> {
    TestBed.configureTestingModule({
      imports: [RetentionSettings],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(RetentionSettings);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/retention-policy').flush(policy);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function select(label: string): HTMLSelectElement {
    const element = [...root.querySelectorAll('label')].find(
      (candidate) => candidate.textContent.trim() === label,
    );
    const id = element?.getAttribute('for') ?? '';
    const found = root.querySelector<HTMLSelectElement>(`#${id}`);
    if (found === null) throw new Error(`no select ${label}`);
    return found;
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('shows every period unset, each with its own label and hint', async () => {
    await render(UNSET);
    for (const label of [
      'Keep time records for',
      'Keep past plans for',
      'Keep accepted work orders for',
      'Keep audit history for',
    ]) {
      const field = select(label);
      expect(field.value).toBe('');
      const hint = root.querySelector(`#${field.id}-hint`);
      expect(field.getAttribute('aria-describedby')?.split(' ')).toContain(`${field.id}-hint`);
      expect(hint?.textContent.trim().length).toBeGreaterThan(20);
    }
    expect(root.textContent).toContain(
      'Apart from expense receipts and a site coordinator’s link to a person, nothing is deleted until you choose a period.',
    );
  });

  it('saves every period with the version read, and shows what the server kept', async () => {
    await render({ ...UNSET, timeRecordYears: 7, version: 3 });
    expect(select('Keep time records for').value).toBe('7');
    const plans = select('Keep past plans for');
    plans.value = '2';
    plans.dispatchEvent(new Event('change'));
    const audit = select('Keep audit history for');
    audit.value = '5';
    audit.dispatchEvent(new Event('change'));
    const ended = select('Keep ended assignments, archived sites and former workers for');
    ended.value = '10';
    ended.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/retention-policy' });
    expect(request.request.body).toEqual({
      timeRecordYears: 7,
      planYears: 2,
      workOrderYears: null,
      auditYears: 5,
      endedRecordYears: 10,
      officialSubmissionYears: null,
      mileageYears: null,
      receiptYears: 7,
      coordinatorLinkDays: 365,
      version: 3,
    });
    request.flush({
      timeRecordYears: 7,
      planYears: 2,
      workOrderYears: null,
      auditYears: 5,
      endedRecordYears: 10,
      officialSubmissionYears: null,
      mileageYears: null,
      receiptYears: 7,
      coordinatorLinkDays: 365,
      version: 4,
    });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'Retention settings saved.',
    );
  });

  // ADR 0012 amendment of 7 December 2026.
  it('keeps a site coordinator’s link 365 days by default and saves the days chosen', async () => {
    await render({ ...UNSET, version: 1 });
    const label =
      'Unlink a site’s coordinator from a person in Flie, days after the site is archived';
    const days = select(label) as unknown as HTMLInputElement;
    expect(days.value).toBe('365');
    expect(days.min).toBe('1');
    expect(days.max).toBe('365');
    expect(root.querySelector('#coordinator-link-days-hint')?.textContent).toContain(
      'The coordinator’s company and the dates stay with the site.',
    );
    days.value = '90';
    days.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/retention-policy' });
    expect(request.request.body).toMatchObject({ coordinatorLinkDays: 90, version: 1 });
    request.flush({ ...UNSET, coordinatorLinkDays: 90, version: 2 });
    await settle(fixture);
    expect((select(label) as unknown as HTMLInputElement).value).toBe('90');
  });

  it('keeps decided receipts seven years by default, with the reference text, and saves a change', async () => {
    await render({ ...UNSET, version: 1 });
    const receipts = select('Keep decided expense receipts for');
    expect(receipts.value).toBe('7');
    // Always a period: there is no "not set" choice.
    expect([...receipts.options].map((option) => option.value)).not.toContain('');
    expect(receipts.options).toHaveLength(30);
    const described = (receipts.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map((id) => root.querySelector(`#${id}`)?.textContent ?? '')
      .join(' ');
    expect(described).toContain('kept until 31 December 2033');
    expect(described).toContain(
      'Flie keeps a working copy of a receipt. It is not your invoice archive: keep the paper or the original with your accounts as before.',
    );
    expect(described).toContain(
      'If your financial year is not the calendar year, set eight years.',
    );
    expect(described).toContain('fifteen years, or twenty-five if it is let with VAT');
    expect(described).not.toMatch(/throw|discard/i);
    receipts.value = '8';
    receipts.dispatchEvent(new Event('change'));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/retention-policy' });
    expect(request.request.body).toMatchObject({ receiptYears: 8, version: 1 });
    request.flush({ ...UNSET, receiptYears: 8, version: 2 });
    await settle(fixture);
    expect(select('Keep decided expense receipts for').value).toBe('8');
  });

  it('shows the periods read in the law under accepted work orders, and saves a shorter period', async () => {
    await render({ ...UNSET, version: 5 });
    const orders = select('Keep accepted work orders for');
    const ids = (orders.getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids).toEqual(['work-order-years-hint', 'work-order-years-reference']);
    const reference = root.querySelector('#work-order-years-reference')?.textContent ?? '';
    expect(reference).toContain('seven years, counted to the end of a year');
    expect(reference).toContain('a document of 2026 until 31 December 2033 at least');
    expect(reference).toContain('fifteen years, or twenty-five if it is let with VAT');
    expect(reference).toContain('Flie does not know which of its records are such documents.');
    expect(reference).toContain('This is a reading of the texts, not legal advice.');
    // Never a day count: the years run to the end of a calendar year.
    expect(reference).not.toMatch(/2[,.]?555/);
    // The same text is reused for receipts, not written twice.
    expect(root.querySelector('#receipt-years-reference')?.textContent).toContain(reference.trim());
    // Only the settings it concerns carry it; the others keep their own hint alone.
    expect(select('Keep time records for').getAttribute('aria-describedby')).toBe(
      'record-years-hint',
    );
    // Advice only: a period far shorter than seven years is saved as chosen.
    orders.value = '1';
    orders.dispatchEvent(new Event('change'));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/retention-policy' });
    expect(request.request.body).toMatchObject({ workOrderYears: 1, version: 5 });
    request.flush({ ...UNSET, workOrderYears: 1, version: 6 });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(select('Keep accepted work orders for').value).toBe('1');
  });
});
