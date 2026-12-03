/**
 * Multilingual crew messages (BC20, ADR 0034). Administrators, for any site, and supervisors, for
 * a site they supervise on the message's day, send a note to the crew of that site and day. Each
 * worker reads their own messages, in the language their phone shows, and confirms reading when
 * asked. Only the senders' side sees who confirmed; a worker sees only their own confirmation.
 */
import {
  crewOf,
  MAX_DAYS_AHEAD,
  readCrewMessage,
  RECENT_DAYS,
  sameMessage,
  SITE_HISTORY_DAYS,
} from '../domain/crew-messages';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type { CrewMessageStore, MyCrewMessage, SiteCrewMessage } from './crew-message-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { getWorksite, today, type SiteDeps } from './sites';

export interface CrewMessageDeps extends SiteDeps {
  readonly crewMessages: CrewMessageStore;
}

export interface SendOutcome {
  readonly id: string;
  /** How many workers the message went to. */
  readonly recipients: number;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

export interface ConfirmOutcome {
  readonly confirmedAt: string;
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Sends a message to the crew of a site on a day. The crew is fixed now: the workers assigned to
 * the site that day, without the sender. The browser chooses the id, so a repeated request returns
 * the message already sent; an id reused for another message is refused.
 */
export async function sendCrewMessage(
  deps: CrewMessageDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<SendOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const read = readCrewMessage(input, await today(deps));
  if (!read.ok)
    return fail({ kind: 'invalid', field: read.problem.field, reason: read.problem.reason });
  const draft = read.draft;

  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'not-found' });
  // A supervisor writes only to the crews they lead that day; any other site reads as unknown.
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, draft.date, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }

  const message = { ...draft, worksiteId };
  const existing = await deps.crewMessages.get(draft.id);
  if (existing !== null)
    return existing.sentBy === actor.userId && sameMessage(existing, message)
      ? ok({ id: draft.id, recipients: existing.recipients, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  const [assignments, sender] = await Promise.all([
    deps.store.listAssignmentsOn(draft.date),
    deps.store.findWorkerByUser(actor.userId),
  ]);
  const recipients = crewOf(assignments, worksiteId, sender?.id ?? null);
  if (recipients.length === 0) return fail({ kind: 'conflict', reason: 'no-crew' });

  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.crewMessages.create(message, recipients, actor.userId, now)) !== 'created')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ id: draft.id, recipients: recipients.length, replayed: false });
}

/** A site's recent and coming messages with who confirmed, for those who may see the site. */
export async function listSiteCrewMessages(
  deps: CrewMessageDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteCrewMessage[]>> {
  const site = await getWorksite(deps, actor, worksiteId);
  if (!site.ok) return site;
  const date = await today(deps);
  return ok(await deps.crewMessages.listForSite(worksiteId, addDays(date, -SITE_HISTORY_DAYS)));
}

/** The signed-in worker's messages of the past week and the next two, with their own confirmation. */
export async function myCrewMessages(
  deps: CrewMessageDeps,
  actor: Actor | null,
): Promise<Result<MyCrewMessage[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return ok([]);
  const date = await today(deps);
  return ok(
    await deps.crewMessages.listForWorker(
      worker.id,
      addDays(date, -RECENT_DAYS),
      addDays(date, MAX_DAYS_AHEAD),
    ),
  );
}

/**
 * The signed-in worker confirms they read a message sent to them. The phone chooses the mutation
 * id, so a confirmation sent again after a lost answer is a replay; confirming twice keeps the
 * first time. Another worker's message, or one that does not exist, reads as unknown.
 */
export async function confirmCrewMessage(
  deps: CrewMessageDeps,
  actor: Actor | null,
  messageId: string,
  input: unknown,
): Promise<Result<ConfirmOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return fail({ kind: 'not-found' });
  const state = await deps.crewMessages.recipient(messageId, worker.id);
  if (state === null) return fail({ kind: 'not-found' });
  if (state.confirmationId === mutationId && state.confirmedAt !== null)
    return ok({ confirmedAt: state.confirmedAt, replayed: true });
  if (await deps.crewMessages.confirmationUsed(mutationId))
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (!state.askConfirmation) return fail({ kind: 'conflict', reason: 'no-confirmation-asked' });
  if (state.confirmedAt !== null) return ok({ confirmedAt: state.confirmedAt, replayed: true });

  const now = new Date(deps.clock.now()).toISOString();
  if (await deps.crewMessages.confirm(messageId, worker.id, mutationId, now))
    return ok({ confirmedAt: now, replayed: false });
  // Confirmed meanwhile from another device: the first confirmation stands.
  const after = await deps.crewMessages.recipient(messageId, worker.id);
  const confirmedAt = after?.confirmedAt ?? null;
  return confirmedAt === null
    ? fail({ kind: 'conflict', reason: 'mutation-reused' })
    : ok({ confirmedAt, replayed: true });
}
