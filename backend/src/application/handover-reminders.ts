/**
 * What the overview shows administrators about work that was handed over: guarantees and warranties
 * about to end (BC65), open complaints (BC64), money that can come free (BC68) and maintenance
 * contracts that renew (BC76); with them the energy declarations the company still owes (BC101) and the last
 * days of the asbestos roof premium (BC111). Nothing is sent or refused.
 */
import type { LocalDate } from '../domain/dates';
import { addDays } from '../domain/timesheets';
import type { AfterSalesFile } from '../domain/after-sales';
import type { AfterSalesStore } from './after-sales';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { EnergyDeclarationDue, EnergyDeclarationStore } from './energy-declarations';
import type { HeldAmountStore, HeldView } from './held-amounts';
import type { Actor } from './identity-ports';
import type { ContractView, MaintenanceContractStore } from './maintenance-contracts';
import type { ProjectAcceptanceStore } from './project-acceptances';
import { administrator } from './records';
import type { RoofPremiumDue, RoofPremiumStore } from './roof-premiums';
import { ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** Days ahead a guarantee or warranty is named. */
export const GUARANTEE_DAYS_AHEAD = 60;
/** Days ahead the last day of an energy declaration is named: a choice, no legal period. */
export const DECLARATION_DAYS_AHEAD = 60;

export interface HandoverReminderDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly acceptances: ProjectAcceptanceStore;
  readonly afterSales: Pick<AfterSalesStore, 'list'>;
  readonly held: Pick<HeldAmountStore, 'list'>;
  readonly contracts: Pick<MaintenanceContractStore, 'list'>;
  readonly declarations: Pick<EnergyDeclarationStore, 'due'>;
  readonly premiums: Pick<RoofPremiumStore, 'due'>;
}

export interface HandoverReminders {
  readonly today: LocalDate;
  readonly ending: Awaited<ReturnType<ProjectAcceptanceStore['ending']>>;
  /** Projects to ask the final acceptance for, oldest first (BC65). */
  readonly finalAcceptances: Awaited<ReturnType<ProjectAcceptanceStore['awaitingFinal']>>;
  /** Files not closed yet; empty while the company does not keep them here. */
  readonly afterSales: readonly Pick<AfterSalesFile, 'id' | 'state' | 'reportedOn' | 'nextBy'>[];
  /** Amounts that are not wholly released. */
  readonly held: readonly HeldView[];
  /** Contracts that renew by themselves or promise visits; empty while the register is off. */
  readonly contracts: readonly ContractView[];
  /** Flemish energy declarations the company has to file soon, or whose last day passed. */
  readonly energyDeclarations: readonly EnergyDeclarationDue[];
  /** Asbestos roof premiums with a last day near or just passed. */
  readonly roofPremiums: readonly RoofPremiumDue[];
}

export async function handoverReminders(
  deps: HandoverReminderDeps,
  actor: Actor | null,
): Promise<Result<HandoverReminders>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [day, choices] = await Promise.all([today(deps), currentChoices(deps.choices)]);
  const [ending, finalAcceptances, files, held, contracts, energyDeclarations, roofPremiums] =
    await Promise.all([
      deps.acceptances.ending(day, addDays(day, GUARANTEE_DAYS_AHEAD)),
      deps.acceptances.awaitingFinal(day),
      choices.afterSales ? deps.afterSales.list() : [],
      deps.held.list(),
      choices.maintenanceRegister ? deps.contracts.list() : [],
      deps.declarations.due(addDays(day, DECLARATION_DAYS_AHEAD)),
      deps.premiums.due(day),
    ]);
  return ok({
    today: day,
    ending,
    finalAcceptances,
    energyDeclarations,
    roofPremiums,
    afterSales: files
      .filter(({ closedOn }) => closedOn === null)
      .map(({ id, state, reportedOn, nextBy }) => ({ id, state, reportedOn, nextBy })),
    held: held.filter(({ amountCents, releases }) => {
      const free = releases.filter(({ releasedOn }) => releasedOn !== null);
      return free.reduce((sum, release) => sum + release.amountCents, 0) < amountCents;
    }),
    contracts: contracts.filter(
      ({ endedOn, renewalMonths, visitMonths }) =>
        endedOn === null && (renewalMonths !== null || visitMonths !== null),
    ),
  });
}
