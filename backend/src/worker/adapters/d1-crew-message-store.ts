import type {
  CrewMessageRecipient,
  CrewMessageStore,
  CrewMessageView,
  MyCrewMessage,
  RecipientState,
  SiteCrewMessage,
  StoredCrewMessage,
} from '../../application/crew-message-ports';
import type { Locale } from '../../domain/company';
import type {
  CrewMessageDraft,
  CrewMessageKind,
  CrewMessageText,
} from '../../domain/crew-messages';

interface MessageRow {
  id: string;
  worksite_id: string;
  worksite_label: string;
  message_date: string;
  kind: CrewMessageKind;
  original_language: Locale;
  ask_confirmation: number;
  sent_by: string;
  sent_by_name: string;
  sent_at: string;
  /** JSON array of {language, body}, the original first. */
  texts: string;
}

/** Every message column the views read, with its texts as one JSON array, the original first. */
const MESSAGE_COLUMNS = `m.id, m.worksite_id, s.label AS worksite_label, m.message_date, m.kind,
  m.original_language, m.ask_confirmation, m.sent_by, u.display_name AS sent_by_name, m.sent_at,
  (SELECT json_group_array(json_object('language', t.language, 'body', t.body,
       'suggested', json(CASE t.suggested WHEN 1 THEN 'true' ELSE 'false' END)))
     FROM (SELECT * FROM crew_message_texts WHERE message_id = m.id
           ORDER BY language <> m.original_language, language) t) AS texts`;
const MESSAGE_FROM = `crew_messages m JOIN worksites s ON s.id = m.worksite_id
  JOIN users u ON u.id = m.sent_by`;

const toView = (row: MessageRow): CrewMessageView => ({
  id: row.id,
  worksiteId: row.worksite_id,
  worksiteLabel: row.worksite_label,
  date: row.message_date,
  kind: row.kind,
  originalLanguage: row.original_language,
  texts: JSON.parse(row.texts) as CrewMessageText[],
  askConfirmation: row.ask_confirmation === 1,
  sentByName: row.sent_by_name,
  sentAt: row.sent_at,
});

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1CrewMessageStore implements CrewMessageStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<StoredCrewMessage | null> {
    const row = await this.db
      .prepare(
        `SELECT ${MESSAGE_COLUMNS},
           (SELECT count(*) FROM crew_message_recipients r WHERE r.message_id = m.id) AS recipients
         FROM ${MESSAGE_FROM} WHERE m.id = ?`,
      )
      .bind(id)
      .first<MessageRow & { recipients: number }>();
    if (row === null) return null;
    const view = toView(row);
    return {
      id: view.id,
      worksiteId: view.worksiteId,
      date: view.date,
      kind: view.kind,
      originalLanguage: view.originalLanguage,
      texts: view.texts,
      askConfirmation: view.askConfirmation,
      sentBy: row.sent_by,
      recipients: row.recipients,
    };
  }

  async create(
    message: CrewMessageDraft & { readonly worksiteId: string },
    recipientWorkerIds: readonly string[],
    sentBy: string,
    sentAt: string,
  ): Promise<'created' | 'duplicate-id'> {
    try {
      // Four statements whatever the crew's size: a free plan allows few queries a request.
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO crew_messages (id, worksite_id, message_date, kind, original_language,
               ask_confirmation, sent_by, sent_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            message.id,
            message.worksiteId,
            message.date,
            message.kind,
            message.originalLanguage,
            message.askConfirmation ? 1 : 0,
            sentBy,
            sentAt,
          ),
        this.db
          .prepare(
            `INSERT INTO crew_message_texts (message_id, language, body, suggested)
             SELECT ?1, json_extract(value, '$.language'), json_extract(value, '$.body'),
               json_extract(value, '$.suggested') FROM json_each(?2)`,
          )
          .bind(message.id, JSON.stringify(message.texts)),
        this.db
          .prepare(
            `INSERT INTO crew_message_recipients (message_id, worker_id)
             SELECT ?1, value FROM json_each(?2)`,
          )
          .bind(message.id, JSON.stringify(recipientWorkerIds)),
        // Counts and languages only: the text stays in the message, which retention deletes.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'crew-message.send', 'crew-message', ?, ?,
               json_object('worksiteId', ?, 'recipients', ?, 'languages', json(?), 'kind', ?))`,
          )
          .bind(
            this.newId(),
            sentBy,
            message.id,
            sentAt,
            message.worksiteId,
            recipientWorkerIds.length,
            JSON.stringify(message.texts.map((text) => text.language)),
            message.kind,
          ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  async listForSite(worksiteId: string, from: string): Promise<SiteCrewMessage[]> {
    const rows = await this.db
      .prepare(
        `SELECT ${MESSAGE_COLUMNS},
           (SELECT json_group_array(json_object('workerId', r.worker_id, 'workerName', w.display_name,
                'hasSignIn', CASE WHEN w.user_id IS NULL THEN json('false') ELSE json('true') END,
                'confirmedAt', r.confirmed_at))
              FROM (SELECT * FROM crew_message_recipients WHERE message_id = m.id) r
              JOIN workers w ON w.id = r.worker_id) AS recipients
         FROM ${MESSAGE_FROM}
         WHERE m.worksite_id = ? AND m.message_date >= ?
         ORDER BY m.message_date DESC, m.sent_at DESC LIMIT 50`,
      )
      .bind(worksiteId, from)
      .all<MessageRow & { recipients: string }>();
    return rows.results.map((row) => ({
      ...toView(row),
      recipients: (JSON.parse(row.recipients) as CrewMessageRecipient[]).sort((a, b) =>
        a.workerName.localeCompare(b.workerName),
      ),
    }));
  }

  async listForWorker(workerId: string, from: string, to: string): Promise<MyCrewMessage[]> {
    const rows = await this.db
      .prepare(
        `SELECT ${MESSAGE_COLUMNS}, r.confirmed_at
         FROM crew_message_recipients r JOIN crew_messages m ON m.id = r.message_id
           JOIN worksites s ON s.id = m.worksite_id JOIN users u ON u.id = m.sent_by
         WHERE r.worker_id = ? AND m.message_date BETWEEN ? AND ?
         ORDER BY m.message_date DESC, m.sent_at DESC LIMIT 30`,
      )
      .bind(workerId, from, to)
      .all<MessageRow & { confirmed_at: string | null }>();
    return rows.results.map((row) => ({ ...toView(row), confirmedAt: row.confirmed_at }));
  }

  async recipient(messageId: string, workerId: string): Promise<RecipientState | null> {
    const row = await this.db
      .prepare(
        `SELECT m.ask_confirmation, r.confirmed_at, r.confirmation_id
         FROM crew_message_recipients r JOIN crew_messages m ON m.id = r.message_id
         WHERE r.message_id = ? AND r.worker_id = ?`,
      )
      .bind(messageId, workerId)
      .first<{
        ask_confirmation: number;
        confirmed_at: string | null;
        confirmation_id: string | null;
      }>();
    return row === null
      ? null
      : {
          askConfirmation: row.ask_confirmation === 1,
          confirmedAt: row.confirmed_at,
          confirmationId: row.confirmation_id,
        };
  }

  async confirmationUsed(confirmationId: string): Promise<boolean> {
    const row = await this.db
      .prepare('SELECT 1 AS used FROM crew_message_recipients WHERE confirmation_id = ?')
      .bind(confirmationId)
      .first<{ used: number }>();
    return row !== null;
  }

  async confirm(
    messageId: string,
    workerId: string,
    confirmationId: string,
    at: string,
  ): Promise<boolean> {
    try {
      const result = await this.db
        .prepare(
          `UPDATE crew_message_recipients SET confirmed_at = ?, confirmation_id = ?
           WHERE message_id = ? AND worker_id = ? AND confirmed_at IS NULL`,
        )
        .bind(at, confirmationId, messageId, workerId)
        .run();
      return result.meta.changes === 1;
    } catch (error: unknown) {
      if (isDuplicate(error)) return false;
      throw error;
    }
  }
}
