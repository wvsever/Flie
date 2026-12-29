import type { LocalDate } from '../domain/dates';
import type {
  ApplicabilityInput,
  OfficialAction,
  OfficialProviderId,
  SubmissionState,
} from '../domain/official-attendance';

/** One official registration, as Flie keeps it. Identifiers the provider needs stay out of it. */
export interface Submission {
  /** The client's mutation id: the logical submission, unique, so a replay never sends twice. */
  readonly id: string;
  readonly provider: OfficialProviderId;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly declarationReference: string;
  readonly action: OfficialAction;
  /** When the person acted (CIaO), or the start of the registered day (CIAW). */
  readonly occurredAt: string;
  readonly registrationDate: LocalDate;
  readonly state: SubmissionState;
  readonly leaseUntil: string | null;
  readonly attempts: number;
  /** The provider's own reference, present only with a positive receipt. */
  readonly receiptReference: string | null;
  /** The provider's error codes for a refusal, or a note on an unknown outcome. */
  readonly problems: readonly string[];
  readonly createdBy: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** What a provider answered to one send. Anything but a receipt or a refusal is unknown. */
export type DispatchOutcome =
  | { readonly kind: 'received'; readonly receiptReference: string }
  | { readonly kind: 'rejected'; readonly problems: readonly string[] }
  | { readonly kind: 'unknown'; readonly note: string };

/** What a documented status lookup found. */
export type LookupOutcome =
  | { readonly kind: 'found'; readonly receiptReference: string }
  | { readonly kind: 'not-found' }
  | { readonly kind: 'unavailable' };

/**
 * A country's official attendance service (BE2). Adapters live in src/integrations and are
 * enabled per installation; none is enabled by default. A port never decides applicability,
 * authority or timing: the application does that before calling it.
 */
export interface OfficialAttendanceProvider {
  readonly id: OfficialProviderId;
  /** Sends one registration. Must not throw for a provider answer; a lost answer is `unknown`. */
  register(submission: Submission): Promise<DispatchOutcome>;
  /** Looks a submission up through a documented operation, to settle an unknown outcome. */
  lookup(submission: Submission): Promise<LookupOutcome>;
}

/** Where a site's declaration of works comes from (activity, amount, reference). */
export interface DeclarationSource {
  forSite(
    worksiteId: string,
    date: LocalDate,
  ): Promise<Omit<ApplicabilityInput, 'date' | 'ciaoStartDate'> | null>;
}

export interface SubmissionStore {
  get(id: string): Promise<Submission | null>;
  /** Stores a prepared submission; false when the id exists already. */
  create(submission: Submission): Promise<boolean>;
  /**
   * Takes the dispatch lease: prepared -> dispatching, conditional on the state read, so two
   * requests cannot both send. Returns the updated submission, or null when someone else holds it.
   */
  lease(id: string, until: string, now: string): Promise<Submission | null>;
  /** Records the outcome, conditional on the state it moves from; null when that state changed. */
  settle(
    id: string,
    from: SubmissionState,
    to: SubmissionState,
    receiptReference: string | null,
    problems: readonly string[],
    now: string,
  ): Promise<Submission | null>;
  /** Submissions of a worker, newest first; to count and to show. */
  listForWorker(workerId: string, limit: number): Promise<Submission[]>;
  /** Every submission for one registration day, newest first. */
  listForDay(date: LocalDate, limit: number): Promise<Submission[]>;
  /** Every submission for one site between two registration days, oldest first. */
  listForSite(worksiteId: string, from: LocalDate, to: LocalDate): Promise<Submission[]>;
  /** Submissions not yet received or rejected, of any day, newest first. */
  listUnsettled(limit: number): Promise<Submission[]>;
}

/**
 * What a provider needs to send one registration that Flie keeps out of
 * `official_submissions`: the worker's national number, the employer's number and the place of
 * work. It comes from a restricted mapping, read only by an adapter when it sends.
 */
export interface OfficialRegistrationContext {
  /** The worker's social security identification number (11 digits). */
  readonly nationalNumber: string;
  readonly employer:
    | { readonly kind: 'enterprise'; readonly number: string }
    | { readonly kind: 'foreign-vat'; readonly number: string };
  /** Configured per site: coordinates or a Belgian address, never the worker's position. */
  readonly placeOfWork:
    | { readonly kind: 'coordinates'; readonly latitude: number; readonly longitude: number }
    | {
        readonly kind: 'address';
        readonly postCode: string;
        readonly municipalityName: string;
        readonly streetName: string;
        readonly houseNumber: string | null;
        readonly boxNumber: string | null;
      };
}

/** The restricted mapping an adapter reads; null when it lacks anything a send needs. */
export interface OfficialContextSource {
  forSubmission(submission: Submission): Promise<OfficialRegistrationContext | null>;
}
