import type { AccidentStore } from '../../application/accident-log';
import {
  ACCIDENTS_MAX,
  PROTECTION,
  type Accident,
  type Handling,
  type Known,
} from '../../domain/accident-log';

interface Row {
  id: string;
  worker_id: string;
  worksite_id: string | null;
  place: string;
  happened_on: string;
  happened_at: string;
  told_on: string;
  commuting: number;
  activity: string;
  event: string;
  protection: string;
  police: Known;
  third_party: Known;
  witnesses: Known;
  measures: string | null;
  handling: Handling;
  worsened_on: string | null;
  declared_on: string | null;
  insurer_reference: string | null;
  version: number;
  created_at: string;
}

const COLUMNS = [
  'worker_id',
  'worksite_id',
  'place',
  'happened_on',
  'happened_at',
  'told_on',
  'commuting',
  'activity',
  'event',
  'protection',
  'police',
  'third_party',
  'witnesses',
  'measures',
  'handling',
  'worsened_on',
  'declared_on',
  'insurer_reference',
] as const;

/** The values of COLUMNS, in the same order. */
const values = (a: Accident): (string | number | null)[] => [
  a.workerId,
  a.worksiteId,
  a.place,
  a.happenedOn,
  a.happenedAt,
  a.toldOn,
  a.commuting ? 1 : 0,
  a.activity,
  a.event,
  JSON.stringify(a.protection),
  a.police,
  a.thirdParty,
  a.witnesses,
  a.measures,
  a.handling,
  a.worsenedOn,
  a.declaredOn,
  a.insurerReference,
];

function toAccident(r: Row): Accident {
  const worn = JSON.parse(r.protection) as readonly unknown[];
  return {
    id: r.id,
    workerId: r.worker_id,
    worksiteId: r.worksite_id,
    place: r.place,
    happenedOn: r.happened_on,
    happenedAt: r.happened_at,
    toldOn: r.told_on,
    commuting: r.commuting === 1,
    activity: r.activity,
    event: r.event,
    protection: PROTECTION.filter((code) => worn.includes(code)),
    police: r.police,
    thirdParty: r.third_party,
    witnesses: r.witnesses,
    measures: r.measures,
    handling: r.handling,
    worsenedOn: r.worsened_on,
    declaredOn: r.declared_on,
    insurerReference: r.insurer_reference,
    version: r.version,
    recordedAt: r.created_at,
  };
}

/**
 * The accident and first-aid log (BC37, ADR 0112). Each change is written with its audit event,
 * which holds the line's id and version only: not the worker, the day or anything typed.
 */
export class D1AccidentStore implements AccidentStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<Accident[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM accident_log
         ORDER BY happened_on DESC, happened_at DESC, id LIMIT ${String(ACCIDENTS_MAX)}`,
      )
      .all<Row>();
    return rows.results.map(toAccident);
  }

  async get(id: string): Promise<Accident | null> {
    const row = await this.db
      .prepare('SELECT * FROM accident_log WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toAccident(row);
  }

  /** Written only for a line at that version, so a refused change leaves no event. */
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
         SELECT ?1, ?2, ?3, 'accident', id, ?5, json_object('version', version)
         FROM accident_log WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  async add(
    value: Accident,
    actorId: string,
    action: 'accident.added' | 'accident.reported' = 'accident.added',
  ): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO accident_log (id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
             VALUES (?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?)`,
          )
          .bind(value.id, ...values(value), value.recordedAt, value.recordedAt),
        this.audit(action, value.id, null, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(value: Accident, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE accident_log SET ${COLUMNS.map((column) => `${column} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(value), at, value.id, value.version),
      this.audit('accident.changed', value.id, value.version + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists.
    const [, result] = await this.db.batch([
      this.audit('accident.removed', id, null, actorId, at),
      this.db.prepare('DELETE FROM accident_log WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async viewed(actorId: string, at: string, lines: number): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'accident-log.viewed', 'accident-log', '1', ?, json_object('lines', ?))`,
      )
      .bind(this.newId(), actorId, at, lines)
      .run();
  }
}
