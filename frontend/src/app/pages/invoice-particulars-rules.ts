/**
 * The particulars royal decree no. 1, art. 5, § 1 (text from 1 January 2025) lists for an invoice,
 * compared in the browser with what one invoice holds (BC38, ADR 0068 amendment of 23 December
 * 2026). Advice only: a missing one never stops the office from issuing, and a full list does not
 * say that the invoice is valid. What Flie cannot know from its records reads as "check".
 *
 * Left out: particulars for sellers or customers outside Belgium, vehicles, travel agencies,
 * second-hand goods and invoices the customer issues (2°bis, 3°bis, 4°, 7°, 9°ter, 10°bis, 10°ter).
 */
import type { InvoiceDetail } from '../api/models';
import { vatPaybackStatement } from './credit-note-statement';
import { inPlaceOfTax } from './invoice-statements';

export type ParticularStatus = 'present' | 'missing' | 'check';

export type ParticularId =
  | 'number-and-date'
  | 'number-on-issue'
  | 'seller'
  | 'seller-vat-number'
  | 'customer'
  | 'customer-vat-number'
  | 'other-date'
  | 'description'
  | 'amounts'
  | 'zero-rate'
  | 'zero-rate-wording'
  | 'earlier-documents'
  | 'earlier-documents-unknown'
  | 'other-statements';

export interface Particular {
  readonly id: ParticularId;
  /** The number in art. 5, § 1. */
  readonly article: string;
  readonly status: ParticularStatus;
}

export interface SellerDetails {
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
}

const filled = (value: string | null | undefined): boolean => (value ?? '').trim() !== '';
const present = (yes: boolean): ParticularStatus => (yes ? 'present' : 'missing');

/** In the decree's order. A draft is read with the seller details it would be issued with. */
export function invoiceParticulars(
  detail: InvoiceDetail,
  settings: SellerDetails | null,
): Particular[] {
  const { invoice, lines } = detail;
  const issued = invoice.state === 'issued';
  const seller = issued ? invoice : settings;
  const zeroRated = lines.filter((line) => line.taxRateBasisPoints === 0);
  // A credit note names the invoice it corrects; a progress claim the project's earlier ones.
  const refersBack = detail.credited !== null || detail.earlierDocuments.length > 0;
  return [
    issued
      ? { id: 'number-and-date', article: '1°', status: 'present' }
      : { id: 'number-on-issue', article: '1°', status: 'present' },
    {
      id: 'seller',
      article: '2°',
      status: present(filled(seller?.sellerName) && filled(seller?.sellerAddress)),
    },
    { id: 'seller-vat-number', article: '2°', status: present(filled(seller?.sellerVatNumber)) },
    {
      id: 'customer',
      article: '3°',
      status: present(filled(invoice.billToName) && filled(invoice.billToAddress)),
    },
    // Flie does not record whether the customer has a VAT number, so an empty one is a question.
    {
      id: 'customer-vat-number',
      article: '3°',
      status: filled(invoice.billToVatNumber) ? 'present' : 'check',
    },
    { id: 'other-date', article: '5°', status: 'check' },
    {
      id: 'description',
      article: '6°',
      status: present(lines.length > 0 && lines.every((line) => filled(line.description))),
    },
    { id: 'amounts', article: '8°, 9°', status: present(lines.length > 0) },
    ...(zeroRated.length === 0
      ? []
      : [
          zeroRated.every((line) => filled(line.taxNote) || inPlaceOfTax(line, 'nl') !== null)
            ? ({
                id: 'zero-rate-wording',
                article: '9°bis, 10°, 10°quater',
                status: 'check',
              } as const)
            : ({ id: 'zero-rate', article: '9°bis, 10°, 10°quater', status: 'missing' } as const),
        ]),
    refersBack
      ? { id: 'earlier-documents', article: '11°', status: 'present' }
      : { id: 'earlier-documents-unknown', article: '11°', status: 'check' },
    { id: 'other-statements', article: '12°', status: 'check' },
  ];
}

export type InvoiceAdvice = 'issue-by' | 'no-due-date' | 'long-term' | 'register';

/** Act of 2 August 2002, art. 4, § 1: the longest term two businesses can agree. */
const LONGEST_TERM_DAYS = 60;

/**
 * What else the office should know: until when it can issue a draft (royal decree no. 1, art. 4),
 * the payment term between businesses, and the register that a credit note with VAT belongs in
 * (royal decree no. 4, art. 4, § 1, 2° and § 2).
 */
export function invoiceAdvice(detail: InvoiceDetail): InvoiceAdvice[] {
  const { kind, state, paymentTermDays } = detail.invoice;
  if (kind === 'credit-note') return vatPaybackStatement(detail, 'nl') === null ? [] : ['register'];
  return [
    ...(state === 'draft' ? (['issue-by'] as const) : []),
    ...(paymentTermDays === null
      ? (['no-due-date'] as const)
      : paymentTermDays > LONGEST_TERM_DAYS
        ? (['long-term'] as const)
        : []),
  ];
}
