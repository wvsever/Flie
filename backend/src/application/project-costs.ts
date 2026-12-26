/**
 * What a job was estimated to cost against what was recorded for it (BC10, ADR 0191), for
 * administrators. Sums only, from records Flie already holds: the cost per unit on the accepted
 * quotations, the suppliers' invoices linked to the project and the approved receipts at its
 * sites. The approved hours come from {@link projectStopHours}. Flie knows no wage cost, so hours
 * stay hours; the browser works out the difference and says what is missing.
 */
import type { ProjectStopDeps } from './project-stops';
import { UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator } from './records';
import { fail, ok, type Result } from './result';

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

export interface ProjectCostStore {
  read(projectId: string): Promise<ProjectCosts>;
}

export interface ProjectCostDeps extends Pick<ProjectStopDeps, 'store'> {
  readonly costs: ProjectCostStore;
}

export async function getProjectCosts(
  deps: ProjectCostDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<ProjectCosts & { readonly projectLabel: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok({ projectLabel: project.label, ...(await deps.costs.read(projectId)) });
}
