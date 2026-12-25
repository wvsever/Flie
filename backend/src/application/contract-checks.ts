/**
 * Private-customer contract checks on a quotation (BC24, ADR 0087). Administrators type the facts
 * of the contract a quotation leads to, and the company's ten-year liability insurance once.
 * Supervisors and workers get 403, reads included. The advice is worked out in the browser; the
 * server keeps the facts, their version and their audit, and decides nothing from them. A
 * quotation can be sent, accepted and invoiced whatever is recorded here.
 */
import {
  EMPTY_CONTRACT_CHECKS,
  readContractFacts,
  readLiabilityInsurance,
  sameContractFacts,
  type ContractChecks,
  type ContractFacts,
  type LiabilityInsurance,
} from '../domain/contract-checks';
import type { LocalDate } from '../domain/dates';
import type { Quotation } from '../domain/quotations';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** The company as its invoices name it, to fill in the withdrawal text. */
export interface Seller {
  readonly name: string;
  readonly address: string;
}

/**
 * A signed contract whose customer may still withdraw (BC79, ADR 0145), as the plan and the
 * ready-to-start check read it. The browser works out the last day.
 */
export interface OpenWithdrawal {
  readonly quotationId: string;
  readonly projectLabel: string;
  /** The sites of its project. */
  readonly worksiteIds: readonly string[];
  readonly signedOn: LocalDate;
  readonly withdrawalInfoOn: LocalDate | null;
  readonly earlyStartAskedOn: LocalDate | null;
}

/**
 * Fourteen days, and the weekend and public holidays the last one may fall in: a contract signed,
 * or whose information was given, earlier than this has no period left in the plan.
 */
const WITHDRAWAL_LOOKBACK_DAYS = 21;
/** While no day is recorded for the information, the customer has twelve months more (art. VI.68). */
const UNINFORMED_LOOKBACK_DAYS = WITHDRAWAL_LOOKBACK_DAYS + 366;

export interface ContractCheckStore {
  get(quotationId: string): Promise<ContractChecks | null>;
  /** Creates (expected version 0) or updates; false when the stored version no longer matches. */
  save(
    actorId: string,
    quotationId: string,
    facts: ContractFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  insurance(): Promise<LiabilityInsurance | null>;
  saveInsurance(
    actorId: string,
    insurance: LiabilityInsurance,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  seller(): Promise<Seller | null>;
  /**
   * With a right to withdraw: signed away from the premises or informed since the first day, or
   * signed since the second without a day for the information.
   */
  openWithdrawals(since: LocalDate, uninformedSince: LocalDate): Promise<OpenWithdrawal[]>;
}

export interface ContractCheckDeps {
  readonly checks: ContractCheckStore;
  readonly quotations: { getQuotation(id: string): Promise<Quotation | null> };
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const versionOf = (body: Body): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) && version >= 0
    ? version
    : null;
};

function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'quotations:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/** What is recorded for a quotation, with the insurance and the seller's details to print. */
export async function getContractChecks(
  deps: ContractCheckDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<
  Result<{
    readonly checks: ContractChecks;
    readonly insurance: LiabilityInsurance | null;
    readonly seller: Seller | null;
  }>
> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(quotationId) || (await deps.quotations.getQuotation(quotationId)) === null)
    return fail({ kind: 'not-found' });
  const [checks, insurance, seller] = await Promise.all([
    deps.checks.get(quotationId),
    deps.checks.insurance(),
    deps.checks.seller(),
  ]);
  return ok({ checks: checks ?? EMPTY_CONTRACT_CHECKS, insurance, seller });
}

/** Saves the whole form against the version read; the same request again returns the record. */
export async function saveContractChecks(
  deps: ContractCheckDeps,
  actor: Actor | null,
  quotationId: string,
  raw: unknown,
): Promise<Result<ContractChecks>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(quotationId) || (await deps.quotations.getQuotation(quotationId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const facts = readContractFacts(body);
  if ('field' in facts) return fail({ kind: 'invalid', ...facts });
  const current = (await deps.checks.get(quotationId)) ?? EMPTY_CONTRACT_CHECKS;
  const same = sameContractFacts(current, facts);
  if (same && (current.version === version || current.version === version + 1)) return ok(current);
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  return (await deps.checks.save(
    allowed.value.userId,
    quotationId,
    facts,
    version,
    deps.clock.now(),
  ))
    ? ok({ ...facts, version: version + 1 })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function getLiabilityInsurance(
  deps: ContractCheckDeps,
  actor: Actor | null,
): Promise<Result<{ readonly insurance: LiabilityInsurance | null }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  return ok({ insurance: await deps.checks.insurance() });
}

/** Records the insurance (version 0 the first time); the same request again returns it. */
export async function saveLiabilityInsurance(
  deps: ContractCheckDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<LiabilityInsurance>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readLiabilityInsurance(body);
  if ('field' in read) return fail({ kind: 'invalid', ...read });
  const current = await deps.checks.insurance();
  const stored = current?.version ?? 0;
  if (
    current !== null &&
    current.insurerName === read.insurerName &&
    current.insurerNumber === read.insurerNumber &&
    current.policyNumber === read.policyNumber &&
    (stored === version || stored === version + 1)
  )
    return ok(current);
  if (stored !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const next: LiabilityInsurance = { ...read, version: version + 1 };
  return (await deps.checks.saveInsurance(allowed.value.userId, next, version, deps.clock.now()))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** What a customer may still withdraw from on a day, for the plan and the ready-to-start check. */
export const openWithdrawals = (
  checks: Pick<ContractCheckStore, 'openWithdrawals'>,
  day: LocalDate,
): Promise<OpenWithdrawal[]> =>
  checks.openWithdrawals(
    addDays(day, -WITHDRAWAL_LOOKBACK_DAYS),
    addDays(day, -UNINFORMED_LOOKBACK_DAYS),
  );

/** The contracts a customer may still withdraw from, for the notes beside the plan (BC79). */
export async function listOpenWithdrawals(
  deps: SiteDeps & Pick<ContractCheckDeps, 'checks'>,
  actor: Actor | null,
): Promise<Result<{ readonly contracts: readonly OpenWithdrawal[] }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  return ok({ contracts: await openWithdrawals(deps.checks, await today(deps)) });
}
