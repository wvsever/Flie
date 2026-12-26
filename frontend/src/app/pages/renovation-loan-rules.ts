/**
 * What a lender's rules say about the order of a renovation loan and the work (BC83, ADR 0148).
 * Advice only: a note never says that a loan is safe or lost, only what to ask the lender. Pure
 * functions.
 *
 * Rules version 3, read on 24 December 2026 in the texts saved in `legal-sources/`:
 *
 * - `walloon-swcs-general-credit-rules-2026-10-08`: arts. III-5 and IV-5 (no work, payment or
 *   contract yet; the text names no day) and III-9, § 3 (done within two years);
 * - `swcs-renovation-regime-news-2026-09-30`: the lender's own page, not law: no work and no deposit
 *   before the loan is signed;
 * - `walloon-swcs-specific-credit-rules-2026-10-08`: art. III-7 (documents under six months old);
 * - `walloon-flw-specific-credit-rules-2026-10-08`: arts. 3 and 22;
 * - `flemish-energy-decree-2010`: arts. 7.9.2/0/15 (age of the quotation) and 7.9.2/0/16 (invoices,
 *   last payment).
 *
 * The amending Flemish decree of 12 December 2025 was not read. No specialist checked this.
 */
export const LOAN_LENDERS = ['swcs', 'flw', 'flanders', 'other'] as const;
export type LoanLender = (typeof LOAN_LENDERS)[number];

/**
 * The SWCS rules want nothing paid to the contractor; what another lender wants is not known. The
 * texts of the Housing Fund and of Flanders do not speak of a deposit, so it is not asked there.
 */
export const asksDeposit = (lender: LoanLender | ''): boolean =>
  lender === 'swcs' || lender === 'other';

export interface RenovationLoan {
  readonly lender: LoanLender;
  readonly appliedOn: string | null;
  readonly approvedOn: string | null;
  readonly signedOn: string | null;
  /** A deposit received without an invoice. */
  readonly depositOn: string | null;
  readonly version: number;
}
export interface LoanFacts {
  /** The days a version was sent to the customer, oldest first. */
  readonly sentOn: readonly string[];
  readonly acceptedOn: string | null;
  readonly signedOn: string | null;
  readonly invoicedOn: string | null;
  readonly plannedOn: string | null;
}
/** `GET /quotations/{id}/renovation-loan`. */
export interface RenovationLoanPage {
  readonly enabled: boolean;
  readonly recorded: boolean;
  readonly loan?: RenovationLoan | null;
  readonly facts?: LoanFacts;
}

/** What happened to the job, in the order a note names it. */
export type LoanEvent = 'accepted' | 'signed' | 'paid' | 'invoiced' | 'planned';
export interface EventDay {
  readonly event: LoanEvent;
  readonly day: string;
}
export type LoanNote =
  /** These came before the application, or no application is recorded. */
  | { readonly id: 'before-application'; readonly events: readonly EventDay[] }
  /** Work is planned before the Walloon Housing Fund approved the project. */
  | { readonly id: 'before-approval'; readonly events: readonly EventDay[] }
  /** SWCS: a deposit or work before the loan is signed, or while no signature is recorded. */
  | { readonly id: 'before-signature'; readonly events: readonly EventDay[] }
  /** Nothing went wrong yet: ask the customer to apply first. */
  | { readonly id: 'apply-first' }
  /** The Flemish loan rests on quotations of at most six months (twelve for co-owners). */
  | { readonly id: 'quotation-old'; readonly sentOn: string; readonly months: 6 | 12 }
  | { readonly id: 'done-by'; readonly day: string };

/** What each lender's text counts as too early. Flanders only names the invoice. */
const EVENTS: Readonly<Record<LoanLender, readonly LoanEvent[]>> = {
  swcs: ['accepted', 'signed', 'paid', 'invoiced', 'planned'],
  flw: ['accepted', 'signed', 'invoiced', 'planned'],
  flanders: ['invoiced'],
  other: ['accepted', 'signed', 'paid', 'invoiced', 'planned'],
};
/** SWCS, art. III-9, § 3, and Housing Fund, art. 3: from the loan's signature. */
const DONE_WITHIN_MONTHS = 24;

/** The same day so many months later, or the month's last day when it has no such day. */
export function monthsLater(day: string, months: number): string {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 + months, Math.min(date, last)))
    .toISOString()
    .slice(0, 10);
}

export function loanNotes(
  loan: Pick<RenovationLoan, 'lender' | 'appliedOn' | 'approvedOn' | 'signedOn' | 'depositOn'>,
  facts: LoanFacts,
): LoanNote[] {
  const { lender, appliedOn, approvedOn } = loan;
  const days: Readonly<Record<LoanEvent, string | null>> = {
    accepted: facts.acceptedOn,
    signed: facts.signedOn,
    paid: loan.depositOn,
    invoiced: facts.invoicedOn,
    planned: facts.plannedOn,
  };
  const before = (events: readonly LoanEvent[], limit: string | null): EventDay[] =>
    events.flatMap((event) => {
      const day = days[event];
      return day !== null && (limit === null || day < limit) ? [{ event, day }] : [];
    });
  const notes: LoanNote[] = [];
  const early = before(EVENTS[lender], appliedOn);
  if (early.length > 0) notes.push({ id: 'before-application', events: early });
  else if (appliedOn === null) notes.push({ id: 'apply-first' });
  if (lender === 'swcs') {
    // What came before the application was named above.
    const unsigned = before(['paid', 'invoiced', 'planned'], loan.signedOn).filter(
      ({ event }) => !early.some((named) => named.event === event),
    );
    if (unsigned.length > 0) notes.push({ id: 'before-signature', events: unsigned });
  }
  if (lender === 'flw') {
    // What came before the application was named above.
    const unapproved = before(['planned'], approvedOn).filter(
      ({ day }) => appliedOn !== null && day >= appliedOn,
    );
    if (unapproved.length > 0) notes.push({ id: 'before-approval', events: unapproved });
  }
  if (lender === 'flanders' && appliedOn !== null) {
    // The customer shows the latest version sent by then.
    const sentOn = facts.sentOn.filter((day) => day <= appliedOn).at(-1);
    if (sentOn !== undefined && monthsLater(sentOn, 6) < appliedOn)
      notes.push({
        id: 'quotation-old',
        sentOn,
        months: monthsLater(sentOn, 12) < appliedOn ? 12 : 6,
      });
  }
  if ((lender === 'swcs' || lender === 'flw') && loan.signedOn !== null)
    notes.push({ id: 'done-by', day: monthsLater(loan.signedOn, DONE_WITHIN_MONTHS) });
  return notes;
}
