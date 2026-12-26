import {
  ACCEPTANCE_RECORDS_MAX,
  type AcceptanceRecord,
  type AcceptanceRecordStore,
  type StoredAcceptanceRecord,
} from '../../application/acceptance-records';

interface Row {
  id: string;
  project_id: string;
  part: string | null;
  kind: StoredAcceptanceRecord['kind'];
  accepted_on: string;
  outcome: StoredAcceptanceRecord['outcome'];
  remarks: string | null;
  snags: string;
  sealed: string | null;
  created_at: string;
}

const toRecord = (row: Row): StoredAcceptanceRecord => ({
  id: row.id,
  projectId: row.project_id,
  part: row.part,
  kind: row.kind,
  acceptedOn: row.accepted_on,
  outcome: row.outcome,
  remarks: row.remarks,
  snags: JSON.parse(row.snags) as string[],
  sealed: row.sealed,
  createdAt: row.created_at,
});

/**
 * Acceptance records (BC65, ADR 0194). Each is written and removed with an audit event on its
 * project, which names the record and whether it was signed here, never a name or a remark.
 */
export class D1AcceptanceRecordStore implements AcceptanceRecordStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(projectId: string): Promise<StoredAcceptanceRecord[]> {
    const { results } = await this.db
      .prepare(
        `SELECT * FROM acceptance_records WHERE project_id = ?
         ORDER BY accepted_on DESC, created_at DESC, id LIMIT ?`,
      )
      .bind(projectId, ACCEPTANCE_RECORDS_MAX)
      .all<Row>();
    return results.map(toRecord);
  }

  async get(id: string): Promise<StoredAcceptanceRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM acceptance_records WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toRecord(row);
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    projectId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify(metadata));
  }

  async add(record: StoredAcceptanceRecord, actorId: string): Promise<'added' | 'taken'> {
    const [written] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO acceptance_records (id, project_id, part, kind, accepted_on, outcome,
             remarks, snags, sealed, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          record.id,
          record.projectId,
          record.part,
          record.kind,
          record.acceptedOn,
          record.outcome,
          record.remarks,
          JSON.stringify(record.snags),
          record.sealed,
          record.createdAt,
        ),
      this.audit(
        'project.acceptance-recorded',
        record.projectId,
        { recordId: record.id, signed: record.sealed !== null },
        actorId,
        record.createdAt,
      ),
    ]);
    return (written?.meta.changes ?? 0) >= 1 ? 'added' : 'taken';
  }

  async remove(record: AcceptanceRecord, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM acceptance_records WHERE id = ?').bind(record.id),
      this.audit(
        'project.acceptance-record-removed',
        record.projectId,
        { recordId: record.id },
        actorId,
        at,
      ),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
