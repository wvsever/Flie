import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import InvoiceRegisterPage, {
  missingFrom,
  registerCsv,
  type RegisterEntry,
} from './invoice-register';

// BC10, ADR 0068: the registers of issued credit notes and invoices; synthetic data.
const entry = (sequence: number, over: Partial<RegisterEntry> = {}): RegisterEntry => ({
  id: `c${String(sequence)}`,
  sequence,
  number: `C2026-000${String(sequence)}`,
  issuedOn: '2026-06-15',
  customer: 'Example Client NV (synthetic)',
  customerVatNumber: null,
  projectLabel: 'Harbour (synthetic)',
  creditsNumber: '2026-0002',
  creditsIssuedOn: '2026-06-01',
  netCents: -13_500,
  taxCents: -2_835,
  grossCents: -16_335,
  ...over,
});

describe('InvoiceRegisterPage (BC10)', () => {
  async function open() {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(InvoiceRegisterPage);
    fixture.detectChanges();
    await settle(fixture);
    const answer = async (query: RegExp, entries: RegisterEntry[], next: number | null) => {
      http.expectOne((request) => query.test(request.url)).flush({ entries, next });
      await settle(fixture);
    };
    const root = fixture.nativeElement as HTMLElement;
    return { http, fixture, root, answer };
  }

  it('reads the whole year before it shows a list, and names missing numbers', async () => {
    const { root, answer } = await open();
    await answer(/kind=credit-note&year=\d{4}&after=0$/, [entry(1), entry(2)], 2);
    expect(root.querySelector('table')).toBeNull();
    await answer(/after=2$/, [entry(4)], null);
    expect(root.querySelectorAll('tbody tr')).toHaveLength(3);
    expect(root.querySelector('tbody tr')?.textContent).toContain('2026-0002 of');
    expect(root.querySelector('[data-gaps]')?.textContent).toContain('series: 3.');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('85.05');
  });

  it('never shows one year’s list under another year', async () => {
    const { root, answer, fixture, http } = await open();
    await answer(/after=0$/, [entry(1)], null);
    const year = root.querySelector<HTMLInputElement>('#register-year');
    const kind = root.querySelector<HTMLSelectElement>('#register-kind');
    const form = root.querySelector('form');
    if (year === null || kind === null || form === null) throw new Error('no form');
    year.value = '26';
    form.dispatchEvent(new Event('submit'));
    await settle(fixture);
    http.expectNone(() => true);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Type a year');
    year.value = '2025';
    kind.value = 'invoice';
    form.dispatchEvent(new Event('submit'));
    await settle(fixture);
    expect(root.querySelector('table')).toBeNull();
    await answer(/kind=invoice&year=2025&after=0$/, [], null);
    expect(root.textContent).toContain('Nothing was issued in 2025.');
  });

  it('finds gaps in a series that starts at 1', () => {
    const at = (...places: number[]) => missingFrom(places.map((sequence) => ({ sequence })));
    expect(at(1, 2, 3)).toEqual([]);
    expect(at(2, 3, 7, 9)).toEqual(['1', '4-6', '8']);
    expect(at()).toEqual([]);
  });

  it('writes negative amounts as numbers and neutralises formulas', () => {
    const [head, row] = registerCsv([entry(1, { customer: '=1+1' })]).split('\r\n');
    expect(head).toContain('corrects_number');
    expect(row).toContain('"-135","-28.35","-163.35","EUR"');
    expect(row).not.toContain('"=1+1');
  });
});
