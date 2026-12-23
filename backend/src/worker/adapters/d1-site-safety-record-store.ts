import type { SiteSafetyRecordStore } from '../../application/site-safety-records';
import {
  SITE_SAFETY_RECORDS_MAX,
  type SiteSafetyKind,
  type SiteSafetyRecord,
} from '../../domain/site-safety-records';

interface Row {
  id: string;
  worksite_id: string;
  kind: SiteSafetyKind;
  subject: string;
  reference: string | null;
  done_on: string;
  review_on: string | null;
  created_at: string;
}

const toRecord = (r: Row): SiteSafetyRecord => ({
  id: r.id,
  kind: r.kind,
  subject: r.subject,
  reference: r.reference,
  doneOn: r.done_on,
  reviewOn: r.review_on,
  recordedAt: r.created_at,
});

/**
 * Risk assessments and toolbox talks per site (BC37, ADR 0089). Each change is written with its
 * audit event, which names the site, kind and day, never the subject or the reference.
 */
export class D1SiteSafetyRecordStore implements SiteSafetyRecordStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(worksiteId: string): Promise<SiteSafetyRecord[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM site_safety_records WHERE worksite_id = ?
         ORDER BY done_on DESC, created_at DESC, id LIMIT ${String(SITE_SAFETY_RECORDS_MAX)}`,
      )
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toRecord);
  }

  async get(id: string): Promise<(SiteSafetyRecord & { readonly worksiteId: string }) | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_safety_records WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : { ...toRecord(row), worksiteId: row.worksite_id };
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'site-safety-record', id, ?5,
           json_object('worksiteId', worksite_id, 'kind', kind, 'doneOn', done_on)
         FROM site_safety_records WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    worksiteId: string,
    value: SiteSafetyRecord,
    actorId: string,
  ): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO site_safety_records (id, worksite_id, kind, subject, reference, done_on, review_on, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            worksiteId,
            value.kind,
            value.subject,
            value.reference,
            value.doneOn,
            value.reviewOn,
            value.recordedAt,
          ),
        this.audit('site-safety-record.added', value.id, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('site-safety-record.removed', id, actorId, at),
      this.db.prepare('DELETE FROM site_safety_records WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
