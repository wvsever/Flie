/**
 * Workers' receipts as a bank's statement is compared with them (BC14, ADR 0178). Pure functions.
 */
import type { ExpenseReceipt } from '../api/models';
import { toRepay } from '../shared/expense-receipts';
import { namesParty, type BankInvoice, type BankPayment } from './bank-file-rules';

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

/** What one transfer to a person can be for: all their receipts, one of them, or some. */
export interface ReceiptChoice {
  readonly id: string;
  readonly name: string;
  readonly receiptIds: readonly string[];
  readonly cents: number;
  /** The day of the expense when it is one receipt, or the latest of them. */
  readonly spentOn: string;
  /** The day of each expense. */
  readonly days: readonly string[];
}

const choiceFor = (name: string, some: readonly ExpenseReceipt[]): ReceiptChoice => ({
  id: `receipts:${some.map(({ id }) => id).join(',')}`,
  name,
  receiptIds: some.map(({ id }) => id),
  cents: some.reduce((sum, { amountCents }) => sum + amountCents, 0),
  spentOn: some.at(-1)?.spentOn ?? '',
  days: some.map(({ spentOn }) => spentOn),
});

export function receiptChoices(receipts: readonly ExpenseReceipt[]): ReceiptChoice[] {
  return toRepay(receipts).flatMap(({ name, receipts: own }) =>
    own.length === 1
      ? [choiceFor(name, own)]
      : [choiceFor(name, own), ...own.map((one) => choiceFor(name, [one]))],
  );
}

/** With more open receipts than this, sums that fit by chance are too many to be of use. */
export const SOME_RECEIPTS_MAX = 16;
/** More ways than this to reach the amount tell the office nothing. */
const WAYS_MAX = 3;

/**
 * Some, not all, of a person's receipts that add up to what is left of a payment to that person:
 * two or more, none from after the payment. Empty when nothing fits or too much does.
 */
export function someReceipts(
  receipts: readonly ExpenseReceipt[],
  payment: Pick<BankPayment, 'payer' | 'day'>,
  cents: number,
): ReceiptChoice[] {
  return toRepay(receipts).flatMap(({ name, receipts: own }) => {
    if (!namesParty(payment.payer, name)) return [];
    const before = own.filter(({ spentOn }) => spentOn <= payment.day);
    if (before.length > SOME_RECEIPTS_MAX) return [];
    const ways: ExpenseReceipt[][] = [];
    const add = (from: number, left: number, chosen: readonly ExpenseReceipt[]): void => {
      if (left === 0) {
        if (chosen.length > 1 && chosen.length < own.length) ways.push([...chosen]);
        return;
      }
      before.slice(from).forEach((receipt, index) => {
        if (ways.length <= WAYS_MAX && receipt.amountCents <= left)
          add(from + index + 1, left - receipt.amountCents, [...chosen, receipt]);
      });
    };
    add(0, cents, []);
    return ways.length > WAYS_MAX ? [] : ways.map((some) => choiceFor(name, some));
  });
}

/** The receipts an id of a choice stands for; null for another id or a receipt that is gone. */
export function receiptChoiceOf(
  receipts: readonly ExpenseReceipt[],
  id: string,
): ReceiptChoice | null {
  const ids = id.startsWith('receipts:') ? id.slice('receipts:'.length).split(',') : [];
  for (const { name, receipts: own } of toRepay(receipts)) {
    const some = own.filter((receipt) => ids.includes(receipt.id));
    if (some.length > 0) return some.length === ids.length ? choiceFor(name, some) : null;
  }
  return null;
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
