/**
 * The subcontractor and posted-worker dossier (BC4, ADR 0031), for administrators only. Recorded
 * by hand: no copies of documents, nothing sent to an authority, and no rule reads it yet. Every
 * change is audited without the values.
 *
 * A supervisor reads, on the site page of a site they supervise today, how the site's crew is
 * engaged and the kind and days of the current documents of the crew and their employers
 * (amendment of 4 December 2026); never a reference, country, note, who checked it or a
 * withdrawn document.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import {
  DOCUMENTS_PER_SUBJECT,
  readDocument,
  readPosting,
  type DocumentFields,
  type DocumentKind,
  type DossierDocument,
  type PostingStatus,
} from '../domain/dossier';
import { hasPermission } from '../domain/roles';
import type { Engagement } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** A company in a project's chain that hired further subcontractors, matched by its number. */
export interface OnwardSubcontracting {
  readonly employerId: string;
  readonly projectId: string;
  readonly projectLabel: string;
}

/** A work permit the installation's key does not open. */
export interface UnreadablePermit {
  readonly id: string;
  readonly workerId: string;
}

export interface DossierStore {
  /**
   * Current documents of active workers and active employers. A work permit is kept encrypted (ADR
   * 0209); one that does not open is named apart, so the rest of the dossier still shows. The other
   * readings throw `UnreadableRecord` or `MissingRecordKey` instead of leaving one out silently.
   */
  list(): Promise<{
    readonly documents: DossierDocument[];
    readonly unreadable: UnreadablePermit[];
  }>;
  get(id: string): Promise<DossierDocument | null>;
  /** Documents of this worker or employer that are not withdrawn. */
  countCurrent(subject: {
    readonly workerId: string | null;
    readonly employerId: string | null;
  }): Promise<number>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, document: DossierDocument, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    document: DossierDocument,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Deletes a work permit for good, also without the key; false when there is none by that id. */
  removePermit(actorId: string, id: string, now: string): Promise<boolean>;
  onwardSubcontracting(): Promise<OnwardSubcontracting[]>;
  /**
   * Current documents of the given workers and employers, leaving out inactive workers and
   * archived employers, in one read.
   */
  listCurrentFor(subjects: {
    readonly workerIds: readonly string[];
    readonly employerIds: readonly string[];
  }): Promise<DossierDocument[]>;
  /** The posted engagements whose Limosa receipt the company saw, with the day. */
  listLimosaSeen(): Promise<LimosaSeen[]>;
  /** Null clears the day; false when the stored version no longer matches. */
  setLimosaSeen(
    actorId: string,
    engagementId: string,
    seenOn: LocalDate | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

/** The day an administrator saw a posted worker's Limosa receipt; never the receipt itself. */
export interface LimosaSeen {
  readonly engagementId: string;
  readonly seenOn: LocalDate;
}

/** How long ahead an engagement that has not started yet is shown, as on the Dossier page. */
export const UPCOMING_DAYS = 30;

/** What a site's supervisor reads about the crew's papers (ADR 0031 amendment, 4 December 2026). */
export interface SiteDossier {
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly crew: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly engagement: {
      readonly employerId: string;
      readonly employerName: string;
      readonly startsOn: LocalDate;
      readonly endsOn: LocalDate | null;
      readonly postingStatus: PostingStatus;
      /** Only while the company's choice is on and a day is recorded. */
      readonly limosaSeenOn?: LocalDate;
    } | null;
  }[];
  readonly documents: readonly {
    readonly workerId: string | null;
    readonly employerId: string | null;
    readonly kind: DocumentKind;
    readonly label: string | null;
    readonly validFrom: LocalDate;
    readonly validUntil: LocalDate | null;
  }[];
}

export interface DossierDeps extends SiteDeps {
  readonly dossier: DossierStore;
  readonly choices: CompanyChoicesStore;
}

/** The recorded days by engagement, or null while the company's choice is off. */
export async function limosaSeenDays(deps: {
  readonly dossier: DossierStore;
  readonly choices: CompanyChoicesStore;
}): Promise<ReadonlyMap<string, LocalDate> | null> {
  const [seen, choices] = await Promise.all([
    deps.dossier.listLimosaSeen(),
    currentChoices(deps.choices),
  ]);
  return choices.limosaSeen ? new Map(seen.map((row) => [row.engagementId, row.seenOn])) : null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

export function dossierAdministrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function readDossier(
  deps: DossierDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly documents: DossierDocument[];
    readonly unreadablePermits: readonly UnreadablePermit[];
    readonly onwardSubcontracting: OnwardSubcontracting[];
    /** Null while the company has not switched the choice on (ADR 0045). */
    readonly limosaSeen: readonly LimosaSeen[] | null;
  }>
> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const [{ documents, unreadable }, onwardSubcontracting, seen] = await Promise.all([
    deps.dossier.list(),
    deps.dossier.onwardSubcontracting(),
    limosaSeenDays(deps),
  ]);
  return ok({
    documents,
    unreadablePermits: unreadable,
    onwardSubcontracting,
    limosaSeen:
      seen === null ? null : [...seen].map(([engagementId, seenOn]) => ({ engagementId, seenOn })),
  });
}

/** A document ready to add, once its subject is known and still has room; adds nothing itself. */
export async function newDocument(
  deps: DossierDeps,
  actor: Actor,
  owner: Pick<DossierDocument, 'id' | 'workerId' | 'employerId'>,
  fields: DocumentFields,
): Promise<Result<DossierDocument>> {
  const { workerId, employerId } = owner;
  // Unknown identifiers answer 404, so an id reveals nothing.
  const found =
    workerId !== null
      ? (await deps.store.getWorker(workerId)) !== null
      : employerId !== null && (await deps.store.getEmployer(employerId)) !== null;
  if (!(UUID.test(workerId ?? employerId ?? '') && found)) return fail({ kind: 'not-found' });
  if ((await deps.dossier.countCurrent({ workerId, employerId })) >= DOCUMENTS_PER_SUBJECT)
    return fail({ kind: 'conflict', reason: 'too-many-documents' });
  return ok({
    ...owner,
    ...fields,
    checkedBy: fields.checkedOn === null ? null : actor.userId,
    version: 1,
  });
}

/** Adds a document; the id is chosen by the browser, so the same request again returns it. */
export async function addDocument(
  deps: DossierDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly document: DossierDocument; readonly replayed: boolean }>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const workerId = typeof body['workerId'] === 'string' ? body['workerId'] : null;
  const employerId = typeof body['employerId'] === 'string' ? body['employerId'] : null;
  if ((workerId === null) === (employerId === null))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'one-subject' });
  const subject = workerId === null ? 'employer' : 'worker';
  const read = readDocument(body, subject);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A withdrawn document is not added; it is withdrawn later.
  if (read.fields.withdrawnOn !== null)
    return fail({ kind: 'invalid', field: 'withdrawnOn', reason: 'not-allowed' });

  const existing = await deps.dossier.get(id);
  if (existing !== null)
    return existing.workerId === workerId &&
      existing.employerId === employerId &&
      existing.kind === read.fields.kind
      ? ok({ document: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const made = await newDocument(deps, allowed.value, { id, workerId, employerId }, read.fields);
  if (!made.ok) return made;
  const document = made.value;
  if ((await deps.dossier.create(allowed.value.userId, document, deps.clock.now())) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ document, replayed: false });
}

/** Corrects or withdraws a document against the version read. */
export async function updateDocument(
  deps: DossierDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<DossierDocument>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.dossier.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (current.withdrawnOn !== null) return fail({ kind: 'conflict', reason: 'withdrawn' });
  const read = readDocument(body, current.workerId === null ? 'employer' : 'worker', current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A work permit is kept apart, encrypted (ADR 0209), so neither becomes the other.
  if ((read.fields.kind === 'work-permit') !== (current.kind === 'work-permit'))
    return fail({ kind: 'invalid', field: 'kind', reason: 'not-allowed' });
  const checkChanged = read.fields.checkedOn !== current.checkedOn;
  const document: DossierDocument = {
    ...current,
    ...read.fields,
    checkedBy: !checkChanged
      ? current.checkedBy
      : read.fields.checkedOn === null
        ? null
        : allowed.value.userId,
    version: current.version + 1,
  };
  if (!(await deps.dossier.update(allowed.value.userId, document, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(document);
}

/**
 * Deletes a work permit for good (ADR 0209), also when the key is missing. Every other document is
 * withdrawn instead, so an id of one answers 404 like an unknown id.
 */
export async function removeWorkPermit(
  deps: DossierDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) &&
    (await deps.dossier.removePermit(allowed.value.userId, id, deps.clock.now()))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Records how a worker is engaged: unknown, domestic, posted to Belgium or exempt. */
export async function setPosting(
  deps: DossierDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Engagement>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.store.getEngagement(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPosting(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const posting = { status: read.status, note: read.note };
  if (
    !(await deps.store.setEngagementPosting(
      allowed.value.userId,
      id,
      posting,
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({
    ...current,
    postingStatus: read.status,
    postingNote: read.note,
    version: current.version + 1,
  });
}

/**
 * Records the day the company saw a posted worker's Limosa receipt, or clears it (ADR 0031
 * amendment of 23 December 2026). Administrators only, and only while the company's choice is on;
 * clearing a day is always possible. A repeat of the same request answers the stored day. Advice
 * only: it takes a question off the checks and says nothing to an authority.
 */
export async function setLimosaSeen(
  deps: DossierDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<
  Result<{
    readonly engagementId: string;
    readonly seenOn: LocalDate | null;
    readonly version: number;
  }>
> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.store.getEngagement(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const seenOn = body['seenOn'];
  if (seenOn !== null) {
    if (!isLocalDate(seenOn)) return fail({ kind: 'invalid', field: 'seenOn', reason: 'date' });
    if (seenOn > (await today(deps)))
      return fail({ kind: 'invalid', field: 'seenOn', reason: 'future' });
    if (!(await currentChoices(deps.choices)).limosaSeen)
      return fail({ kind: 'conflict', reason: 'choice-off' });
    if (current.postingStatus !== 'posted') return fail({ kind: 'conflict', reason: 'not-posted' });
  }
  if (current.version === version + 1) {
    const stored = (await deps.dossier.listLimosaSeen()).find((row) => row.engagementId === id);
    if ((stored?.seenOn ?? null) === seenOn)
      return ok({ engagementId: id, seenOn, version: current.version });
  }
  if (
    !(await deps.dossier.setLimosaSeen(allowed.value.userId, id, seenOn, version, deps.clock.now()))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ engagementId: id, seenOn, version: version + 1 });
}

/**
 * The engagement shown for a worker: the one covering the day or, failing that, the first one
 * starting within the next 30 days, as the Dossier page lists it.
 */
export function shownEngagement(
  engagements: readonly Engagement[],
  date: LocalDate,
): Engagement | null {
  const current = engagements.find(
    (engagement) =>
      engagement.startsOn <= date && (engagement.endsOn === null || engagement.endsOn >= date),
  );
  if (current !== undefined) return current;
  const horizon = addDays(date, UPCOMING_DAYS);
  return (
    engagements
      .filter((engagement) => engagement.startsOn > date && engagement.startsOn <= horizon)
      .sort((a, b) => a.startsOn.localeCompare(b.startsOn))[0] ?? null
  );
}

/**
 * How a site's crew is engaged and the current documents of the crew and their employers, for an
 * administrator or a supervisor of the site today. The crew is every active worker with an
 * assignment there that has not ended before today. Validity is worked out in the browser.
 */
export async function readSiteDossier(
  deps: DossierDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteDossier>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const date = await today(deps);
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }

  const assignments = (await deps.store.listAssignmentsForWorksite(worksiteId)).filter(
    (assignment) => assignment.endsOn === null || assignment.endsOn >= date,
  );
  // Read by id, so that no list limit can leave a crew member's engagements out.
  const { workers, engagements, employers } = await deps.store.crewRecords([
    ...new Set(assignments.map((assignment) => assignment.workerId)),
  ]);
  const active = new Set(workers.filter((worker) => worker.active).map((worker) => worker.id));
  const names = new Map<string, string>();
  for (const assignment of assignments)
    if (active.has(assignment.workerId)) names.set(assignment.workerId, assignment.workerName);
  const employerById = new Map(employers.map((employer) => [employer.id, employer]));

  const seen = await limosaSeenDays(deps);
  const crew = [...names].map(([workerId, workerName]) => {
    const shown = shownEngagement(
      engagements.filter((engagement) => engagement.workerId === workerId),
      date,
    );
    const employer = shown === null ? undefined : employerById.get(shown.employerId);
    const seenOn = shown === null ? undefined : seen?.get(shown.id);
    return {
      workerId,
      workerName,
      engagement:
        shown === null || employer === undefined
          ? null
          : {
              employerId: shown.employerId,
              employerName: employer.displayName,
              startsOn: shown.startsOn,
              endsOn: shown.endsOn,
              postingStatus: shown.postingStatus ?? 'unknown',
              ...(seenOn === undefined ? {} : { limosaSeenOn: seenOn }),
            },
    };
  });
  // An archived employer may still be named on a crew row, but its documents are not read.
  const employerIds = [
    ...new Set(
      crew.flatMap((member) =>
        member.engagement !== null &&
        employerById.get(member.engagement.employerId)?.state === 'active'
          ? [member.engagement.employerId]
          : [],
      ),
    ),
  ];
  const documents =
    names.size === 0
      ? []
      : await deps.dossier.listCurrentFor({ workerIds: [...names.keys()], employerIds });

  return ok({
    worksiteId,
    date,
    crew,
    documents: documents.map((document) => ({
      workerId: document.workerId,
      employerId: document.employerId,
      kind: document.kind,
      label: document.label,
      validFrom: document.validFrom,
      validUntil: document.validUntil,
    })),
  });
}
