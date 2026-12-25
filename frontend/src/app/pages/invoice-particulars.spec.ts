import { TestBed } from '@angular/core/testing';
import type { InvoiceDetail, InvoiceLine } from '../api/models';
import { InvoiceParticulars } from './invoice-particulars';
import { invoiceAdvice, invoiceParticulars, type SellerDetails } from './invoice-particulars-rules';

const LINE: InvoiceLine = {
  id: 'l1',
  invoiceId: 'i1',
  position: 1,
  kind: 'fixed',
  description: 'Terrace',
  quantityThousandths: 1000,
  unit: 'lump-sum',
  unitPriceCents: 45_000,
  netCents: 45_000,
  taxCodeId: 't1',
  taxLabel: 'Normal rate',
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

const SELLER: SellerDetails = {
  sellerName: 'Flie Demo Builders',
  sellerAddress: '1 Example Street',
  sellerVatNumber: 'BE0000000000',
};

/** A draft with everything Flie can fill in, for a customer with a VAT number. */
function draft(
  invoice: Partial<InvoiceDetail['invoice']> = {},
  over: Partial<InvoiceDetail> = {},
): InvoiceDetail {
  return {
    invoice: {
      id: 'i1',
      kind: 'invoice',
      projectId: 'p1',
      creditsInvoiceId: null,
      billToName: 'Example Client (synthetic)',
      billToAddress: '2 Client Road',
      billToVatNumber: 'BE0000000001',
      customerReference: null,
      note: null,
      paymentTermDays: 30,
      state: 'draft',
      number: null,
      issuedOn: null,
      dueOn: null,
      issuedAt: null,
      netCents: null,
      taxCents: null,
      grossCents: null,
      sellerName: null,
      sellerAddress: null,
      sellerVatNumber: null,
      sellerBankAccount: null,
      archiveUntil: null,
      version: 1,
      createdAt: '2026-12-07T08:00:00Z',
      updatedAt: '2026-12-07T08:00:00Z',
      ...invoice,
    },
    lines: [LINE],
    project: {
      id: 'p1',
      label: 'Harbour Lane',
      contractValueCents: null,
      previousProgressCents: 0,
    },
    credited: null,
    creditNotes: [],
    earlierDocuments: [],
    vatBefore: null,
    ...over,
  };
}

const ids = (
  detail: InvoiceDetail,
  status: 'present' | 'missing' | 'check',
  seller: SellerDetails | null = SELLER,
): string[] =>
  invoiceParticulars(detail, seller)
    .filter((item) => item.status === status)
    .map((item) => item.id);

describe('invoiceParticulars (BC38, royal decree no. 1, art. 5, § 1)', () => {
  it('finds nothing missing on a complete draft and still leaves what Flie cannot know', () => {
    expect(ids(draft(), 'missing')).toEqual([]);
    expect(ids(draft(), 'check')).toEqual([
      'other-date',
      'earlier-documents-unknown',
      'other-statements',
    ]);
  });

  it('names what is missing, in the order of the decree', () => {
    expect(ids(draft({ billToAddress: ' ' }, { lines: [] }), 'missing', null)).toEqual([
      'seller',
      'seller-vat-number',
      'customer',
      'description',
      'amounts',
    ]);
  });

  it('asks whether the customer has a VAT number instead of calling it missing', () => {
    expect(ids(draft({ billToVatNumber: null }), 'check')).toContain('customer-vat-number');
    expect(ids(draft({ billToVatNumber: null }), 'missing')).toEqual([]);
  });

  it('misses the statement on a 0% line without one and has its words checked otherwise', () => {
    const zero = { ...LINE, taxRateBasisPoints: 0 };
    expect(ids(draft({}, { lines: [LINE, zero] }), 'missing')).toEqual(['zero-rate']);
    const stated = draft({}, { lines: [{ ...zero, taxNote: 'Btw verlegd' }] });
    expect(ids(stated, 'missing')).toEqual([]);
    expect(ids(stated, 'check')).toContain('zero-rate-wording');
  });

  it('reads an issued invoice with its own copy of the seller details', () => {
    const issued = draft({
      state: 'issued',
      number: '2026-0001',
      sellerName: 'Flie Demo Builders',
      sellerAddress: '1 Example Street',
    });
    expect(ids(issued, 'missing')).toEqual(['seller-vat-number']);
    expect(ids(issued, 'present')).toContain('number-and-date');
  });

  it('finds the reference on a progress claim after another and on a credit note', () => {
    const earlier = {
      id: 'i0',
      kind: 'invoice',
      number: '2026-0001',
      issuedOn: '2026-11-07',
    } as const;
    expect(ids(draft({}, { earlierDocuments: [earlier] }), 'present')).toContain(
      'earlier-documents',
    );
    const credited = { invoice: draft().invoice, lines: [] };
    expect(ids(draft({ kind: 'credit-note' }, { credited }), 'present')).toContain(
      'earlier-documents',
    );
  });
});

describe('invoiceAdvice', () => {
  it('names the last day to issue a draft, and the term between businesses', () => {
    expect(invoiceAdvice(draft())).toEqual(['issue-by']);
    expect(invoiceAdvice(draft({ paymentTermDays: 60 }))).toEqual(['issue-by']);
    expect(invoiceAdvice(draft({ paymentTermDays: 61 }))).toEqual(['issue-by', 'long-term']);
    expect(invoiceAdvice(draft({ paymentTermDays: null }))).toEqual(['issue-by', 'no-due-date']);
    expect(invoiceAdvice(draft({ state: 'issued' }))).toEqual([]);
  });

  it('asks for the register only on a credit note that gives VAT back', () => {
    expect(invoiceAdvice(draft({ kind: 'credit-note' }))).toEqual(['register']);
    const zero = { ...LINE, taxRateBasisPoints: 0 };
    expect(invoiceAdvice(draft({ kind: 'credit-note' }, { lines: [zero] }))).toEqual([]);
  });
});

describe('InvoiceParticulars', () => {
  function render(detail: InvoiceDetail): HTMLElement {
    const fixture = TestBed.createComponent(InvoiceParticulars);
    fixture.componentRef.setInput('detail', detail);
    fixture.componentRef.setInput('settings', SELLER);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows what is missing with its article, and a missing payment term apart', () => {
    const root = render(draft({ billToAddress: '', paymentTermDays: null }));
    expect(root.querySelector('[data-particulars-summary]')?.textContent).toContain('Missing: 1.');
    const missing = root.querySelector('[data-particulars="missing"]')?.textContent ?? '';
    expect(missing).toContain('The customer’s name and address (art. 5, § 1, 3°)');
    expect(root.textContent).toContain('There is no payment term');
  });

  it('offers the renovation statement in the decree’s words beside a 6% line', () => {
    const root = render(draft({}, { lines: [{ ...LINE, taxRateBasisPoints: 600 }] }));
    const words = root.querySelector('[data-statement="renovation"]')?.textContent ?? '';
    expect(words).toContain('Btw-tarief: Bij gebrek aan schriftelijke betwisting');
    expect(words).toContain('Taux de T.V.A.: En l');
  });

  it('never says that a complete invoice is valid', () => {
    const root = render(draft());
    expect(root.querySelector('[data-particulars="missing"]')).toBeNull();
    expect(root.textContent).toContain('a complete list does not mean that it is valid');
  });
});
