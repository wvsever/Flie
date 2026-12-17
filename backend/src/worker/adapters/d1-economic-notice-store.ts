import type { EconomicNoticeStore } from '../../application/economic-unemployment';
import type { EconomicNotice, NoticeForm, NoticeKind } from '../../domain/economic-unemployment';

interface Row {
  id: string;
  kind: NoticeKind;
  first_day: string;
  last_day: string;
  form: 'posting_site' | 'posting_company' | 'letter';
  worksite_id: string | null;
  notice_date: string | null;
  rva_number: string | null;
  rva_date: string | null;
  version: number;
  worker_ids: string;
}

const FORM_TO_SQL: Readonly<Record<NoticeForm, Row['form']>> = {
  'posting-site': 'posting_site',
  'posting-company': 'posting_company',
  letter: 'letter',
};
const FORM_FROM_SQL: Readonly<Record<Row['form'], NoticeForm>> = {
  posting_site: 'posting-site',
  posting_company: 'posting-company',
  letter: 'letter',
};

const toNotice = (r: Row): EconomicNotice => ({
  id: r.id,
  kind: r.kind,
  firstDay: r.first_day,
  lastDay: r.last_day,
  form: FORM_FROM_SQL[r.form],
  worksiteId: r.worksite_id,
  workerIds: (JSON.parse(r.worker_ids) as string[]).sort(),
  noticeDate: r.notice_date,
  rvaNumber: r.rva_number,
  rvaDate: r.rva_date,
  version: r.version,
});

const SELECT = `SELECT n.*, (SELECT json_group_array(w.worker_id)
    FROM economic_unemployment_notice_workers w WHERE w.notice_id = n.id) AS worker_ids
  FROM economic_unemployment_notices n`;

/**
 * Economic-unemployment notices as the office states them (BC42 Part B, ADR 0064). Each change is
 * written with its workers and an audit event in one batch; the audit names the kind, the period
 * and how many workers, never a name, a date the office typed or the RVA number.
 */
export class D1EconomicNoticeStore implements EconomicNoticeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async between(from: string, to: string): Promise<EconomicNotice[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE n.first_day <= ?2 AND n.last_day >= ?1 ORDER BY n.first_day, n.id LIMIT 1000`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toNotice);
  }

  async get(id: string): Promise<EconomicNotice | null> {
    const row = await this.db.prepare(`${SELECT} WHERE n.id = ?`).bind(id).first<Row>();
    return row === null ? null : toNotice(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'economic-notice', ?4, ?5,
           json_object('kind', kind, 'firstDay', first_day, 'lastDay', last_day, 'form', form,
             'workers', (SELECT count(*) FROM economic_unemployment_notice_workers WHERE notice_id = ?4))
         FROM economic_unemployment_notices WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  private workers(notice: EconomicNotice): D1PreparedStatement[] {
    return notice.workerIds.map((workerId) =>
      this.db
        .prepare(
          'INSERT INTO economic_unemployment_notice_workers (notice_id, worker_id) VALUES (?, ?)',
        )
        .bind(notice.id, workerId),
    );
  }

  async create(
    notice: EconomicNotice,
    actorId: string,
    at: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO economic_unemployment_notices (id, kind, first_day, last_day, form, worksite_id,
               notice_date, rva_number, rva_date, version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
          )
          .bind(
            notice.id,
            notice.kind,
            notice.firstDay,
            notice.lastDay,
            FORM_TO_SQL[notice.form],
            notice.worksiteId,
            notice.noticeDate,
            notice.rvaNumber,
            notice.rvaDate,
            at,
            at,
          ),
        ...this.workers(notice),
        this.audit('economic-notice.create', notice.id, actorId, at),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    notice: EconomicNotice,
    expected: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    // The workers are replaced only when this correction changed the notice (its new version
    // and this instant), so a stale correction leaves everything as it was.
    const changed = `EXISTS (SELECT 1 FROM economic_unemployment_notices
      WHERE id = ?1 AND version = ?2 AND updated_at = ?4)`;
    const results = await this.db.batch([
      this.db
        .prepare(
          `UPDATE economic_unemployment_notices SET kind = ?3, first_day = ?4, last_day = ?5, form = ?6,
             worksite_id = ?7, notice_date = ?8, rva_number = ?9, rva_date = ?10,
             version = version + 1, updated_at = ?11
           WHERE id = ?1 AND version = ?2`,
        )
        .bind(
          notice.id,
          expected,
          notice.kind,
          notice.firstDay,
          notice.lastDay,
          FORM_TO_SQL[notice.form],
          notice.worksiteId,
          notice.noticeDate,
          notice.rvaNumber,
          notice.rvaDate,
          at,
        ),
      this.db
        .prepare(
          `DELETE FROM economic_unemployment_notice_workers WHERE notice_id = ?1
             AND EXISTS (SELECT 1 FROM economic_unemployment_notices
               WHERE id = ?1 AND version = ?2 AND updated_at = ?3)`,
        )
        .bind(notice.id, expected + 1, at),
      ...notice.workerIds.map((workerId) =>
        this.db
          .prepare(
            `INSERT INTO economic_unemployment_notice_workers (notice_id, worker_id)
             SELECT ?1, ?3 WHERE ${changed}`,
          )
          .bind(notice.id, expected + 1, workerId, at),
      ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'economic-notice.correct', 'economic-notice', ?3, ?4,
             json_object('kind', kind, 'firstDay', first_day, 'lastDay', last_day, 'form', form,
               'workers', (SELECT count(*) FROM economic_unemployment_notice_workers WHERE notice_id = ?3))
           FROM economic_unemployment_notices WHERE id = ?3 AND version = ?5 AND updated_at = ?4`,
        )
        .bind(this.newId(), actorId, notice.id, at, expected + 1),
    ]);
    return (results[0]?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the notice still says what it was.
    const [, , result] = await this.db.batch([
      this.audit('economic-notice.remove', id, actorId, at),
      this.db
        .prepare('DELETE FROM economic_unemployment_notice_workers WHERE notice_id = ?')
        .bind(id),
      this.db.prepare('DELETE FROM economic_unemployment_notices WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
