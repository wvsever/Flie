/**
 * The subcontractor and posted-worker dossier (BC4, ADR 0031), for administrators only. Recorded
 * by hand: no copies of documents, nothing sent to an authority, and no rule reads it yet. Every
 * change is audited without the values.
 */
import {
  DOCUMENTS_PER_SUBJECT,
  readDocument,
  readPosting,
  type DossierDocument,
} from '../domain/dossier';
import { hasPermission } from '../domain/roles';
import type { Engagement } from '../domain/sites';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

/** A company in a project's chain that hired further subcontractors, matched by its number. */
export interface OnwardSubcontracting {
  readonly employerId: string;
  readonly projectId: string;
  readonly projectLabel: string;
}

export interface DossierStore {
  /** Current documents of active workers and active employers. */
  list(): Promise<DossierDocument[]>;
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
  onwardSubcontracting(): Promise<OnwardSubcontracting[]>;
}

export interface DossierDeps extends SiteDeps {
  readonly dossier: DossierStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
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
    readonly onwardSubcontracting: OnwardSubcontracting[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [documents, onwardSubcontracting] = await Promise.all([
    deps.dossier.list(),
    deps.dossier.onwardSubcontracting(),
  ]);
  return ok({ documents, onwardSubcontracting });
}

/** Adds a document; the id is chosen by the browser, so the same request again returns it. */
export async function addDocument(
  deps: DossierDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly document: DossierDocument; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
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

  // Unknown identifiers answer 404, so an id reveals nothing.
  const found =
    workerId !== null
      ? (await deps.store.getWorker(workerId)) !== null
      : employerId !== null && (await deps.store.getEmployer(employerId)) !== null;
  if (!(UUID.test(workerId ?? employerId ?? '') && found)) return fail({ kind: 'not-found' });
  if ((await deps.dossier.countCurrent({ workerId, employerId })) >= DOCUMENTS_PER_SUBJECT)
    return fail({ kind: 'conflict', reason: 'too-many-documents' });

  const document: DossierDocument = {
    id,
    workerId,
    employerId,
    ...read.fields,
    checkedBy: read.fields.checkedOn === null ? null : allowed.value.userId,
    version: 1,
  };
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
  const allowed = administrator(actor);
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

/** Records how a worker is engaged: unknown, domestic, posted to Belgium or exempt. */
export async function setPosting(
  deps: DossierDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Engagement>> {
  const allowed = administrator(actor);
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
