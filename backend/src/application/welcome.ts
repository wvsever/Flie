/**
 * The welcome of a new worker and an agency worker's workstation sheet (BC44, ADR 0065).
 *
 * An administrator, or a supervisor of a site where the newcomer is planned today or tomorrow in
 * the published plan, records who accompanies the newcomer and on which day the information and
 * instructions were given; the member who records it is the organiser named on the statement.
 * Only an administrator records an agency engagement's workstation sheet: its number and date and
 * whether health surveillance applies (yes, no or unknown). Workers are refused, and a supervisor
 * outside that scope gets 404, so an identifier reveals nothing. The server keeps the records
 * valid (one welcome per engagement, versions, replays) and audits each change without the
 * colleague, the day, the number or the answer. Whether a welcome is missing is worked out in the
 * browser, as advice; nothing is held because of it.
 */
import { hasPermission } from '../domain/roles';
import type { Engagement } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import {
  readSheet,
  readWelcome,
  type WelcomeRecord,
  type WorkstationSheet,
} from '../domain/welcome';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** A welcome as it is read back: with the organiser's current name (a neutral label once erased). */
export interface WelcomeView extends WelcomeRecord {
  readonly organiserName: string;
}

/**
 * An engagement with its welcome (BC44, ADR 0065): who organised it,
 * who accompanied the newcomer and the day. The workstation sheet of an agency engagement goes to
 * administrators only (`sheet` is absent for a supervisor). Whether a welcome is missing is
 * worked out in the browser.
 */
export interface EngagementWelcome {
  readonly workerId: string;
  readonly engagementId: string;
  readonly startsOn: string;
  /** The employer is a temporary work agency (ADR 0038). */
  readonly agency: boolean;
  readonly record: {
    readonly id: string;
    readonly welcomedOn: string;
    readonly accompaniedById: string | null;
    readonly accompaniedByName: string;
    readonly organiserName: string;
    readonly recordedAt: string;
    readonly version: number;
  } | null;
  readonly sheet?: {
    readonly sheetNumber: string | null;
    readonly sheetDate: string | null;
    readonly healthSurveillance: 'yes' | 'no' | 'unknown';
    readonly version: number;
  } | null;
}

/**
 * An engagement as the ready-to-start check and the Workers page read it. `sheet` is undefined
 * for a reader who may not see workstation sheets.
 */
export function engagementWelcome(
  engagement: Engagement,
  agency: boolean,
  record: WelcomeView | undefined,
  workerName: ReadonlyMap<string, string>,
  sheet: WorkstationSheet | null | undefined,
): EngagementWelcome {
  const colleagueId = record?.accompaniedByWorkerId ?? null;
  return {
    workerId: engagement.workerId,
    engagementId: engagement.id,
    startsOn: engagement.startsOn,
    agency,
    record:
      record === undefined
        ? null
        : {
            id: record.id,
            welcomedOn: record.welcomedOn,
            accompaniedById: colleagueId,
            accompaniedByName: colleagueId === null ? '' : (workerName.get(colleagueId) ?? ''),
            organiserName: record.organiserName,
            recordedAt: record.recordedAt,
            version: record.version,
          },
    ...(agency && sheet !== undefined
      ? {
          sheet:
            sheet === null
              ? null
              : {
                  sheetNumber: sheet.sheetNumber,
                  sheetDate: sheet.sheetDate,
                  healthSurveillance: sheet.healthSurveillance,
                  version: sheet.version,
                },
        }
      : {}),
  };
}

export interface WelcomeStore {
  get(id: string): Promise<WelcomeRecord | null>;
  forEngagements(engagementIds: readonly string[]): Promise<WelcomeView[]>;
  /** 'duplicate-id' when the id exists; 'duplicate-engagement' when the engagement has one. */
  create(
    actorId: string,
    record: WelcomeRecord,
    now: string,
  ): Promise<'created' | 'duplicate-id' | 'duplicate-engagement'>;
  /** False when the stored version no longer matches. */
  remove(
    actorId: string,
    record: WelcomeRecord,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  sheet(engagementId: string): Promise<WorkstationSheet | null>;
  sheets(engagementIds: readonly string[]): Promise<WorkstationSheet[]>;
  /**
   * Records a sheet against the version read (0 for none). False when the stored version no
   * longer matches, including a sheet recorded meanwhile.
   */
  saveSheet(
    actorId: string,
    sheet: WorkstationSheet,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  removeSheet(
    actorId: string,
    sheet: WorkstationSheet,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface WelcomeDeps extends SiteDeps {
  readonly welcome: WelcomeStore;
  readonly planning: PlanningStore;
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

/** Who may record a welcome, and for a supervisor the workers in their scope. */
type Scope = { readonly actor: Actor; readonly workers: ReadonlySet<string> | 'all' };

/**
 * An administrator's scope is every worker. A supervisor's is the workers planned, in the latest
 * published plan, today or tomorrow at a site they supervise that day: the same plan and days
 * their ready-to-start check reads (ADR 0032 amendment of 3 December 2026).
 */
async function welcomeScope(deps: WelcomeDeps, actor: Actor | null): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, workers: 'all' });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const first = await today(deps);
  const days = [first, addDays(first, 1)];
  const [[latest], ...supervised] = await Promise.all([
    deps.planning.latestRevisions(1),
    ...days.map((day) => deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor')),
  ]);
  const workers = new Set<string>();
  for (const shift of latest?.shifts ?? []) {
    const index = days.indexOf(shift.date);
    if (index >= 0 && (supervised[index] ?? []).includes(shift.worksiteId))
      workers.add(shift.workerId);
  }
  return ok({ actor, workers });
}

const inScope = (scope: Scope, workerId: string): boolean =>
  scope.workers === 'all' || scope.workers.has(workerId);

/** Records a welcome; the id is chosen by the browser, so the same request again returns it. */
export async function recordWelcome(
  deps: WelcomeDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly welcome: WelcomeRecord; readonly replayed: boolean }>> {
  const scope = await welcomeScope(deps, actor);
  if (!scope.ok) return scope;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const engagementId = body['engagementId'];
  if (typeof engagementId !== 'string')
    return fail({ kind: 'invalid', field: 'engagementId', reason: 'required' });
  const read = readWelcome(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });

  // An unknown engagement, or one outside a supervisor's scope, answers 404 alike, replays too.
  const engagement = UUID.test(engagementId) ? await deps.store.getEngagement(engagementId) : null;
  if (engagement === null || !inScope(scope.value, engagement.workerId))
    return fail({ kind: 'not-found' });

  const existing = await deps.welcome.get(id);
  if (existing !== null)
    return existing.engagementId === engagementId &&
      existing.accompaniedByWorkerId === read.accompaniedByWorkerId &&
      existing.welcomedOn === read.welcomedOn
      ? ok({ welcome: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const newcomer = await deps.store.getWorker(engagement.workerId);
  if (newcomer === null) return fail({ kind: 'not-found' });
  if (newcomer.erased) return fail({ kind: 'conflict', reason: 'worker-erased' });

  // The colleague: another worker, still active; for a supervisor, one planned in their scope.
  const colleagueId = read.accompaniedByWorkerId;
  if (colleagueId === newcomer.id)
    return fail({ kind: 'invalid', field: 'accompaniedByWorkerId', reason: 'same-worker' });
  const colleague =
    UUID.test(colleagueId) && inScope(scope.value, colleagueId)
      ? await deps.store.getWorker(colleagueId)
      : null;
  if (colleague === null)
    return fail({ kind: 'invalid', field: 'accompaniedByWorkerId', reason: 'unknown-worker' });
  if (!colleague.active || colleague.erased)
    return fail({ kind: 'conflict', reason: 'colleague-inactive' });

  const welcome: WelcomeRecord = {
    id,
    engagementId,
    accompaniedByWorkerId: colleagueId,
    welcomedOn: read.welcomedOn,
    organiserUserId: scope.value.actor.userId,
    version: 1,
    recordedAt: deps.clock.now(),
  };
  const created = await deps.welcome.create(scope.value.actor.userId, welcome, welcome.recordedAt);
  if (created === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (created === 'duplicate-engagement')
    return fail({ kind: 'conflict', reason: 'welcome-exists' });
  return ok({ welcome, replayed: false });
}

/** Withdraws a welcome recorded by mistake; the audit keeps that it was, not what it said. */
export async function withdrawWelcome(
  deps: WelcomeDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const scope = await welcomeScope(deps, actor);
  if (!scope.ok) return scope;
  const current = UUID.test(id) ? await deps.welcome.get(id) : null;
  const engagement = current === null ? null : await deps.store.getEngagement(current.engagementId);
  if (current === null || engagement === null || !inScope(scope.value, engagement.workerId))
    return fail({ kind: 'not-found' });
  const version = versionOf(asBody(raw));
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!(await deps.welcome.remove(scope.value.actor.userId, current, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ removed: true });
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/**
 * One engagement's welcome and, with an agency, its workstation sheet, for the Workers page
 * (ADR 0065 amendment of 23 December 2026). Administrators only: a supervisor reads those of the
 * people planned at their sites on the ready-to-start check.
 */
export async function readEngagementWelcome(
  deps: WelcomeDeps,
  actor: Actor | null,
  engagementId: string,
): Promise<Result<EngagementWelcome>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const engagement = UUID.test(engagementId) ? await deps.store.getEngagement(engagementId) : null;
  if (engagement === null) return fail({ kind: 'not-found' });
  const [employer, [record], sheet] = await Promise.all([
    deps.store.getEmployer(engagement.employerId),
    deps.welcome.forEngagements([engagementId]),
    deps.welcome.sheet(engagementId),
  ]);
  const colleagueId = record?.accompaniedByWorkerId ?? null;
  const colleague = colleagueId === null ? null : await deps.store.getWorker(colleagueId);
  return ok(
    engagementWelcome(
      engagement,
      employer?.temporaryAgency === true,
      record,
      new Map(colleague === null ? [] : [[colleague.id, colleague.displayName]]),
      sheet,
    ),
  );
}

/** The engagement of a sheet: it must exist and be with a temporary work agency (ADR 0038). */
async function agencyEngagement(
  deps: WelcomeDeps,
  engagementId: string,
): Promise<Result<{ readonly workerId: string }>> {
  const engagement = UUID.test(engagementId) ? await deps.store.getEngagement(engagementId) : null;
  if (engagement === null) return fail({ kind: 'not-found' });
  const employer = await deps.store.getEmployer(engagement.employerId);
  if (employer?.temporaryAgency !== true)
    return fail({ kind: 'conflict', reason: 'not-an-agency' });
  const worker = await deps.store.getWorker(engagement.workerId);
  if (worker === null) return fail({ kind: 'not-found' });
  if (worker.erased) return fail({ kind: 'conflict', reason: 'worker-erased' });
  return ok({ workerId: worker.id });
}

/**
 * Records or corrects an agency engagement's workstation sheet against the version read (0 when
 * none is recorded). The same request again, once applied, returns the stored sheet.
 */
export async function saveWorkstationSheet(
  deps: WelcomeDeps,
  actor: Actor | null,
  engagementId: string,
  raw: unknown,
): Promise<Result<WorkstationSheet>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readSheet(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const engagement = await agencyEngagement(deps, engagementId);
  if (!engagement.ok) return engagement;
  const sheet: WorkstationSheet = {
    engagementId,
    sheetNumber: read.sheetNumber,
    sheetDate: read.sheetDate,
    healthSurveillance: read.healthSurveillance,
    version: version + 1,
  };
  if (await deps.welcome.saveSheet(allowed.value.userId, sheet, version, deps.clock.now()))
    return ok(sheet);
  const current = await deps.welcome.sheet(engagementId);
  const replayed =
    current !== null &&
    current.version === sheet.version &&
    current.sheetNumber === sheet.sheetNumber &&
    current.sheetDate === sheet.sheetDate &&
    current.healthSurveillance === sheet.healthSurveillance;
  return replayed ? ok(current) : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a sheet recorded on the wrong engagement. */
export async function removeWorkstationSheet(
  deps: WelcomeDeps,
  actor: Actor | null,
  engagementId: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(engagementId) ? await deps.welcome.sheet(engagementId) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const version = versionOf(asBody(raw));
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!(await deps.welcome.removeSheet(allowed.value.userId, current, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ removed: true });
}
