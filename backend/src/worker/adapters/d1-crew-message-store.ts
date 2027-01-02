import type {
  CrewEmployer,
  CrewMember,
  CrewMessage,
  CrewMessageStore,
  MessageRecipient,
  NewCrewMessage,
} from '../../application/crew-message-ports';
import type { MessageKind, MessageLanguage, MessageVersion } from '../../domain/crew-messages';
import type { LocalDate } from '../../domain/dates';

interface Row {
  id: string;
  worksite_id: string;
  site_label: string;
  message_date: string;
  kind: MessageKind;
  original_language: MessageLanguage;
  requires_confirmation: number;
  sent_by: string;
  sender_name: string;
  sent_at: string;
  versions: string;
  recipients: string;
}

interface RecipientJson {
  workerId: string;
  workerName: string;
  canRead: number;
  confirmedAt: string | null;
  confirmedLanguage: MessageLanguage | null;
}

/*
 * One row per message, with its versions in order and its recipients by name as JSON, so a
 * list costs one query whatever its length. Names are read from workers and users, never copied.
 */
const SELECT = `SELECT m.*, s.label AS site_label, u.display_name AS sender_name,
  (SELECT json_group_array(json_object('language', v.language, 'body', v.body,
       'suggested', json(CASE v.suggested WHEN 1 THEN 'true' ELSE 'false' END)))
     FROM (SELECT * FROM crew_message_versions WHERE message_id = m.id ORDER BY position) v) AS versions,
  (SELECT json_group_array(json_object('workerId', r.worker_id, 'workerName', r.display_name,
       'canRead', r.can_read, 'confirmedAt', r.confirmed_at, 'confirmedLanguage', r.confirmed_language))
     FROM (SELECT c.*, w.display_name,
             (w.user_id IS NOT NULL AND EXISTS (
               SELECT 1 FROM users x WHERE x.id = w.user_id AND x.status = 'active')) AS can_read
           FROM crew_message_recipients c JOIN workers w ON w.id = c.worker_id
           WHERE c.message_id = m.id ORDER BY w.display_name COLLATE NOCASE, c.worker_id) r) AS recipients
  FROM crew_messages m
  JOIN worksites s ON s.id = m.worksite_id
  JOIN users u ON u.id = m.sent_by`;

/** At most this many messages per list. */
const MAX_LIST = 200;

const toMessage = (r: Row): CrewMessage => ({
  id: r.id,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
  date: r.message_date,
  kind: r.kind,
  originalLanguage: r.original_language,
  requiresConfirmation: r.requires_confirmation === 1,
  versions: JSON.parse(r.versions) as MessageVersion[],
  sentBy: r.sent_by,
  senderName: r.sender_name,
  sentAt: r.sent_at,
  recipients: (JSON.parse(r.recipients) as RecipientJson[]).map((recipient): MessageRecipient => ({
    workerId: recipient.workerId,
    workerName: recipient.workerName,
    canRead: recipient.canRead === 1,
    confirmedAt: recipient.confirmedAt,
    confirmedLanguage: recipient.confirmedLanguage,
  })),
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1CrewMessageStore implements CrewMessageStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<CrewMessage | null> {
    const row = await this.db.prepare(`${SELECT} WHERE m.id = ?`).bind(id).first<Row>();
    return row === null ? null : toMessage(row);
  }

  async listForSite(
    worksiteId: string,
    fromDate: LocalDate,
    toDate: LocalDate = '9999-12-31',
  ): Promise<CrewMessage[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE m.worksite_id = ? AND m.message_date BETWEEN ? AND ?
         ORDER BY m.message_date DESC, m.sent_at DESC, m.id LIMIT ?`,
      )
      .bind(worksiteId, fromDate, toDate, MAX_LIST)
      .all<Row>();
    return rows.results.map(toMessage);
  }

  async listForWorker(workerId: string, fromDate: LocalDate): Promise<CrewMessage[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE m.message_date >= ?
           AND EXISTS (SELECT 1 FROM crew_message_recipients c WHERE c.message_id = m.id AND c.worker_id = ?)
         ORDER BY m.message_date DESC, m.sent_at DESC, m.id LIMIT ?`,
      )
      .bind(fromDate, workerId, MAX_LIST)
      .all<Row>();
    return rows.results.map(toMessage);
  }

  async countForSiteDay(worksiteId: string, date: LocalDate): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM crew_messages WHERE worksite_id = ? AND message_date = ?')
      .bind(worksiteId, date)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async crewOn(worksiteId: string, date: LocalDate): Promise<CrewMember[]> {
    // The same people listAssignmentsOn counts as on a site: active, engaged and assigned then.
    const rows = await this.db
      .prepare(
        `SELECT DISTINCT w.id AS worker_id, w.user_id FROM assignments a
         JOIN workers w ON w.id = a.worker_id
         WHERE a.worksite_id = ?2 AND w.active = 1
           AND a.starts_on <= ?1 AND (a.ends_on IS NULL OR a.ends_on >= ?1)
           AND EXISTS (SELECT 1 FROM engagements e WHERE e.worker_id = w.id
             AND e.starts_on <= ?1 AND (e.ends_on IS NULL OR e.ends_on >= ?1))
         ORDER BY w.id LIMIT 500`,
      )
      .bind(date, worksiteId)
      .all<{ worker_id: string; user_id: string | null }>();
    return rows.results.map((row) => ({ workerId: row.worker_id, userId: row.user_id }));
  }

  async crewEmployersOn(worksiteId: string, date: LocalDate): Promise<CrewEmployer[]> {
    // The crew as crewOn finds it, each with the employer of the engagement in force that day
    // (the latest to start, should two overlap).
    const rows = await this.db
      .prepare(
        `SELECT w.id AS worker_id, w.user_id, em.id AS employer_id, em.display_name,
                em.own_company, em.temporary_agency
         FROM workers w
         JOIN employers em ON em.id = (SELECT e.employer_id FROM engagements e
           WHERE e.worker_id = w.id AND e.starts_on <= ?1 AND (e.ends_on IS NULL OR e.ends_on >= ?1)
           ORDER BY e.starts_on DESC, e.id LIMIT 1)
         WHERE w.active = 1 AND EXISTS (SELECT 1 FROM assignments a
           WHERE a.worker_id = w.id AND a.worksite_id = ?2
             AND a.starts_on <= ?1 AND (a.ends_on IS NULL OR a.ends_on >= ?1))
         ORDER BY w.id LIMIT 500`,
      )
      .bind(date, worksiteId)
      .all<{
        worker_id: string;
        user_id: string | null;
        employer_id: string;
        display_name: string;
        own_company: number;
        temporary_agency: number;
      }>();
    return rows.results.map((row) => ({
      workerId: row.worker_id,
      userId: row.user_id,
      employerId: row.employer_id,
      employerName: row.display_name,
      ownCompany: row.own_company === 1,
      temporaryAgency: row.temporary_agency === 1,
    }));
  }

  async create(message: NewCrewMessage): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language,
               requires_confirmation, sent_by, sent_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            message.id,
            message.worksiteId,
            message.date,
            message.kind,
            message.originalLanguage,
            message.requiresConfirmation ? 1 : 0,
            message.sentBy,
            message.sentAt,
          ),
        ...message.versions.map((version, position) =>
          this.db
            .prepare(
              'INSERT INTO crew_message_versions (message_id, language, body, position, suggested) VALUES (?, ?, ?, ?, ?)',
            )
            .bind(message.id, version.language, version.body, position, version.suggested ? 1 : 0),
        ),
        ...message.recipientWorkerIds.map((workerId) =>
          this.db
            .prepare('INSERT INTO crew_message_recipients (message_id, worker_id) VALUES (?, ?)')
            .bind(message.id, workerId),
        ),
        // Counts and languages only, never the text.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'crew-message.send', 'crew-message', ?, ?, json_object('recipients', ?, 'versions', ?))`,
          )
          .bind(
            this.newId(),
            message.sentBy,
            message.id,
            message.sentAt,
            message.recipientWorkerIds.length,
            message.versions.length,
          ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async confirm(
    messageId: string,
    workerId: string,
    actorUserId: string,
    language: MessageLanguage,
    at: string,
  ): Promise<'confirmed' | 'already'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE crew_message_recipients SET confirmed_at = ?, confirmed_language = ?
           WHERE message_id = ? AND worker_id = ? AND confirmed_at IS NULL`,
        )
        .bind(at, language, messageId, workerId),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'crew-message.confirm', 'crew-message', ?, ?, json_object('language', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorUserId, messageId, at, language),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'confirmed' : 'already';
  }
}
