import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NOTHING_RECORDED } from '../testing/contract-checks';
import { settle } from '../testing/settle';
import { ContractChecksCard } from './contract-checks';
import { LiabilityInsuranceCard } from './liability-insurance';

// BC24, ADR 0087: the checks on the quotation page and the insurance form; synthetic values.
const QUOTATION = '55555555-5555-4555-8555-555555555555';
const CHECKS = `/api/v1/quotations/${QUOTATION}/contract-checks`;

let http: HttpTestingController;
let fixture: ComponentFixture<unknown>;

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  http = TestBed.inject(HttpTestingController);
});
afterEach(() => {
  http.verify();
  fixture.destroy();
});

const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
const find = (selector: string): HTMLElement => {
  const element = root().querySelector<HTMLElement>(selector);
  if (element === null) throw new Error(selector);
  return element;
};
const choose = async (id: string, value: string): Promise<void> => {
  const select = find(`#${id}`) as HTMLSelectElement;
  select.value = value;
  select.dispatchEvent(new Event('change'));
  await settle(fixture);
};
const type = async (id: string, value: string): Promise<void> => {
  const field = find(`#${id}`) as HTMLInputElement;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  await settle(fixture);
};
const submit = async (): Promise<void> => {
  find('form').dispatchEvent(new Event('submit'));
  await settle(fixture);
};

describe('ContractChecksCard (BC24)', () => {
  const open = async (): Promise<void> => {
    fixture = TestBed.createComponent(ContractChecksCard);
    fixture.componentRef.setInput('quotationId', QUOTATION);
    fixture.componentRef.setInput('priceCents', 10_000_000);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne(CHECKS).flush({ checks: NOTHING_RECORDED, insurance: null, seller: null });
    await settle(fixture);
  };
  const noted = (id: string): boolean => root().querySelector(`[data-note="${id}"]`) !== null;

  it('asks only what the answers make relevant and advises while typing', async () => {
    await open();
    expect(root().querySelector('#contract-newOrConverted')).toBeNull();
    expect(root().querySelector('#contract-depositCents')).toBeNull();
    expect(root().querySelector('input[type="date"]')).toBeNull();

    await choose('contract-offPremises', 'yes');
    await choose('contract-newOrConverted', 'no');
    expect(noted('withdrawal-applies')).toBe(true);

    await choose('contract-breyne', 'yes');
    await choose('contract-item-subsidies', 'missing');
    await type('contract-depositCents', '10000');
    expect(find('[data-note="items-missing"]').textContent).toContain('housing subsidies');
    expect(find('[data-note="deposit-high"]').textContent).toContain('€5,000.00');
    expect(find('[data-note="deposit-high"]').textContent).toContain('Breyne Act');
  });

  it('saves the whole form and refuses an amount it cannot read', async () => {
    await open();
    await choose('contract-breyne', 'yes');
    await type('contract-depositCents', 'five');
    await submit();
    expect(find('#contract-notice').textContent).toContain('two decimals');
    await type('contract-depositCents', '5000');
    await submit();
    const request = http.expectOne(CHECKS);
    expect(request.request.method).toBe('PUT');
    const body = { ...NOTHING_RECORDED, breyne: 'yes', depositCents: 500_000 };
    expect(request.request.body).toEqual(body);
    request.flush({ ...body, version: 1 });
    await settle(fixture);
    expect(find('#contract-notice').textContent).toContain('Checks saved.');
  });

  it('reads the record again when someone else saved first', async () => {
    await open();
    await choose('contract-architectRequired', 'yes');
    await submit();
    http
      .expectOne(CHECKS)
      .flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(CHECKS).flush({
      checks: { ...NOTHING_RECORDED, architectRequired: 'no', version: 3 },
      insurance: null,
      seller: null,
    });
    await settle(fixture);
    expect(find('#contract-notice').textContent).toContain('in the meantime');
    expect(noted('architect-no')).toBe(true);
  });
});

describe('LiabilityInsuranceCard (BC24)', () => {
  it('points out a doubtful number without refusing it', async () => {
    fixture = TestBed.createComponent(LiabilityInsuranceCard);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/liability-insurance').flush({ insurance: null });
    await settle(fixture);
    await type('insurance-insurerName', 'Example Insurer (synthetic)');
    await type('insurance-insurerNumber', '0123.456.749');
    expect(root().querySelector('[data-insurance-number]')).toBeNull();
    await type('insurance-insurerNumber', 'XX 12');
    expect(root().querySelector('[data-insurance-number]')).not.toBeNull();
    await submit();
    expect(find('#insurance-notice').textContent).toContain('Fill in');
    await type('insurance-policyNumber', 'TEN-0001');
    await submit();
    const request = http.expectOne('/api/v1/liability-insurance');
    expect(request.request.body).toEqual({
      version: 0,
      insurerName: 'Example Insurer (synthetic)',
      insurerNumber: 'XX 12',
      policyNumber: 'TEN-0001',
    });
    request.flush({ ...(request.request.body as object), version: 1 });
    await settle(fixture);
    expect(find('#insurance-notice').textContent).toContain('Insurance saved.');
  });
});
