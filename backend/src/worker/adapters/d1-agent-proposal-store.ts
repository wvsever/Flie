import type { AgentProposalStore, StoredProposal } from '../../application/agent-proposals';
import type { ProposalContent, ProposalState } from '../../domain/agent-proposals';
import type { DocumentKind, DossierDocument } from '../../domain/dossier';
import { openRecord } from '../../application/sealed-records';
import { D1DossierStore } from './d1-dossier-store';
import {
  CLEAR_SEALED_PROPOSALS,
  noSealer,
  PROPOSAL_SCOPE,
  requireKey,
  SEALED_SOURCE,
  sealProposal,
  type ProposalFacts,
  type Sealer,
} from './d1-work-permits';

interface Row {
  id: string;
  agent_id: string;
  agent_name: string;
  state: ProposalState;
  kind: DocumentKind;
  worker_id: string | null;
  employer_id: string | null;
  label: string | null;
  reference: string | null;
  issuing_country: string | null;
  valid_from: string | null;
  valid_until: string | null;
  source: string | null;
  /** The facts of a work permit, encrypted (ADR 0209). */
  sealed: string | null;
  created_at: string;
  decided_at: string | null;
}

const SELECT = `SELECT p.*, a.display_name AS agent_name, s.sealed
  FROM agent_proposals p JOIN agents a ON a.id = p.agent_id
  LEFT JOIN sealed_permit_proposals s ON s.id = p.id`;

/** What a proposal said goes as soon as it no longer waits. */
export const CLEAR_PROPOSAL = `worker_id = NULL, employer_id = NULL, label = NULL, reference = NULL,
  issuing_country = NULL, valid_from = NULL, valid_until = NULL, source = NULL`;

const toProposal = (r: Row): StoredProposal => ({
  id: r.id,
  agentId: r.agent_id,
  agentName: r.agent_name,
  state: r.state,
  kind: r.kind,
  content:
    r.state !== 'waiting' || r.source === null
      ? null
      : {
          workerId: r.worker_id,
          employerId: r.employer_id,
          source: r.source,
          kind: r.kind,
          label: r.label,
          reference: r.reference,
          issuingCountry: r.issuing_country,
          validFrom: r.valid_from,
          validUntil: r.valid_until,
        },
  createdAt: r.created_at,
  decidedAt: r.decided_at,
});
const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) === 1;

/** Proposals in D1 (ADR 0071). Each change writes its audit event in the same batch. */
export class D1AgentProposalStore implements AgentProposalStore {
  private readonly dossier: D1DossierStore;

  constructor(
    private readonly db: D1Database,
    /** Asked only when a work permit is read or saved, so the rest works without a key. */
    private readonly sealer: Sealer = noSealer,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {
    this.dossier = new D1DossierStore(db, sealer, newId);
  }

  private async opened(row: Row): Promise<StoredProposal> {
    if (row.sealed === null || row.state !== 'waiting') return toProposal(row);
    const key = await requireKey(this.sealer);
    const facts = await openRecord<ProposalFacts>(key, PROPOSAL_SCOPE, row.id, row.sealed);
    return toProposal({
      ...row,
      reference: facts.reference,
      valid_from: facts.validFrom,
      valid_until: facts.validUntil,
      source: facts.source,
    });
  }

  /**
   * Written only when the statement before it changed a row. Kind and outcome only: never whose
   * paper it is, a value or the source.
   */
  private audit(
    actor: { readonly userId: string } | { readonly agentId: string },
    action: string,
    id: string,
    now: string,
    details: Readonly<Record<string, unknown>> = {},
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, actor_agent_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, 'agent-proposal', id, ?, json_patch(json_object('kind', kind), ?)
         FROM agent_proposals WHERE id = ? AND changes() = 1`,
      )
      .bind(
        this.newId(),
        'userId' in actor ? actor.userId : null,
        'agentId' in actor ? actor.agentId : null,
        action,
        now,
        JSON.stringify(details),
        id,
      );
  }

  async get(id: string): Promise<StoredProposal | null> {
    const row = await this.db.prepare(`${SELECT} WHERE p.id = ?`).bind(id).first<Row>();
    return row === null ? null : this.opened(row);
  }

  async listOf(agentId: string): Promise<StoredProposal[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE p.agent_id = ?
         ORDER BY p.state <> 'waiting', p.created_at DESC, p.id LIMIT 400`,
      )
      .bind(agentId)
      .all<Row>();
    return Promise.all(rows.results.map((row) => this.opened(row)));
  }

  async waiting(limit: number): Promise<StoredProposal[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE p.state = 'waiting' ORDER BY p.created_at, p.id LIMIT ?`)
      .bind(limit)
      .all<Row>();
    return Promise.all(rows.results.map((row) => this.opened(row)));
  }

  async countWaiting(): Promise<number> {
    return (
      (await this.db
        .prepare("SELECT count(*) AS n FROM agent_proposals WHERE state = 'waiting'")
        .first<number>('n')) ?? 0
    );
  }

  async create(
    agentId: string,
    id: string,
    content: ProposalContent,
    maxWaiting: number,
    now: string,
  ): Promise<'created' | 'duplicate-id' | 'too-many'> {
    const { reference, validFrom, validUntil, source } = content;
    const facts: ProposalFacts = { reference, validFrom, validUntil, source };
    const sealed =
      content.kind === 'work-permit'
        ? await (await requireKey(this.sealer)).seal(PROPOSAL_SCOPE, id, facts)
        : null;
    const row: ProposalFacts =
      sealed === null
        ? facts
        : { reference: null, validFrom: null, validUntil: null, source: SEALED_SOURCE };
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO agent_proposals (id, agent_id, kind, worker_id, employer_id, label,
               reference, issuing_country, valid_from, valid_until, source, created_at)
             SELECT ?1, a.id, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12
             FROM agents a WHERE a.id = ?2 AND a.revoked_at IS NULL
               AND (SELECT count(*) FROM agent_proposals
                    WHERE agent_id = ?2 AND state = 'waiting') < ?13`,
          )
          .bind(
            id,
            agentId,
            content.kind,
            content.workerId,
            content.employerId,
            content.label,
            row.reference,
            content.issuingCountry,
            row.validFrom,
            row.validUntil,
            row.source,
            now,
            maxWaiting,
          ),
        this.audit({ agentId }, 'agent-proposal.created', id, now),
        ...(sealed === null ? [] : sealProposal(this.db, id, sealed)),
      ]);
      return changed(inserted) ? 'created' : 'too-many';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }

  async withdraw(agentId: string, id: string, now: string): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE agent_proposals SET state = 'withdrawn', decided_at = ?, ${CLEAR_PROPOSAL}
           WHERE id = ? AND agent_id = ? AND state = 'waiting'`,
        )
        .bind(now, id, agentId),
      this.audit({ agentId }, 'agent-proposal.withdrawn', id, now),
      this.db.prepare(CLEAR_SEALED_PROPOSALS),
    ]);
    return changed(updated);
  }

  private decide(
    actorId: string,
    id: string,
    state: 'recorded' | 'rejected',
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `UPDATE agent_proposals SET state = ?, decided_at = ?, decided_by = ?, ${CLEAR_PROPOSAL}
         WHERE id = ? AND state = 'waiting'`,
      )
      .bind(state, now, actorId, id);
  }

  async reject(actorId: string, id: string, now: string): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.decide(actorId, id, 'rejected', now),
      this.audit({ userId: actorId }, 'agent-proposal.rejected', id, now),
      this.db.prepare(CLEAR_SEALED_PROPOSALS),
    ]);
    return changed(updated);
  }

  async record(
    actorId: string,
    id: string,
    document: DossierDocument,
    changedNames: readonly string[],
    now: string,
  ): Promise<boolean> {
    // Each statement runs only when the one before it changed a row, so a proposal decided
    // meanwhile adds nothing.
    const [updated] = await this.db.batch([
      this.decide(actorId, id, 'recorded', now),
      ...(await this.dossier.adding(actorId, document, now, 'after-a-change')),
      this.audit({ userId: actorId }, 'agent-proposal.recorded', id, now, {
        documentId: document.id,
        changed: changedNames,
      }),
      this.db.prepare(CLEAR_SEALED_PROPOSALS),
    ]);
    return changed(updated);
  }
}
