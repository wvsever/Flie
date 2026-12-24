/**
 * What the office records when a private customer pays with a public renovation loan (BC83, ADR
 * 0148): the lender and up to three days. Never an income or an amount. Pure functions.
 */
import type { LocalDate } from './dates';
import { oneOf, pastDay, reading, refuse, required, type Body, type Read } from './record-fields';

export const LOAN_LENDERS = ['swcs', 'flw', 'flanders', 'other'] as const;
export type LoanLender = (typeof LOAN_LENDERS)[number];

/** Kept this many whole calendar years after the last change. */
export const RENOVATION_LOAN_YEARS = 3;

export interface RenovationLoanFields {
  readonly lender: LoanLender;
  readonly appliedOn: LocalDate | null;
  /** The lender approved the project. */
  readonly approvedOn: LocalDate | null;
  readonly signedOn: LocalDate | null;
}

export const readRenovationLoan = (body: Body, today: LocalDate): Read<RenovationLoanFields> =>
  reading(() => {
    const fields: RenovationLoanFields = {
      lender: required('lender', oneOf(body, 'lender', LOAN_LENDERS)),
      appliedOn: pastDay(body, 'appliedOn', today),
      approvedOn: pastDay(body, 'approvedOn', today),
      signedOn: pastDay(body, 'signedOn', today),
    };
    let last = '';
    for (const field of ['appliedOn', 'approvedOn', 'signedOn'] as const) {
      const day = fields[field];
      if (day === null) continue;
      if (day < last) refuse(field, 'order');
      last = day;
    }
    return fields;
  });
