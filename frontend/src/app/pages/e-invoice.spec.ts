import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { InvoiceDetail, InvoiceLine } from '../api/models';
import { settle } from '../testing/settle';
import { EInvoice } from './e-invoice';
import {
  eInvoiceProblems,
  eInvoiceXml,
  readAddress,
  readIban,
  zeroKey,
  type EInvoiceChoices,
} from './e-invoice-rules';
import { totalsOf } from './invoice-rules';
import { readInvoiceFile } from './supplier-invoice-file';

const LINE: InvoiceLine = {
  id: 'l1',
  invoiceId: 'i1',
  position: 1,
  kind: 'fixed',
  description: 'Terrace & steps <phase 1>',
  quantityThousandths: 2500,
  unit: 'square-metre',
  unitPriceCents: 4_500,
  netCents: 11_250,
  taxCodeId: 't1',
  taxLabel: '21%',
  taxRateBasisPoints: 2100,
  taxNote: null,
  sourceKind: null,
  sourceId: null,
  sourceKey: null,
  sourceQuantity: null,
  sourceRevision: null,
  creditsLineId: null,
  releasedByLineId: null,
  creditedBy: null,
  vat: null,
};
const line = (over: Partial<InvoiceLine>): InvoiceLine => ({ ...LINE, ...over });
const DISCOUNT = line({
  id: 'l2',
  position: 2,
  kind: 'other',
  description: 'Discount',
  quantityThousandths: 1000,
  unit: 'lump-sum',
  unitPriceCents: -1_000,
  netCents: -1_000,
});
const REVERSE = line({
  id: 'l3',
  position: 3,
  description: 'Work on a building',
  unit: 'hour',
  quantityThousandths: 7_333,
  unitPriceCents: 5_050,
  netCents: 37_032,
  taxLabel: 'Reverse charge',
  taxRateBasisPoints: 0,
  taxNote: 'Btw verlegd',
});

const NONE: EInvoiceChoices = {
  buyerReference: '',
  contractReference: '',
  units: {},
  zeroReasons: {},
};

/** Synthetic company numbers that pass the check digits. */
const SELLER_NUMBER = '0999999922';
const CUSTOMER_NUMBER = '0888888895';

function issued(
  lines: readonly InvoiceLine[] = [LINE],
  invoice: Partial<InvoiceDetail['invoice']> = {},
  over: Partial<InvoiceDetail> = {},
): InvoiceDetail {
  const totals = totalsOf(lines);
  return {
    invoice: {
      id: 'i1',
      kind: 'invoice',
      projectId: 'p1',
      creditsInvoiceId: null,
      billToName: 'Example Client NV (synthetic)',
      billToAddress: '2 Client Road\n9999 Exampletown',
      billToVatNumber: `BE ${CUSTOMER_NUMBER}`,
      customerReference: 'PO-SYNTH-1',
      note: 'Thank you',
      paymentTermDays: 30,
      state: 'issued',
      number: '2026-0001',
      issuedOn: '2026-12-23',
      dueOn: '2027-01-22',
      issuedAt: '2026-12-23T08:00:00Z',
      netCents: totals.netCents,
      taxCents: totals.taxCents,
      grossCents: totals.grossCents,
      sellerName: 'Flie Demo Builders (synthetic)',
      sellerAddress: '1 Example Street, 9999 Exampletown',
      sellerVatNumber: `BE${SELLER_NUMBER}`,
      sellerBankAccount: 'BE68 5390 0754 7034',
      archiveUntil: null,
      version: 2,
      createdAt: '2026-12-23T08:00:00Z',
      updatedAt: '2026-12-23T08:00:00Z',
      ...invoice,
    },
    lines,
    project: { id: 'p1', label: 'Harbour', contractValueCents: null, previousProgressCents: 0 },
    credited: null,
    creditNotes: [],
    earlierDocuments: [],
    vatBefore: null,
    ...over,
  };
}

const credit = (): InvoiceDetail =>
  issued(
    [
      line({ kind: 'credit', quantityThousandths: -2500, netCents: -11_250 }),
      line({ ...REVERSE, kind: 'credit', quantityThousandths: -7_333, netCents: -37_032 }),
    ],
    { kind: 'credit-note', number: 'C2026-0001', dueOn: null, paymentTermDays: null },
    { credited: { invoice: issued().invoice, lines: [LINE] } },
  );
const REVERSE_CHARGE: EInvoiceChoices = {
  ...NONE,
  zeroReasons: { [zeroKey(REVERSE)]: 'reverse-charge' },
};

const fileOf = (detail: InvoiceDetail, choices: EInvoiceChoices): string | null =>
  eInvoiceXml(detail, choices, 'nl');

const texts = (xml: string, name: string): string[] =>
  [
    ...new DOMParser().parseFromString(xml, 'application/xml').getElementsByTagNameNS('*', name),
  ].map((element) => element.textContent);

describe('the structured invoice file', () => {
  it('reads back as the invoice that was issued', () => {
    const detail = issued([LINE, DISCOUNT]);
    const xml = fileOf(detail, NONE) ?? '';
    const read = readInvoiceFile(xml);
    expect(read).toEqual({
      file: expect.objectContaining({
        kind: 'invoice',
        number: '2026-0001',
        issuedOn: '2026-12-23',
        dueOn: '2027-01-22',
        supplierName: 'Flie Demo Builders (synthetic)',
        companyNumber: SELLER_NUMBER,
        netCents: 10_250,
        vatCents: 2_153,
        payableCents: null,
        customerNumber: `BE${CUSTOMER_NUMBER}`,
        missing: [],
        totalsDiffer: false,
      }) as unknown,
    });
    expect(texts(xml, 'EndpointID')).toEqual([SELLER_NUMBER, CUSTOMER_NUMBER]);
    expect(texts(xml, 'BuyerReference')).toEqual(['PO-SYNTH-1']);
    expect(xml).toContain('Terrace &amp; steps &lt;phase 1&gt;');
    expect(texts(xml, 'PayeeFinancialAccount')).toEqual(['BE68539007547034']);
    // A discount is a negative quantity at a positive price.
    expect(xml).toContain('unitCode="LS">-1<');
    expect(texts(xml, 'PriceAmount')).toEqual(['45.00', '10.00']);
  });

  it('keeps the rate and the reverse charge in separate groups, with the statement', () => {
    const xml = fileOf(issued([LINE, REVERSE]), REVERSE_CHARGE) ?? '';
    expect(texts(xml, 'TaxableAmount')).toEqual(['112.50', '370.32']);
    expect(texts(xml, 'TaxExemptionReasonCode')).toEqual(['VATEX-EU-AE']);
    expect(texts(xml, 'TaxExemptionReason')).toEqual(['Btw verlegd']);
    expect(texts(xml, 'InvoicedQuantity')).toEqual(['2.5', '7.333']);
  });

  it('puts the statement of a reduced rate in the one note', () => {
    const reduced = line({ taxRateBasisPoints: 600, taxLabel: '6%', taxNote: 'Reduced rate' });
    const xml = fileOf(issued([reduced, { ...reduced, id: 'x' }]), NONE) ?? '';
    expect(texts(xml, 'Note')).toEqual(['Thank you\nReduced rate']);
    expect(texts(xml, 'TaxExemptionReason')).toEqual([]);
  });

  it('gives a credit note positive amounts and the invoice it corrects', () => {
    const xml = fileOf(credit(), REVERSE_CHARGE) ?? '';
    expect(texts(xml, 'CreditNoteTypeCode')).toEqual(['381']);
    expect(texts(xml, 'CreditedQuantity')).toEqual(['2.5', '7.333']);
    expect(texts(xml, 'PayableAmount')).toEqual(['506.45']);
    expect(texts(xml, 'BillingReference')).toEqual(['2026-00012026-12-23']);
    expect(texts(xml, 'PaymentMeans')).toEqual([]);
    expect(texts(xml, 'DueDate')).toEqual([]);
  });

  it('tells the customer to pay back the VAT in the note of a credit note (BC10)', () => {
    expect(texts(fileOf(credit(), REVERSE_CHARGE) ?? '', 'Note')).toEqual([
      'Thank you\nBtw terug te storten aan de Staat in de mate waarin ze oorspronkelijk in aftrek werd gebracht',
    ]);
    expect(texts(fileOf(issued(), NONE) ?? '', 'Note')).toEqual(['Thank you']);
  });

  it('names the earlier progress claims', () => {
    const earlier = { id: 'e', kind: 'invoice', number: '2026-0000', issuedOn: '2026-11-30' };
    const xml = fileOf(issued([LINE], {}, { earlierDocuments: [earlier as never] }), NONE) ?? '';
    expect(texts(xml, 'BillingReference')).toEqual(['2026-00002026-11-30']);
  });

  it('carries a public contract’s reference after the earlier invoices, before the parties', () => {
    const xml = fileOf(issued(), { ...NONE, contractReference: ' PUB & 1 ' }) ?? '';
    expect(texts(xml, 'ContractDocumentReference')).toEqual(['PUB & 1']);
    expect(xml.indexOf('BuyerReference')).toBeLessThan(xml.indexOf('ContractDocumentReference'));
    expect(xml.indexOf('ContractDocumentReference')).toBeLessThan(
      xml.indexOf('AccountingSupplierParty'),
    );
    expect(fileOf(issued(), NONE)).not.toContain('ContractDocumentReference');
  });

  it('drops characters XML has no place for', () => {
    const xml = fileOf(issued([line({ description: 'A\u0000B\uffffC' })]), NONE) ?? '';
    expect(texts(xml, 'Item')[0]).toContain('ABC');
  });

  it('makes no file while anything is missing, and says what', () => {
    const bare = issued([line({ unit: 'pallet' }), REVERSE], {
      sellerAddress: '',
      sellerVatNumber: 'BE0000000000 (demo)',
      billToAddress: '',
      billToVatNumber: 'NL123456789B01',
      customerReference: null,
      dueOn: null,
    });
    expect(eInvoiceProblems(bare, null, NONE)).toEqual([
      'seller',
      'seller-number',
      'customer',
      'customer-number',
      'due-date',
      'buyer-reference',
      'unit',
      'zero-reason',
    ]);
    expect(fileOf(bare, NONE)).toBeNull();
    expect(eInvoiceProblems(issued([]), null, NONE)).toEqual(['lines']);
  });

  it('asks for the statement of an exemption, and not for amounts Flie issued otherwise', () => {
    const exempt = line({ taxRateBasisPoints: 0, taxLabel: 'Exempt', taxNote: null });
    const choices: EInvoiceChoices = { ...NONE, zeroReasons: { [zeroKey(exempt)]: 'exempt' } };
    expect(eInvoiceProblems(issued([exempt]), null, choices)).toEqual(['exempt-statement']);
    expect(eInvoiceProblems(issued([LINE], { taxCents: 2_000 }), null, NONE)).toEqual(['totals']);
  });

  it('reads a draft with the seller details it would be issued with', () => {
    const draft = issued([LINE], { state: 'draft', number: null, issuedOn: null, dueOn: null });
    expect(eInvoiceProblems(draft, null, NONE)).toEqual(['seller', 'seller-number']);
    expect(eInvoiceProblems(draft, draft.invoice, NONE)).toEqual([]);
    expect(fileOf(draft, NONE)).toBeNull();
  });

  it('splits a Belgian address and keeps any other whole', () => {
    expect(readAddress('Street 1, bus 2\nB-1000 Brussels')).toEqual({
      street: 'Street 1, bus 2',
      postalCode: '1000',
      city: 'Brussels',
    });
    expect(readAddress('Somewhere 5')).toEqual({ street: 'Somewhere 5', postalCode: '', city: '' });
    expect(readAddress('Street 1000')).toEqual({ street: 'Street 1000', postalCode: '', city: '' });
  });

  it('reads an IBAN only when its check digits are right', () => {
    expect(readIban('BE68 5390 0754 7034')).toBe('BE68539007547034');
    expect(readIban('BE69 5390 0754 7034')).toBeNull();
    expect(readIban('BE68 (demo)')).toBeNull();
    expect(readIban(null)).toBeNull();
  });
});

describe('the e-invoice card', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  /** `contract` is the project's public contract, or 'fails' when it cannot be read. */
  async function show(
    detail: InvoiceDetail,
    contract: { reference: string | null } | null | 'fails' = null,
  ): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(EInvoice);
    fixture.componentRef.setInput('detail', detail);
    fixture.componentRef.setInput('settings', detail.invoice);
    await fixture.whenStable();
    const http = TestBed.inject(HttpTestingController);
    for (const request of http.match('/api/v1/projects/p1/public-contract'))
      if (contract === 'fails')
        request.flush({}, { status: 500, statusText: 'Internal Server Error' });
      else request.flush({ contract, claims: [] });
    // No provider is configured here; `e-invoice-send.spec.ts` covers the rest.
    for (const request of http.match(`/api/v1/invoices/${detail.invoice.id}/sends`))
      request.flush({ provider: null, sends: [] });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  it('offers no file for a customer without a VAT number', async () => {
    const page = await show(issued([LINE], { billToVatNumber: null }));
    expect(page.querySelector('[data-e-invoice="no-vat-number"]')).not.toBeNull();
    expect(page.querySelector('button')).toBeNull();
  });

  it('asks what it cannot know, then lets the office download', async () => {
    const page = await show(
      issued([line({ unit: 'pallet' }), REVERSE], { customerReference: null }),
    );
    const button = page.querySelector('button');
    expect(button?.disabled).toBe(true);
    expect(page.querySelectorAll('[data-e-invoice="needs"] li')).toHaveLength(3);
    const reference = page.querySelector<HTMLInputElement>('#e-invoice-reference');
    if (reference === null) throw new Error('no reference field');
    reference.value = 'Order 7';
    reference.dispatchEvent(new Event('input'));
    for (const [id, value] of [
      ['#e-invoice-unit-0', 'piece'],
      ['#e-invoice-zero-0', 'reverse-charge'],
    ] as const) {
      const select = page.querySelector<HTMLSelectElement>(id);
      if (select === null) throw new Error(id);
      select.value = value;
      select.dispatchEvent(new Event('change'));
    }
    await TestBed.inject(ApplicationRef).whenStable();
    expect(page.querySelector('[data-e-invoice="needs"]')).toBeNull();
    expect(button?.disabled).toBe(false);
  });

  it('fills in the reference of the project’s public contract, and says when it is unknown', async () => {
    const field = (page: HTMLElement): HTMLInputElement | null =>
      page.querySelector<HTMLInputElement>('#e-invoice-contract');
    expect(field(await show(issued(), { reference: 'SYNTH-PUB-1' }))?.value).toBe('SYNTH-PUB-1');
    expect(field(await show(issued(), { reference: null }))?.value).toBe('');
    expect(field(await show(issued()))).toBeNull();
    const unread = await show(issued(), 'fails');
    expect(field(unread)).toBeNull();
    expect(unread.querySelector('[role="alert"]')?.textContent).toContain('could not check');
    expect(unread.querySelector('button')?.disabled).toBe(false);
  });

  it('says on a draft that nothing is missing, without a download', async () => {
    const page = await show(issued([LINE], { state: 'draft', number: null, dueOn: null }));
    expect(page.querySelector('[data-e-invoice="after-issue"]')).not.toBeNull();
    expect(page.querySelector('button')).toBeNull();
  });
});
