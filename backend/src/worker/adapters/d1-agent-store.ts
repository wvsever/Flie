import type { AgentStore, NewAgent, StoredAgent } from '../../application/agent-ports';
import { CLEAR_PROPOSAL } from './d1-agent-proposal-store';
import { CLEAR_SEALED_PROPOSALS } from './d1-work-permits';

interface Row {
  id: string;
  display_name: string;
  company_papers: number;
  worker_papers: number;
  key_days: number;
  key_expires_at: string;
  created_by: string;
  created_by_name: string;
  created_at: string;
  last_used_at: string | null;
  revoked_at: string | null;
  version: number;
  client_id: string | null;
  creator_is_administrator: number;
}

// Never the key hash: only WHERE clauses read it.
const SELECT = `SELECT a.id, a.display_name, a.company_papers, a.worker_papers, a.key_days,
    a.key_expires_at, a.created_by, u.display_name AS created_by_name, a.created_at,
    a.last_used_at, a.revoked_at, a.version, a.client_id,
    (u.status = 'active' AND u.role = 'admin') AS creator_is_administrator
  FROM agents a JOIN users u ON u.id = a.created_by`;

const toAgent = (r: Row): StoredAgent => ({
  id: r.id,
  displayName: r.display_name,
  companyPapers: r.company_papers === 1,
  workerPapers: r.worker_papers === 1,
  keyDays: r.key_days,
  keyExpiresAt: r.key_expires_at,
  createdBy: r.created_by,
  createdByName: r.created_by_name,
  createdAt: r.created_at,
  lastUsedAt: r.last_used_at,
  revokedAt: r.revoked_at,
  version: r.version,
  clientId: r.client_id,
  creatorIsAdministrator: r.creator_is_administrator === 1,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);
const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) === 1;

/** Agents in D1 (ADR 0071). Each change writes its audit event in the same batch. */
export class D1AgentStore implements AgentStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** Written only when the statement before it changed the agent. */
  private audit(actorId: string, action: string, id: string, now: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'agent', id, ?, json_object('companyPapers', company_papers,
           'workerPapers', worker_papers, 'keyDays', key_days, 'version', version)
         FROM agents WHERE id = ? AND changes() = 1`,
      )
      .bind(this.newId(), actorId, action, now, id);
  }

  async list(): Promise<StoredAgent[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} ORDER BY a.revoked_at IS NOT NULL, a.revoked_at DESC, a.created_at, a.id LIMIT 50`,
      )
      .all<Row>();
    return rows.results.map(toAgent);
  }

  async get(id: string): Promise<StoredAgent | null> {
    const row = await this.db.prepare(`${SELECT} WHERE a.id = ?`).bind(id).first<Row>();
    return row === null ? null : toAgent(row);
  }

  async create(
    actorId: string,
    agent: NewAgent,
    keyHash: string,
    maxAgents: number,
  ): Promise<'created' | 'duplicate-id' | 'too-many'> {
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO agents (id, display_name, company_papers, worker_papers, key_hash,
               key_expires_at, key_days, created_by, created_at)
             SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?
             WHERE (SELECT count(*) FROM agents WHERE revoked_at IS NULL) < ?`,
          )
          .bind(
            agent.id,
            agent.displayName,
            Number(agent.companyPapers),
            Number(agent.workerPapers),
            keyHash,
            agent.keyExpiresAt,
            agent.keyDays,
            actorId,
            agent.createdAt,
            maxAgents,
          ),
        this.audit(actorId, 'agent.created', agent.id, agent.createdAt),
      ]);
      return changed(inserted) ? 'created' : 'too-many';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async connect(
    actorId: string,
    clientId: string,
    agent: NewAgent,
    unusableHash: string,
    maxAgents: number,
  ): Promise<{ readonly id: string } | 'too-many' | 'busy'> {
    const current = await this.db
      .prepare(
        'SELECT id FROM agents WHERE created_by = ? AND client_id = ? AND revoked_at IS NULL',
      )
      .bind(actorId, clientId)
      .first<{ id: string }>();
    if (current !== null) {
      const [renewed] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE agents SET display_name = ?, company_papers = ?, worker_papers = ?,
               key_expires_at = ?, key_days = ?, version = version + 1
             WHERE id = ? AND revoked_at IS NULL`,
          )
          .bind(
            agent.displayName,
            Number(agent.companyPapers),
            Number(agent.workerPapers),
            agent.keyExpiresAt,
            agent.keyDays,
            current.id,
          ),
        this.audit(actorId, 'agent.reconnected', current.id, agent.createdAt),
      ]);
      return changed(renewed) ? current : 'busy';
    }
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO agents (id, display_name, company_papers, worker_papers, key_hash,
               key_expires_at, key_days, created_by, created_at, client_id)
             SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
             WHERE (SELECT count(*) FROM agents WHERE revoked_at IS NULL) < ?`,
          )
          .bind(
            agent.id,
            agent.displayName,
            Number(agent.companyPapers),
            Number(agent.workerPapers),
            unusableHash,
            agent.keyExpiresAt,
            agent.keyDays,
            actorId,
            agent.createdAt,
            clientId,
            maxAgents,
          ),
        this.audit(actorId, 'agent.connected', agent.id, agent.createdAt),
      ]);
      return changed(inserted) ? { id: agent.id } : 'too-many';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'busy';
      throw error;
    }
  }

  async replaceKey(
    actorId: string,
    id: string,
    key: { readonly hash: string; readonly days: number; readonly expiresAt: string },
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE agents SET key_hash = ?, key_days = ?, key_expires_at = ?, version = version + 1
           WHERE id = ? AND version = ? AND revoked_at IS NULL AND client_id IS NULL`,
        )
        .bind(key.hash, key.days, key.expiresAt, id, expectedVersion),
      this.audit(actorId, 'agent.key-replaced', id, now),
    ]);
    return changed(updated);
  }

  async revoke(actorId: string, id: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `UPDATE agents SET revoked_at = ?, revoked_by = ?, version = version + 1
           WHERE id = ? AND revoked_at IS NULL`,
        )
        .bind(now, actorId, id),
      this.audit(actorId, 'agent.revoked', id, now),
      // A revoked agent may have been misled or its key leaked: nothing it proposed keeps waiting.
      this.db
        .prepare(
          `UPDATE agent_proposals SET state = 'withdrawn', decided_at = ?, decided_by = ?, ${CLEAR_PROPOSAL}
           WHERE agent_id = ? AND state = 'waiting'`,
        )
        .bind(now, actorId, id),
      this.db.prepare(CLEAR_SEALED_PROPOSALS),
      // The tokens of a connected assistant (ADR 0076). ';' is the character after ':'.
      this.db
        .prepare(
          `DELETE FROM oauth_records WHERE (key >= 'grant:' || ?1 || ':' AND key < 'grant:' || ?1 || ';')
             OR (key >= 'token:' || ?1 || ':' AND key < 'token:' || ?1 || ';')`,
        )
        .bind(id),
    ]);
  }

  async findByKeyHash(keyHash: string, now: string): Promise<StoredAgent | null> {
    const row = await this.db
      .prepare(
        `${SELECT} WHERE a.key_hash = ? AND a.client_id IS NULL AND a.revoked_at IS NULL AND a.key_expires_at > ?`,
      )
      .bind(keyHash, now)
      .first<Row>();
    return row === null ? null : toAgent(row);
  }

  async noteUse(id: string, now: string, notedAfter: string): Promise<void> {
    await this.db
      .prepare(
        'UPDATE agents SET last_used_at = ? WHERE id = ? AND (last_used_at IS NULL OR last_used_at < ?)',
      )
      .bind(now, id, notedAfter)
      .run();
  }
}
