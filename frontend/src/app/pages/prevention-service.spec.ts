import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import PreventionService from './prevention-service';

// BC107, ADR 0234: the page with a synthetic company of two workers.
const engaged = (startsOn: string, endsOn: string | null) => ({
  id: `e-${startsOn}`,
  employerId: 'own',
  startsOn,
  endsOn,
});
const WORKERS = [
  { id: 'w1', displayName: 'Ann (demo)', engagements: [engaged('2020-01-01', null)] },
  { id: 'w2', displayName: 'Bo (demo)', engagements: [engaged('2025-03-01', '2025-06-15')] },
];
const YEAR = {
  id: 'y1',
  version: 1,
  year: 2025,
  tariffGroup: null,
  rateCents: 12_000,
  billedCents: 24_000,
  invoiceNumber: 'SYNTH-1',
  ownAdviser: null,
  visitedOn: null,
};

async function open(records: unknown[]) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(PreventionService);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/workers').flush({ workers: WORKERS });
  http
    .expectOne('/api/v1/employers')
    .flush({ employers: [{ id: 'own', displayName: 'Own (demo)', ownCompany: true }] });
  http.expectOne('/api/v1/prevention-documents').flush({ documents: [] });
  await settle(fixture);
  http.expectOne('/api/v1/prevention-service-years').flush({ enabled: true, records });
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  return { fixture, root, http };
}

describe('PreventionService (BC107)', () => {
  it('shows the expected amount beside the bill and counts a ticked worker in full', async () => {
    const { root, fixture, http } = await open([YEAR]);
    expect(root.querySelector('[data-expected]')?.textContent).toContain('€160.00');
    expect(root.querySelector('[data-difference]')?.textContent).toContain('€80.00 more');
    const tick = root.querySelector<HTMLInputElement>('[aria-labelledby=service-count] input');
    tick?.click();
    await settle(fixture);
    expect(root.querySelector('[data-expected]')?.textContent).toContain('€240.00');
    expect(root.querySelector('[data-difference]')?.textContent).toContain('same amount');
    http.verify(); // The tick stays on the page.
  });

  it('takes the amount and the numbers from supplier invoices, and keeps what was typed', async () => {
    const { root, fixture, http } = await open([]);
    const field = (name: string) => must(root.querySelector<HTMLInputElement>(`#service-${name}`));
    field('year').value = '2025';
    field('year').dispatchEvent(new Event('input'));
    const button = (text: string) =>
      must([...root.querySelectorAll('button')].find((one) => one.textContent.includes(text)));
    button('Take the amount').click();
    const document = (id: string, kind: string, netCents: number) => ({
      id,
      kind,
      number: id,
      supplierName: 'Prevent (demo)',
      issuedOn: localToday('Europe/Brussels'),
      netCents,
    });
    http.expectOne('/api/v1/supplier-invoices').flush({
      invoices: [document('S-1', 'invoice', 30_000), document('S-2', 'credit-note', 6_000)],
    });
    await settle(fixture);
    const supplier = must(root.querySelector<HTMLSelectElement>('#service-supplier'));
    expect(supplier.value).toBe(''); // No contract names the service.
    supplier.value = 'prevent (demo)';
    supplier.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(button('Fill in').disabled).toBe(true);
    for (const one of root.querySelectorAll<HTMLInputElement>('fieldset input')) one.click();
    await settle(fixture);
    button('Fill in €240.00').click();
    await settle(fixture);
    expect(field('billedCents').value).toBe('240.00');
    expect(field('invoiceNumber').value).toBe('S-1 + S-2');
    expect(field('year').value).toBe('2025');
    http.verify(); // Nothing is sent before saving.
  });

  it('asks for the rate group instead of naming a visit day', async () => {
    const { root } = await open([YEAR]);
    expect(root.querySelector('[data-visit]')?.textContent).toContain('Which rate group');
  });

  it('claims only what stays guaranteed with an own adviser of level I or II', async () => {
    const { root } = await open([{ ...YEAR, ownAdviser: 'yes' }]);
    expect(root.querySelectorAll('[aria-labelledby=service-included] input')).toHaveLength(3);
  });

  it('says that a visit day has passed', async () => {
    const { root } = await open([
      { ...YEAR, tariffGroup: 5, ownAdviser: 'no', visitedOn: '2020-01-10' },
    ]);
    expect(root.querySelector('[data-visit]')?.textContent).toContain('a visit was due by');
  });

  it('writes a letter with what was ticked, and nothing before', async () => {
    const { root, fixture } = await open([]);
    expect(root.querySelector('flie-office-paper')).toBeNull();
    const [first] = root.querySelectorAll<HTMLInputElement>(
      '[aria-labelledby=service-included] input',
    );
    first?.click();
    await settle(fixture);
    const letter = root.querySelector('.office-paper')?.textContent ?? '';
    expect(letter).toContain('Help with the risk analysis');
    expect(letter).not.toContain('food hygiene');
    expect(root.textContent).not.toContain('we owe nothing');
  });
});
