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
import { UUID } from '../domain/record-fields';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { addRecord, administrator, updateRecord, type RecordStore } from './records';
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
export interface ContractView extends MaintenanceContract {
  readonly siteLabel: string;
  readonly siteAddress: string;
  /** Earliest period first. */
  readonly invoices: readonly PeriodInvoice[];
}
export interface MaintenanceContractStore extends RecordStore<ContractFields> {
  /** Every contract, by site and name. */
  list(): Promise<ContractView[]>;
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
