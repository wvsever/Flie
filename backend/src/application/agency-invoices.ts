/**
 * Agency invoices (BC15, ADR 0038), for administrators only; anyone else gets 404. The server
 * keeps what must be trusted: the hours typed from each invoice, who decided what against which
 * approved figure, versions and replays. The browser compares and shows the differences.
 */
import {
  agencyMinutes,
  engagedDuring,
  readDecision,
  readMinutes,
  readReference,
  sameDecision,
  type AgencyInvoiceLine,
} from '../domain/agency-invoices';
import { hasPermission } from '../domain/roles';
import { addDays, isWeekStart } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { TimesheetDeps } from './timesheets';

/** A line as listed: with the name of the member who decided, for the office to read. */
export interface AgencyInvoiceLineView extends AgencyInvoiceLine {
  readonly decidedByName: string | null;
}

export interface AgencyInvoiceStore {
  /** The lines of a week that are not withdrawn. */
  listWeek(weekStart: string): Promise<AgencyInvoiceLineView[]>;
  get(id: string): Promise<AgencyInvoiceLine | null>;
  /** The line not withdrawn for this agency, week and worker, if any. */
  findCurrent(employerId: string, weekStart: string, workerId: string): Promise<string | null>;
  /** 'duplicate' when the id, or a current line for the same worker and week, exists. */
  create(actorId: string, line: AgencyInvoiceLine, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches or the line was withdrawn. */
  update(
    actorId: string,
    action:
      'agency-invoice.line-changed' | 'agency-invoice.line-withdrawn' | 'agency-invoice.decided',
    line: AgencyInvoiceLine,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface AgencyInvoiceDeps extends TimesheetDeps {
  readonly agencyInvoices: AgencyInvoiceStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Administrators only. Anyone else learns nothing, not even that the feature exists. */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

const versionOf = (body: Body): number | null =>
  typeof body['version'] === 'number' && Number.isSafeInteger(body['version'])
    ? body['version']
    : null;

/** The lines typed for one ISO week, for every agency. */
export async function readAgencyWeek(
  deps: AgencyInvoiceDeps,
  actor: Actor | null,
  week: unknown,
): Promise<Result<{ readonly week: string; readonly lines: AgencyInvoiceLineView[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  return ok({ week, lines: await deps.agencyInvoices.listWeek(week) });
}

/**
 * Adds the hours an agency's invoice lists for one worker and week. The worker must have been
 * engaged by that agency during the week; an engagement that has since ended still counts.
 */
export async function addInvoiceLine(
  deps: AgencyInvoiceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly line: AgencyInvoiceLine; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const week = body['week'];
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  const employerId = typeof body['employerId'] === 'string' ? body['employerId'] : '';
  const workerId = typeof body['workerId'] === 'string' ? body['workerId'] : '';
  const reference = readReference(body['invoiceReference']);
  if (!reference.ok)
    return fail({ kind: 'invalid', field: reference.field, reason: reference.reason });
  const minutes = readMinutes(body['invoicedMinutes']);
  if (!minutes.ok) return fail({ kind: 'invalid', field: minutes.field, reason: minutes.reason });

  const replay = async (): Promise<Result<{
    line: AgencyInvoiceLine;
    replayed: boolean;
  }> | null> => {
    const existing = await deps.agencyInvoices.get(id);
    if (existing === null) return null;
    return existing.employerId === employerId &&
      existing.workerId === workerId &&
      existing.weekStart === week &&
      existing.invoiceReference === reference.value &&
      existing.invoicedMinutes === minutes.value
      ? ok({ line: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;

  // Unknown identifiers answer 404, so an id reveals nothing.
  const [employer, worker] = await Promise.all([
    UUID.test(employerId) ? deps.store.getEmployer(employerId) : null,
    UUID.test(workerId) ? deps.store.getWorker(workerId) : null,
  ]);
  if (employer === null || worker === null) return fail({ kind: 'not-found' });
  if (!employer.temporaryAgency) return fail({ kind: 'conflict', reason: 'not-an-agency' });
  const engagements = await deps.store.listEngagements(workerId);
  if (
    !engagements.some(
      (engagement) =>
        engagement.employerId === employerId && engagedDuring(engagement, week, addDays(week, 6)),
    )
  )
    return fail({ kind: 'conflict', reason: 'no-agency-engagement' });
  if ((await deps.agencyInvoices.findCurrent(employerId, week, workerId)) !== null)
    return fail({ kind: 'conflict', reason: 'line-exists' });

  const line: AgencyInvoiceLine = {
    id,
    employerId,
    weekStart: week,
    workerId,
    invoiceReference: reference.value,
    invoicedMinutes: minutes.value,
    decision: 'open',
    decisionNote: null,
    decidedApprovedMinutes: null,
    decidedBy: null,
    decidedAt: null,
    withdrawnAt: null,
    version: 1,
  };
  const now = deps.clock.now();
  if ((await deps.agencyInvoices.create(allowed.value.userId, line, now)) === 'duplicate')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'line-exists' });
  return ok({ line, replayed: false });
}

/**
 * Corrects a line's reference or hours, which opens its decision again, or withdraws a line typed
 * by mistake. Against the version read; the same request again returns the stored line.
 */
export async function changeInvoiceLine(
  deps: AgencyInvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<AgencyInvoiceLine>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.agencyInvoices.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const withdraw = body['withdrawn'];
  if (withdraw !== undefined && withdraw !== true)
    return fail({ kind: 'invalid', field: 'withdrawn', reason: 'only-true' });

  let reference = current.invoiceReference;
  if (body['invoiceReference'] !== undefined) {
    const read = readReference(body['invoiceReference']);
    if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
    reference = read.value;
  }
  let minutes = current.invoicedMinutes;
  if (body['invoicedMinutes'] !== undefined) {
    const read = readMinutes(body['invoicedMinutes']);
    if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
    minutes = read.value;
  }

  // The same request again: the version moved on by one and the line holds what was asked.
  if (
    current.version === version + 1 &&
    current.invoiceReference === reference &&
    current.invoicedMinutes === minutes &&
    (withdraw === true) === (current.withdrawnAt !== null)
  )
    return ok(current);
  if (current.withdrawnAt !== null) return fail({ kind: 'conflict', reason: 'withdrawn' });
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });

  const now = deps.clock.now();
  let line: AgencyInvoiceLine;
  let action: 'agency-invoice.line-changed' | 'agency-invoice.line-withdrawn';
  if (withdraw === true) {
    line = { ...current, withdrawnAt: now, version: current.version + 1 };
    action = 'agency-invoice.line-withdrawn';
  } else {
    if (reference === current.invoiceReference && minutes === current.invoicedMinutes)
      return fail({ kind: 'conflict', reason: 'no-change' });
    // Other figures need a new decision: the earlier one was about the old figures.
    line = {
      ...current,
      invoiceReference: reference,
      invoicedMinutes: minutes,
      decision: 'open',
      decisionNote: null,
      decidedApprovedMinutes: null,
      decidedBy: null,
      decidedAt: null,
      version: current.version + 1,
    };
    action = 'agency-invoice.line-changed';
  }
  if (!(await deps.agencyInvoices.update(allowed.value.userId, action, line, version, now)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(line);
}

/**
 * Accepts or disputes a line, with a note. The office names the approved minutes it compared
 * with, on the days the agency engaged the worker; if the week was approved again, reopened or
 * approved since, or the engagement's days changed, the decision is refused as `stale-approval`, so nobody decides on a figure they did not see.
 */
export async function decideInvoiceLine(
  deps: AgencyInvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<AgencyInvoiceLine>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.agencyInvoices.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readDecision(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (sameDecision(current, version, read)) return ok(current);
  if (current.withdrawnAt !== null) return fail({ kind: 'conflict', reason: 'withdrawn' });
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });

  const timesheet = await deps.timesheets.get(current.workerId, current.weekStart);
  const approved =
    timesheet?.state === 'approved'
      ? agencyMinutes(
          (await deps.store.listEngagements(current.workerId)).filter(
            (engagement) => engagement.employerId === current.employerId,
          ),
          current.weekStart,
          JSON.parse(timesheet.snapshot ?? '{}') as { dailyMs?: number[]; totalMs?: number },
        )
      : null;
  if (approved !== read.approvedMinutes)
    return fail({ kind: 'conflict', reason: 'stale-approval' });

  const now = deps.clock.now();
  const line: AgencyInvoiceLine = {
    ...current,
    decision: read.decision,
    decisionNote: read.note,
    decidedApprovedMinutes: approved,
    decidedBy: allowed.value.userId,
    decidedAt: now,
    version: current.version + 1,
  };
  if (
    !(await deps.agencyInvoices.update(
      allowed.value.userId,
      'agency-invoice.decided',
      line,
      version,
      now,
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(line);
}
