/**
 * Lending notes (BC26, ADR 0047 amendment of 6 December 2026, owner's decision
 * D-a7dc4e58-4870-44b3-b4a6-34c460e02b19). Administrators read, record, correct and remove them;
 * supervisors and workers read nothing (403). A note links an own worker's Flie record to the
 * borrowing company, the first and last day and an optional permission or notice reference
 * (Act of 24 July 1987, art. 32). The server keeps the record valid (one borrower, ordered days,
 * an own employee, versions) and audits every change without the reference, dates or company;
 * whether a note answers the Plan page's question is worked out in the browser, as advice.
 */
import { NOTES_PER_WORKER, readLendingNote, type LendingNote } from '../domain/lending-notes';
import { hasPermission } from '../domain/roles';
import type { Employer, Engagement, Worker } from '../domain/sites';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface LendingNoteStore {
  /** Every note, by first day. */
  list(): Promise<LendingNote[]>;
  get(id: string): Promise<LendingNote | null>;
  countForWorker(workerId: string): Promise<number>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, note: LendingNote, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    note: LendingNote,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** False when the stored version no longer matches. */
  remove(
    actorId: string,
    note: LendingNote,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface LendingNoteDeps {
  readonly notes: LendingNoteStore;
  readonly sites: {
    getWorker(id: string): Promise<Worker | null>;
    getEmployer(id: string): Promise<Employer | null>;
    listEngagements(workerId?: string): Promise<Engagement[]>;
  };
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const versionOf = (body: Body): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) ? version : null;
};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/**
 * The borrower must be another company: an employer record that exists and is not the own
 * company. A company number needs no lookup.
 */
async function borrowerProblem(
  deps: LendingNoteDeps,
  note: Pick<LendingNote, 'borrowerEmployerId'>,
): Promise<string | null> {
  if (note.borrowerEmployerId === null) return null;
  const employer = UUID.test(note.borrowerEmployerId)
    ? await deps.sites.getEmployer(note.borrowerEmployerId)
    : null;
  if (employer === null) return 'unknown-employer';
  return employer.ownCompany ? 'own-company' : null;
}

/** Only an own employee is lent (art. 32): an engagement with the own company on the first day. */
async function ownEmployeeOn(
  deps: LendingNoteDeps,
  workerId: string,
  day: LendingNote['startsOn'],
): Promise<boolean> {
  const engagements = await deps.sites.listEngagements(workerId);
  const inForce = engagements.find(
    (each) => each.startsOn <= day && (each.endsOn === null || each.endsOn >= day),
  );
  const employer = inForce === undefined ? null : await deps.sites.getEmployer(inForce.employerId);
  return employer?.ownCompany === true;
}

/** Every note; administrators only. */
export async function listLendingNotes(
  deps: LendingNoteDeps,
  actor: Actor | null,
): Promise<Result<{ readonly notes: LendingNote[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ notes: await deps.notes.list() });
}

/** Records a note; the id is chosen by the browser, so the same request again returns it. */
export async function addLendingNote(
  deps: LendingNoteDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly note: LendingNote; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const workerId = body['workerId'];
  if (typeof workerId !== 'string')
    return fail({ kind: 'invalid', field: 'workerId', reason: 'required' });
  const read = readLendingNote(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });

  const existing = await deps.notes.get(id);
  if (existing !== null)
    return existing.workerId === workerId &&
      existing.startsOn === read.fields.startsOn &&
      existing.endsOn === read.fields.endsOn
      ? ok({ note: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // Unknown workers answer 404, so an id reveals nothing.
  const worker = UUID.test(workerId) ? await deps.sites.getWorker(workerId) : null;
  if (worker === null) return fail({ kind: 'not-found' });
  if (worker.erased) return fail({ kind: 'conflict', reason: 'worker-erased' });
  if (!(await ownEmployeeOn(deps, workerId, read.fields.startsOn)))
    return fail({ kind: 'conflict', reason: 'not-own-employee' });
  const borrower = await borrowerProblem(deps, read.fields);
  if (borrower !== null) return fail({ kind: 'conflict', reason: borrower });
  if ((await deps.notes.countForWorker(workerId)) >= NOTES_PER_WORKER)
    return fail({ kind: 'conflict', reason: 'too-many-notes' });

  const note: LendingNote = { id, workerId, ...read.fields, version: 1 };
  if ((await deps.notes.create(allowed.value.userId, note, deps.clock.now())) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ note, replayed: false });
}

/** Corrects a note against the version read; it stays on its worker. */
export async function updateLendingNote(
  deps: LendingNoteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<LendingNote>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.notes.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  // Another worker is another note: the link never moves.
  if (body['workerId'] !== undefined && body['workerId'] !== current.workerId)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'not-allowed' });
  const read = readLendingNote(body, current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A new first day must still fall within an engagement with the own company, as on creation.
  if (
    current.workerId !== null &&
    read.fields.startsOn !== current.startsOn &&
    !(await ownEmployeeOn(deps, current.workerId, read.fields.startsOn))
  )
    return fail({ kind: 'conflict', reason: 'not-own-employee' });
  if (read.fields.borrowerEmployerId !== current.borrowerEmployerId) {
    const borrower = await borrowerProblem(deps, read.fields);
    if (borrower !== null) return fail({ kind: 'conflict', reason: borrower });
  }
  const note: LendingNote = { ...current, ...read.fields, version: current.version + 1 };
  if (!(await deps.notes.update(allowed.value.userId, note, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(note);
}

/** Removes a note recorded by mistake; the audit trail keeps that it was, not what it said. */
export async function removeLendingNote(
  deps: LendingNoteDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.notes.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const version = versionOf(asBody(raw));
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!(await deps.notes.remove(allowed.value.userId, current, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ removed: true });
}
