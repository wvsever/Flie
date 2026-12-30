/**
 * Workers' receipts as a bank's statement is compared with them (BC14, ADR 0178). Pure functions.
 */
import type { ExpenseReceipt } from '../api/models';
import { toRepay } from '../shared/expense-receipts';
import type { BankInvoice } from './bank-file-rules';

/** `GET /expense-receipts/repayment`, as far as this page needs it. */
export interface RepayableReceipts {
  readonly complete: boolean;
  readonly receipts: readonly ExpenseReceipt[];
  /** Absent in an answer from before it. */
  readonly repaid?: readonly {
    readonly name: string;
    readonly repaidOn: string;
    readonly amountCents: number;
  }[];
}

/** What one transfer to a person can be for: all their receipts, or one of them. */
export interface ReceiptChoice {
  readonly id: string;
  readonly name: string;
  readonly receiptIds: readonly string[];
  readonly cents: number;
  /** The day of the expense when it is one receipt, or the latest of them. */
  readonly spentOn: string;
}

export function receiptChoices(receipts: readonly ExpenseReceipt[]): ReceiptChoice[] {
  return toRepay(receipts).flatMap(({ name, receipts: own }) => {
    const choice = (some: readonly ExpenseReceipt[]): ReceiptChoice => ({
      id: `receipts:${some.map(({ id }) => id).join(',')}`,
      name,
      receiptIds: some.map(({ id }) => id),
      cents: some.reduce((sum, { amountCents }) => sum + amountCents, 0),
      spentOn: some.at(-1)?.spentOn ?? '',
    });
    return own.length === 1 ? [choice(own)] : [choice(own), ...own.map((one) => choice([one]))];
  });
}

const NONE = { number: '', ownNumber: false, files: [] } as const;

export const receiptBankInvoice = (choice: ReceiptChoice, label: string): BankInvoice => ({
  ...NONE,
  id: choice.id,
  label,
  name: choice.name,
  issuedOn: choice.spentOn,
  openCents: choice.cents,
  askedCents: choice.cents,
  amounts: [choice.cents],
  entries: [],
});

/**
 * Something already recorded: under the id of a part of a bank payment, or as a day somebody
 * recorded earlier, which the list then points out.
 */
export const repaidBankInvoice = (
  label: string,
  entry: { readonly id: string; readonly amountCents: number; readonly happenedOn: string },
): BankInvoice => ({
  ...NONE,
  id: `repaid:${entry.id}`,
  label,
  name: '',
  issuedOn: entry.happenedOn,
  openCents: 0,
  askedCents: 0,
  amounts: [],
  entries: [{ ...entry, kind: 'payment' }],
});
