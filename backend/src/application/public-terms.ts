/**
 * The term of a public works contract (BC97 and BC117, ADRs 0221 and 0222), for administrators.
 * The page shows what the royal decree says about the facts the office typed; nothing here refuses
 * work, asks for time or sends a letter.
 */
import type { LocalDate } from '../domain/dates';
import type { TimeRange } from '../domain/planning';
import { readPublicTerm, type PublicTermFields } from '../domain/public-terms';
import { holds, UUID } from '../domain/record-fields';
import type { StopKind } from '../domain/weather-stops';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface PublicTerm extends PublicTermFields {
  readonly projectId: string;
  readonly version: number;
}
/** A recorded weather stop on one of the project's sites (BC6), without anybody's name. */
export interface TermWeather {
  readonly day: LocalDate;
  readonly siteLabel: string;
  readonly kind: StopKind;
  readonly stoppedAt: string;
  readonly resumedAt: string | null;
  /** The planned hours of the crew, each range once; empty when none were planned. */
  readonly planned: readonly TimeRange[];
}
export interface PublicTermFacts {
  readonly projectLabel: string;
  /** The contract's value without VAT; null while the project has none. */
  readonly valueCents: number | null;
  readonly term: PublicTerm | null;
  /** From the start day on; empty while there is none. */
  readonly weather: readonly TermWeather[];
  /** The company's calendar: days off for the whole company or a region of the project's sites. */
  readonly daysOff: readonly { readonly from: LocalDate; readonly to: LocalDate }[];
}
/** A contract under way with a known term, for the Overview (BC97); private ones too. */
export interface RunningTerm {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly contract: 'public' | 'private';
  readonly term: SitePublicTerm['term'];
  readonly daysOff: PublicTermFacts['daysOff'];
}
/**
 * What the Overview needs to say that an authority pays late, stopped the works or ordered no start
 * (BC117, ADR 0221). No amount of a claim goes along.
 */
export interface WaitingContract {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly valueCents: number | null;
  readonly processingDays: number;
  readonly verificationDays: number | null;
  /** Null as well once the works are completed: a start is then no question any more. */
  readonly concludedOn: LocalDate | null;
  readonly term: Pick<
    PublicTermFields,
    'startLetterOn' | 'startOn' | 'largeWorks' | 'stoppages'
  > | null;
  /** Unpaid claims; none for a public undertaking, whose periods the decree does not set. */
  readonly claims: readonly {
    readonly label: string;
    readonly receivedOn: LocalDate;
    readonly recordOn: LocalDate | null;
    readonly invoiceOn: LocalDate | null;
    readonly suspendedDays: number;
    readonly paidOn: null;
    readonly slowNoticeOn: LocalDate | null;
  }[];
}
/** Extra days a customer or an authority was asked for two weeks ago or more, without an answer (BC97). */
export interface UnansweredRequest {
  readonly id: string;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly askedOn: LocalDate;
  /** The page of the project that holds the list. */
  readonly page: 'term' | 'public-term';
}
export interface PublicTermStore {
  unanswered(today: LocalDate): Promise<readonly UnansweredRequest[]>;
  /** Active projects with an unpaid claim, a stop or no start day. */
  waiting(): Promise<readonly WaitingContract[]>;
  /** Active projects with a start day and a length, whose works are not noted as completed. */
  running(): Promise<readonly RunningTerm[]>;
  /** Null when the project is not marked as a public works contract. */
  facts(projectId: string): Promise<PublicTermFacts | null>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: PublicTerm, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
}
export interface PublicTermDeps extends SiteDeps {
  readonly terms: PublicTermStore;
}

export async function getPublicTerm(
  deps: PublicTermDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<PublicTermFacts>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.terms.facts(projectId) : null;
  return facts === null ? fail({ kind: 'not-found' }) : ok(facts);
}

/** What the Overview counts the end of each running term from; the browser counts, as on the page. */
export async function listRunningTerms(
  deps: PublicTermDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly terms: readonly RunningTerm[];
    readonly waiting: readonly WaitingContract[];
    readonly unanswered: readonly UnansweredRequest[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const [terms, waiting, unanswered] = await Promise.all([
    deps.terms.running(),
    deps.terms.waiting(),
    deps.terms.unanswered(day),
  ]);
  return ok({ terms, waiting, unanswered });
}

/** Saves the facts against the version read; version 0 records them for the first time. */
export async function savePublicTerm(
  deps: PublicTermDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly term: PublicTerm }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.terms.facts(projectId) : null;
  if (facts === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPublicTerm(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (facts.term !== null && holds<PublicTermFields>(facts.term, read.fields))
    return ok({ term: facts.term });
  const term: PublicTerm = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.terms.save(term, allowed.value.userId, at))
    ? ok({ term })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removePublicTerm(
  deps: PublicTermDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.terms.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** What a site's supervisor may read of the term: days only, never an amount or a payment. */
export interface SitePublicTerm {
  readonly term: Omit<
    PublicTermFields,
    'termCriterion' | 'balancePaidOn' | 'startLetterOn' | 'largeWorks'
  >;
  readonly weather: readonly Omit<TermWeather, 'siteLabel'>[];
  readonly daysOff: PublicTermFacts['daysOff'];
}
export function siteTerm(facts: PublicTermFacts | null): SitePublicTerm | null {
  if (facts === null || facts.term === null) return null;
  const { term, weather, daysOff } = facts;
  return {
    term: {
      termCount: term.termCount,
      termUnit: term.termUnit,
      saturdays: term.saturdays,
      startOn: term.startOn,
      extraDays: term.extraDays,
      acceptedDays: term.acceptedDays,
      stoppages: term.stoppages,
    },
    weather: weather.map(({ day, kind, stoppedAt, resumedAt, planned }) => ({
      day,
      kind,
      stoppedAt,
      resumedAt,
      planned,
    })),
    daysOff,
  };
}
