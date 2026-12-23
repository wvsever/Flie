/**
 * Proposals (ADR 0071, step 2): an agent proposes a paper for the dossier, and an administrator
 * records or rejects it, one at a time. Until then nothing else in Flie reads it.
 */
import {
  MAX_WAITING_PROPOSALS,
  changedFields,
  looksSame,
  readProposal,
  sameContent,
  type ProposalContent,
  type ProposalState,
  type ProposedPaper,
} from '../domain/agent-proposals';
import { localDateIn } from '../domain/dates';
import { readDocument, type DocumentKind, type DossierDocument } from '../domain/dossier';
import type { AgentActor } from './agent-ports';
import { agentSubjects } from './agents';
import { dossierAdministrator, newDocument, shownEngagement, type DossierDeps } from './dossier';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface StoredProposal {
  readonly id: string;
  readonly agentId: string;
  readonly agentName: string;
  readonly state: ProposalState;
  readonly kind: DocumentKind;
  /** Only while it waits. */
  readonly content: ProposalContent | null;
  readonly createdAt: string;
  readonly decidedAt: string | null;
}

export interface AgentProposalStore {
  get(id: string): Promise<StoredProposal | null>;
  /** The agent's waiting proposals first, then its latest decided ones. */
  listOf(agentId: string): Promise<StoredProposal[]>;
  /** Waiting proposals, the oldest first. */
  waiting(limit: number): Promise<StoredProposal[]>;
  countWaiting(): Promise<number>;
  create(
    agentId: string,
    id: string,
    content: ProposalContent,
    maxWaiting: number,
    now: string,
  ): Promise<'created' | 'duplicate-id' | 'too-many'>;
  /** Each returns false when the proposal no longer waits. */
  withdraw(agentId: string, id: string, now: string): Promise<boolean>;
  reject(actorId: string, id: string, now: string): Promise<boolean>;
  /** Marks the proposal and adds the document in one batch: both, or neither. */
  record(
    actorId: string,
    id: string,
    document: DossierDocument,
    changed: readonly string[],
    now: string,
  ): Promise<boolean>;
}

export interface ProposalDeps extends DossierDeps {
  readonly proposals: AgentProposalStore;
}

/** What an agent sees of its own proposal: never who decided, nor what was recorded instead. */
export interface AgentProposal {
  readonly id: string;
  readonly state: ProposalState;
  readonly kind: DocumentKind;
  readonly companyId: string | null;
  readonly workerId: string | null;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  readonly validFrom: string | null;
  readonly validUntil: string | null;
  readonly source: string | null;
  readonly createdAt: string;
  readonly decidedAt: string | null;
}

/** What an administrator reviews. */
export interface ProposalToReview extends ProposedPaper {
  readonly id: string;
  readonly agentName: string;
  readonly source: string;
  readonly createdAt: string;
  readonly workerId: string | null;
  readonly employerId: string | null;
  readonly subjectName: string;
  /** For a worker, so that two people with the same name can be told apart. */
  readonly workerEmployerName: string | null;
  /** The subject's current papers of the same kind. */
  readonly current: readonly {
    readonly id: string;
    readonly label: string | null;
    readonly reference: string | null;
    readonly validFrom: string;
    readonly validUntil: string | null;
    readonly looksSame: boolean;
  }[];
}

/** Shown at once; the rest follow as these are decided. */
const REVIEW_PAGE = 50;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const asBody = (body: unknown): Readonly<Record<string, unknown>> =>
  typeof body === 'object' && body !== null && !Array.isArray(body)
    ? (body as Readonly<Record<string, unknown>>)
    : {};

const forAgent = ({
  id,
  state,
  kind,
  content,
  createdAt,
  decidedAt,
}: StoredProposal): AgentProposal => ({
  id,
  state,
  kind,
  companyId: content?.employerId ?? null,
  workerId: content?.workerId ?? null,
  label: content?.label ?? null,
  reference: content?.reference ?? null,
  issuingCountry: content?.issuingCountry ?? null,
  validFrom: content?.validFrom ?? null,
  validUntil: content?.validUntil ?? null,
  source: content?.source ?? null,
  createdAt,
  decidedAt,
});

/** Proposes a paper under an id the agent chooses; the same request again returns it. */
export async function proposePaper(
  deps: ProposalDeps,
  agent: AgentActor | null,
  raw: unknown,
): Promise<Result<{ readonly proposal: AgentProposal; readonly replayed: boolean }>> {
  if (agent === null) return fail({ kind: 'unauthenticated' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readProposal(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { content } = read;

  const existing = await deps.proposals.get(id);
  if (existing !== null)
    // A decided proposal keeps no contents to compare, only its kind.
    return existing.agentId === agent.agentId &&
      existing.kind === content.kind &&
      (existing.content === null || sameContent(existing.content, content))
      ? ok({ proposal: forAgent(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // Only a subject this agent may read; another id answers 404 and reveals nothing.
  const { companies, workers } = await agentSubjects(deps, agent);
  const known =
    content.workerId === null
      ? companies.some((company) => company.id === content.employerId)
      : workers.some((worker) => worker.id === content.workerId);
  if (!known) return fail({ kind: 'not-found' });

  const outcome = await deps.proposals.create(
    agent.agentId,
    id,
    content,
    MAX_WAITING_PROPOSALS,
    deps.clock.now(),
  );
  if (outcome === 'too-many') return fail({ kind: 'conflict', reason: 'too-many-proposals' });
  const stored = await deps.proposals.get(id);
  return outcome === 'duplicate-id' || stored === null
    ? fail({ kind: 'conflict', reason: 'mutation-reused' })
    : ok({ proposal: forAgent(stored), replayed: false });
}

export async function listOwnProposals(
  deps: ProposalDeps,
  agent: AgentActor | null,
): Promise<Result<AgentProposal[]>> {
  if (agent === null) return fail({ kind: 'unauthenticated' });
  return ok((await deps.proposals.listOf(agent.agentId)).map(forAgent));
}

/** Withdraws the agent's own waiting proposal. Withdrawing it again returns it unchanged. */
export async function withdrawProposal(
  deps: ProposalDeps,
  agent: AgentActor | null,
  id: string,
): Promise<Result<AgentProposal>> {
  if (agent === null) return fail({ kind: 'unauthenticated' });
  const before = UUID.test(id) ? await deps.proposals.get(id) : null;
  if (before === null || before.agentId !== agent.agentId) return fail({ kind: 'not-found' });
  await deps.proposals.withdraw(agent.agentId, id, deps.clock.now());
  const after = await deps.proposals.get(id);
  if (after === null) return fail({ kind: 'not-found' });
  return after.state === 'withdrawn'
    ? ok(forAgent(after))
    : fail({ kind: 'conflict', reason: 'proposal-decided' });
}

export async function countProposals(
  deps: ProposalDeps,
  actor: Actor | null,
): Promise<Result<number>> {
  const allowed = dossierAdministrator(actor);
  return allowed.ok ? ok(await deps.proposals.countWaiting()) : allowed;
}

/** The oldest waiting proposals, each beside the subject's current papers of that kind. */
export async function listProposals(
  deps: ProposalDeps,
  actor: Actor | null,
): Promise<Result<{ readonly waiting: number; readonly proposals: readonly ProposalToReview[] }>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const [waiting, stored, timeZone] = await Promise.all([
    deps.proposals.countWaiting(),
    deps.proposals.waiting(REVIEW_PAGE),
    deps.companyTimeZone(),
  ]);
  if (stored.length === 0) return ok({ waiting, proposals: [] });
  const today = localDateIn(new Date(deps.clock.now()), timeZone);
  const unique = (ids: readonly (string | null | undefined)[]): string[] => [
    ...new Set(ids.filter((id): id is string => typeof id === 'string')),
  ];
  const workerIds = unique(stored.map((p) => p.content?.workerId));
  const employerIds = unique(stored.map((p) => p.content?.employerId));
  const [crew, employers, documents] = await Promise.all([
    deps.store.crewRecords(workerIds),
    deps.store.listEmployers(),
    deps.dossier.listCurrentFor({ workerIds, employerIds }),
  ]);
  const workerNames = new Map(crew.workers.map((w) => [w.id, w.displayName]));
  const employerNames = new Map(employers.map((e) => [e.id, e.displayName]));

  const proposals = stored.flatMap(({ id, agentName, createdAt, content }) => {
    if (content === null) return [];
    const { workerId, employerId, source, ...paper } = content;
    const engagement =
      workerId === null
        ? null
        : shownEngagement(
            crew.engagements.filter((e) => e.workerId === workerId),
            today,
          );
    return [
      {
        id,
        agentName,
        source,
        createdAt,
        workerId,
        employerId,
        ...paper,
        subjectName:
          (workerId === null ? employerNames.get(employerId ?? '') : workerNames.get(workerId)) ??
          '',
        workerEmployerName:
          engagement === null ? null : (employerNames.get(engagement.employerId) ?? null),
        current: documents
          .filter(
            (d) => d.kind === paper.kind && d.workerId === workerId && d.employerId === employerId,
          )
          .map((d) => ({
            id: d.id,
            label: d.label,
            reference: d.reference,
            validFrom: d.validFrom,
            validUntil: d.validUntil,
            looksSame: looksSame(paper, d),
          })),
      },
    ];
  });
  return ok({ waiting, proposals });
}

async function waitingProposal(
  deps: ProposalDeps,
  id: string,
): Promise<Result<StoredProposal & { readonly content: ProposalContent }>> {
  const proposal = UUID.test(id) ? await deps.proposals.get(id) : null;
  if (proposal === null) return fail({ kind: 'not-found' });
  const { content } = proposal;
  return content === null
    ? fail({ kind: 'conflict', reason: 'proposal-decided' })
    : ok({ ...proposal, content });
}

/**
 * Adds the document as this administrator, under the rules of adding one by hand, and marks the
 * proposal. A field left out keeps the proposed value; whose paper it is cannot be changed.
 */
export async function recordProposal(
  deps: ProposalDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<DossierDocument>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const waiting = await waitingProposal(deps, id);
  if (!waiting.ok) return waiting;
  const { workerId, employerId, kind, label, reference, issuingCountry, validFrom, validUntil } =
    waiting.value.content;
  const proposed = { kind, label, reference, issuingCountry, validFrom, validUntil };
  const read = readDocument(
    { ...proposed, ...asBody(raw) },
    workerId === null ? 'employer' : 'worker',
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const document = await newDocument(
    deps,
    allowed.value,
    { id: deps.random.uuid(), workerId, employerId },
    read.fields,
  );
  if (!document.ok) return document;
  return (await deps.proposals.record(
    allowed.value.userId,
    id,
    document.value,
    changedFields(proposed, read.fields),
    deps.clock.now(),
  ))
    ? document
    : fail({ kind: 'conflict', reason: 'proposal-decided' });
}

/** Rejects a proposal; its contents are deleted at once. */
export async function rejectProposal(
  deps: ProposalDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<null>> {
  const allowed = dossierAdministrator(actor);
  if (!allowed.ok) return allowed;
  const waiting = await waitingProposal(deps, id);
  if (!waiting.ok) return waiting;
  return (await deps.proposals.reject(allowed.value.userId, id, deps.clock.now()))
    ? ok(null)
    : fail({ kind: 'conflict', reason: 'proposal-decided' });
}
