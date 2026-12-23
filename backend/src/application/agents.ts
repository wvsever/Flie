/**
 * The company's own agents (ADR 0071): administrators make, re-key and revoke them, and an agent
 * reads the few fields its permissions name. What it proposes is in agent-proposals.ts.
 */
import {
  AGENT_KEY_PREFIX,
  AGENT_NAME_MAX,
  DEFAULT_KEY_DAYS,
  MAX_AGENTS,
  agentState,
  keyExpiry,
  plausibleAgentKey,
  readAgent,
  readKeyDays,
  type AgentState,
} from '../domain/agents';
import { KEPT_FROM_AGENTS } from '../domain/agent-proposals';
import { localDateIn } from '../domain/dates';
import type { DocumentKind } from '../domain/dossier';
import { hasPermission } from '../domain/roles';
import type { Engagement } from '../domain/sites';
import type { AgentActor, AgentStore, StoredAgent } from './agent-ports';
import { shownEngagement, type DossierStore } from './dossier';
import type { Actor, Clock, Random, TokenHasher } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface AgentDeps {
  readonly agents: AgentStore;
  readonly clock: Clock;
  readonly random: Random;
  readonly hash: TokenHasher;
}

export interface AgentReadDeps {
  readonly store: SiteStore;
  readonly dossier: DossierStore;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
}

export interface AgentView extends Omit<
  StoredAgent,
  'createdBy' | 'keyDays' | 'clientId' | 'creatorIsAdministrator'
> {
  /** The web address of the assistant connected by signing in; null for an agent with a key. */
  readonly connectedWith: string | null;
  readonly state: AgentState;
}

export interface AgentWithKey {
  readonly agent: AgentView;
  /** Only on the answer that made it; a replayed request gets null. */
  readonly key: string | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const USE_NOTED_EVERY_MS = 3_600_000;
const asBody = (body: unknown): Readonly<Record<string, unknown>> =>
  typeof body === 'object' && body !== null && !Array.isArray(body)
    ? (body as Readonly<Record<string, unknown>>)
    : {};

function view(agent: StoredAgent, now: string): AgentView {
  return {
    id: agent.id,
    displayName: agent.displayName,
    companyPapers: agent.companyPapers,
    workerPapers: agent.workerPapers,
    keyExpiresAt: agent.keyExpiresAt,
    createdByName: agent.createdByName,
    createdAt: agent.createdAt,
    lastUsedAt: agent.lastUsedAt,
    revokedAt: agent.revokedAt,
    version: agent.version,
    connectedWith: agent.clientId === null ? null : new URL(agent.clientId).hostname,
    state: agentState(agent, now),
  };
}

/** Whoever makes an agent hands out access, so the same permission as managing members. */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'members:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function listAgents(
  deps: AgentDeps,
  actor: Actor | null,
): Promise<Result<AgentView[]>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = deps.clock.now();
  return ok((await deps.agents.list()).map((agent) => view(agent, now)));
}

async function answer(
  deps: AgentDeps,
  id: string,
  key: string | null,
): Promise<Result<AgentWithKey>> {
  const stored = await deps.agents.get(id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ agent: view(stored, deps.clock.now()), key });
}

/** Makes an agent under a client-chosen id. The same request again answers without the key. */
export async function createAgent(
  deps: AgentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<AgentWithKey>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readAgent(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;

  const existing = await deps.agents.get(id);
  if (existing !== null)
    return existing.createdBy === allowed.value.userId &&
      existing.displayName === fields.displayName &&
      existing.companyPapers === fields.companyPapers &&
      existing.workerPapers === fields.workerPapers &&
      existing.keyDays === fields.keyDays &&
      existing.version === 1
      ? answer(deps, id, null)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const now = deps.clock.now();
  const key = AGENT_KEY_PREFIX + deps.random.token();
  const outcome = await deps.agents.create(
    allowed.value.userId,
    { id, ...fields, keyExpiresAt: keyExpiry(now, fields.keyDays), createdAt: now },
    await deps.hash(key),
    MAX_AGENTS,
  );
  if (outcome === 'too-many') return fail({ kind: 'conflict', reason: 'too-many-agents' });
  if (outcome === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return answer(deps, id, key);
}

/** Gives the agent a new key; the old one stops at once. */
export async function replaceAgentKey(
  deps: AgentDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<AgentWithKey>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const agent = UUID.test(id) ? await deps.agents.get(id) : null;
  if (agent === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const days = readKeyDays(body['keyDays']);
  if (!days.ok) return fail({ kind: 'invalid', field: days.field, reason: days.reason });
  if (agent.revokedAt !== null) return fail({ kind: 'conflict', reason: 'agent-revoked' });
  if (agent.clientId !== null) return fail({ kind: 'conflict', reason: 'agent-has-no-key' });
  const now = deps.clock.now();
  const key = AGENT_KEY_PREFIX + deps.random.token();
  const replaced = await deps.agents.replaceKey(
    allowed.value.userId,
    id,
    { hash: await deps.hash(key), days: days.days, expiresAt: keyExpiry(now, days.days) },
    version,
    now,
  );
  return replaced ? answer(deps, id, key) : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Ends an agent for good, with its waiting proposals. Revoking a revoked agent returns it unchanged. */
export async function revokeAgent(
  deps: AgentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<AgentView>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id) || (await deps.agents.get(id)) === null) return fail({ kind: 'not-found' });
  await deps.agents.revoke(allowed.value.userId, id, deps.clock.now());
  const result = await answer(deps, id, null);
  return result.ok ? ok(result.value.agent) : result;
}

export interface Assistant {
  readonly clientId: string;
  readonly clientName: string;
}

/**
 * Connects an assistant for the administrator who agreed (ADR 0076): an agent without a key.
 * Agreeing again renews the same connection, with the permissions chosen now.
 */
export async function connectAgent(
  deps: AgentDeps,
  actor: Actor | null,
  assistant: Assistant,
  raw: unknown,
): Promise<Result<{ readonly agentId: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readAgent({
    ...asBody(raw),
    displayName: assistant.clientName.trim().slice(0, AGENT_NAME_MAX),
    keyDays: DEFAULT_KEY_DAYS,
  });
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const now = deps.clock.now();
  const outcome = await deps.agents.connect(
    allowed.value.userId,
    assistant.clientId,
    {
      id: deps.random.uuid(),
      ...read.fields,
      keyExpiresAt: keyExpiry(now, read.fields.keyDays),
      createdAt: now,
    },
    await deps.hash(deps.random.token()),
    MAX_AGENTS,
  );
  if (outcome === 'too-many') return fail({ kind: 'conflict', reason: 'too-many-agents' });
  if (outcome === 'busy') return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ agentId: outcome.id });
}

/** Only administrators may see or answer an assistant's request to connect. */
export const mayConnect = administrator;

/** The agent behind a token, read on every request; null once its connection has ended. */
export async function connectedAgent(deps: AgentDeps, id: string): Promise<AgentActor | null> {
  const now = deps.clock.now();
  const agent = UUID.test(id) ? await deps.agents.get(id) : null;
  if (agent === null || agent.clientId === null || agentState(agent, now) !== 'active') return null;
  return inUse(deps, agent, now);
}

/** The agent holding a key; null for anything else. Read on every request, so revoking is immediate. */
export async function authenticateAgent(
  deps: AgentDeps,
  key: string | null,
): Promise<AgentActor | null> {
  if (key === null || !plausibleAgentKey(key)) return null;
  const now = deps.clock.now();
  const agent = await deps.agents.findByKeyHash(await deps.hash(key), now);
  return agent === null ? null : inUse(deps, agent, now);
}

async function inUse(deps: AgentDeps, agent: StoredAgent, now: string): Promise<AgentActor> {
  const notedAfter = new Date(Date.parse(now) - USE_NOTED_EVERY_MS).toISOString();
  if (agent.lastUsedAt === null || agent.lastUsedAt < notedAfter)
    await deps.agents.noteUse(agent.id, now, notedAfter);
  return {
    agentId: agent.id,
    displayName: agent.displayName,
    companyPapers: agent.companyPapers,
    workerPapers: agent.workerPapers,
    keyExpiresAt: agent.keyExpiresAt,
  };
}

/** What an agent may read of a document: no note, no "seen" mark, no version. */
export interface AgentPaper {
  readonly id: string;
  readonly companyId: string | null;
  readonly workerId: string | null;
  readonly kind: DocumentKind;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
}

export interface AgentPapers {
  /** The company's date, so the agent need not guess it. */
  readonly today: string;
  readonly companies: readonly { readonly id: string; readonly name: string }[];
  readonly workers: readonly {
    readonly id: string;
    readonly name: string;
    readonly employerName: string;
  }[];
  readonly papers: readonly AgentPaper[];
}

/**
 * Whom this agent may read about and propose papers for: active subcontractors with company
 * papers, and active workers engaged today or starting within 30 days with worker papers.
 */
export async function agentSubjects(
  deps: AgentReadDeps,
  agent: AgentActor,
): Promise<Pick<AgentPapers, 'today' | 'companies' | 'workers'>> {
  const [employers, today] = await Promise.all([
    deps.store.listEmployers(),
    deps.companyTimeZone().then((timeZone) => localDateIn(new Date(deps.clock.now()), timeZone)),
  ]);
  const companies = agent.companyPapers
    ? employers
        .filter((employer) => employer.state === 'active' && !employer.ownCompany)
        .map((employer) => ({ id: employer.id, name: employer.displayName }))
    : [];

  let workers: AgentPapers['workers'] = [];
  if (agent.workerPapers) {
    const [everyone, engagements] = await Promise.all([
      deps.store.listWorkers(),
      deps.store.listEngagements(),
    ]);
    const employerNames = new Map(employers.map((e) => [e.id, e.displayName]));
    const byWorker = new Map<string, Engagement[]>();
    for (const engagement of engagements)
      byWorker.set(engagement.workerId, [...(byWorker.get(engagement.workerId) ?? []), engagement]);
    workers = everyone.flatMap((worker) => {
      if (!worker.active || worker.erased) return [];
      const engagement = shownEngagement(byWorker.get(worker.id) ?? [], today);
      if (engagement === null) return [];
      const employerName = employerNames.get(engagement.employerId) ?? '';
      return [{ id: worker.id, name: worker.displayName, employerName }];
    });
  }

  return { today, companies, workers };
}

/**
 * The subjects an agent may match a paper to, with their current papers. Every field is listed
 * here by name, so a column added to a record never reaches an agent by itself.
 */
export async function readAgentPapers(
  deps: AgentReadDeps,
  agent: AgentActor | null,
): Promise<Result<AgentPapers>> {
  if (agent === null) return fail({ kind: 'unauthenticated' });
  const { today, companies, workers } = await agentSubjects(deps, agent);
  const documents = await deps.dossier.listCurrentFor({
    employerIds: companies.map((company) => company.id),
    workerIds: workers.map((worker) => worker.id),
  });
  return ok({
    today,
    companies,
    workers,
    papers: documents
      .filter((document) => !KEPT_FROM_AGENTS.includes(document.kind))
      .map((document) => ({
        id: document.id,
        companyId: document.employerId,
        workerId: document.workerId,
        kind: document.kind,
        label: document.label,
        reference: document.reference,
        issuingCountry: document.issuingCountry,
        validFrom: document.validFrom,
        validUntil: document.validUntil,
      })),
  });
}
