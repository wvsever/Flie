import type { AgentFields, AgentPermissions } from '../domain/agents';

/** An agent as stored. Never the key or its hash. */
export interface StoredAgent extends AgentPermissions {
  readonly id: string;
  readonly displayName: string;
  readonly keyDays: number;
  readonly keyExpiresAt: string;
  readonly createdBy: string;
  readonly createdByName: string;
  readonly createdAt: string;
  readonly lastUsedAt: string | null;
  readonly revokedAt: string | null;
  readonly version: number;
}

export interface NewAgent extends AgentFields {
  readonly id: string;
  readonly keyExpiresAt: string;
  readonly createdAt: string;
}

export interface AgentStore {
  /** Agents that are not revoked first, then the most recently revoked. */
  list(): Promise<StoredAgent[]>;
  get(id: string): Promise<StoredAgent | null>;
  create(
    actorId: string,
    agent: NewAgent,
    keyHash: string,
    maxAgents: number,
  ): Promise<'created' | 'duplicate-id' | 'too-many'>;
  /** Replaces the key against the version read; false when it changed or was revoked. */
  replaceKey(
    actorId: string,
    id: string,
    key: { readonly hash: string; readonly days: number; readonly expiresAt: string },
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  revoke(actorId: string, id: string, now: string): Promise<void>;
  /** The agent holding this key, unless it is revoked or the key has ended. */
  findByKeyHash(keyHash: string, now: string): Promise<StoredAgent | null>;
  /** Notes the use, unless one was noted after `notedAfter`. */
  noteUse(id: string, now: string, notedAfter: string): Promise<void>;
}

/** The agent behind a request. Not an Actor: it can never be passed where a member is expected. */
export interface AgentActor extends AgentPermissions {
  readonly agentId: string;
  readonly displayName: string;
  readonly keyExpiresAt: string;
}
