/**
 * Payments to counterparties recorded by hand (BC3, ADR 0053 amendment), arranged in the browser:
 * the entry that counts per payment, what the linked withholding check says about the payment day
 * and the CSV of one company's payments. Nothing here clears a payment or computes an amount.
 */
import { plainEuro } from '../shared/expense-receipts';
import type { WithheldAmounts } from '../shared/payment-draft';
import { csvField } from '../shared/trip-csv';
import { paymentAdvice, type AdviceKind } from './payment-advice-rules';
import type { CheckOutcome } from './withholding-check-rules';

export interface PaymentEntry {
  readonly id: string;
  readonly paymentId: string;
  readonly revision: number;
  readonly companyNumber: string;
  readonly paidOn: string;
  readonly amountCents: number;
  readonly invoiceReference: string | null;
  /** Null when nothing was recorded about withholding (BC34). */
  readonly withheld: WithheldAmounts | null;
  readonly check: {
    readonly id: string;
    readonly checkedAt: string;
    readonly outcome: CheckOutcome;
    readonly evidenceReference: string | null;
  } | null;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
}

export interface PaymentListing {
  readonly companies: readonly {
    readonly companyNumber: string;
    readonly name: string | null;
    readonly payments: number;
  }[];
  readonly entries: readonly PaymentEntry[];
  readonly truncated: boolean;
  readonly years: number;
}

export interface Payment {
  /** The highest revision: the one that counts. */
  readonly current: PaymentEntry;
  /** Earlier revisions, newest first. */
  readonly earlier: readonly PaymentEntry[];
}

/** One item per payment, latest payment day first. */
export function payments(entries: readonly PaymentEntry[]): Payment[] {
  const byPayment = new Map<string, PaymentEntry[]>();
  for (const entry of entries)
    byPayment.set(entry.paymentId, [...(byPayment.get(entry.paymentId) ?? []), entry]);
  return [...byPayment.values()]
    .flatMap((revisions): Payment[] => {
      const [current, ...earlier] = revisions.sort((a, b) => b.revision - a.revision);
      return current === undefined ? [] : [{ current, earlier }];
    })
    .sort(
      (a, b) =>
        b.current.paidOn.localeCompare(a.current.paidOn) ||
        b.current.recordedAt.localeCompare(a.current.recordedAt),
    );
}

/** What the check linked to a payment says about its day, by the rules of Before a payment. */
export function checkFindings(
  entry: PaymentEntry,
  staleAfterDays: number,
  timeZone: string,
): readonly { readonly kind: AdviceKind; readonly warning: boolean }[] {
  const checks =
    entry.check === null
      ? []
      : [
          {
            ...entry.check,
            companyNumber: entry.companyNumber,
            counterpartyName: null,
            projectId: null,
            checkedBy: '',
            checkedByName: '',
            recordedAt: entry.check.checkedAt,
          },
        ];
  return paymentAdvice(checks, entry.companyNumber, entry.paidOn, staleAfterDays, timeZone).lines;
}

/** The last day the nightly cleanup keeps a payment: 31 December, `years` years later. */
export function paymentKeptUntil(payment: Payment, years: number): string {
  const last = [payment.current, ...payment.earlier].reduce(
    (day, entry) => (entry.paidOn > day ? entry.paidOn : day),
    '',
  );
  return `${String(Number(last.slice(0, 4)) + years)}-12-31`;
}

export const PAYMENT_CSV_COLUMNS = [
  'companyNumber',
  'companyName',
  'paidOn',
  'amountEur',
  'invoiceReference',
  'status',
  'revision',
  'recordedAt',
  'checkOutcome',
  'checkedAt',
  'checkEvidence',
  'paymentId',
  'entryId',
  'withheldRszEur',
  'withheldTaxEur',
  'withheldRsvzEur',
] as const;

/**
 * Every entry of one company, corrected ones too, marked `current`, `not-made` or `corrected`.
 * Stable English column names. The members who recorded them are left out: the file may answer
 * the paid person's own request for their data.
 */
export function paymentsCsv(entries: readonly PaymentEntry[], companyName: string | null): string {
  const lines = [PAYMENT_CSV_COLUMNS.map(csvField).join(',')];
  for (const { current, earlier } of payments(entries))
    for (const entry of [current, ...earlier])
      lines.push(
        [
          entry.companyNumber,
          companyName ?? '',
          entry.paidOn,
          plainEuro(entry.amountCents),
          entry.invoiceReference ?? '',
          entry !== current ? 'corrected' : entry.amountCents === 0 ? 'not-made' : 'current',
          entry.revision,
          entry.recordedAt,
          entry.check?.outcome ?? '',
          entry.check?.checkedAt ?? '',
          entry.check?.evidenceReference ?? '',
          entry.paymentId,
          entry.id,
          ...(entry.withheld === null
            ? ['', '', '']
            : [entry.withheld.rszCents, entry.withheld.taxCents, entry.withheld.rsvzCents].map(
                plainEuro,
              )),
        ]
          .map(csvField)
          .join(','),
      );
  return `${lines.join('\r\n')}\r\n`;
}
