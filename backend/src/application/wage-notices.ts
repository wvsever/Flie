/**
 * The social inspection's notices about unpaid wages of a company working for yours (BC46, ADR
 * 0098), for administrators only. Flie keeps the company, the days and a reference, and reads the
 * projects and recorded time it already has. It pays nothing, ends no contract and does not judge
 * whether the company is liable.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import {
  readWageNotice,
  sameWageNotice,
  WAGE_NOTICES,
  type WageNotice,
} from '../domain/wage-notices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { sessionsAround } from './site-diary';
import type { TimeDeps } from './time';

/** A company in an active project's chain, other than the client and the company itself. */
export interface ChainCompany {
  readonly name: string;
  readonly companyNumber: string | null;
  readonly projectId: string;
  readonly projectLabel: string;
  /** Hired by the company itself: art. 35/6/3 applies, not this notice's rule. */
  readonly direct: boolean;
}

/** Another employer on record, whose workers' time Flie may hold. */
export interface NoticeEmployer {
  readonly id: string;
  readonly name: string;
  readonly companyNumber: string | null;
}

export interface EmployedWorker {
  readonly workerId: string;
  readonly workerName: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
}

export interface WageNoticeStore {
  list(): Promise<WageNotice[]>;
  get(id: string): Promise<WageNotice | null>;
  /** False when the stored version is no longer the one before. Written with its audit event. */
  save(value: WageNotice, actorId: string, at: string): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  chainCompanies(): Promise<ChainCompany[]>;
  employers(): Promise<NoticeEmployer[]>;
  /** Engagements with one employer that touch the range. */
  employed(employerId: string, from: LocalDate, to: LocalDate): Promise<EmployedWorker[]>;
  siteLabels(ids: readonly string[]): Promise<ReadonlyMap<string, string>>;
}

export interface WageNoticeDeps extends Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'> {
  readonly notices: WageNoticeStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const nowOf = (deps: WageNoticeDeps): string => new Date(deps.clock.now()).toISOString();

export async function listWageNotices(
  deps: WageNoticeDeps,
  actor: Actor | null,
): Promise<
  Result<{
    notices: readonly WageNotice[];
    companies: readonly ChainCompany[];
    employers: readonly NoticeEmployer[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [notices, companies, employers] = await Promise.all([
    deps.notices.list(),
    deps.notices.chainCompanies(),
    deps.notices.employers(),
  ]);
  return ok({ notices, companies, employers });
}

/** Records a notice (version 0) or changes it; a repeat of the same save answers alike. */
export async function saveWageNotice(
  deps: WageNoticeDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ notice: WageNotice }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const today = localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
  const read = readWageNotice(body, today);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const notice: WageNotice = { id, ...read.fields, version: version + 1 };
  const stored = await deps.notices.get(id);
  if (stored?.version === notice.version && sameWageNotice(stored, notice))
    return ok({ notice: stored });
  if ((stored?.version ?? 0) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (stored === null && (await deps.notices.list()).length >= WAGE_NOTICES)
    return fail({ kind: 'conflict', reason: 'too-many-notices' });
  return (await deps.notices.save(notice, allowed.value.userId, nowOf(deps)))
    ? ok({ notice })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeWageNotice(
  deps: WageNoticeDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.notices.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

export interface EmployerHours {
  readonly workerId: string;
  readonly workerName: string;
  /** Null while a session has no site. */
  readonly siteLabel: string | null;
  readonly minutes: number;
}

/**
 * The time one employer's workers recorded on the company's sites in a month, per worker and site:
 * what art. 35/3, § 2 lets the company show to limit its liability to those hours. Recorded time,
 * approved or not; nothing is stored.
 */
export async function readEmployerHours(
  deps: WageNoticeDeps,
  actor: Actor | null,
  employerId: string,
  month: string | null,
): Promise<Result<{ hours: readonly EmployerHours[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(employerId)) return fail({ kind: 'not-found' });
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  const from = `${month}-01`;
  // The 28th plus four days is always in the next month.
  const to = addDays(`${addDays(`${month}-28`, 4).slice(0, 7)}-01`, -1);
  const employed = await deps.notices.employed(employerId, from, to);
  if (employed.length === 0) return ok({ hours: [] });
  const [timeZone, around] = await Promise.all([
    deps.companyTimeZone(),
    sessionsAround(deps, from, to),
  ]);
  const names = new Map(employed.map((one) => [one.workerId, one.workerName]));
  const total = new Map<string, { workerId: string; siteId: string | null; ms: number }>();
  for (const session of around.sessions) {
    if (session.startedAt < around.from || session.startedAt >= around.to) continue;
    const date = localDateIn(new Date(session.startedAt), timeZone);
    // Only the days this employer engaged the worker: someone may change employer in the month.
    if (
      !employed.some(
        (one) =>
          one.workerId === session.workerId &&
          one.startsOn <= date &&
          (one.endsOn === null || one.endsOn >= date),
      )
    )
      continue;
    const key = `${session.workerId} ${session.worksiteId ?? ''}`;
    const row = total.get(key) ?? {
      workerId: session.workerId,
      siteId: session.worksiteId,
      ms: 0,
    };
    row.ms += session.workedMs;
    total.set(key, row);
  }
  const siteIds = [...total.values()].flatMap(({ siteId }) => (siteId === null ? [] : [siteId]));
  const labels = await deps.notices.siteLabels([...new Set(siteIds)]);
  const hours = [...total.values()].map(({ workerId, siteId, ms }): EmployerHours => ({
    workerId,
    workerName: names.get(workerId) ?? '',
    siteLabel: siteId === null ? null : (labels.get(siteId) ?? null),
    minutes: Math.floor(ms / 60_000),
  }));
  hours.sort(
    (a, b) =>
      a.workerName.localeCompare(b.workerName) ||
      (a.siteLabel ?? '').localeCompare(b.siteLabel ?? ''),
  );
  return ok({ hours });
}
