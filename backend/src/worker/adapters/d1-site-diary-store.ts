import type {
  DiaryEngagement,
  DiaryEntry,
  DiaryMaterial,
  DiaryMessage,
  DiaryPerson,
  DiaryPlanned,
  DiaryWrite,
  SiteDiaryStore,
} from '../../application/site-diary-ports';
import type { DateRange, LocalDate } from '../../domain/dates';
import type { DayMark, DayMeasure, DiaryWeather } from '../../domain/site-diary';

interface Row {
  id: string;
  worksite_id: string;
  diary_date: string;
  weather: DiaryWeather | null;
  note: string;
  day_mark: DayMark | null;
  measures: string;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

/** The author's name is read from users on each request, so erasure's label shows at once. */
const SELECT = `SELECT d.id, d.worksite_id, d.diary_date, d.weather, d.note, d.day_mark,
    d.measures, d.version,
    u.display_name AS updated_by_name, d.updated_at
  FROM site_diary_entries d JOIN users u ON u.id = d.updated_by`;

const toEntry = (r: Row): DiaryEntry => ({
  id: r.id,
  worksiteId: r.worksite_id,
  date: r.diary_date,
  weather: r.weather,
  note: r.note,
  dayMark: r.day_mark,
  measures: JSON.parse(r.measures) as DayMeasure[],
  version: r.version,
  updatedByName: r.updated_by_name,
  updatedAt: r.updated_at,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/** At most this many workers' names per request; a day's crew is far smaller. */
const MAX_PEOPLE = 500;

export class D1SiteDiaryStore implements SiteDiaryStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(worksiteId: string, date: LocalDate): Promise<DiaryEntry | null> {
    const row = await this.db
      .prepare(`${SELECT} WHERE d.worksite_id = ? AND d.diary_date = ?`)
      .bind(worksiteId, date)
      .first<Row>();
    return row === null ? null : toEntry(row);
  }

  async materials(worksiteId: string, from: string, before: string): Promise<DiaryMaterial[]> {
    const { results } = await this.db
      .prepare(
        `SELECT o.id AS workOrderId, o.title AS workOrderTitle, min(m.item) AS item,
           sum(m.quantity_thousandths) AS quantityThousandths, m.unit
         FROM work_orders o JOIN work_order_materials m ON m.work_order_id = o.id
         WHERE o.worksite_id = ? AND m.booked_at >= ? AND m.booked_at < ?
           AND m.reverses_id IS NULL
           AND NOT EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id)
         GROUP BY o.id, lower(m.item), m.unit
         ORDER BY o.title, o.id, min(m.booked_at)`,
      )
      .bind(worksiteId, from, before)
      .all<DiaryMaterial>();
    return results;
  }

  async planned(worksiteId: string, date: LocalDate): Promise<DiaryPlanned[] | null> {
    // A revision holds the shifts from its first day on, so the last one that reaches back to
    // this day is what the crew saw for it. A large one has further parts.
    const last =
      '(SELECT number FROM schedule_revisions WHERE from_date <= ?1 ORDER BY number DESC LIMIT 1)';
    const [head, shifts] = await this.db.batch<{ number: number | null } | DiaryPlanned>([
      this.db.prepare(`SELECT ${last} AS number`).bind(date),
      this.db
        .prepare(
          `SELECT w.id AS workerId, w.display_name AS workerName,
             s.value ->> 'startsAt' AS startsAt, s.value ->> 'endsAt' AS endsAt
           FROM (SELECT shifts FROM schedule_revisions WHERE number = ${last}
                 UNION ALL
                 SELECT shifts FROM schedule_revision_parts WHERE revision_number = ${last}
           ) p, json_each(p.shifts) s
           JOIN workers w ON w.id = s.value ->> 'workerId'
           WHERE s.value ->> 'date' = ?1 AND s.value ->> 'worksiteId' = ?2
           ORDER BY startsAt, w.display_name`,
        )
        .bind(date, worksiteId),
    ]);
    const [revision] = (head?.results ?? []) as { number: number | null }[];
    return (revision?.number ?? null) === null ? null : ((shifts?.results ?? []) as DiaryPlanned[]);
  }

  async messages(worksiteId: string, date: LocalDate): Promise<DiaryMessage[]> {
    const { results } = await this.db
      .prepare(
        `SELECT m.kind, v.body AS text, m.sent_at AS sentAt, m.requires_confirmation AS required,
           (SELECT count(*) FROM crew_message_recipients c WHERE c.message_id = m.id) AS recipients,
           (SELECT count(c.confirmed_at) FROM crew_message_recipients c WHERE c.message_id = m.id) AS confirmed
         FROM crew_messages m JOIN crew_message_versions v ON v.message_id = m.id AND v.position = 0
         WHERE m.worksite_id = ? AND m.message_date = ? ORDER BY m.sent_at, m.id`,
      )
      .bind(worksiteId, date)
      .all<Omit<DiaryMessage, 'requiresConfirmation'> & { required: number }>();
    return results.map(({ required, ...message }) => ({
      ...message,
      requiresConfirmation: required === 1,
    }));
  }

  // The weather, the measures ticked and the note's length go into the audit event, never the note's text.
  private audit(entryId: string, entry: DiaryWrite, version: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, 'site-diary.write', 'site-diary', ?, ?,
           json_object('date', ?, 'weather', ?, 'noteLength', ?, 'dayMark', ?,
             'measures', json(?), 'version', ${version})
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        entry.actorUserId,
        entryId,
        entry.at,
        entry.date,
        entry.weather,
        entry.note.length,
        entry.dayMark,
        JSON.stringify(entry.measures),
      );
  }

  async create(entry: DiaryWrite, id: string): Promise<'created' | 'exists'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO site_diary_entries (id, worksite_id, diary_date, weather, note, day_mark, measures,
               version, updated_by, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`,
          )
          .bind(
            id,
            entry.worksiteId,
            entry.date,
            entry.weather,
            entry.note,
            entry.dayMark,
            JSON.stringify(entry.measures),
            entry.actorUserId,
            entry.at,
            entry.at,
          ),
        this.audit(id, entry, '1'),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'exists';
      throw error;
    }
  }

  async update(entry: DiaryWrite, version: number): Promise<'updated' | 'stale'> {
    const current = await this.get(entry.worksiteId, entry.date);
    if (current === null) return 'stale';
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE site_diary_entries SET weather = ?, note = ?, day_mark = ?, measures = ?,
             version = version + 1, updated_by = ?, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(
          entry.weather,
          entry.note,
          entry.dayMark,
          JSON.stringify(entry.measures),
          entry.actorUserId,
          entry.at,
          current.id,
          version,
        ),
      this.audit(current.id, entry, String(version + 1)),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
  }

  async entriesBetween(worksiteId: string, from: LocalDate, to: LocalDate): Promise<DiaryEntry[]> {
    const { results } = await this.db
      .prepare(
        `${SELECT} WHERE d.worksite_id = ? AND d.diary_date BETWEEN ? AND ? ORDER BY d.diary_date`,
      )
      .bind(worksiteId, from, to)
      .all<Row>();
    return results.map(toEntry);
  }

  async supervisedBetween(
    userId: string,
    worksiteId: string,
    from: LocalDate,
    to: LocalDate,
  ): Promise<DateRange[]> {
    // The same people worksiteIdsForUser counts, for every day of the period at once.
    const { results } = await this.db
      .prepare(
        `SELECT max(a.starts_on, e.starts_on) AS startsOn,
           min(coalesce(a.ends_on, ?4), coalesce(e.ends_on, ?4)) AS endsOn
         FROM assignments a JOIN workers w ON w.id = a.worker_id
         JOIN engagements e ON e.worker_id = w.id
         WHERE w.user_id = ?1 AND w.active = 1 AND a.worksite_id = ?2
           AND a.site_role = 'supervisor'
           AND max(a.starts_on, e.starts_on) <= ?4
           AND min(coalesce(a.ends_on, ?4), coalesce(e.ends_on, ?4))
             >= max(a.starts_on, e.starts_on, ?3)`,
      )
      .bind(userId, worksiteId, from, to)
      .all<DateRange>();
    return results;
  }

  async employersBetween(
    workerIds: readonly string[],
    from: LocalDate,
    to: LocalDate,
  ): Promise<DiaryEngagement[]> {
    if (workerIds.length === 0) return [];
    const { results } = await this.db
      .prepare(
        `SELECT e.worker_id AS workerId, p.display_name AS employerName,
           e.starts_on AS startsOn, e.ends_on AS endsOn
         FROM engagements e JOIN employers p ON p.id = e.employer_id
         WHERE e.worker_id IN (SELECT value FROM json_each(?1))
           AND e.starts_on <= ?3 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
         ORDER BY e.starts_on DESC, e.id`,
      )
      .bind(JSON.stringify(workerIds), from, to)
      .all<DiaryEngagement>();
    return results;
  }

  async people(workerIds: readonly string[], date: LocalDate): Promise<DiaryPerson[]> {
    if (workerIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT w.id AS worker_id, w.display_name AS worker_name,
           (SELECT p.display_name FROM engagements e JOIN employers p ON p.id = e.employer_id
             WHERE e.worker_id = w.id AND e.starts_on <= ?2 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
             ORDER BY e.starts_on DESC LIMIT 1) AS employer_name
         FROM workers w WHERE w.id IN (SELECT value FROM json_each(?1)) LIMIT ${String(MAX_PEOPLE)}`,
      )
      .bind(JSON.stringify(workerIds.slice(0, MAX_PEOPLE)), date)
      .all<{ worker_id: string; worker_name: string; employer_name: string | null }>();
    return rows.results.map((row) => ({
      workerId: row.worker_id,
      workerName: row.worker_name,
      employerName: row.employer_name,
    }));
  }
}
