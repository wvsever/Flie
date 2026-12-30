/**
 * Supplier invoices as a bank's statement is compared with them (BC70, ADR 0178). Pure functions.
 */
import { shiftDays } from '../shared/today';
import type { BankInvoice } from './bank-file-rules';
import {
  names,
  proposedCents,
  SETTLEMENT_REFUSALS,
  type PayableDocument,
  type ToPay,
  type UnlinkedPayment,
} from './supplier-to-pay-rules';
import { ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';

/**
 * The invoices of the list, with what settled them and the payment files they went into; or its
 * credit notes, for money that a supplier paid back.
 */
export function supplierBankInvoices(
  all: ToPay,
  wanted: PayableDocument['kind'] = 'invoice',
): BankInvoice[] {
  const totals = new Map<string, number>();
  for (const { fileId, amountCents } of all.filed)
    totals.set(fileId, (totals.get(fileId) ?? 0) + amountCents);
  return all.documents
    .filter(({ kind }) => kind === wanted)
    .map((invoice) => {
      const files = all.filed
        .filter(({ invoiceId }) => invoiceId === invoice.id)
        .map(({ fileId, amountCents, payOn }) => ({
          totalCents: totals.get(fileId) ?? amountCents,
          cents: amountCents,
          payOn,
        }));
      return {
        id: invoice.id,
        number: invoice.number,
        ownNumber: false,
        name: invoice.supplierName,
        issuedOn: invoice.issuedOn,
        openCents: invoice.openCents,
        askedCents: proposedCents(invoice),
        amounts: [invoice.openCents, proposedCents(invoice), ...files.map(({ cents }) => cents)],
        files,
        // A payment that was cancelled later settles nothing.
        entries: all.settlements
          .filter(({ invoiceId, cancelled }) => invoiceId === invoice.id && !cancelled)
          .map(({ id, creditNoteId, amountCents, on }) => ({
            id,
            kind: creditNoteId === null ? 'payment' : 'credit-note',
            amountCents,
            happenedOn: on,
          })),
      };
    });
}

/**
 * The payment recorded in Flie, with its withholding check, that this debit seems to be: the same
 * company, within a week, with enough left. Linked instead of a bare day, so it counts once.
 */
export function recordedPaymentFor(
  all: ToPay,
  part: { readonly invoiceId: string; readonly day: string; readonly amountCents: number },
): UnlinkedPayment | null {
  const invoice = all.documents.find(({ id }) => id === part.invoiceId);
  if (invoice === undefined) return null;
  const rank = (payment: UnlinkedPayment): number =>
    names(payment, invoice.number) ? 0 : payment.leftCents === part.amountCents ? 1 : 2;
  const apart = ({ paidOn }: UnlinkedPayment): number =>
    Math.abs(Date.parse(paidOn) - Date.parse(part.day));
  return (
    all.payments
      .filter(
        ({ companyNumber, paidOn, leftCents }) =>
          companyNumber === invoice.companyNumber &&
          leftCents >= part.amountCents &&
          paidOn >= shiftDays(part.day, -7) &&
          paidOn <= shiftDays(part.day, 7),
      )
      .sort((a, b) => rank(a) - rank(b) || apart(a) - apart(b))
      .at(0) ?? null
  );
}

/** What to say when the server did not store a part of a bank payment. */
export function settlementRefusal(error: unknown): MessageKey {
  const reason = error instanceof ApiError ? (error.reason ?? '') : '';
  // Somebody recorded this payment meanwhile, on another invoice or for another amount.
  if (reason === 'mutation-reused') return 'bankFile.reused';
  return SETTLEMENT_REFUSALS.has(reason) ? (`toPay.error.${reason}` as MessageKey) : 'toPay.failed';
}
