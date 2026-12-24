import type { OfficeMailLog } from '../../application/office-mail';
import type {
  LoggedReminder,
  ReminderMailState,
  ReminderOutcome,
} from '../../application/reminder-mail';
import type { LocalDate } from '../../domain/dates';
import type { OfficeCounts } from '../../domain/office-mail';
import { OFFICE_DUE } from './d1-office-register-store';

interface Row {
  id: string;
  sendKey: string;
  state: ReminderMailState;
  updatedAt: string;
}

/** One row per week the office e-mail was sent or tried (BC67, ADR 0137). */
export class D1OfficeMailLog implements OfficeMailLog {
  constructor(private readonly db: D1Database) {}

  private select(week: LocalDate): D1PreparedStatement {
    return this.db
      .prepare(
        `SELECT id, send_key AS sendKey, state, updated_at AS updatedAt FROM office_mails
         WHERE week_start = ?`,
      )
      .bind(week);
  }

  async find(week: LocalDate): Promise<LoggedReminder | null> {
    return this.select(week).first<Row>();
  }

  async open(
    week: LocalDate,
    today: LocalDate,
  ): Promise<{ readonly before: LoggedReminder | null; readonly counts: OfficeCounts }> {
    const [mail, due] = await this.db.batch([
      this.select(week),
      this.db.prepare(OFFICE_DUE).bind(today),
    ]);
    return {
      before: (mail?.results[0] as Row | undefined) ?? null,
      counts: (due?.results[0] as OfficeCounts | undefined) ?? {
        papers: 0,
        tasks: 0,
        tools: 0,
        damage: 0,
      },
    };
  }

  async claim(week: LocalDate, id: string, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO office_mails (id, week_start, send_key, state, created_at, updated_at)
         VALUES (?1, ?2, ?3, 'pending', ?4, ?4) ON CONFLICT DO NOTHING`,
      )
      .bind(id, week, sendKey, now)
      .run();
    return result.meta.changes === 1;
  }

  async retry(before: LoggedReminder, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE office_mails SET send_key = ?, state = 'pending', failure = NULL,
           attempts = attempts + 1, updated_at = ?
         WHERE id = ? AND state = ? AND send_key = ? AND updated_at = ?`,
      )
      .bind(sendKey, now, before.id, before.state, before.sendKey, before.updatedAt)
      .run();
    return result.meta.changes === 1;
  }

  async finish(id: string, outcome: ReminderOutcome, now: string): Promise<void> {
    await this.db
      .prepare(
        `UPDATE office_mails SET state = ?, failure = ?, provider = ?, provider_message_id = ?,
           updated_at = ? WHERE id = ?`,
      )
      .bind(
        outcome.ok ? 'sent' : 'failed',
        outcome.ok ? null : outcome.reason,
        outcome.provider,
        outcome.ok ? outcome.messageId.slice(0, 200) : null,
        now,
        id,
      )
      .run();
  }
}
