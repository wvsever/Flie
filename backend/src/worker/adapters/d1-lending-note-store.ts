import type { LendingNoteStore } from '../../application/lending-notes';
import type { LendingNote, LendingReferenceKind } from '../../domain/lending-notes';

interface Row {
  id: string;
  worker_id: string | null;
  borrower_employer_id: string | null;
  borrower_company_number: string | null;
  starts_on: string;
  ends_on: string;
  reference_kind: LendingReferenceKind | null;
  reference: string | null;
  version: number;
}

const toNote = (r: Row): LendingNote => ({
  id: r.id,
  workerId: r.worker_id,
  borrowerEmployerId: r.borrower_employer_id,
  borrowerCompanyNumber: r.borrower_company_number,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  referenceKind: r.reference_kind,
  reference: r.reference,
  version: r.version,
});

/**
 * Lending notes (BC26, ADR 0047 amendment). Every change writes an audit event that names only
 * the note and its version: never the worker, the company, the days or the reference.
 */
export class D1LendingNoteStore implements LendingNoteStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<LendingNote[]> {
    const rows = await this.db
      .prepare('SELECT * FROM lending_notes ORDER BY starts_on, id LIMIT 5000')
      .all<Row>();
    return rows.results.map(toNote);
  }

  async get(id: string): Promise<LendingNote | null> {
    const row = await this.db
      .prepare('SELECT * FROM lending_notes WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toNote(row);
  }

  async countForWorker(workerId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM lending_notes WHERE worker_id = ?')
      .bind(workerId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private audit(
    actorId: string,
    action: string,
    note: LendingNote,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'lending-note', ?, ?, json_object('version', ?)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, note.id, now, note.version);
  }

  async create(actorId: string, note: LendingNote, now: string): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO lending_notes (id, worker_id, borrower_employer_id, borrower_company_number,
               starts_on, ends_on, reference_kind, reference, version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
          )
          .bind(
            note.id,
            note.workerId,
            note.borrowerEmployerId,
            note.borrowerCompanyNumber,
            note.startsOn,
            note.endsOn,
            note.referenceKind,
            note.reference,
            now,
            now,
          ),
        this.audit(actorId, 'lending-note.added', note, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    note: LendingNote,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE lending_notes SET borrower_employer_id = ?, borrower_company_number = ?,
             starts_on = ?, ends_on = ?, reference_kind = ?, reference = ?,
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(
          note.borrowerEmployerId,
          note.borrowerCompanyNumber,
          note.startsOn,
          note.endsOn,
          note.referenceKind,
          note.reference,
          now,
          note.id,
          expectedVersion,
        ),
      this.audit(actorId, 'lending-note.changed', note, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async remove(
    actorId: string,
    note: LendingNote,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [removed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM lending_notes WHERE id = ? AND version = ?')
        .bind(note.id, expectedVersion),
      this.audit(actorId, 'lending-note.removed', note, now),
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }
}
