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
      const hint = root.querySelector(`#${field.getAttribute('aria-describedby') ?? ''}`);
      expect(hint?.textContent.trim().length).toBeGreaterThan(20);
    }
    expect(root.textContent).toContain(
      'Apart from expense receipts, nothing is deleted until you choose a period.',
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
      version: 4,
    });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'Retention settings saved.',
    );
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
    expect(described).toContain('fifteen or twenty-five years');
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
});
