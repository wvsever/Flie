import type { EvidenceStore, KeptEvaluation } from '../../application/compliance';
import type {
  ComplianceReason,
  ComplianceState,
  EvaluationInputs,
  EvidenceStatus,
  NextAction,
  ObligationId,
  Party,
} from '../../domain/compliance';
import type { LocalDate } from '../../domain/dates';

interface Row {
  id: string;
  worksite_id: string;
  evaluation_date: string;
  obligation: ObligationId;
  party: Party;
  rule_version: number | null;
  state: ComplianceState;
  reason: ComplianceReason;
  next_action: NextAction | null;
  inputs: string;
  status: EvidenceStatus;
  status_reference: string | null;
  status_by: string | null;
  status_at: string | null;
  status_mutation_id: string | null;
  version: number;
  recorded_by: string;
  recorded_at: string;
}

interface NamedRow extends Row {
  recorded_by_name: string;
  status_by_name: string | null;
}

const toKept = (r: Row): KeptEvaluation => ({
  id: r.id,
  worksiteId: r.worksite_id,
  date: r.evaluation_date,
  evaluation: {
    obligation: r.obligation,
    ruleVersion: r.rule_version,
    party: r.party,
    state: r.state,
    reason: r.reason,
    nextAction: r.next_action,
  },
  // A record kept before migration 0031 lacks the site and project facts; they stay absent.
  inputs: JSON.parse(r.inputs) as EvaluationInputs,
  status: r.status,
  statusReference: r.status_reference,
  statusBy: r.status_by,
  statusAt: r.status_at,
  statusMutationId: r.status_mutation_id,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
  version: r.version,
});

/** Kept compliance evaluations in D1 (BC1, ADR 0025 amendment), each change audited. */
export class D1EvidenceStore implements EvidenceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<KeptEvaluation | null> {
    const row = await this.db
      .prepare('SELECT * FROM compliance_evidence WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toKept(row);
  }

  async listOn(
    date: LocalDate,
  ): Promise<(KeptEvaluation & { recordedByName: string; statusByName: string | null })[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.*, r.display_name AS recorded_by_name, s.display_name AS status_by_name
         FROM compliance_evidence e
         JOIN users r ON r.id = e.recorded_by
         LEFT JOIN users s ON s.id = e.status_by
         WHERE e.evaluation_date = ? ORDER BY e.recorded_at DESC LIMIT 500`,
      )
      .bind(date)
      .all<NamedRow>();
    return rows.results.map((row) => ({
      ...toKept(row),
      recordedByName: row.recorded_by_name,
      statusByName: row.status_by_name,
    }));
  }

  async create(kept: KeptEvaluation): Promise<void> {
    const e = kept.evaluation;
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO compliance_evidence (id, worksite_id, evaluation_date, obligation, party, rule_version,
             state, reason, next_action, inputs, status, version, recorded_by, recorded_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 1, ?, ?, ?)`,
        )
        .bind(
          kept.id,
          kept.worksiteId,
          kept.date,
          e.obligation,
          e.party,
          e.ruleVersion,
          e.state,
          e.reason,
          e.nextAction,
          JSON.stringify(kept.inputs),
          kept.recordedBy,
          kept.recordedAt,
          kept.recordedAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           VALUES (?, ?, 'compliance-evidence.kept', 'compliance-evidence', ?, ?,
             json_object('worksiteId', ?, 'obligation', ?, 'state', ?))`,
        )
        .bind(
          this.newId(),
          kept.recordedBy,
          kept.id,
          kept.recordedAt,
          kept.worksiteId,
          e.obligation,
          e.state,
        ),
    ]);
  }

  async setStatus(
    id: string,
    version: number,
    change: {
      readonly status: EvidenceStatus;
      readonly reference: string | null;
      readonly mutationId: string;
      readonly by: string;
      readonly at: string;
    },
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE compliance_evidence SET status = ?, status_reference = ?, status_by = ?, status_at = ?,
             status_mutation_id = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(
          change.status,
          change.reference,
          change.by,
          change.at,
          change.mutationId,
          change.at,
          id,
          version,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'compliance-evidence.status', 'compliance-evidence', ?, ?, json_object('status', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), change.by, id, change.at, change.status),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
