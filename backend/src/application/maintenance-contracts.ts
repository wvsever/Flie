/**
 * Maintenance contracts and their renewal (BC76, ADR 0132), for administrators. They belong to the
 * maintenance register (BC57) and follow its company choice: while it is off nothing is listed,
 * added or changed, and what was recorded can still be removed. Flie sends, renews and ends
 * nothing.
 */
import {
  CONTRACTS_MAX,
  readContract,
  type ContractFields,
  type MaintenanceContract,
} from '../domain/maintenance-contracts';
import type { LocalDate } from '../domain/dates';
import type { PlannedShift } from '../domain/planning';
import { UUID } from '../domain/record-fields';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { addShift, type PlanningDeps } from './planning';
import { addRecord, administrator, asBody, updateRecord, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** An invoice for a period of a contract; one whose lines were all credited is not listed. */
export interface PeriodInvoice {
  readonly invoiceId: string;
  /** Null while it is a draft. */
  readonly number: string | null;
  readonly from: LocalDate;
  readonly to: LocalDate;
}
/** A shift in the plan that was planned from a contract (ADR 0181). */
export interface ContractVisit {
  readonly shiftId: string;
  readonly date: LocalDate;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly workerId: string;
  readonly workerName: string;
}
export interface ContractView extends MaintenanceContract {
  readonly siteLabel: string;
  readonly siteAddress: string;
  /** Earliest period first. */
  readonly invoices: readonly PeriodInvoice[];
  /** The latest visits planned from here, earliest first; one leaves with its shift. */
  readonly visits: readonly ContractVisit[];
}
export interface MaintenanceContractStore extends RecordStore<ContractFields> {
  /** Every contract, by site and name. */
  list(): Promise<ContractView[]>;
  /** The contract a shift was planned from, or null. */
  visitContract(shiftId: string): Promise<string | null>;
  /** Links a shift to the contract it was planned from; once, so again changes nothing. */
  linkVisit(contractId: string, shiftId: string): Promise<void>;
}
export interface MaintenanceContractDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly contracts: MaintenanceContractStore;
}

const nowIn = (deps: MaintenanceContractDeps): string => new Date(deps.clock.now()).toISOString();

async function writer(deps: MaintenanceContractDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return (await currentChoices(deps.choices)).maintenanceRegister
    ? allowed
    : fail({ kind: 'conflict', reason: 'switched-off' });
}

const unknownSite =
  (deps: MaintenanceContractDeps) =>
  async (fields: ContractFields): Promise<string | null> =>
    (await deps.store.getWorksite(fields.worksiteId)) === null ? 'worksiteId' : null;

export async function listContracts(
  deps: MaintenanceContractDeps,
  actor: Actor | null,
): Promise<Result<{ readonly enabled: boolean; readonly contracts: readonly ContractView[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const enabled = (await currentChoices(deps.choices)).maintenanceRegister;
  return ok({ enabled, contracts: enabled ? await deps.contracts.list() : [] });
}

export async function addContract(
  deps: MaintenanceContractDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly contract: MaintenanceContract; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const added = await addRecord(
    deps.contracts,
    raw,
    (body) => readContract(body, day),
    unknownSite(deps),
    CONTRACTS_MAX,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return added.ok ? ok({ contract: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updateContract(
  deps: MaintenanceContractDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly contract: MaintenanceContract }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const saved = await updateRecord(
    deps.contracts,
    id,
    raw,
    (body) => readContract(body, day),
    unknownSite(deps),
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return saved.ok ? ok({ contract: saved.value.record }) : saved;
}

/**
 * Plans a visit under a contract (ADR 0181): an ordinary shift at the contract's site, by the
 * plan's own rules, which workers see once the plan is published. Removing it is done in the plan.
 */
export async function planVisit(
  deps: MaintenanceContractDeps & PlanningDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly shift: PlannedShift; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const contract = UUID.test(id) ? await deps.contracts.get(id) : null;
  if (contract === null) return fail({ kind: 'not-found' });
  const { id: shiftId, workerId, date, startsAt, endsAt } = asBody(raw);
  if (contract.endedOn !== null && typeof date === 'string' && date > contract.endedOn)
    return fail({ kind: 'conflict', reason: 'contract-ended' });
  // An id that already names a visit under another contract is not this request sent again.
  if (typeof shiftId === 'string' && UUID.test(shiftId)) {
    const linked = await deps.contracts.visitContract(shiftId);
    if (linked !== null && linked !== id)
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const planned = await addShift(deps, actor, {
    id: shiftId,
    workerId,
    date,
    startsAt,
    endsAt,
    worksiteId: contract.worksiteId,
    note: contract.label,
  });
  // Also for a shift that was there already: the link may have failed the first time.
  if (planned.ok) await deps.contracts.linkVisit(id, planned.value.shift.id);
  return planned;
}

export async function removeContract(
  deps: MaintenanceContractDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.contracts.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
