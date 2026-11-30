/**
 * Official attendance submissions (BE2, ADR 0017). An official registration is a separate,
 * explicit action through an enabled provider; an internal start or stop never creates one.
 * The submission is stored before anything is sent, sent only under a dispatch lease, and
 * reported as received only with the provider's positive receipt. Nothing is ever queued for
 * a later send: a CIaO registration more than 10 minutes old is refused, not delayed.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  actionsFor,
  isSettled,
  nextState,
  resolveProvider,
  timingProblem,
  type OfficialAction,
  type OfficialProviderId,
} from '../domain/official-attendance';
import { hasPermission } from '../domain/roles';
import { isEffectiveOn } from '../domain/sites';
import type { Actor, Clock } from './identity-ports';
import type {
  DeclarationSource,
  OfficialAttendanceProvider,
  Submission,
  SubmissionStore,
} from './official-attendance-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import type { Worker } from '../domain/sites';

export interface OfficialAttendanceDeps {
  readonly submissions: SubmissionStore;
  /** The providers this installation enabled; empty by default. */
  readonly providers: readonly OfficialAttendanceProvider[];
  readonly declarations: DeclarationSource;
  readonly store: Pick<
    SiteStore,
    'findWorkerByUser' | 'getWorker' | 'listEngagements' | 'listAssignmentsForWorker'
  >;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
  /** The configured CIaO start for construction and concrete; null until confirmed. */
  readonly ciaoStartDate: LocalDate | null;
}

/** How long one send may hold the lease; a crash leaves it to expire into an unknown outcome. */
export const DISPATCH_LEASE_MS = 30_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;
type Body = Readonly<Record<string, unknown>>;

export interface SubmitInput {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly action: OfficialAction;
  readonly occurredAt: string;
}

function readInput(raw: unknown): Result<SubmitInput> {
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Body;
  const { id, workerId, worksiteId, action, occurredAt } = body;
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  if (typeof workerId !== 'string' || !UUID.test(workerId))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId))
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'uuid' });
  if (action !== 'in' && action !== 'out' && action !== 'presence')
    return fail({ kind: 'invalid', field: 'action', reason: 'unknown-action' });
  if (typeof occurredAt !== 'string' || !ISO_INSTANT.test(occurredAt))
    return fail({ kind: 'invalid', field: 'occurredAt', reason: 'instant' });
  return ok({
    id,
    workerId,
    worksiteId,
    action,
    occurredAt: new Date(Date.parse(occurredAt)).toISOString(),
  });
}

/**
 * Who may register for whom. CIaO: only the worker, for themselves; nobody registers another
 * person. CIAW: an administrator, as the company's representative, once the company holds the
 * mandate; a supervisor role in Flie grants no government mandate.
 */
async function mayRegister(
  deps: OfficialAttendanceDeps,
  actor: Actor,
  provider: OfficialProviderId,
  workerId: string,
): Promise<boolean> {
  if (provider === 'ciao') {
    const own = await deps.store.findWorkerByUser(actor.userId);
    return own !== null && own.id === workerId && own.active;
  }
  return hasPermission(actor.role, 'sites:manage');
}

/** True when the worker is planned on the site that day: nobody registers at a site they are not on. */
export async function plannedOn(
  store: OfficialAttendanceDeps['store'],
  worker: Worker,
  worksiteId: string,
  date: LocalDate,
): Promise<boolean> {
  const [engagements, assignments] = await Promise.all([
    store.listEngagements(worker.id),
    store.listAssignmentsForWorker(worker.id),
  ]);
  return assignments.some(
    (assignment) =>
      assignment.worksiteId === worksiteId && isEffectiveOn(assignment, date, worker, engagements),
  );
}

/**
 * Submits one official registration. A replay of the same id returns the stored submission
 * and never sends again; a send is attempted only from `prepared`, under the lease.
 */
export async function submitOfficialAttendance(
  deps: OfficialAttendanceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Submission>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const read = readInput(raw);
  if (!read.ok) return read;
  const input = read.value;

  const existing = await deps.submissions.get(input.id);
  if (existing !== null) {
    if (
      existing.workerId !== input.workerId ||
      existing.worksiteId !== input.worksiteId ||
      existing.action !== input.action ||
      existing.createdBy !== actor.userId
    )
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    return existing.state === 'prepared' ? dispatch(deps, existing) : ok(existing);
  }

  // Anyone but an administrator registers only for themself; checked before anything about
  // the worker or the site is read, so identifiers reveal nothing.
  if (
    !hasPermission(actor.role, 'sites:manage') &&
    (await deps.store.findWorkerByUser(actor.userId))?.id !== input.workerId
  )
    return fail({ kind: 'forbidden' });
  const worker = await deps.store.getWorker(input.workerId);
  if (worker === null) return fail({ kind: 'not-found' });

  const now = deps.clock.now();
  const timeZone = await deps.companyTimeZone();
  const today = localDateIn(new Date(now), timeZone);
  const registrationDate = localDateIn(new Date(input.occurredAt), timeZone);
  if (!(await plannedOn(deps.store, worker, input.worksiteId, registrationDate)))
    return fail({ kind: 'conflict', reason: 'official-not-planned' });
  const declaration = await deps.declarations.forSite(input.worksiteId, registrationDate);
  const applicability = resolveProvider({
    activity: declaration?.activity ?? null,
    declarationReference: declaration?.declarationReference ?? null,
    amountExclVatEur: declaration?.amountExclVatEur ?? null,
    subcontractingLevels: declaration?.subcontractingLevels ?? null,
    date: registrationDate,
    ciaoStartDate: deps.ciaoStartDate,
  });
  if (applicability.kind !== 'provider')
    return fail({
      kind: 'conflict',
      reason: `official-${applicability.kind}-${applicability.reason}`,
    });

  const provider = deps.providers.find((candidate) => candidate.id === applicability.provider);
  if (provider === undefined)
    return fail({ kind: 'unavailable', reason: 'official-provider-not-enabled' });
  if (!actionsFor(applicability.model).includes(input.action))
    return fail({ kind: 'invalid', field: 'action', reason: 'not-for-provider' });
  if (!(await mayRegister(deps, actor, applicability.provider, input.workerId)))
    return fail({ kind: 'forbidden' });
  const timing = timingProblem(
    applicability.provider,
    input.occurredAt,
    registrationDate,
    now,
    today,
  );
  if (timing !== null) return fail({ kind: 'invalid', field: 'occurredAt', reason: timing });

  const submission: Submission = {
    ...input,
    provider: applicability.provider,
    declarationReference: declaration?.declarationReference ?? '',
    registrationDate,
    state: 'prepared',
    leaseUntil: null,
    attempts: 0,
    receiptReference: null,
    problems: [],
    createdBy: actor.userId,
    createdAt: now,
    updatedAt: now,
  };
  // Stored before anything is sent: a crash from here on leaves a trace, never a silent send.
  if (!(await deps.submissions.create(submission))) {
    const winner = await deps.submissions.get(input.id);
    return winner === null ? fail({ kind: 'conflict', reason: 'mutation-reused' }) : ok(winner);
  }
  return dispatch(deps, submission);
}

async function dispatch(
  deps: OfficialAttendanceDeps,
  submission: Submission,
): Promise<Result<Submission>> {
  const provider = deps.providers.find((candidate) => candidate.id === submission.provider);
  if (provider === undefined)
    return fail({ kind: 'unavailable', reason: 'official-provider-not-enabled' });
  const now = deps.clock.now();
  const until = new Date(Date.parse(now) + DISPATCH_LEASE_MS).toISOString();
  if (nextState(submission.state, { kind: 'lease', until, now }, null) === null)
    return ok(submission);
  const leased = await deps.submissions.lease(submission.id, until, now);
  // Someone else holds it, or it moved on: report what is stored.
  if (leased === null) return ok((await deps.submissions.get(submission.id)) ?? submission);

  let outcome;
  try {
    outcome = await provider.register(leased);
  } catch {
    outcome = { kind: 'unknown' as const, note: 'provider-error' };
  }
  const settledAt = deps.clock.now();
  const settled =
    outcome.kind === 'received'
      ? await settle(
          deps,
          leased,
          { kind: 'receipt', reference: outcome.receiptReference },
          settledAt,
          outcome.receiptReference,
          [],
        )
      : outcome.kind === 'rejected'
        ? await settle(deps, leased, { kind: 'rejection' }, settledAt, null, outcome.problems)
        : await settle(deps, leased, { kind: 'unknown' }, settledAt, null, [outcome.note]);
  return ok(settled ?? (await deps.submissions.get(submission.id)) ?? leased);
}

async function settle(
  deps: OfficialAttendanceDeps,
  submission: Submission,
  event: Parameters<typeof nextState>[1],
  now: string,
  receiptReference: string | null,
  problems: readonly string[],
): Promise<Submission | null> {
  // An empty receipt is not a positive receipt: the outcome stays unknown.
  const to =
    nextState(submission.state, event, submission.leaseUntil) ??
    nextState(submission.state, { kind: 'unknown' }, submission.leaseUntil);
  if (to === null) return null;
  return deps.submissions.settle(
    submission.id,
    submission.state,
    to,
    to === 'received' ? receiptReference : null,
    to === 'received' ? [] : problems.length > 0 ? problems : ['empty-receipt'],
    now,
  );
}

/**
 * Settles a submission whose outcome is unknown, only through the provider's documented
 * lookup; administrators only. Never sends it again. A lease left behind by a crash first
 * becomes an unknown outcome. If the lookup cannot tell, a person reconciles it.
 */
export async function reconcileSubmission(
  deps: OfficialAttendanceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<Submission>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  let submission = await deps.submissions.get(id);
  if (submission === null) return fail({ kind: 'not-found' });
  const now = deps.clock.now();
  if (submission.state === 'dispatching') {
    const expired = nextState(
      submission.state,
      { kind: 'lease-expired', now },
      submission.leaseUntil,
    );
    if (expired === null) return ok(submission);
    submission =
      (await deps.submissions.settle(id, 'dispatching', expired, null, ['lease-expired'], now)) ??
      submission;
  }
  if (submission.state !== 'outcome-unknown' || isSettled(submission.state)) return ok(submission);
  const provider = deps.providers.find((candidate) => candidate.id === submission.provider);
  if (provider === undefined)
    return fail({ kind: 'unavailable', reason: 'official-provider-not-enabled' });
  const found = await provider.lookup(submission);
  if (found.kind !== 'found') return ok(submission);
  return ok(
    (await settle(
      deps,
      submission,
      { kind: 'receipt', reference: found.receiptReference },
      now,
      found.receiptReference,
      [],
    )) ?? submission,
  );
}
