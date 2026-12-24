import type { LetterPeople, VehicleLetterStore } from '../../application/vehicle-letters';
import type { LocalDate } from '../../domain/dates';
import {
  LETTERS_MAX,
  type Holder,
  type Outcome,
  type Sender,
  type VehicleLetter,
} from '../../domain/vehicle-letters';

interface Row {
  id: string;
  vehicle_id: string;
  facts_on: string;
  facts_at: string | null;
  sender: Sender;
  holder: Holder;
  sent_on: string | null;
  received_on: string | null;
  notified_on: string | null;
  reference: string | null;
  worker_id: string | null;
  outcome: Outcome;
  answered_on: string | null;
  closed_on: string | null;
  link_ended_on: string | null;
  version: number;
  created_at: string;
}

const COLUMNS = [
  'vehicle_id',
  'facts_on',
  'facts_at',
  'sender',
  'holder',
  'sent_on',
  'received_on',
  'notified_on',
  'reference',
  'worker_id',
  'outcome',
  'answered_on',
  'closed_on',
  'link_ended_on',
] as const;

/** The values of COLUMNS, in the same order. */
const values = (letter: VehicleLetter): (string | null)[] => [
  letter.vehicleId,
  letter.factsOn,
  letter.factsAt,
  letter.sender,
  letter.holder,
  letter.sentOn,
  letter.receivedOn,
  letter.notifiedOn,
  letter.reference,
  letter.workerId,
  letter.outcome,
  letter.answeredOn,
  letter.closedOn,
  letter.linkEndedOn,
];

const toLetter = (r: Row): VehicleLetter => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  factsOn: r.facts_on,
  factsAt: r.facts_at,
  sender: r.sender,
  holder: r.holder,
  sentOn: r.sent_on,
  receivedOn: r.received_on,
  notifiedOn: r.notified_on,
  reference: r.reference,
  workerId: r.worker_id,
  outcome: r.outcome,
  answeredOn: r.answered_on,
  closedOn: r.closed_on,
  linkEndedOn: r.link_ended_on,
  version: r.version,
  recordedAt: r.created_at,
});

/**
 * Letters about a vehicle's fines (BC60, ADR 0128). Each change is written with its audit event,
 * which holds the letter's id and version only: not the vehicle, the worker or a day.
 */
export class D1VehicleLetterStore implements VehicleLetterStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<VehicleLetter[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM vehicle_letters
         ORDER BY facts_on DESC, facts_at DESC, id LIMIT ${String(LETTERS_MAX)}`,
      )
      .all<Row>();
    return rows.results.map(toLetter);
  }

  async get(id: string): Promise<VehicleLetter | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicle_letters WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toLetter(row);
  }

  async people(letterIds: readonly string[]): Promise<LetterPeople[]> {
    if (letterIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT l.id AS letterId, 'assignment' AS source, w.id AS workerId,
           w.display_name AS workerName
         FROM json_each(?1) j JOIN vehicle_letters l ON l.id = j.value
         JOIN vehicle_assignments a ON a.vehicle_id = l.vehicle_id AND a.starts_on <= l.facts_on
           AND (a.ends_on IS NULL OR a.ends_on >= l.facts_on)
         JOIN workers w ON w.id = a.worker_id
         UNION
         SELECT l.id, 'trip', w.id, w.display_name
         FROM json_each(?1) j JOIN vehicle_letters l ON l.id = j.value
         JOIN vehicle_trips t ON t.vehicle_id = l.vehicle_id AND t.trip_date = l.facts_on
         JOIN workers w ON w.id = t.worker_id
         ORDER BY 1, 2, 4`,
      )
      .bind(JSON.stringify(letterIds))
      .all<LetterPeople>();
    return rows.results;
  }

  /** Written only for a letter at that version, so a refused change leaves no event. */
  private audit(
    action: string,
    id: string,
    version: number | null,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'vehicle-letter', id, ?5, json_object('version', version)
         FROM vehicle_letters WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  async add(value: VehicleLetter, actorId: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO vehicle_letters (id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
             VALUES (?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?)`,
          )
          .bind(value.id, ...values(value), value.recordedAt, value.recordedAt),
        this.audit('vehicle-letter.added', value.id, null, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(value: VehicleLetter, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE vehicle_letters SET ${COLUMNS.map((column) => `${column} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(value), at, value.id, value.version),
      this.audit('vehicle-letter.changed', value.id, value.version + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists.
    const [, result] = await this.db.batch([
      this.audit('vehicle-letter.removed', id, null, actorId, at),
      this.db.prepare('DELETE FROM vehicle_letters WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async viewed(actorId: string, at: string, letters: number): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'vehicle-letters.viewed', 'vehicle-letters', '1', ?, json_object('letters', ?))`,
      )
      .bind(this.newId(), actorId, at, letters)
      .run();
  }

  async endLinks(today: LocalDate, days: number, at: string, limit: number): Promise<number> {
    // A new version, so a form opened before this cannot write the worker back.
    const result = await this.db
      .prepare(
        `UPDATE vehicle_letters SET worker_id = NULL, link_ended_on = ?1, version = version + 1,
           updated_at = ?3
         WHERE id IN (
           SELECT id FROM vehicle_letters
           WHERE link_ended_on IS NULL
             AND date(CASE outcome WHEN 'contested' THEN closed_on ELSE answered_on END,
                   '+' || ?2 || ' days') < ?1
           ORDER BY facts_on, id LIMIT ?4)`,
      )
      .bind(today, days, at, limit)
      .run();
    return result.meta.changes;
  }

  async deleteOld(beforeDay: LocalDate, limit: number): Promise<number> {
    const old = 'SELECT id FROM vehicle_letters WHERE facts_on < ?1 ORDER BY facts_on, id LIMIT ?2';
    const [, letters] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'vehicle-letter' AND resource_id IN (${old})`,
        )
        .bind(beforeDay, limit),
      this.db.prepare(`DELETE FROM vehicle_letters WHERE id IN (${old})`).bind(beforeDay, limit),
    ]);
    return letters?.meta.changes ?? 0;
  }
}
