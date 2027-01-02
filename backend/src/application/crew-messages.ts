/**
 * Crew messages in each worker's language (BC20, ADR 0034).
 *
 * Senders: an administrator sends to the crew of any active site; a supervisor to the crew of a
 * site they supervise today. Both read the site's messages with every recipient's confirmation.
 * Recipients: a worker reads the messages sent to them and confirms one they were asked to.
 * Anyone else gets not-found, so other ids reveal nothing. The phone picks the version to show;
 * the server returns every version and stores no language preference.
 */
import {
  addDays,
  historyStart,
  isMessageDay,
  MAX_MESSAGES_PER_SITE_DAY,
  MESSAGE_PERIOD_DAYS,
  readMessageContent,
  sameContent,
  type MessageKind,
  type MessageLanguage,
  type MessageVersion,
} from '../domain/crew-messages';
import { instructionsClauseRecorded } from '../domain/chain';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { ChainStore } from './chain';
import type { CrewMessage, CrewMessageStore, MessageRecipient } from './crew-message-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface CrewMessageDeps extends SiteDeps {
  readonly crewMessages: CrewMessageStore;
}

/** What a sender sees: the message with every recipient. */
export interface SentMessage {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly kind: MessageKind;
  readonly originalLanguage: MessageLanguage;
  readonly requiresConfirmation: boolean;
  readonly versions: readonly MessageVersion[];
  readonly senderName: string;
  readonly sentAt: string;
  readonly recipients: readonly MessageRecipient[];
}

/** What a recipient sees: the message and their own confirmation, nobody else's. */
export interface ReceivedMessage {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly kind: MessageKind;
  readonly originalLanguage: MessageLanguage;
  readonly requiresConfirmation: boolean;
  readonly versions: readonly MessageVersion[];
  readonly senderName: string;
  readonly sentAt: string;
  readonly confirmedAt: string | null;
  readonly confirmedLanguage: MessageLanguage | null;
}

export interface SendOutcome {
  readonly message: SentMessage;
  /** True when this repeated a send already stored; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

const sentJson = (message: CrewMessage): SentMessage => ({
  id: message.id,
  worksiteId: message.worksiteId,
  siteLabel: message.siteLabel,
  date: message.date,
  kind: message.kind,
  originalLanguage: message.originalLanguage,
  requiresConfirmation: message.requiresConfirmation,
  versions: message.versions,
  senderName: message.senderName,
  sentAt: message.sentAt,
  recipients: message.recipients,
});

function receivedJson(message: CrewMessage, workerId: string): ReceivedMessage {
  const mine = message.recipients.find((recipient) => recipient.workerId === workerId);
  return {
    id: message.id,
    siteLabel: message.siteLabel,
    date: message.date,
    kind: message.kind,
    originalLanguage: message.originalLanguage,
    requiresConfirmation: message.requiresConfirmation,
    versions: message.versions,
    senderName: message.senderName,
    sentAt: message.sentAt,
    confirmedAt: mine?.confirmedAt ?? null,
    confirmedLanguage: mine?.confirmedLanguage ?? null,
  };
}

/**
 * Whether the actor may send to and read a site's messages: an administrator for every site, a
 * supervisor for the sites they supervise today. Workers are forbidden; a supervisor asking for
 * another site gets not-found. Derived from the session's role and assignments only.
 */
async function senderScope(
  deps: CrewMessageDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ actor: Actor; date: LocalDate }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const date = await today(deps);
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  return ok({ actor, date });
}

/**
 * A site's messages from the last 14 days, newest first, with every recipient. With a period, those
 * of its days, for administrators only: proof of what was said and who confirmed, as long as the
 * messages are kept (ADR 0034 amendment of 2 January 2027).
 */
export async function listSiteMessages(
  deps: CrewMessageDeps,
  actor: Actor | null,
  worksiteId: string,
  from: string | null = null,
  to: string | null = null,
): Promise<Result<SentMessage[]>> {
  const scope = await senderScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  if (from !== null || to !== null) {
    if (!hasPermission(scope.value.actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
    if (!isLocalDate(to)) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
    if (!isLocalDate(from) || from > to)
      return fail({ kind: 'invalid', field: 'from', reason: 'order' });
    if (addDays(from, MESSAGE_PERIOD_DAYS - 1) < to)
      return fail({ kind: 'invalid', field: 'from', reason: 'too-long' });
    return ok((await deps.crewMessages.listForSite(worksiteId, from, to)).map(sentJson));
  }
  const messages = await deps.crewMessages.listForSite(worksiteId, historyStart(scope.value.date));
  return ok(messages.map(sentJson));
}

/**
 * Sends a message to the site's crew on today or tomorrow. The recipients are fixed now: every
 * worker assigned to the site that day, except the sender. A repeated id with the same content
 * returns the stored message; a different one is `mutation-reused`.
 */
export async function sendCrewMessage(
  deps: CrewMessageDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<SendOutcome>> {
  const scope = await senderScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const sender = scope.value.actor;
  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const date = body['date'];
  if (!isMessageDay(date, scope.value.date))
    return fail({ kind: 'invalid', field: 'date', reason: 'today-or-tomorrow' });
  const content = readMessageContent(body);
  if (!content.ok) return fail({ kind: 'invalid', ...content.refusal });

  const existing = await deps.crewMessages.get(id);
  if (existing !== null) {
    const same =
      existing.sentBy === sender.userId &&
      existing.worksiteId === worksiteId &&
      existing.date === date &&
      sameContent(existing, content.content);
    return same
      ? ok({ message: sentJson(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'not-found' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((await deps.crewMessages.countForSiteDay(worksiteId, date)) >= MAX_MESSAGES_PER_SITE_DAY)
    return fail({ kind: 'conflict', reason: 'too-many-messages' });
  const crew = (await deps.crewMessages.crewOn(worksiteId, date)).filter(
    (member) => member.userId !== sender.userId,
  );
  if (crew.length === 0) return fail({ kind: 'conflict', reason: 'no-crew' });

  const result = await deps.crewMessages.create({
    id,
    worksiteId,
    date,
    ...content.content,
    sentBy: sender.userId,
    sentAt: new Date(deps.clock.now()).toISOString(),
    recipientWorkerIds: crew.map((member) => member.workerId),
  });
  const stored = await deps.crewMessages.get(id);
  if (stored === null) return fail({ kind: 'not-found' });
  if (result === 'duplicate-id') {
    // Sent at the same moment by another request with this id: answer as a replay if equal.
    return stored.sentBy === sender.userId && sameContent(stored, content.content)
      ? ok({ message: sentJson(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return ok({ message: sentJson(stored), replayed: false });
}

/** What the sender's form reads before sending, for the art. 31 note (ADR 0047 amendment). */
export interface CrewEmployers {
  readonly date: LocalDate;
  /**
   * One entry per recipient a message sent now would have: their employer that day, not who they
   * are. The sender sees the recipients' names once the message is sent, as before.
   */
  readonly crew: readonly {
    readonly employerId: string;
    readonly employerName: string;
    readonly ownCompany: boolean;
    readonly temporaryAgency: boolean;
  }[];
  /**
   * Whether the site's project chain records the instructions clause on a contract the company
   * itself is party to. False without a project, a chain or the company in it. Only this answer
   * leaves the chain: a supervisor reads no chain.
   */
  readonly instructionsClauseRecorded: boolean;
}

/**
 * The crew a message to a site on today or tomorrow would reach, with each member's employer
 * that day, and whether the site's chain records the art. 31 instructions clause (BC26, ADR 0047
 * amendment of 7 December 2026). The same senders as the messages: an administrator for every
 * site, a supervisor for a site they supervise today, 404 otherwise; workers 403. The browser
 * decides whether to show the note; nothing here blocks a message.
 */
export async function readCrewEmployers(
  deps: CrewMessageDeps & { readonly chain: ChainStore },
  actor: Actor | null,
  worksiteId: string,
  rawDate: string | null,
): Promise<Result<CrewEmployers>> {
  const scope = await senderScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  if (!isMessageDay(rawDate, scope.value.date))
    return fail({ kind: 'invalid', field: 'date', reason: 'today-or-tomorrow' });
  const date = rawDate;
  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'not-found' });
  const crew = (await deps.crewMessages.crewEmployersOn(worksiteId, date)).filter(
    (member) => member.userId !== scope.value.actor.userId,
  );
  const parties = site.projectId === null ? [] : await deps.chain.list(site.projectId);
  return ok({
    date,
    crew: crew.map(({ employerId, employerName, ownCompany, temporaryAgency }) => ({
      employerId,
      employerName,
      ownCompany,
      temporaryAgency,
    })),
    instructionsClauseRecorded: instructionsClauseRecorded(parties),
  });
}

/** The signed-in member's worker record, if any. */
async function ownWorkerId(deps: CrewMessageDeps, actor: Actor): Promise<string | null> {
  return (await deps.store.findWorkerByUser(actor.userId))?.id ?? null;
}

/** The messages sent to the signed-in person in the last 14 days, newest first. */
export async function myMessages(
  deps: CrewMessageDeps,
  actor: Actor | null,
): Promise<Result<ReceivedMessage[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const workerId = await ownWorkerId(deps, actor);
  if (workerId === null) return ok([]);
  const messages = await deps.crewMessages.listForWorker(workerId, historyStart(await today(deps)));
  return ok(messages.map((message) => receivedJson(message, workerId)));
}

/**
 * Records that the signed-in recipient read a message, in the language of the version they
 * were shown. The time is when Flie received it. A second confirmation returns the first.
 */
export async function confirmMessage(
  deps: CrewMessageDeps,
  actor: Actor | null,
  messageId: string,
  input: unknown,
): Promise<Result<ReceivedMessage>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const workerId = await ownWorkerId(deps, actor);
  const message = UUID.test(messageId) ? await deps.crewMessages.get(messageId) : null;
  if (
    workerId === null ||
    message === null ||
    !message.recipients.some((recipient) => recipient.workerId === workerId)
  )
    return fail({ kind: 'not-found' });
  if (!message.requiresConfirmation) return fail({ kind: 'conflict', reason: 'not-requested' });
  const language = asBody(input)['language'];
  const version = message.versions.find((candidate) => candidate.language === language);
  if (version === undefined)
    return fail({ kind: 'invalid', field: 'language', reason: 'not-a-version' });

  await deps.crewMessages.confirm(
    message.id,
    workerId,
    actor.userId,
    version.language,
    new Date(deps.clock.now()).toISOString(),
  );
  const stored = await deps.crewMessages.get(message.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(receivedJson(stored, workerId));
}
