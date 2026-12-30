/**
 * Supplier invoices as a bank's statement is compared with them (BC70, ADR 0178). Pure functions.
 */
import { shiftDays } from '../shared/today';
import type { BankInvoice } from './bank-file-rules';
import { names, proposedCents, type ToPay, type UnlinkedPayment } from './supplier-to-pay-rules';

/** The invoices of the list, with what settled them and the payment files they went into. */
export function supplierBankInvoices(all: ToPay): BankInvoice[] {
  const totals = new Map<string, number>();
  for (const { fileId, amountCents } of all.filed)
    totals.set(fileId, (totals.get(fileId) ?? 0) + amountCents);
  return all.documents
    .filter(({ kind }) => kind === 'invoice')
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
