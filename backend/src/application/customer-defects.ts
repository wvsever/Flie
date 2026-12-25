/**
 * A defect a customer reports from their own area (BC64, ADR 0193), while the company keeps
 * complaints in Flie and lets customers report them. The report opens a complaint file the office
 * handles as any other. The customer sees their own words and how far it is, never the office's
 * notes, and Flie says nothing about a guarantee.
 */
import { AFTER_SALES_MAX, type AfterSalesState } from '../domain/after-sales';
import { localDateIn, type LocalDate } from '../domain/dates';
import { longText, reading, required, UUID, uuid } from '../domain/record-fields';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { CustomerAccessPort, CustomerActor } from './customer-ports';
import { asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** The most reports of one customer that the office has not closed. */
export const OPEN_REPORTS_MAX = 10;

export interface DefectSite {
  readonly id: string;
  readonly label: string;
}
export interface StoredDefectReport {
  readonly id: string;
  readonly projectId: string | null;
  readonly worksiteId: string | null;
  readonly siteLabel: string | null;
  readonly note: string;
  readonly reportedOn: LocalDate;
  readonly state: AfterSalesState;
}
/** What the customer is told: the reason of a refusal stays with the office. */
export type DefectProgress = 'received' | 'in-progress' | 'done' | 'not-taken-on';
export interface CustomerDefectReport {
  readonly id: string;
  readonly siteLabel: string | null;
  readonly note: string;
  readonly reportedOn: LocalDate;
  readonly progress: DefectProgress;
}

export interface CustomerDefectStore {
  /** The project's sites that are not archived. */
  sites(projectId: string): Promise<DefectSite[]>;
  /** Every report of this customer, latest first. */
  reports(customerId: string): Promise<StoredDefectReport[]>;
  /** Files of every kind, for the limit they share. */
  countFiles(): Promise<number>;
  /** Opens the file with the report and its audit event; 'duplicate' when the id exists. */
  add(
    customerId: string,
    report: {
      readonly id: string;
      readonly worksiteId: string;
      readonly note: string;
      readonly reportedOn: LocalDate;
    },
    at: string,
  ): Promise<'added' | 'duplicate'>;
}

export interface CustomerDefectDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly defects: CustomerDefectStore;
  readonly customerAccess: CustomerAccessPort;
}

const PROGRESS: Readonly<Record<AfterSalesState, DefectProgress>> = {
  new: 'received',
  planned: 'in-progress',
  waiting: 'in-progress',
  done: 'done',
  refused: 'not-taken-on',
};
const shown = (report: StoredDefectReport): CustomerDefectReport => ({
  id: report.id,
  siteLabel: report.siteLabel,
  note: report.note,
  reportedOn: report.reportedOn,
  progress: PROGRESS[report.state],
});
const closed = (report: StoredDefectReport): boolean =>
  report.state === 'done' || report.state === 'refused';

async function mayReport(
  deps: CustomerDefectDeps,
  customer: CustomerActor,
  projectId: string,
): Promise<Result<{ readonly enabled: boolean }>> {
  if (
    !UUID.test(projectId) ||
    !(await deps.customerAccess.canSeeProject(customer.customerId, projectId, await today(deps)))
  )
    return fail({ kind: 'not-found' });
  const { afterSales, customerDefects } = await currentChoices(deps.choices);
  return ok({ enabled: afterSales && customerDefects });
}

/** Not-found for a project they may not see; nothing is listed while the choice is off. */
export async function listDefects(
  deps: CustomerDefectDeps,
  customer: CustomerActor,
  projectId: string,
): Promise<
  Result<{
    readonly enabled: boolean;
    readonly sites: readonly DefectSite[];
    readonly reports: readonly CustomerDefectReport[];
  }>
> {
  const allowed = await mayReport(deps, customer, projectId);
  if (!allowed.ok) return allowed;
  if (!allowed.value.enabled) return ok({ enabled: false, sites: [], reports: [] });
  const [sites, reports] = await Promise.all([
    deps.defects.sites(projectId),
    deps.defects.reports(customer.customerId),
  ]);
  return ok({
    enabled: true,
    sites,
    reports: reports.filter((report) => report.projectId === projectId).map(shown),
  });
}

export async function reportDefect(
  deps: CustomerDefectDeps,
  customer: CustomerActor,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly report: CustomerDefectReport; readonly replayed: boolean }>> {
  const allowed = await mayReport(deps, customer, projectId);
  if (!allowed.ok) return allowed;
  if (!allowed.value.enabled) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const read = reading(() => ({
    id: required('id', uuid(body, 'id')),
    worksiteId: required('worksiteId', uuid(body, 'worksiteId')),
    note: required('note', longText(body, 'note', 1000)),
  }));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { id, worksiteId, note } = read.fields;

  const site = (await deps.defects.sites(projectId)).find((each) => each.id === worksiteId);
  if (site === undefined) return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  const reports = await deps.defects.reports(customer.customerId);
  const same = (
    all: readonly StoredDefectReport[],
  ): Result<{ readonly report: CustomerDefectReport; readonly replayed: boolean }> => {
    const stored = all.find((report) => report.id === id);
    return stored?.note === note && stored.worksiteId === worksiteId
      ? ok({ report: shown(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  if (reports.some((report) => report.id === id)) return same(reports);
  if (
    reports.filter((report) => !closed(report)).length >= OPEN_REPORTS_MAX ||
    (await deps.defects.countFiles()) >= AFTER_SALES_MAX
  )
    return fail({ kind: 'conflict', reason: 'too-many-reports' });

  const at = new Date(deps.clock.now()).toISOString();
  const reportedOn = localDateIn(new Date(at), await deps.companyTimeZone());
  const added = await deps.defects.add(
    customer.customerId,
    { id, worksiteId, note, reportedOn },
    at,
  );
  if (added === 'duplicate') return same(await deps.defects.reports(customer.customerId));
  return ok({
    report: { id, siteLabel: site.label, note, reportedOn, progress: 'received' },
    replayed: false,
  });
}
