import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { SickPayRefund } from './sick-pay-refund';

// BC50, ADR 0123: worked out in the browser; nothing typed is sent or kept. Synthetic data only.
describe('SickPayRefund', () => {
  let fixture: ComponentFixture<SickPayRefund>;
  let http: HttpTestingController;
  let root: HTMLElement;

  // Only the one read of the company's choices is ever made.
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  async function render(choices: Record<string, unknown> | null): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SickPayRefund);
    fixture.detectChanges();
    const read = http.expectOne('/api/v1/company-choices');
    if (choices === null) read.error(new ProgressEvent('error'));
    else read.flush(choices);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }
  const text = (selector: string): string => root.querySelector(selector)?.textContent.trim() ?? '';
  function type(id: string, value: string): void {
    const input = root.querySelector<HTMLInputElement>(`#${id}`);
    if (input === null) throw new Error(`no ${id}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }
  function choose(kind: string): void {
    root.querySelector<HTMLInputElement>(`input[value="${kind}"]`)?.click();
    fixture.detectChanges();
  }

  it('shows the safe day, the latest reading, the days passed over and the office', async () => {
    await render({
      sickPaySize: 'below-20',
      sickPaySizeOn: '2027-01-01',
      sickPayOffice: 'Example PVD',
      sickPayOfficeUrl: 'https://office.example.invalid/',
      sickPaySender: 'company',
      changes: {},
    });
    expect(text('[data-office]')).toBe('Your compensation office: Example PVD');
    expect(root.querySelector('a[target="_blank"]')?.getAttribute('href')).toBe(
      'https://office.example.invalid/',
    );
    expect(root.querySelector('[data-safe]')).toBeNull();
    type('sick-pay-first', '2027-03-01');
    expect(text('[data-safe]')).toContain('Friday, 5 March 2027');
    expect(text('[data-latest]')).toContain('Monday, 8 March 2027');
    expect(text('[data-passed]')).toContain('Saturday, 6 March 2027, Sunday, 7 March 2027');
    expect(root.querySelector('[data-size-before]')).toBeNull();
    choose('specialist');
    expect(text('[data-safe]')).toContain('31 March 2027');
    type('sick-pay-first', '2026-12-28');
    expect(root.querySelector('[data-size-before]')).not.toBeNull();
  });

  it('writes the one-day report in the browser, without a national number', async () => {
    await render({ sickPaySize: null, changes: {} });
    expect(root.querySelector('[data-size="unknown"]')).not.toBeNull();
    type('sick-pay-first', '2027-03-03');
    choose('one-day');
    expect(text('[data-safe]')).toContain('4 March 2027');
    expect(text('[data-latest]')).toContain('5 March 2027');
    type('sick-pay-name', 'Ann Example (demo)');
    const notice = root.querySelector<HTMLTextAreaElement>('#sick-pay-text')?.value ?? '';
    expect(notice).toContain('Worker: Ann Example (demo)');
    expect(notice).toContain('National number: …');
    expect(notice).toContain('First time');
  });

  it('says the agreement does not apply with 20 or more workers', async () => {
    await render({ sickPaySize: '20-or-more', changes: {} });
    expect(text('[data-size="20-or-more"]')).toContain('does not apply');
    expect(root.querySelector('#sick-pay-first')).toBeNull();
  });

  it('still works out the dates without a connection', async () => {
    await render(null);
    type('sick-pay-first', '2027-03-04');
    expect(text('[data-safe]')).toContain('9 March 2027');
    expect(text('[data-latest]')).toContain('11 March 2027');
  });
});
