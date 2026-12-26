import type { MailFailure } from '../../application/mail-ports';
import type { ReminderMailState, ReminderOutcome } from '../../application/reminder-mail';
import type {
  VehiclePaperReminderRecord,
  VehiclePaperReminderStore,
  VehiclePaperStore,
} from '../../application/vehicle-papers';
import type {
  TransportCategory,
  VehiclePaper,
  VehiclePaperKind,
} from '../../domain/vehicle-papers';

interface Row {
  id: string;
  vehicle_id: string;
  kind: VehiclePaperKind;
  reference: string | null;
  category: number | null;
  valid_until: string;
  version: number;
}

const toPaper = (r: Row): VehiclePaper => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  kind: r.kind,
  reference: r.reference,
  category: r.category as TransportCategory | null,
  validUntil: r.valid_until,
  version: r.version,
});

/** A vehicle's papers (BC45, ADR 0049); every change writes an audit event without the values. */
export class D1VehiclePaperStore implements VehiclePaperStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<VehiclePaper[]> {
    const rows = await this.db
      .prepare('SELECT * FROM vehicle_papers ORDER BY vehicle_id, valid_until, id LIMIT 5000')
      .all<Row>();
    return rows.results.map(toPaper);
  }

  async get(id: string): Promise<VehiclePaper | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicle_papers WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toPaper(row);
  }

  async countForVehicle(vehicleId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM vehicle_papers WHERE vehicle_id = ?')
      .bind(vehicleId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private audit(
    actorId: string,
    action: string,
    paper: VehiclePaper,
    now: string,
  ): D1PreparedStatement {
    // No reference, category or dates in the audit trail: the vehicle, kind and version.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'vehicle-paper', ?, ?, json_object('vehicleId', ?, 'kind', ?, 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        action,
        paper.id,
        now,
        paper.vehicleId,
        paper.kind,
        paper.version,
      );
  }

  async create(
    actorId: string,
    paper: VehiclePaper,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO vehicle_papers (id, vehicle_id, kind, reference, category, valid_until,
               version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`,
          )
          .bind(
            paper.id,
            paper.vehicleId,
            paper.kind,
            paper.reference,
            paper.category,
            paper.validUntil,
            now,
            now,
          ),
        this.audit(actorId, 'vehicle-paper.added', paper, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    paper: VehiclePaper,
    action: 'vehicle-paper.extended' | 'vehicle-paper.changed',
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE vehicle_papers SET reference = ?, category = ?, valid_until = ?,
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(paper.reference, paper.category, paper.validUntil, now, paper.id, expectedVersion),
      this.audit(actorId, action, paper, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async remove(
    actorId: string,
    paper: VehiclePaper,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [removed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM vehicle_papers WHERE id = ? AND version = ?')
        .bind(paper.id, expectedVersion),
      this.audit(actorId, 'vehicle-paper.removed', paper, now),
      // Its e-mailed reminders go with it (ADR 0049 amendment of 7 December 2026).
      this.db
        .prepare(
          'DELETE FROM vehicle_paper_reminders WHERE paper_id = ?1 AND NOT EXISTS (SELECT 1 FROM vehicle_papers WHERE id = ?1)',
        )
        .bind(paper.id),
    ]);
    // At least one: a detached file counts in the number of rows changed too.
    return (removed?.meta.changes ?? 0) >= 1;
  }
}

interface ReminderRow {
  id: string;
  paper_id: string;
  vehicle_id: string;
  kind: VehiclePaperKind;
  valid_until: string;
  send_key: string;
  state: ReminderMailState;
  failure: MailFailure | null;
  provider: string | null;
  provider_message_id: string | null;
  attempts: number;
  created_at: string;
  updated_at: string;
}

const toReminder = (r: ReminderRow): VehiclePaperReminderRecord => ({
  id: r.id,
  paperId: r.paper_id,
  vehicleId: r.vehicle_id,
  kind: r.kind,
  validUntil: r.valid_until,
  sendKey: r.send_key,
  state: r.state,
  failure: r.failure,
  provider: r.provider,
  providerMessageId: r.provider_message_id,
  attempts: r.attempts,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

/**
 * The e-mailed reminders of a vehicle's papers (ADR 0049 amendment of 7 December 2026), one row
 * per paper and last day, so the nightly run sends each once. No address, reference or text.
 */
export class D1VehiclePaperReminderStore implements VehiclePaperReminderStore {
  constructor(private readonly db: D1Database) {}

  async list(limit: number): Promise<VehiclePaperReminderRecord[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.* FROM vehicle_paper_reminders r
         WHERE EXISTS (SELECT 1 FROM vehicle_papers p WHERE p.id = r.paper_id)
         ORDER BY r.updated_at DESC, r.id LIMIT ?`,
      )
      .bind(limit)
      .all<ReminderRow>();
    return rows.results.map(toReminder);
  }

  async find(paper: VehiclePaper): Promise<VehiclePaperReminderRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicle_paper_reminders WHERE paper_id = ? AND valid_until = ?')
      .bind(paper.id, paper.validUntil)
      .first<ReminderRow>();
    return row === null ? null : toReminder(row);
  }

  async claim(paper: VehiclePaper, id: string, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO vehicle_paper_reminders (id, paper_id, vehicle_id, kind, valid_until, send_key,
           state, attempts, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, 'pending', 1, ?, ?)
         ON CONFLICT (paper_id, valid_until) DO NOTHING`,
      )
      .bind(id, paper.id, paper.vehicleId, paper.kind, paper.validUntil, sendKey, now, now)
      .run();
    return result.meta.changes === 1;
  }

  async retry(before: VehiclePaperReminderRecord, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE vehicle_paper_reminders
         SET send_key = ?, state = 'pending', failure = NULL, attempts = attempts + 1, updated_at = ?
         WHERE id = ? AND state = ? AND send_key = ? AND updated_at = ?`,
      )
      .bind(sendKey, now, before.id, before.state, before.sendKey, before.updatedAt)
      .run();
    return result.meta.changes === 1;
  }

  async finish(id: string, outcome: ReminderOutcome, now: string): Promise<void> {
    await this.db
      .prepare(
        `UPDATE vehicle_paper_reminders
         SET state = ?, failure = ?, provider = ?, provider_message_id = ?, updated_at = ?
         WHERE id = ?`,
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
