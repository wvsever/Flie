/**
 * What a job was estimated to cost against what was recorded for it (BC10, ADR 0191), for
 * administrators. Sums only, from records Flie already holds: the cost per unit on the accepted
 * quotations, the suppliers' invoices linked to the project and the approved receipts at its
 * sites. The approved hours come from {@link projectStopHours}. Flie knows no wage cost, so hours
 * stay hours; the browser works out the difference and says what is missing. Hired machines are
 * counted from the register of tools and stand apart, because their invoice may be linked too.
 */
import type { LocalDate } from '../domain/dates';
import { hireDaysHere, type HirePlace } from '../domain/hire-days';
import { UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export const COST_KINDS = ['labour', 'material', 'machine', 'other'] as const;

/** The lines of one kind on the current accepted version of the project's quotations. */
export interface EstimatedKind {
  readonly kind: (typeof COST_KINDS)[number];
  readonly lines: number;
  /** Lines without a cost per unit, which `costCents` leaves out. */
  readonly withoutCost: number;
  readonly costCents: number;
  /** The quantity of the lines counted in hours. */
  readonly hoursThousandths: number;
}

export interface ProjectCosts {
  readonly estimated: readonly EstimatedKind[];
  /** Suppliers' invoices less credit notes, without VAT. */
  readonly invoices: { readonly count: number; readonly netCents: number };
  /** Approved receipts at the project's sites, as paid, with VAT. */
  readonly receipts: { readonly count: number; readonly amountCents: number };
  /** Orders to suppliers with no invoice matched yet, which the invoices leave out. */
  readonly ordersWithoutInvoice: number;
}

/** A hired or leased machine that stood at a site of the project, with every place it was. */
export interface HiredTool {
  readonly id: string;
  readonly name: string;
  readonly identifier: string | null;
  readonly owner: string | null;
  readonly hiredOn: LocalDate;
  readonly goneOn: LocalDate | null;
  readonly dayCostCents: number | null;
  /** Oldest first, each with the project of its site, if it stood at one. */
  readonly places: readonly (Omit<HirePlace, 'here'> & { readonly projectId: string | null })[];
}

export interface HiredHere extends Pick<
  HiredTool,
  'id' | 'name' | 'identifier' | 'owner' | 'dayCostCents'
> {
  /** Calendar days at the project's sites so far. */
  readonly days: number;
  /** Whether it is on hire and at one of the project's sites now. */
  readonly stillHere: boolean;
}

/** One active project in the list of all projects. Euro cents without VAT, receipts excepted. */
export interface ProjectCostSummary {
  readonly projectId: string;
  readonly projectLabel: string;
  /** The current accepted version of the project's quotations: the price to the customer. */
  readonly quotedCents: number;
  /** The company's own issued invoices less its credit notes. */
  readonly invoicedCents: number;
  /** The estimate without labour, or null when no accepted line outside labour has a cost. */
  readonly estimatedCents: number | null;
  /** Lines outside labour without a cost per unit, which `estimatedCents` leaves out. */
  readonly withoutCost: number;
  /** Suppliers' invoices less credit notes, and approved receipts with VAT. */
  readonly recordedCents: number;
}

/** What hired machines cost a project so far. Apart from `recordedCents`, as on its own page. */
export interface ProjectHire {
  /** Machines that stood at the project for a day or more. */
  readonly hiredMachines: number;
  /** Of those, the ones without a cost per day, which `hiredCents` leaves out. */
  readonly hiredWithoutCost: number;
  readonly hiredCents: number;
}

export interface ProjectCostList<Row = ProjectCostSummary> {
  readonly projects: readonly Row[];
  /** Suppliers' invoices and credit notes linked to no project, which no project counts. */
  readonly unlinkedInvoices: number;
}

export interface ProjectCostStore {
  read(projectId: string): Promise<ProjectCosts>;
  /** Hired machines the register places, or placed, at a site of this or of any active project. */
  hired(projectId: string | null): Promise<HiredTool[]>;
  list(): Promise<ProjectCostList>;
}

export interface ProjectCostDeps extends SiteDeps {
  readonly costs: ProjectCostStore;
}

/** Every active project beside each other. */
export async function listProjectCosts(
  deps: ProjectCostDeps,
  actor: Actor | null,
): Promise<Result<ProjectCostList<ProjectCostSummary & ProjectHire>>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [list, tools, day, timeZone] = await Promise.all([
    deps.costs.list(),
    deps.costs.hired(null),
    today(deps),
    deps.companyTimeZone(),
  ]);
  const projects = list.projects.map((project) => {
    const hired = hiredAt(project.projectId, tools, day, timeZone);
    return {
      ...project,
      hiredMachines: hired.length,
      hiredWithoutCost: hired.filter(({ dayCostCents }) => dayCostCents === null).length,
      hiredCents: hired.reduce((sum, tool) => sum + tool.days * (tool.dayCostCents ?? 0), 0),
    };
  });
  return ok({ ...list, projects });
}

/** The machines that stood at the project for a day or more, with their days there so far. */
function hiredAt(
  projectId: string,
  tools: readonly HiredTool[],
  day: LocalDate,
  timeZone: string,
): HiredHere[] {
  return tools
    .map(({ places, hiredOn, goneOn, ...tool }) => {
      const here = places.map((place) => ({ ...place, here: place.projectId === projectId }));
      return {
        ...tool,
        days: hireDaysHere({ hiredOn, goneOn }, here, day, timeZone),
        stillHere:
          hiredOn <= day && (goneOn === null || goneOn > day) && here.at(-1)?.here === true,
      };
    })
    .filter(({ days }) => days > 0);
}

export async function getProjectCosts(
  deps: ProjectCostDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<ProjectCosts & { readonly projectLabel: string; readonly hired: readonly HiredHere[] }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  const [costs, tools, day, timeZone] = await Promise.all([
    deps.costs.read(projectId),
    deps.costs.hired(projectId),
    today(deps),
    deps.companyTimeZone(),
  ]);
  const hired = hiredAt(projectId, tools, day, timeZone);
  return ok({ projectLabel: project.label, ...costs, hired });
}
