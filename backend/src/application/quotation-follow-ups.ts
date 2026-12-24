/**
 * Following up quotations without an answer (BC69, ADR 0134), for administrators only, reads
 * included. The list holds each quotation's newest version while it waits for the customer or was
 * refused, so an accepted one leaves it by itself. Flie sends nothing.
 */
import {
  readFollowUp,
  sameFollowUp,
  type FollowUp,
  type FollowUpFields,
} from '../domain/quotation-follow-ups';
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import type { StoredRevision } from './quotations';
import { fail, ok, type Result } from './result';

export interface ListedFollowUp extends FollowUpFields {
  readonly revisionId: string;
  readonly quotationId: string;
  readonly projectLabel: string;
  readonly title: string;
  readonly number: number;
  readonly state: 'in-review' | 'rejected';
  readonly sentAt: string;
  readonly decidedAt: string | null;
  readonly grossCents: number;
  /** 0 until something was saved for this version. */
  readonly version: number;
}

export interface FollowUpStore {
  list(): Promise<ListedFollowUp[]>;
  get(revisionId: string): Promise<FollowUp | null>;
  /** Writes `value` over the version before it (none for version 1); false when that changed. */
  save(value: FollowUp, actorId: string, at: string): Promise<boolean>;
}

export interface FollowUpDeps {
  readonly followUps: FollowUpStore;
  readonly quotations: { getRevision(id: string): Promise<StoredRevision | null> };
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'quotations:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listFollowUps(
  deps: FollowUpDeps,
  actor: Actor | null,
): Promise<Result<{ readonly followUps: readonly ListedFollowUp[] }>> {
  const allowed = office(actor);
  return allowed.ok ? ok({ followUps: await deps.followUps.list() }) : allowed;
}

/** The days and the reason of one version, also of an accepted one; empty at version 0. */
export async function getFollowUp(
  deps: FollowUpDeps,
  actor: Actor | null,
  revisionId: string,
): Promise<Result<FollowUp>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(revisionId) || (await deps.quotations.getRevision(revisionId)) === null)
    return fail({ kind: 'not-found' });
  return ok(
    (await deps.followUps.get(revisionId)) ?? {
      revisionId,
      validUntil: null,
      askAgainOn: null,
      lostReason: null,
      version: 0,
    },
  );
}

/** Saves the days and the reason of one version (version 0 the first time); a repeat answers alike. */
export async function saveFollowUp(
  deps: FollowUpDeps,
  actor: Actor | null,
  revisionId: string,
  raw: unknown,
): Promise<Result<FollowUp>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const revision = UUID.test(revisionId) ? await deps.quotations.getRevision(revisionId) : null;
  if (revision === null) return fail({ kind: 'not-found' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readFollowUp(body, revision.state);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.followUps.get(revisionId);
  if (
    stored !== null &&
    sameFollowUp(stored, read.fields) &&
    (stored.version === version || stored.version === version + 1)
  )
    return ok(stored);
  const next: FollowUp = { revisionId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (stored?.version ?? 0) === version &&
    (await deps.followUps.save(next, allowed.value.userId, at))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
