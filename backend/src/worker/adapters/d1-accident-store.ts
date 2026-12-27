import type { AccidentStore } from '../../application/accident-log';
import { MissingRecordKey, openRecord, type RecordSealer } from '../../application/sealed-records';
import { ACCIDENTS_MAX, type Accident } from '../../domain/accident-log';
import { sealChecked } from './d1-work-permits';

/** What the sealed text is bound to, beside the line's id. */
export const ACCIDENT_SCOPE = 'accident_records.sealed';

/** What stays outside the sealed text: what a line is found, kept and deleted by. */
type Filed = 'id' | 'workerId' | 'worksiteId' | 'version' | 'recordedAt';
type Facts = Omit<Accident, Filed>;

interface Row {
  readonly id: string;
  readonly worker_id: string;
  readonly worksite_id: string | null;
  readonly sealed: string;
  readonly version: number;
  readonly created_at: string;
}

/** The facts of a line of `accident_log`, from before they were encrypted, as they are sealed now. */
export const UNSEALED_FACTS = `json_object('place', place, 'happenedOn', happened_on,
  'happenedAt', happened_at, 'toldOn', told_on, 'commuting', json(iif(commuting = 1, 'true', 'false')),
  'activity', activity, 'event', event, 'protection', json(protection), 'police', police,
  'thirdParty', third_party, 'witnesses', witnesses, 'measures', measures, 'handling', handling,
  'worsenedOn', worsened_on, 'declaredOn', declared_on, 'insurerReference', insurer_reference)`;

/** Lines moved at once: two statements each. */
const MOVED_AT_ONCE = 100;

const facts = (line: Accident): Facts => ({
  place: line.place,
  happenedOn: line.happenedOn,
  happenedAt: line.happenedAt,
  toldOn: line.toldOn,
  commuting: line.commuting,
  activity: line.activity,
  event: line.event,
  protection: line.protection,
  police: line.police,
  thirdParty: line.thirdParty,
  witnesses: line.witnesses,
  measures: line.measures,
  handling: line.handling,
  worsenedOn: line.worsenedOn,
  declaredOn: line.declaredOn,
  insurerReference: line.insurerReference,
});

async function toAccident(sealer: RecordSealer, row: Row): Promise<Accident> {
  return {
    ...(await openRecord<Facts>(sealer, ACCIDENT_SCOPE, row.id, row.sealed)),
    id: row.id,
    workerId: row.worker_id,
    worksiteId: row.worksite_id,
    version: row.version,
    recordedAt: row.created_at,
  };
}

const keptFrom = (happenedOn: string): string => `${happenedOn.slice(0, 4)}-12-31`;
const latestFirst = (a: Accident, b: Accident): number =>
  `${b.happenedOn}${b.happenedAt}`.localeCompare(`${a.happenedOn}${a.happenedAt}`) ||
  a.id.localeCompare(b.id);

/**
 * The accident and first-aid log (BC37, ADR 0112), its facts encrypted (ADR 0201). Reading and
 * writing need the key; removing does not. Each change is written with its audit event, which holds
 * the line's id and version only: not the worker, the day or anything typed.
 */
export class D1AccidentStore implements AccidentStore {
  constructor(
    private readonly db: D1Database,
    private readonly key: () => Promise<RecordSealer | null>,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async available(): Promise<boolean> {
    return (await this.key()) !== null;
  }

  private async sealer(): Promise<RecordSealer> {
    const sealer = await this.key();
    if (sealer === null) throw new MissingRecordKey();
    return sealer;
  }

  /**
   * Moves lines from before the encryption into the sealed table; how many it moved. A line leaves
   * the old table only in the batch that wrote it, and only as it was read, so a failure or a
   * change in between loses nothing. Without a key nothing moves. The same call to D1 clears what
   * the previous Worker, after a rollback, left of a worker it erased: it does not know this table.
   */
  async sealOldLines(): Promise<number> {
    const [found] = await this.db.batch<{
      id: string;
      version: number;
      updated_at: string;
      happened_on: string;
      facts: string;
    }>([
      this.db.prepare(
        `SELECT id, version, updated_at, happened_on, ${UNSEALED_FACTS} AS facts
         FROM accident_log ORDER BY id LIMIT ${String(MOVED_AT_ONCE)}`,
      ),
      this.db.prepare(
        `DELETE FROM accident_records WHERE worker_id IN (
           SELECT id FROM workers WHERE erased_at IS NOT NULL)`,
      ),
    ]);
    const results = found?.results ?? [];
    const sealer = results.length === 0 ? null : await this.key();
    if (sealer === null) return 0;
    const moves = await Promise.all(
      results.map(async (row) => {
        const facts = JSON.parse(row.facts) as object;
        const sealed = await sealChecked(sealer, ACCIDENT_SCOPE, row.id, facts);
        return [
          this.db
            .prepare(
              `INSERT INTO accident_records
                 (id, worker_id, worksite_id, kept_from, sealed, version, created_at, updated_at)
               SELECT id, worker_id, worksite_id, ?1, ?2, version, created_at, updated_at
               FROM accident_log WHERE id = ?3 AND version = ?4 AND updated_at = ?5
               ON CONFLICT (id) DO NOTHING`,
            )
            .bind(keptFrom(row.happened_on), sealed, row.id, row.version, row.updated_at),
          this.db
            .prepare(
              `DELETE FROM accident_log WHERE id = ?1 AND EXISTS (
                 SELECT 1 FROM accident_records r WHERE r.id = ?1 AND r.sealed = ?2)`,
            )
            .bind(row.id, sealed),
        ];
      }),
    );
    const done = await this.db.batch(moves.flat());
    return done.filter((result, index) => index % 2 === 1 && result.meta.changes === 1).length;
  }

  async list(): Promise<Accident[]> {
    const sealer = await this.sealer();
    while ((await this.sealOldLines()) === MOVED_AT_ONCE);
    const { results } = await this.db
      .prepare(
        `SELECT * FROM accident_records ORDER BY created_at DESC, id LIMIT ${String(ACCIDENTS_MAX)}`,
      )
      .all<Row>();
    return (await Promise.all(results.map((row) => toAccident(sealer, row)))).sort(latestFirst);
  }

  async count(): Promise<number> {
    const row = await this.db
      .prepare(
        `SELECT (SELECT count(*) FROM accident_records) + (SELECT count(*) FROM accident_log) AS n`,
      )
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async get(id: string): Promise<Accident | null> {
    const sealer = await this.sealer();
    while ((await this.sealOldLines()) === MOVED_AT_ONCE);
    const row = await this.db
      .prepare('SELECT * FROM accident_records WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toAccident(sealer, row);
  }

  /** Written only for a line at that version, so a refused change leaves no event. */
  private audit(
    action: string,
    id: string,
    version: number | null,
    actorId: string,
    at: string,
    table: 'accident_records' | 'accident_log' = 'accident_records',
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'accident', id, ?5, json_object('version', version)
         FROM ${table} WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  async add(
    value: Accident,
    actorId: string,
    action: 'accident.added' | 'accident.reported' = 'accident.added',
  ): Promise<'added' | 'duplicate'> {
    const sealed = await (await this.sealer()).seal(ACCIDENT_SCOPE, value.id, facts(value));
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO accident_records
               (id, worker_id, worksite_id, kept_from, sealed, version, created_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, 1, ?6, ?6)`,
          )
          .bind(
            value.id,
            value.workerId,
            value.worksiteId,
            keptFrom(value.happenedOn),
            sealed,
            value.recordedAt,
          ),
        this.audit(action, value.id, null, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(value: Accident, actorId: string, at: string): Promise<boolean> {
    const sealed = await (await this.sealer()).seal(ACCIDENT_SCOPE, value.id, facts(value));
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE accident_records SET worker_id = ?1, worksite_id = ?2, kept_from = ?3, sealed = ?4,
             version = version + 1, updated_at = ?5
           WHERE id = ?6 AND version = ?7`,
        )
        .bind(
          value.workerId,
          value.worksiteId,
          keptFrom(value.happenedOn),
          sealed,
          at,
          value.id,
          value.version,
        ),
      this.audit('accident.changed', value.id, value.version + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists. A line that could not be sealed
    // yet, for want of a key, can be removed too.
    const results = await this.db.batch([
      this.audit('accident.removed', id, null, actorId, at),
      this.audit('accident.removed', id, null, actorId, at, 'accident_log'),
      this.db.prepare('DELETE FROM accident_records WHERE id = ?').bind(id),
      this.db.prepare('DELETE FROM accident_log WHERE id = ?').bind(id),
    ]);
    return results.slice(2).some((result) => result.meta.changes === 1);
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
