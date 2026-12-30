import type { PlannedRisk, RiskyWorkStore, ScaffoldStore } from '../../application/risky-work';
import { MissingRecordKey, openRecord, type RecordSealer } from '../../application/sealed-records';
import type { LogLinks, LogRecord, ShownRecord } from '../../application/site-logs';
import type {
  CompetentPerson,
  OrderRisk,
  RiskKind,
  ScaffoldFacts,
  ScaffoldInspection,
} from '../../domain/risky-work';
import { LOG_RECORDS_PER_SITE } from '../../domain/site-logs';
import { isDuplicate } from './d1-records';
import { WORKER_SCOPE } from './d1-sealed-record-store';

/** What the sealed text of an inspection is bound to, beside its id. */
export const SCAFFOLD_SCOPE = 'scaffold_inspections.sealed';
type Key = () => Promise<RecordSealer | null>;
type Said = Pick<ScaffoldInspection, 'result' | 'remark'>;

/** The ticks on work orders and what the ready-to-start check reads about them (BC102). */
export class D1RiskyWorkStore implements RiskyWorkStore {
  constructor(
    private readonly db: D1Database,
    private readonly key: Key,
  ) {}

  async canRecord(): Promise<boolean> {
    return (await this.key()) !== null;
  }

  async makesDust(): Promise<boolean> {
    return (await this.db.prepare('SELECT 1 FROM dust_kinds LIMIT 1').first()) !== null;
  }

  async ofOrder(workOrderId: string): Promise<OrderRisk[]> {
    const rows = await this.db
      .prepare(
        `SELECT kind, by_subcontractor AS bySubcontractor, last_on AS lastOn,
           repeat_days AS repeatDays FROM work_order_risks WHERE work_order_id = ? ORDER BY kind`,
      )
      .bind(workOrderId)
      .all<Omit<OrderRisk, 'bySubcontractor'> & { bySubcontractor: number }>();
    return rows.results.map((row) => ({ ...row, bySubcontractor: row.bySubcontractor === 1 }));
  }

  async save(
    workOrderId: string,
    risk: OrderRisk & { readonly marked: boolean },
    actorId: string,
    at: string,
  ): Promise<void> {
    const { kind, marked, bySubcontractor, lastOn, repeatDays } = risk;
    const by = bySubcontractor ? 1 : 0;
    await this.db.batch([
      marked
        ? this.db
            .prepare(
              `INSERT INTO work_order_risks
                 (work_order_id, kind, by_subcontractor, last_on, repeat_days, updated_at)
               VALUES (?1, ?2, ?3, ?4, ?5, ?6)
               ON CONFLICT (work_order_id, kind) DO UPDATE SET by_subcontractor = ?3, last_on = ?4,
                 repeat_days = ?5, updated_at = ?6
               WHERE by_subcontractor <> ?3 OR last_on IS NOT ?4 OR repeat_days IS NOT ?5`,
            )
            .bind(workOrderId, kind, by, lastOn, repeatDays, at)
        : this.db
            .prepare('DELETE FROM work_order_risks WHERE work_order_id = ? AND kind = ?')
            .bind(workOrderId, kind),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'work-order-risk.save', 'work-order', ?, ?, json_object('kind', ?, 'marked', ?)
           WHERE changes() = 1`,
        )
        .bind(crypto.randomUUID(), actorId, workOrderId, at, kind, marked ? 1 : 0),
    ]);
  }

  async on(day: string, kinds: readonly RiskKind[]): Promise<PlannedRisk[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.id AS workOrderId, o.title, o.worksite_id AS worksiteId, s.label AS worksiteLabel,
           o.planned_on AS plannedOn, r.kind, r.repeat_days AS repeatDays
         FROM work_order_risks r
         JOIN work_orders o ON o.id = r.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE (o.planned_on = ?1 OR (r.last_on >= ?1 AND o.planned_on < ?1))
           AND o.state <> 'accepted' AND r.by_subcontractor = 0 AND s.country = 'BE'
           AND r.kind IN (SELECT value FROM json_each(?2))
         ORDER BY o.created_at, r.kind LIMIT 500`,
      )
      .bind(day, JSON.stringify(kinds))
      .all<PlannedRisk>();
    return rows.results;
  }

  async competent(
    engagementIds: readonly string[],
  ): Promise<Pick<CompetentPerson, 'workerId' | 'kinds'>[]> {
    const sealer = await this.key();
    const rows = await this.db
      .prepare(
        `SELECT id, worker_id, sealed FROM sealed_worker_records
         WHERE register = 'competent-person' AND engagement_id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(engagementIds))
      .all<{ id: string; worker_id: string; sealed: string }>();
    const people = await Promise.all(
      rows.results.map(async (row) => {
        // One that does not open names nobody, so the check still asks.
        const facts = await sealer?.open(WORKER_SCOPE, row.id, row.sealed);
        const kinds = (facts as Partial<CompetentPerson> | undefined)?.kinds ?? [];
        return { workerId: row.worker_id, kinds };
      }),
    );
    return people;
  }

  async scaffoldFacts(
    worksiteIds: readonly string[],
    day: string,
  ): Promise<ReadonlyMap<string, Omit<ScaffoldFacts, 'repeatDays'>>> {
    const sites = JSON.stringify(worksiteIds);
    const [inspections, stops] = await this.db.batch<Record<string, string>>([
      this.db
        .prepare(
          `SELECT id, site, day, sealed, at FROM (
             SELECT id, worksite_id AS site, inspected_on AS day, sealed, created_at AS at,
               row_number() OVER (PARTITION BY worksite_id
                 ORDER BY inspected_on DESC, created_at DESC, id) AS place
             FROM scaffold_inspections
             WHERE inspected_on <= ?2 AND worksite_id IN (SELECT value FROM json_each(?1)))
           WHERE place = 1`,
        )
        .bind(sites, day),
      this.db
        .prepare(
          `SELECT site, day, at FROM (
             SELECT worksite_id AS site, stop_date AS day, recorded_at AS at,
               row_number() OVER (PARTITION BY worksite_id
                 ORDER BY stop_date DESC, recorded_at DESC) AS place
             FROM weather_stops
             WHERE withdrawn = 0 AND stop_date <= ?2
               AND worksite_id IN (SELECT value FROM json_each(?1)))
           WHERE place = 1`,
        )
        .bind(sites, day),
    ]);
    const sealer = await this.key();
    const facts = new Map<string, Omit<ScaffoldFacts, 'repeatDays'>>();
    for (const { site = '', day: date = '', at = '' } of stops?.results ?? [])
      facts.set(site, { last: null, stop: { date, recordedAt: at } });
    for (const { id = '', site = '', day: on = '', sealed = '', at = '' } of inspections?.results ??
      []) {
      const said = (await sealer?.open(SCAFFOLD_SCOPE, id, sealed)) as Said | undefined;
      if (said === undefined) continue;
      facts.set(site, {
        stop: facts.get(site)?.stop ?? null,
        last: { inspectedOn: on, result: said.result, recordedAt: at },
      });
    }
    return facts;
  }
}

interface ScaffoldRow {
  readonly id: string;
  readonly worksite_id: string;
  readonly recorded_by: string;
  readonly recorded_by_name: string | null;
  readonly inspected_on: string;
  readonly sealed: string;
  readonly version: number;
  readonly created_at: string;
}

/** The scaffold inspections of a site: the result and the remark are sealed (ADR 0153). */
export class D1ScaffoldLog implements ScaffoldStore {
  constructor(
    private readonly db: D1Database,
    private readonly sealer: RecordSealer | null,
  ) {}

  get locked(): boolean {
    return this.sealer === null;
  }

  private key(): RecordSealer {
    if (this.sealer === null) throw new MissingRecordKey();
    return this.sealer;
  }

  private async read(row: ScaffoldRow): Promise<LogRecord<ScaffoldInspection>> {
    const said = await openRecord<Said>(this.key(), SCAFFOLD_SCOPE, row.id, row.sealed);
    return {
      id: row.id,
      worksiteId: row.worksite_id,
      recordedBy: row.recorded_by,
      inspectedOn: row.inspected_on,
      result: said.result,
      remark: said.remark,
      version: row.version,
    };
  }

  private seal({ id, result, remark }: LogRecord<ScaffoldInspection>): Promise<string> {
    return this.key().seal(SCAFFOLD_SCOPE, id, { result, remark });
  }

  /** Written only when the statement before it changed a row; it never says what was found. */
  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'scaffold-inspection', ?, ?, '{}' WHERE changes() = 1`,
      )
      .bind(crypto.randomUUID(), actorId, `scaffold-inspection.${action}`, id, at);
  }

  async list(worksiteId: string): Promise<ShownRecord<ScaffoldInspection>[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.*, (SELECT u.display_name FROM users u WHERE u.id = r.recorded_by) AS recorded_by_name
         FROM scaffold_inspections r WHERE r.worksite_id = ?
         ORDER BY r.inspected_on, r.created_at, r.id LIMIT ${LOG_RECORDS_PER_SITE}`,
      )
      .bind(worksiteId)
      .all<ScaffoldRow>();
    return Promise.all(
      rows.results.map(async (row) => ({
        ...(await this.read(row)),
        recordedByName: row.recorded_by_name ?? '',
        recordedAt: row.created_at,
      })),
    );
  }

  async get(id: string): Promise<LogRecord<ScaffoldInspection> | null> {
    const row = await this.db
      .prepare('SELECT * FROM scaffold_inspections WHERE id = ?')
      .bind(id)
      .first<ScaffoldRow>();
    return row === null ? null : this.read(row);
  }

  links(id: string): Promise<LogLinks | null> {
    return this.db
      .prepare(
        `SELECT worksite_id AS worksiteId, recorded_by AS recordedBy FROM scaffold_inspections
         WHERE id = ?`,
      )
      .bind(id)
      .first<LogLinks>();
  }

  async add(record: LogRecord<ScaffoldInspection>, at: string): Promise<'added' | 'duplicate'> {
    const { id, worksiteId, recordedBy, inspectedOn } = record;
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO scaffold_inspections
               (id, worksite_id, recorded_by, inspected_on, sealed, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(id, worksiteId, recordedBy, inspectedOn, await this.seal(record), at, at),
        this.audit('added', id, recordedBy, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async update(
    record: LogRecord<ScaffoldInspection>,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const { id, inspectedOn, version } = record;
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE scaffold_inspections SET inspected_on = ?, sealed = ?, version = version + 1,
             updated_at = ? WHERE id = ? AND version = ?`,
        )
        .bind(inspectedOn, await this.seal(record), at, id, version),
      this.audit('changed', id, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM scaffold_inspections WHERE id = ?').bind(id),
      this.audit('removed', id, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
