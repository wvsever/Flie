/**
 * Finished work of all projects that no issued invoice bills, and orders that arrived without a
 * supplier's invoice (BC96, ADR 0227), for administrators only. Worked out from what is recorded;
 * a person decides what is finished, makes the invoice, or says why there will be none. Totals per
 * project: never the hours of one worker.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { textLine } from '../domain/site-safety-records';
import { addDays } from '../domain/timesheets';
import {
  WORK_KINDS,
  workLines,
  type Dismissal,
  type OpenWork,
  type SubcontractDays,
  type WorkLine,
} from '../domain/uninvoiced-work';
import type { Actor } from './identity-ports';
import { asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** Work and deliveries older than this are no longer listed. */
export const LISTED_DAYS = 366;
/** The Overview and the weekly e-mail look this many months back, to keep their reads small. */
export const COUNTED_MONTHS = 3;
export const REASON_MAX = 200;

/** An order that arrived, at least in part, and that no supplier invoice is matched to. */
export interface OrderWithoutInvoice {
  readonly id: string;
  readonly supplierName: string;
  readonly reference: string | null;
  readonly orderedOn: LocalDate;
  readonly worksiteLabel: string;
  readonly projectLabel: string | null;
  readonly lastDeliveredOn: LocalDate;
}

export interface UninvoicedFound {
  readonly work: readonly OpenWork[];
  readonly dismissals: readonly Dismissal[];
}
export interface UninvoicedStore {
  read(
    from: LocalDate,
    today: LocalDate,
    timeZone: string,
  ): Promise<
    UninvoicedFound & {
      readonly projects: readonly {
        readonly id: string;
        readonly label: string;
        readonly archived: boolean;
      }[];
      /** Accepted work orders on a site without a project, which no invoice can name. */
      readonly ordersWithoutProject: number;
      readonly orders: readonly OrderWithoutInvoice[];
      readonly subcontractors: readonly SubcontractDays[];
    }
  >;
  /** False when there is no such project. */
  dismiss(dismissal: Dismissal, actorId: string, at: string): Promise<boolean>;
  restore(
    projectId: string,
    kind: Dismissal['kind'],
    actorId: string,
    at: string,
  ): Promise<boolean>;
}
export interface UninvoicedDeps extends SiteDeps {
  readonly uninvoiced: UninvoicedStore;
}

export interface UninvoicedList {
  /** The first day looked at. */
  readonly from: LocalDate;
  readonly projects: readonly {
    readonly id: string;
    readonly label: string;
    readonly archived: boolean;
    readonly lines: readonly WorkLine[];
  }[];
  readonly ordersWithoutProject: number;
  readonly orders: readonly OrderWithoutInvoice[];
  /** Days of subcontractors on site after their last invoice, up to the running month. */
  readonly subcontractors: readonly SubcontractDays[];
}

export async function listUninvoiced(
  deps: UninvoicedDeps,
  actor: Actor | null,
): Promise<Result<UninvoicedList>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'invoices:manage')) return fail({ kind: 'forbidden' });
  const [day, timeZone] = await Promise.all([today(deps), deps.companyTimeZone()]);
  const from = addDays(day, -LISTED_DAYS);
  const found = await deps.uninvoiced.read(from, day, timeZone);
  const lines = workLines(found.work, found.dismissals);
  // Earliest day to invoice by first; projects with nothing to invoice last.
  const first = (id: string): string =>
    (lines.get(id) ?? [])
      .flatMap(({ dismissed, invoiceBy }) =>
        dismissed === null && invoiceBy !== null ? [invoiceBy] : [],
      )
      .sort()
      .at(0) ?? '9999';
  return ok({
    from,
    projects: found.projects
      .flatMap((project) => {
        const own = lines.get(project.id) ?? [];
        return own.length === 0 ? [] : [{ ...project, lines: own }];
      })
      .sort((a, b) => first(a.id).localeCompare(first(b.id)) || a.label.localeCompare(b.label)),
    ordersWithoutProject: found.ordersWithoutProject,
    orders: found.orders,
    subcontractors: found.subcontractors,
  });
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** "Not to be invoiced, because": up to a day, or for all of that work of the project. */
export async function dismissWork(
  deps: UninvoicedDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<Dismissal>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'invoices:manage')) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const kind = WORK_KINDS.find((one) => one === body['kind']);
  if (kind === undefined) return fail({ kind: 'invalid', field: 'kind', reason: 'unknown' });
  const through = body['through'] ?? null;
  if (through !== null) {
    if (!isLocalDate(through)) return fail({ kind: 'invalid', field: 'through', reason: 'date' });
    if (through > (await today(deps)))
      return fail({ kind: 'invalid', field: 'through', reason: 'not-after-today' });
  }
  const reason = textLine(body['reason'], REASON_MAX);
  if (reason === undefined || reason === null)
    return fail({ kind: 'invalid', field: 'reason', reason: 'text' });
  const dismissal: Dismissal = { projectId, kind, through: through, reason };
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.uninvoiced.dismiss(dismissal, actor.userId, at))
    ? ok(dismissal)
    : fail({ kind: 'not-found' });
}

/** Lists it again as work to invoice. */
export async function restoreWork(
  deps: UninvoicedDeps,
  actor: Actor | null,
  projectId: string,
  kind: string | null,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'invoices:manage')) return fail({ kind: 'forbidden' });
  const known = WORK_KINDS.find((one) => one === kind);
  if (known === undefined) return fail({ kind: 'invalid', field: 'kind', reason: 'unknown' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.uninvoiced.restore(projectId, known, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
