/**
 * Counterparty withholding-obligation checks (BC3, ADR 0041). Administrators record what the
 * official service reported for a counterparty, with its evidence; supervisors and workers are
 * refused. The records are append-only: a mistake is answered by a later check, never by
 * changing one. Flie calls no service, computes no amount and never says a payment is cleared.
 * The latest check per counterparty, its age and whether it is stale are worked out in the
 * browser; the server keeps the records, their scope and their audit.
 */
import { readCompanyNumber } from '../domain/chain';
import { hasPermission } from '../domain/roles';
import { localDateIn, startOfLocalDay } from '../domain/dates';
import { WITHHOLDING_YEARS_MAX, WITHHOLDING_YEARS_MIN } from '../domain/company-choices';
import {
  checkCutoffDay,
  DEFAULT_STALE_AFTER_DAYS,
  readCheck,
  readStaleAfterDays,
  sameCheck,
  type WithholdingCheck,
} from '../domain/withholding-checks';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface WithholdingCheckSettings {
  readonly staleAfterDays: number;
  /** 0 until an administrator first saves the setting. */
  readonly version: number;
}

/**
 * A company the company itself hired in a project's chain, or another employer with a Belgian
 * enterprise number recorded, by company number.
 */
export interface Counterparty {
  readonly companyNumber: string;
  readonly name: string;
  /**
   * The active projects whose chain holds this company other than as the client: the contracts
   * a check can name as its purpose (ADR 0041 update of 5 December 2026). Empty when none.
   */
  readonly projectIds: readonly string[];
}

/** A project a check can name, or names, by its label. */
export interface CheckProject {
  readonly id: string;
  readonly label: string;
  readonly active: boolean;
}

/** At most this many checks of one counterparty are returned, newest first. */
export const HISTORY_LIMIT = 200;

export interface WithholdingCheckStore {
  /** The latest check of every counterparty, by checked-at then recorded-at. */
  latest(): Promise<WithholdingCheck[]>;
  /** One counterparty's checks, newest first, at most `limit`. */
  history(companyNumber: string, limit: number): Promise<WithholdingCheck[]>;
  get(id: string): Promise<WithholdingCheck | null>;
  /** Companies hired by the company itself in any chain, and other employers with a number. */
  counterparties(): Promise<Counterparty[]>;
  /** Every project, active or archived, by label. */
  projects(): Promise<CheckProject[]>;
  /** Whether a project with this id exists, active or archived. */
  projectExists(id: string): Promise<boolean>;
  /** 'duplicate' when the id exists. Writes the record and its audit event together. */
  create(check: WithholdingCheck): Promise<'created' | 'duplicate'>;
  settings(): Promise<WithholdingCheckSettings | null>;
  /** False when the stored version no longer matches. */
  saveSettings(
    actorId: string,
    staleAfterDays: number,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** The member's display name, as shown beside the checks they record. */
  memberName(userId: string): Promise<string | null>;
  /**
   * For each instant, how many checks consulted before it the retention run would delete: every
   * check but the latest of a company that names a still-active project (ADR 0045) and those a
   * recorded payment relies on (ADR 0053 amendment).
   */
  countPastPeriod(cutoffs: readonly string[]): Promise<number[]>;
}

/** The withholding years chosen on Company choices (ADR 0045). */
export interface WithholdingYearsSource {
  withholdingCheckYears(): Promise<number>;
}

export interface WithholdingCheckDeps {
  readonly checks: WithholdingCheckStore;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
  readonly years: WithholdingYearsSource;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

async function settingsOrDefault(deps: WithholdingCheckDeps): Promise<WithholdingCheckSettings> {
  return (await deps.checks.settings()) ?? { staleAfterDays: DEFAULT_STALE_AFTER_DAYS, version: 0 };
}

export interface WithholdingCheckListing {
  readonly checks: WithholdingCheck[];
  readonly counterparties: Counterparty[];
  /** The projects a check can name, and the ones earlier checks name. */
  readonly projects: CheckProject[];
  readonly staleAfterDays: number;
  readonly settingsVersion: number;
}

/**
 * Without `companyNumber`, the latest check of every counterparty; with it, that counterparty's
 * checks, newest first. Always with the hired companies from the chains and the stale setting.
 */
export async function listWithholdingChecks(
  deps: WithholdingCheckDeps,
  actor: Actor | null,
  companyNumber: string | null,
): Promise<Result<WithholdingCheckListing>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  let number: string | null = null;
  if (companyNumber !== null) {
    number = readCompanyNumber(companyNumber);
    if (number === null)
      return fail({ kind: 'invalid', field: 'companyNumber', reason: 'company-number' });
  }
  const [checks, counterparties, projects, settings] = await Promise.all([
    number === null ? deps.checks.latest() : deps.checks.history(number, HISTORY_LIMIT),
    deps.checks.counterparties(),
    deps.checks.projects(),
    settingsOrDefault(deps),
  ]);
  return ok({
    checks,
    counterparties,
    projects,
    staleAfterDays: settings.staleAfterDays,
    settingsVersion: settings.version,
  });
}

/**
 * Records a check. The id is chosen by the browser, so the same request again answers with the
 * stored check; the same id for another check is refused. Who checked and when Flie stored it
 * come from the session and the server's clock, never from the body.
 */
export async function recordWithholdingCheck(
  deps: WithholdingCheckDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly check: WithholdingCheck; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = deps.clock.now();
  const read = readCheck(body, now);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });

  const existing = await deps.checks.get(id);
  if (existing !== null)
    return existing.checkedBy === allowed.value.userId && sameCheck(existing, read.fields)
      ? ok({ check: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // The project the check is for must exist; without one the check is still recorded, and the
  // browser advises naming it from 1 January 2027 (ADR 0041 update of 5 December 2026).
  const { projectId } = read.fields;
  if (projectId !== null && !(await deps.checks.projectExists(projectId)))
    return fail({ kind: 'invalid', field: 'projectId', reason: 'unknown' });

  const checkedByName = (await deps.checks.memberName(allowed.value.userId)) ?? '';
  const check: WithholdingCheck = {
    id,
    ...read.fields,
    checkedBy: allowed.value.userId,
    checkedByName,
    recordedAt: now,
  };
  if ((await deps.checks.create(check)) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ check, replayed: false });
}

/** The stale setting, for administrators. */
export async function getWithholdingCheckSettings(
  deps: WithholdingCheckDeps,
  actor: Actor | null,
): Promise<Result<WithholdingCheckSettings>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok(await settingsOrDefault(deps));
}

/** Changes after how many days a check shows as stale. An operating choice, not a legal one. */
export async function updateWithholdingCheckSettings(
  deps: WithholdingCheckDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<WithholdingCheckSettings>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const staleAfterDays = readStaleAfterDays(body['staleAfterDays']);
  if (staleAfterDays === null)
    return fail({ kind: 'invalid', field: 'staleAfterDays', reason: 'range' });
  if (
    !(await deps.checks.saveSettings(
      allowed.value.userId,
      staleAfterDays,
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ staleAfterDays, version: version + 1 });
}

/** What the next nightly run would delete, for each number of years the company can choose. */
export interface WithholdingRetentionPreview {
  /** The company's day the counts are for. */
  readonly today: string;
  /** The years chosen now on Company choices. */
  readonly years: number;
  /** `deletable[n - 1]` checks would be deleted with n years, for n from 1 to 30. */
  readonly deletable: readonly number[];
}

/**
 * Advice for the Company choices card (ADR 0045): how many checks the next nightly run would
 * delete with each number of years, so lowering the years is never a surprise. Administrators
 * only; one read of the checks, nothing written.
 */
export async function previewWithholdingRetention(
  deps: WithholdingCheckDeps,
  actor: Actor | null,
): Promise<Result<WithholdingRetentionPreview>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [timeZone, years] = await Promise.all([
    deps.companyTimeZone(),
    deps.years.withholdingCheckYears(),
  ]);
  const today = localDateIn(new Date(deps.clock.now()), timeZone);
  const cutoffs: string[] = [];
  for (let n = WITHHOLDING_YEARS_MIN; n <= WITHHOLDING_YEARS_MAX; n += 1)
    cutoffs.push(startOfLocalDay(checkCutoffDay(today, n), timeZone));
  return ok({ today, years, deletable: await deps.checks.countPastPeriod(cutoffs) });
}
