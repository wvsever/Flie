import type { StoredNotice, WeekendNoticeStore } from '../../application/weekend-work';
import type { LocalDate } from '../../domain/dates';
import type { NoticeDay, WeekendNotice } from '../../domain/weekend-work';

interface Row {
  letter_id: string;
  worksite_id: string;
  site_label: string;
  notified_on: string;
  notified_to: string;
  ground: string;
  recorded_by_name: string;
  recorded_at: string;
  days: string;
}

/** One row per letter with its days as JSON. */
const SELECT = `SELECT n.letter_id, n.worksite_id, s.label AS site_label, n.notified_on,
    n.notified_to, n.ground, u.display_name AS recorded_by_name, n.recorded_at,
    json_group_array(json_object('date', n.work_date, 'kind', n.day_kind, 'startsAt', n.starts_at,
      'endsAt', n.ends_at, 'crew', n.crew)) AS days
  FROM weekend_work_notices n JOIN worksites s ON s.id = n.worksite_id
  JOIN users u ON u.id = n.recorded_by`;

const toNotice = (r: Row): StoredNotice => ({
  id: r.letter_id,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
  notifiedOn: r.notified_on,
  notifiedTo: r.notified_to,
  ground: r.ground,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
  days: (JSON.parse(r.days) as NoticeDay[]).sort((a, b) => a.date.localeCompare(b.date)),
});

/**
 * Notices of weekend and public-holiday work in D1 (BC22, ADR 0044 amendment of 23 December
 * 2026). Each change is written with its audit event in one batch; the audit holds the site and
 * the number of days, never the address or the ground.
 */
export class D1WeekendNoticeStore implements WeekendNoticeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async between(from: LocalDate, to: LocalDate): Promise<StoredNotice[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE n.letter_id IN
           (SELECT letter_id FROM weekend_work_notices WHERE work_date BETWEEN ?1 AND ?2)
         GROUP BY n.letter_id ORDER BY n.recorded_at DESC, n.letter_id`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toNotice);
  }

  async get(id: string): Promise<StoredNotice | null> {
    const row = await this.db
      .prepare(`${SELECT} WHERE n.letter_id = ? GROUP BY n.letter_id`)
      .bind(id)
      .first<Row>();
    return row === null ? null : toNotice(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'weekend-notice', ?4, ?5,
           json_object('worksiteId', min(worksite_id), 'days', count(*))
         FROM weekend_work_notices WHERE letter_id = ?4 HAVING count(*) > 0`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(notice: WeekendNotice, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO weekend_work_notices (letter_id, work_date, worksite_id, day_kind,
               starts_at, ends_at, crew, notified_on, notified_to, ground, recorded_by, recorded_at)
             SELECT ?1, json_extract(value, '$.date'), ?2, json_extract(value, '$.kind'),
               json_extract(value, '$.startsAt'), json_extract(value, '$.endsAt'),
               json_extract(value, '$.crew'), ?3, ?4, ?5, ?6, ?7
             FROM json_each(?8)`,
          )
          .bind(
            notice.id,
            notice.worksiteId,
            notice.notifiedOn,
            notice.notifiedTo,
            notice.ground,
            actorId,
            at,
            JSON.stringify(notice.days),
          ),
        this.audit('weekend-notice.record', notice.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the rows still say what they were.
    const [, result] = await this.db.batch([
      this.audit('weekend-notice.remove', id, actorId, at),
      this.db.prepare('DELETE FROM weekend_work_notices WHERE letter_id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) > 0;
  }
}
