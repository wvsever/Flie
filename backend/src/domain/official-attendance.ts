/**
 * Official attendance registration (BE2, ADR 0017): which provider, if any, a registration
 * belongs to, and the lifecycle of one submission. Pure rules, no provider code.
 *
 * Sources are in docs/belgium.md. Internal time is separate: nothing here is derived from an
 * internal start or stop, and nothing reports success without a positive receipt.
 */
import type { LocalDate } from './dates';

/** The activity of the declared works. Only what the resolver models; anything else is `other`. */
export type OfficialActivity =
  'construction' | 'ready-mixed-concrete' | 'cleaning' | 'meat' | 'other';

export type OfficialProviderId = 'ciaw' | 'ciao';

/** What the provider registers for that activity. */
export type RegistrationModel =
  /** CIAW: one presence per person, declaration and day, made before the person enters the site. */
  | 'daily-presence'
  /**
   * CIaO construction: IN on each arrival and OUT on each departure (Welfare Act art. 31ter, § 2,
   * 6°, as amended by the Programme Act of 30 May 2026, art. 124). A break taken on the site is not
   * registered; a break that leaves the site is a departure and a new arrival.
   */
  | 'arrival-departure'
  /** CIaO cleaning: start, end and rest breaks. */
  | 'start-end-breaks';

/**
 * Works at or above this total, excluding VAT, are covered (construction and concrete): Welfare
 * Act of 4 August 1996, art. 31bis, § 2 ("gelijk aan of hoger is dan 500.000 euro", amount set by
 * the royal decree of 15 February 2016, art. 1, from 1 March 2016).
 */
export const CONSTRUCTION_THRESHOLD_EUR = 500_000;
/**
 * Cleaning is covered only where the work needs a declaration under art. 30bis, § 7, of the Act
 * of 27 June 1969 (Programme Act of 26 December 2022, art. 22, 2°), so it follows the exemptions
 * of the royal decree of 27 December 2007, art. 31: below €30,000 without a subcontractor, below
 * €5,000 with one single subcontractor, none with two or more. Art. 49 of the 2022 Act, which
 * would remove them for cleaning, enters into force on a date the King sets (art. 52); no saved
 * text sets it (Act of 27 June 1969 as updated to 2 July 2026: "Inwerkingtreding : onbepaald").
 */
export const CLEANING_THRESHOLD_EUR = { none: 30_000, one: 5_000 } as const;
/**
 * The cleaning chapter of the Programme Act of 26 December 2022 entered into force on this day:
 * art. 48 says "op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024", no decree set
 * an earlier date, and the Social Penal Code's notes under arts. 137/3 and 137/4 give
 * "Inwerkingtreding : 01-01-2024" (D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2).
 */
export const CLEANING_CHAPTER_IN_FORCE: LocalDate = '2024-01-01';
/**
 * CIaO has applied to covered cleaning since this day: the royal decree of 15 May 2024, which sets
 * the registration's means, data and timing under arts. 24, 25, 31 and 37 of the 2022 Act, is in
 * force from 1 September 2024 (art. 13). Between the chapter's start and this day the duty had no
 * means in law; what that meant is not settled by the saved texts, so those days go to a person.
 */
export const CIAO_CLEANING_SINCE: LocalDate = '2024-09-01';
/**
 * CIaO refuses a registration whose time is more than this old when it arrives, as the CIaO
 * contract release 1.7 reads (ADR 0018); that contract is not among the saved legal texts.
 */
export const CIAO_MAX_AGE_MS = 10 * 60_000;

export interface ApplicabilityInput {
  readonly activity: OfficialActivity | null;
  /** The 13-character declaration-of-works reference, when known. */
  readonly declarationReference: string | null;
  readonly amountExclVatEur: number | null;
  /** Cleaning only: 0 without subcontractor, 1 with one, 2 or more. */
  readonly subcontractingLevels: number | null;
  /** The working day in Europe/Brussels. */
  readonly date: LocalDate;
  /**
   * The CIaO start for construction and concrete, configured per installation. In law the
   * registration at each arrival and departure applies from 1 January 2027 (Programme Act of
   * 30 May 2026, arts. 129 and 131; royal decree of 16 September 2026, art. 8); 1 April 2027 is
   * only the date RSZ announces for its CIaO service, found in no legal text. What RSZ expects
   * between the two is open, so the company chooses the date and it is never hard-coded.
   */
  readonly ciaoStartDate: LocalDate | null;
}

export type Applicability =
  | { readonly kind: 'none'; readonly reason: NoneReason }
  | { readonly kind: 'review'; readonly reason: ReviewReason }
  | {
      readonly kind: 'provider';
      readonly provider: OfficialProviderId;
      readonly model: RegistrationModel;
    };

export type NoneReason = 'activity-not-covered' | 'below-threshold' | 'before-cleaning-start';
/** Applicability that cannot be settled from the data: a person decides, never a guess. */
export type ReviewReason =
  | 'activity-unknown'
  | 'activity-not-modelled'
  | 'declaration-unknown'
  | 'start-date-unknown'
  | 'concrete-before-ciao-start'
  /** Cleaning from 1 January to 31 August 2024: the chapter in force, its decree not yet. */
  | 'cleaning-before-decree';

const DECLARATION_REFERENCE = /^[A-HJ-NP-Z0-9]{13}$/;

function declarationKnown(input: ApplicabilityInput): boolean {
  return (
    input.declarationReference !== null &&
    DECLARATION_REFERENCE.test(input.declarationReference) &&
    input.amountExclVatEur !== null &&
    Number.isFinite(input.amountExclVatEur) &&
    input.amountExclVatEur >= 0
  );
}

/** Which provider a registration on this day belongs to, if any. */
export function resolveProvider(input: ApplicabilityInput): Applicability {
  const { activity } = input;
  if (activity === null) return { kind: 'review', reason: 'activity-unknown' };
  if (activity === 'other') return { kind: 'none', reason: 'activity-not-covered' };
  // CIAW still covers the meat sector, which Flie does not model.
  if (activity === 'meat') return { kind: 'review', reason: 'activity-not-modelled' };

  if (activity === 'cleaning') {
    if (input.date < CLEANING_CHAPTER_IN_FORCE)
      return { kind: 'none', reason: 'before-cleaning-start' };
    if (input.date < CIAO_CLEANING_SINCE)
      return { kind: 'review', reason: 'cleaning-before-decree' };
    if (!declarationKnown(input) || input.subcontractingLevels === null)
      return { kind: 'review', reason: 'declaration-unknown' };
    const levels = input.subcontractingLevels;
    const threshold =
      levels <= 0 ? CLEANING_THRESHOLD_EUR.none : levels === 1 ? CLEANING_THRESHOLD_EUR.one : 0;
    return (input.amountExclVatEur ?? 0) >= threshold
      ? { kind: 'provider', provider: 'ciao', model: 'start-end-breaks' }
      : { kind: 'none', reason: 'below-threshold' };
  }

  // Works in immovable property (construction) and ready-mixed concrete deliveries. CIAW and
  // CIaO share the threshold, so a known amount below it settles the day without a start date.
  if (!declarationKnown(input)) return { kind: 'review', reason: 'declaration-unknown' };
  if ((input.amountExclVatEur ?? 0) < CONSTRUCTION_THRESHOLD_EUR)
    return { kind: 'none', reason: 'below-threshold' };
  if (input.ciaoStartDate === null) return { kind: 'review', reason: 'start-date-unknown' };
  if (input.date >= input.ciaoStartDate)
    return { kind: 'provider', provider: 'ciao', model: 'arrival-departure' };
  // The saved texts have counted a place where ready-mixed concrete is delivered as a site since
  // 1 April 2019 (Welfare Act art. 31bis, § 2, read with art. 30bis, § 1, 1°, a), of the Act of
  // 27 June 1969 as amended by the Act of 21 December 2018, art. 45); the 2026 Programme Act and
  // the royal decree of 16 September 2026 say nothing new on concrete. Whether a deliverer is a
  // contractor that must register in CIAW (Welfare Act art. 3, § 1, 11°) is not said, so before
  // the CIaO start a person decides (Fable review, 7 December 2026).
  if (activity === 'ready-mixed-concrete')
    return { kind: 'review', reason: 'concrete-before-ciao-start' };
  return { kind: 'provider', provider: 'ciaw', model: 'daily-presence' };
}

/** What a submission registers. */
export type OfficialAction = 'in' | 'out' | 'presence';

export function actionsFor(model: RegistrationModel): readonly OfficialAction[] {
  return model === 'daily-presence' ? ['presence'] : ['in', 'out'];
}

/**
 * Timing rules that keep an official registration real: CIaO takes only a registration made
 * now (at most 10 minutes old, never in the future), so an offline tap is never sent later;
 * CIAW takes today only: the Royal Decree of 16 September 2026 (arts. 2, 5 and 6) removes
 * anticipatory registration from 1 January 2027, and Flie applies the 2027 rules now.
 */
export function timingProblem(
  provider: OfficialProviderId,
  occurredAt: string,
  registrationDate: LocalDate,
  now: string,
  today: LocalDate,
): 'too-old' | 'in-the-future' | 'date-not-allowed' | null {
  if (provider === 'ciao') {
    const age = Date.parse(now) - Date.parse(occurredAt);
    if (age < 0) return 'in-the-future';
    if (age > CIAO_MAX_AGE_MS) return 'too-old';
    return null;
  }
  return registrationDate === today ? null : 'date-not-allowed';
}

/**
 * A submission's lifecycle. It is stored as `prepared` before anything is sent, sent only by
 * whoever holds the dispatch lease, and `received` only with the provider's positive receipt.
 * A send whose outcome is not known is never repeated automatically: only a documented status
 * lookup, or a person, settles it.
 */
export type SubmissionState =
  'prepared' | 'dispatching' | 'received' | 'rejected' | 'outcome-unknown';

export type SubmissionEvent =
  | { readonly kind: 'lease'; readonly until: string; readonly now: string }
  | { readonly kind: 'receipt'; readonly reference: string }
  | { readonly kind: 'rejection' }
  | { readonly kind: 'unknown' }
  | { readonly kind: 'lease-expired'; readonly now: string };

const NEXT: Readonly<Record<SubmissionEvent['kind'], readonly SubmissionState[]>> = {
  lease: ['prepared'],
  receipt: ['dispatching', 'outcome-unknown'],
  rejection: ['dispatching', 'outcome-unknown'],
  unknown: ['dispatching'],
  'lease-expired': ['dispatching'],
};

/** The state after an event, or null when the event is not allowed in this state. */
export function nextState(
  state: SubmissionState,
  event: SubmissionEvent,
  leaseUntil: string | null,
): SubmissionState | null {
  if (!NEXT[event.kind].includes(state)) return null;
  switch (event.kind) {
    case 'lease':
      return 'dispatching';
    case 'receipt':
      // Without a reference it is not a positive receipt.
      return event.reference.trim() === '' ? null : 'received';
    case 'rejection':
      return 'rejected';
    case 'unknown':
      return 'outcome-unknown';
    case 'lease-expired':
      // A send that may have happened but never reported back: its outcome is unknown.
      return leaseUntil !== null && Date.parse(event.now) >= Date.parse(leaseUntil)
        ? 'outcome-unknown'
        : null;
  }
}

/** True for a state that will not change without a person or a status lookup. */
export function isSettled(state: SubmissionState): boolean {
  return state === 'received' || state === 'rejected';
}
