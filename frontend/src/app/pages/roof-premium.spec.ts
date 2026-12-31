import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import RoofPremiumForProject from './roof-premium';
import {
  dateLines,
  exclusions,
  panelShare,
  roofAmounts,
  type RoofPremium,
  type RoofPremiumPage,
} from './roof-premium-rules';
import { roofFrom } from './roof-premium-source';

// BC111, ADR 0218. A synthetic shed of 600 m² in Flanders.
const premium = (over: Partial<RoofPremium> = {}): RoofPremium => ({
  projectId: 'p1',
  version: 1,
  home: false,
  heated: false,
  before2006: true,
  rebuilt: false,
  clearedDm2: 60_000,
  underlayDm2: null,
  slatesDm2: null,
  corrugatedDm2: 60_000,
  panelCount: null,
  panelDm2: null,
  removalCents: null,
  disposalCents: null,
  quoteSignedOn: null,
  firstInvoiceOn: null,
  activationOn: null,
  serviceOn: null,
  notifiedOn: null,
  paymentAskedOn: null,
  papers: [],
  ...over,
});
const TODAY = '2027-01-10';
const notes = (over: Partial<RoofPremium>): [string, string, boolean][] =>
  dateLines(premium(over), TODAY).map(({ note, date, warn }) => [note, date, warn]);

describe('the amount and the building', () => {
  it('gives €12 per m², capped at the price of removal and disposal', () => {
    expect(roofAmounts(premium())).toEqual({ full: 720_000, cost: null, premium: 720_000 });
    const cost = { removalCents: 450_000, disposalCents: 150_000 };
    expect(roofAmounts(premium(cost))?.premium).toBe(600_000);
    expect(roofAmounts(premium({ ...cost, removalCents: 900_000 }))?.premium).toBe(720_000);
    // A covering and its underlay are one roof.
    expect(roofAmounts(premium({ underlayDm2: 60_000 }))?.full).toBe(720_000);
    expect(roofAmounts(premium({ clearedDm2: null }))).toBeNull();
  });

  it('asks panels on a tenth of the cleared roof', () => {
    const enough = (panelCount: number): boolean | undefined =>
      panelShare(premium({ panelCount, panelDm2: 100 }))?.enough;
    expect([enough(59), enough(60)]).toEqual([false, true]);
    expect(panelShare(premium({ panelCount: 60 }))).toBeNull();
  });

  it('gives nothing for a home, a heated or newer building, a rebuild or another region', () => {
    expect(exclusions(premium(), true)).toEqual([]);
    expect(exclusions(null, true)).toEqual([]);
    expect(exclusions(null, false)).toEqual(['flanders']);
    expect(
      exclusions(premium({ home: true, heated: true, before2006: false, rebuilt: true }), true),
    ).toEqual(['home', 'heated', 'before2006', 'rebuilt']);
    expect(exclusions(premium({ heated: null, before2006: null }), true)).toEqual([]);
  });
});

describe('the days', () => {
  it('accepts a first request on 31 December 2029 and not a day later', () => {
    expect(notes({})).toEqual([['activateBy', '2029-12-31', false]]);
    expect(notes({ activationOn: '2029-12-31' })).toEqual([['notifyBy', '2031-09-30', false]]);
    expect(notes({ activationOn: '2030-01-01' })[0]).toEqual(['activatedLate', '2029-12-31', true]);
  });

  it('wants the quotation from the two years before, and an invoice with the request', () => {
    const activationOn = '2027-03-01';
    const kinds = (over: Partial<RoofPremium>): string[] =>
      notes({ activationOn, ...over }).map(([note]) => note);
    expect(kinds({ quoteSignedOn: '2025-03-01', firstInvoiceOn: activationOn })).toEqual([
      'notifyBy',
    ]);
    expect(kinds({ quoteSignedOn: '2025-02-28' })).toEqual(['quoteOutside', 'notifyBy']);
    expect(kinds({ quoteSignedOn: '2027-03-02' })).toEqual(['quoteOutside', 'notifyBy']);
    expect(kinds({ firstInvoiceOn: '2025-02-28' })).toEqual(['invoiceOld', 'notifyBy']);
    expect(kinds({ notifiedOn: '2027-02-28' })).toEqual(['notifiedEarly', 'askBy']);
    expect(kinds({ firstInvoiceOn: '2027-03-02' })).toEqual(['invoiceMissing', 'notifyBy']);
  });

  it('warns when the panels ran before the first invoice for the removal', () => {
    const early = (serviceOn: string): boolean =>
      notes({ firstInvoiceOn: '2027-05-10', serviceOn }).some(([note]) => note === 'serviceEarly');
    expect([early('2027-05-09'), early('2027-05-10')]).toEqual([true, false]);
  });

  it('counts three months to report and three more to ask for the payment', () => {
    const activationOn = '2026-06-01';
    const serviceOn = '2026-09-01';
    expect(notes({ activationOn, serviceOn })).toEqual([['notifyBy', '2026-12-01', true]]);
    // Two years after the first request comes first here.
    expect(notes({ activationOn, serviceOn: '2028-05-01' })).toEqual([
      ['notifyBy', '2028-06-01', false],
    ]);
    const reported = { activationOn, serviceOn, notifiedOn: '2026-11-15' };
    expect(notes(reported)).toEqual([['askBy', '2027-02-15', false]]);
    expect(notes({ ...reported, paymentAskedOn: '2027-02-15' })).toEqual([]);
    expect(notes({ ...reported, paymentAskedOn: '2027-02-16' })).toEqual([
      ['askedLate', '2027-02-15', true],
    ]);
  });
});

describe('RoofPremiumForProject', () => {
  const URL = '/api/v1/projects/p1/roof-premium';
  async function open(over: Partial<RoofPremiumPage>) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(RoofPremiumForProject);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne(URL)
      .flush({ projectLabel: 'Shed (demo)', premium: null, inFlanders: true, ...over });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = (field: string, value: string): void => {
      const box = must(root.querySelector<HTMLInputElement>(`#field-${field}`));
      box.value = value;
      box.dispatchEvent(new Event('input'));
    };
    const submit = (): boolean | undefined =>
      root.querySelector('form')?.dispatchEvent(new Event('submit'));
    return { http, fixture, root, type, submit };
  }

  it('shows the amount and sends areas and prices as whole hundredths', async () => {
    const stored = premium({ removalCents: 450_000, papers: ['removalPrice'] });
    const { http, fixture, root, type, submit } = await open({ premium: stored });
    const advice = must(root.querySelector('[data-advice]')).textContent;
    expect(advice).toContain('7,200.00');
    expect(advice).toContain('10 of 11');
    type('disposalCents', 'about 1500');
    submit();
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Price of the disposal');
    type('disposalCents', '1500,5');
    must(root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')[1]).click();
    submit();
    const put = http.expectOne({ method: 'PUT', url: URL });
    expect({ projectId: 'p1', ...(put.request.body as object) }).toEqual({
      ...stored,
      disposalCents: 150_050,
      papers: ['removalPrice', 'disposalPrice'],
    });
  });

  it('fills in what the chosen quotation lines and invoice say, and saves nothing itself', async () => {
    const { http, fixture, root } = await open({ premium: premium({ disposalCents: 100 }) });
    const part = must(root.querySelector('details'));
    part.open = true;
    part.dispatchEvent(new Event('toggle'));
    const line = (
      id: string,
      unit: string,
      quantityThousandths: number,
      unitPriceCents: number,
    ) => ({
      ...{ id, unit, quantityThousandths, unitPriceCents },
      ...{ description: `Line ${id}`, quotationTitle: 'Roof (demo)' },
    });
    http.expectOne('/api/v1/projects/p1/billable').flush({
      quotationLines: [
        line('a', 'square-metre', 580_000, 750),
        line('b', 'lump-sum', 1_000, 5_000),
      ],
    });
    const invoice = { projectId: 'p1', kind: 'invoice', issuedOn: '2027-01-05', number: '2027-1' };
    http.expectOne('/api/v1/invoices').flush({
      invoices: [
        invoice,
        { ...invoice, issuedOn: null },
        { ...invoice, projectId: 'p2', issuedOn: '2026-01-05' },
        { ...invoice, kind: 'credit-note', issuedOn: '2027-01-06' },
      ],
    });
    await settle(fixture);
    const pick = (field: string, value: string): void => {
      const box = must(root.querySelector<HTMLSelectElement>(`#field-${field}`));
      box.value = value;
      box.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    };
    expect(root.querySelectorAll('#field-take-invoice option')).toHaveLength(2);
    const fillIn = must(part.querySelector('button'));
    expect(fillIn.disabled).toBe(true);
    pick('take-a', 'removal');
    pick('take-invoice', '2027-01-05');
    fillIn.click();
    await settle(fixture);
    const value = (field: string) =>
      must(root.querySelector<HTMLInputElement>(`#field-${field}`)).value;
    expect(['clearedDm2', 'removalCents', 'disposalCents', 'firstInvoiceOn'].map(value)).toEqual([
      '580.00',
      '4350.00',
      '1.00',
      '2027-01-05',
    ]);
    expect(part.textContent).toContain('not saved yet');
    http.verify();
  });

  it('takes no area from two removal lines, which can lie on one roof', () => {
    const line = { unit: 'square-metre', quantityThousandths: 10_000, unitPriceCents: 100 };
    expect(
      roofFrom(
        [
          { ...line, use: 'removal' },
          { ...line, use: 'removal' },
          { ...line, use: 'disposal' },
        ],
        null,
      ),
    ).toEqual({ removalCents: 2_000, disposalCents: 1_000 });
  });

  it('gives no sheet for a heated workshop or a project outside Flanders', async () => {
    const { root } = await open({ premium: premium({ heated: true }) });
    expect(must(root.querySelector('[data-advice]')).textContent).toContain('not heated');
    expect(root.textContent).not.toContain('Print this sheet');
    TestBed.resetTestingModule();
    const outside = await open({ inFlanders: false });
    expect(outside.root.textContent).toContain('No active site of this project is in Flanders');
    expect(outside.root.querySelector('form')).toBeNull();
  });
});
