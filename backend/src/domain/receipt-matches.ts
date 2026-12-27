/**
 * Which receipts of workers look like a supplier's invoice (BC14 and BC70, ADR 0135): somebody may
 * have paid it on site, and the invoice comes to the office as well. A note only: nothing is linked,
 * settled or refused by it. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';

export interface ComparedReceipt {
  readonly id: string;
  readonly spentOn: LocalDate;
  readonly amountCents: number;
  readonly supplierName: string | null;
  readonly invoiceNumber: string | null;
  readonly repaidOn: LocalDate | null;
}
export interface ComparedInvoice {
  readonly id: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
  /** With VAT. */
  readonly totalCents: number;
}
export interface ReceiptMatch {
  readonly invoiceId: string;
  readonly receiptId: string;
  readonly spentOn: LocalDate;
  readonly amountCents: number;
  readonly repaidOn: LocalDate | null;
}

/** Letters and digits only, because a number or name is typed by hand. */
const plain = (text: string | null): string =>
  (text ?? '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');

/**
 * The same amount with the same number or the same day; or the same number and supplier, when the
 * amount was typed differently. An amount alone, or a number alone, says too little.
 */
export function receiptMatches(
  invoices: readonly ComparedInvoice[],
  receipts: readonly ComparedReceipt[],
): ReceiptMatch[] {
  const compared = receipts.map((receipt) => ({
    receipt,
    number: plain(receipt.invoiceNumber),
    supplier: plain(receipt.supplierName),
  }));
  return invoices.flatMap((invoice) => {
    const number = plain(invoice.number);
    const supplier = plain(invoice.supplierName);
    return compared
      .filter((one) => {
        const sameNumber = number !== '' && one.number === number;
        return one.receipt.amountCents === invoice.totalCents
          ? sameNumber || one.receipt.spentOn === invoice.issuedOn
          : sameNumber && supplier !== '' && one.supplier === supplier;
      })
      .map(({ receipt }) => ({
        invoiceId: invoice.id,
        receiptId: receipt.id,
        spentOn: receipt.spentOn,
        amountCents: receipt.amountCents,
        repaidOn: receipt.repaidOn,
      }));
  });
}
