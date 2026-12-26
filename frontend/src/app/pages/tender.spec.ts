import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { QuotationLine } from '../shared/quotations';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { TenderCard } from './tender';
import { TenderReminder } from './tender-reminder';
import type { Tender } from './tender-rules';

// BC58, ADR 0126: the public tender of a quotation; synthetic data.
const PATH = '/api/v1/quotations/q1/tender';
const TENDER: Tender = {
  quotationId: 'q1',
  authority: 'Example Town (synthetic)',
  reference: 'SYNTH-2027-1',
  procedure: 'open',
  specialSectors: 'no',
  closesOn: '2027-03-10',
  estimateCents: 22_000_000,
  bindingDays: 90,
  priceCheck: 'unknown',
  priceQuestionOn: '2027-04-21',
  priceAnswerDays: 12,
  priceAnsweredOn: null,
  refusedOn: null,
  awardCents: null,
  reasonsAskedOn: null,
  reasonsSentOn: null,
  version: 3,
};
const line = (id: string, description: string, unitCostCents: number | null): QuotationLine => ({
  id,
  revisionId: 'r1',
  position: 1,
  sourceLineId: null,
  kind: 'labour',
  prevention: false,
  premium: null,
  description,
  quantityThousandths: 10_000,
  unit: 'hour',
  unitPriceCents: 5_000,
  unitCostCents,
  taxCodeId: 't1',
  taxLabel: 'Rate',
  taxRateBasisPoints: 2100,
  netCents: 50_000,
});

describe('TenderCard (BC58)', () => {
  let fixture: ComponentFixture<TenderCard>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const button = (label: string): void => {
    const found = [...root().querySelectorAll('button')].find(
      (each) => each.textContent.trim() === label,
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    found.click();
  };
  const type = (name: string, value: string): void => {
    const field = root().querySelector<HTMLInputElement>(`#tender-${name}`);
    if (field === null) throw new Error(name);
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const submit = async (): Promise<void> => {
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    await settle(fixture);
  };
  const open = async (tender: Tender | null): Promise<void> => {
    http.expectNone(PATH);
    const details = root().querySelector('details');
    if (details === null) throw new Error('no details');
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    http.expectOne(PATH).flush({ tender });
    http.expectOne('/api/v1/company-recognitions').flush({
      recognitions: [
        { id: 'r', category: 'D', recognitionClass: 2, provisional: false, validUntil: null },
        {
          id: 's',
          category: 'E',
          recognitionClass: 1,
          provisional: true,
          validUntil: '2027-03-09',
        },
      ],
    });
    await settle(fixture);
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TenderCard);
    fixture.componentRef.setInput('quotationId', 'q1');
    fixture.componentRef.setInput('subject', 'School (synthetic)');
    fixture.componentRef.setInput('lines', [line('a', 'Tiler', 3_000), line('b', 'Crane', null)]);
    fixture.detectChanges();
    await settle(fixture);
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('marks a quotation as a tender with the usual periods', async () => {
    await open(null);
    expect(root().querySelector('#tender-awardCents')).toBeNull();
    type('authority', 'Example Town (synthetic)');
    type('estimateCents', 'much');
    await submit();
    expect(text('[role="alert"]')).toContain('Check the amounts');
    type('estimateCents', '220000');
    type('procedure', 'open');
    type('closesOn', '2027-03-10');
    await submit();
    const put = http.expectOne({ method: 'PUT', url: PATH });
    expect(put.request.body).toEqual({
      version: 0,
      authority: 'Example Town (synthetic)',
      reference: null,
      procedure: 'open',
      specialSectors: 'unknown',
      closesOn: '2027-03-10',
      estimateCents: 22_000_000,
      bindingDays: 90,
      priceCheck: 'unknown',
      priceQuestionOn: null,
      priceAnswerDays: 12,
      priceAnsweredOn: null,
      refusedOn: null,
      awardCents: null,
      reasonsAskedOn: null,
      reasonsSentOn: null,
    });
    put.flush({ tender: { ...TENDER, priceQuestionOn: null, version: 1 } });
    await settle(fixture);
    expect(text('[data-date="errors"]')).toContain('28 Feb 2027');
    expect(text('[data-date="errors"]')).toContain('26 Feb 2027');
    expect(text('[data-date="bound"]')).toContain('8 Jun 2027');
  });

  it('says what to look at before submitting, on the last day to submit', async () => {
    await open(TENDER);
    // The provisional recognition ends the day before; €220,000 needs class 2.
    expect(text('[data-tender-before]')).toContain('D');
    expect(text('[data-tender-before]')).not.toMatch(/\bE\b/);
    expect(text('[data-tender-before]')).toContain('needs class 2');
    expect(text('[data-tender-before]')).toContain('no debt above €3,000');
  });

  it('names the buyers and the other decree for a tender in the special sectors', async () => {
    await open(TENDER);
    expect(root().querySelector('[data-special-sectors]')).toBeNull();
    type('specialSectors', 'yes');
    await submit();
    const put = http.expectOne({ method: 'PUT', url: PATH });
    expect(put.request.body).toMatchObject({ specialSectors: 'yes' });
    put.flush({ tender: { ...TENDER, specialSectors: 'yes', version: 4 } });
    await settle(fixture);
    expect(text('[data-special-sectors]')).toContain('only from €5,404,000');
    expect(text('[data-tender-before]')).toContain('art. 71, § 5');
    button('Price justification');
    await settle(fixture);
    expect(text('article')).toContain('royal decree of 18 June 2017, art. 44, § 2');
  });

  it('says why the reasons have no date, and to call a lawyer', async () => {
    await open({ ...TENDER, refusedOn: '2027-04-12', awardCents: 22_000_000 });
    expect(text('[data-date="reasons"]')).toContain('sends its reasons itself');
    expect(text('[role="note"]')).toContain('Call a lawyer now');
    expect(root().querySelector('[data-tender-before]')).toBeNull();
  });

  it('builds a price justification from the chosen lines, with or without cost', async () => {
    await open(TENDER);
    button('Price justification');
    await settle(fixture);
    expect(root().querySelectorAll('.tender-doc tbody tr')).toHaveLength(0);
    root().querySelector<HTMLInputElement>('fieldset input')?.click();
    await settle(fixture);
    expect(text('.tender-doc tbody')).toMatch(/Tiler.*€50\.00.*€30\.00.*€20\.00.*€500\.00/);
    expect(text('.tender-doc tbody')).not.toContain('Crane');
    expect(text('.tender-doc')).toContain('4. Public aid received');
    [...root().querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].at(-1)?.click();
    await settle(fixture);
    expect(text('.tender-doc tbody')).not.toContain('€30.00');
  });

  it('shows another administrator’s version after a refused save', async () => {
    await open(TENDER);
    type('reference', 'MINE');
    await submit();
    http
      .expectOne({ method: 'PUT', url: PATH })
      .flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne(PATH).flush({ tender: { ...TENDER, reference: 'THEIRS', version: 4 } });
    http.expectOne('/api/v1/company-recognitions').flush({ recognitions: [] });
    await settle(fixture);
    expect(root().querySelector<HTMLInputElement>('#tender-reference')?.value).toBe('THEIRS');
    expect(text('[role="alert"]')).toContain('Another administrator');
  });
});

describe('TenderReminder (BC58)', () => {
  it('lists what is due soon and stays away otherwise', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(TenderReminder);
    const root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    const today = localToday('Europe/Brussels');
    const tender = { ...TENDER, projectId: 'p1', priceQuestionOn: null };
    http.expectOne('/api/v1/tenders').flush({
      tenders: [
        { ...tender, closesOn: shiftDays(today, 3) },
        { ...tender, quotationId: 'q2', closesOn: shiftDays(today, 60) },
      ],
    });
    await settle(fixture);
    expect(root.querySelectorAll('li')).toHaveLength(1);
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/quotations/q1');
    expect(root.textContent).toContain('last day to submit');
    fixture.destroy();
  });
});
