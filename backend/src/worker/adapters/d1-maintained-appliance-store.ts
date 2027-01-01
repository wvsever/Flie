import type {
  ApplianceView,
  ApplianceVisitView,
  MaintainedApplianceStore,
} from '../../application/maintained-appliances';
import {
  APPLIANCES_MAX,
  type ApplianceFields,
  type ApplianceVisit,
  type MaintainedAppliance,
  type VisitFields,
} from '../../domain/maintained-appliances';
import type { DatedAppliance } from '../../domain/maintenance-dates';

/** Each field with its column, in the order both statements bind them. */
const APPLIANCE = {
  worksiteId: 'worksite_id',
  kind: 'kind',
  label: 'label',
  identifier: 'identifier',
  buildYear: 'build_year',
  fuel: 'fuel',
  powerWatts: 'power_watts',
  refrigerant: 'refrigerant',
  gasGroup: 'gas_group',
  chargeGrams: 'charge_grams',
  co2eKg: 'co2e_kg',
  sealed: 'sealed',
  residential: 'residential',
  leakDetection: 'leak_detection',
  marketProof: 'market_proof',
  endedOn: 'ended_on',
} as const satisfies Record<keyof ApplianceFields, string>;
const VISIT = {
  doneOn: 'done_on',
  kind: 'kind',
  workerId: 'worker_id',
  workerNumber: 'worker_number',
  companyNumber: 'company_number',
  reference: 'reference',
  refrigerant: 'refrigerant',
  quantityGrams: 'quantity_grams',
  reason: 'reason',
  gasOrigin: 'gas_origin',
  gasSource: 'gas_source',
  findings: 'findings',
  parts: 'parts',
} as const satisfies Record<keyof VisitFields, string>;
const APPLIANCE_FIELDS = Object.keys(APPLIANCE) as (keyof ApplianceFields)[];
const VISIT_FIELDS = Object.keys(VISIT) as (keyof VisitFields)[];
const columns = (map: Readonly<Record<string, string>>): string => Object.values(map).join(', ');
const marks = (map: object): string =>
  Object.keys(map)
    .map(() => '?')
    .join(', ');

type Cell = string | number | null;
type Row = Record<string, Cell>;
const bound = (value: string | number | boolean | null): Cell =>
  typeof value === 'boolean' ? (value ? 1 : 0) : value;
const flag = (value: Cell | undefined): boolean | null => (value == null ? null : value === 1);

/** The table's checks allow only known values, so a row reads back as it was written. */
const toAppliance = (row: Row): MaintainedAppliance =>
  ({
    id: row['id'],
    ...Object.fromEntries(APPLIANCE_FIELDS.map((field) => [field, row[APPLIANCE[field]]])),
    sealed: flag(row['sealed']),
    residential: flag(row['residential']),
    leakDetection: flag(row['leak_detection']),
    version: row['version'],
  }) as unknown as MaintainedAppliance;
const toVisit = (row: Row): ApplianceVisit =>
  ({
    id: row['id'],
    applianceId: row['appliance_id'],
    ...Object.fromEntries(VISIT_FIELDS.map((field) => [field, row[VISIT[field]]])),
    reportedOn: row['reported_on'],
    recordedAt: row['created_at'],
  }) as unknown as ApplianceVisit;

/** Only while the company follows maintenance, so the nightly run reads nothing otherwise. */
const REGISTER_ON = `EXISTS (SELECT 1 FROM company_choice_values c
  WHERE c.name = 'maintenanceRegister' AND c.value = 1)`;
/** What decides a last day, for the weekly office e-mail: no label, address or technician. */
export const DATED_APPLIANCES = `SELECT a.id, a.kind, a.fuel, a.power_watts, a.gas_group,
    a.charge_grams, a.co2e_kg, a.sealed, a.residential, a.leak_detection, a.ended_on, w.region
  FROM maintained_appliances a JOIN worksites w ON w.id = a.worksite_id
  WHERE ${REGISTER_ON} ORDER BY a.label, a.id LIMIT ${String(APPLIANCES_MAX)}`;
export const DATED_VISITS = `SELECT appliance_id, kind, done_on, reported_on FROM appliance_visits
  WHERE kind IN ('first-inspection', 'full-service', 'installed', 'leak-check', 'leak-repair')
    AND ${REGISTER_ON}`;
export function toDated(appliances: readonly Row[], visits: readonly Row[]): DatedAppliance[] {
  const byAppliance = new Map<Cell | undefined, ApplianceVisit[]>();
  for (const row of visits) {
    const list = byAppliance.get(row['appliance_id']);
    if (list === undefined) byAppliance.set(row['appliance_id'], [toVisit(row)]);
    else list.push(toVisit(row));
  }
  return appliances.map((row) => ({
    ...toAppliance(row),
    region: row['region'] as DatedAppliance['region'],
    visits: byAppliance.get(row['id']) ?? [],
  }));
}

const duplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/**
 * Appliances in service and their visits (BC57, ADR 0116). Each change is written with an audit
 * event on the appliance, which names kinds and days, never what was typed or who did the work.
 */
export class D1MaintainedApplianceStore implements MaintainedApplianceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<ApplianceView[]> {
    const [appliances, visits] = await this.db.batch<Row>([
      this.db.prepare(
        `SELECT * FROM maintained_appliances ORDER BY label, id LIMIT ${String(APPLIANCES_MAX)}`,
      ),
      this.db.prepare(
        `SELECT v.*, w.display_name AS worker_name FROM appliance_visits v
         LEFT JOIN workers w ON w.id = v.worker_id
         ORDER BY v.done_on DESC, v.created_at DESC, v.id`,
      ),
    ]);
    const byAppliance = new Map<string, ApplianceVisitView[]>();
    for (const row of visits?.results ?? []) {
      const visit = { ...toVisit(row), workerName: row['worker_name'] as string | null };
      const list = byAppliance.get(visit.applianceId);
      if (list === undefined) byAppliance.set(visit.applianceId, [visit]);
      else list.push(visit);
    }
    return (appliances?.results ?? []).map((row) => {
      const appliance = toAppliance(row);
      return { ...appliance, visits: byAppliance.get(appliance.id) ?? [] };
    });
  }

  private async one(sql: string, id: string): Promise<Row | null> {
    return this.db.prepare(sql).bind(id).first<Row>();
  }

  async count(): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM maintained_appliances')
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async countVisits(applianceId: string): Promise<number> {
    const row = await this.one(
      'SELECT count(*) AS n FROM appliance_visits WHERE appliance_id = ?',
      applianceId,
    );
    return Number(row?.['n'] ?? 0);
  }

  async get(id: string): Promise<MaintainedAppliance | null> {
    const row = await this.one('SELECT * FROM maintained_appliances WHERE id = ?', id);
    return row === null ? null : toAppliance(row);
  }

  async getVisit(id: string): Promise<ApplianceVisit | null> {
    const row = await this.one('SELECT * FROM appliance_visits WHERE id = ?', id);
    return row === null ? null : toVisit(row);
  }

  /** Written only for an appliance at that version, so a refused change leaves no event. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    version: number | null = null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'maintained-appliance', id, ?5, json_object('kind', kind, 'version', version)
         FROM maintained_appliances WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  private auditVisit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'maintained-appliance', appliance_id, ?5,
           json_object('visitId', id, 'kind', kind, 'doneOn', done_on, 'reportedOn', reported_on)
         FROM appliance_visits WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: MaintainedAppliance,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO maintained_appliances (id, ${columns(APPLIANCE)}, created_at, updated_at)
             VALUES (?, ${marks(APPLIANCE)}, ?, ?)`,
          )
          .bind(value.id, ...APPLIANCE_FIELDS.map((field) => bound(value[field])), at, at),
        this.audit('maintained-appliance.added', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (duplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async update(value: MaintainedAppliance, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE maintained_appliances
           SET ${APPLIANCE_FIELDS.map((field) => `${APPLIANCE[field]} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...APPLIANCE_FIELDS.map((field) => bound(value[field])), at, value.id, value.version),
      this.audit('maintained-appliance.changed', value.id, actorId, at, value.version + 1),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, , result] = await this.db.batch([
      this.audit('maintained-appliance.removed', id, actorId, at),
      this.db.prepare('DELETE FROM appliance_visits WHERE appliance_id = ?').bind(id),
      this.db.prepare('DELETE FROM maintained_appliances WHERE id = ?').bind(id),
    ]);
    // At least one: a detached file or a cascade counts in the number of rows changed too.
    return (result?.meta.changes ?? 0) >= 1;
  }

  async addVisit(value: ApplianceVisit, actorId: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO appliance_visits (id, appliance_id, ${columns(VISIT)}, created_at)
             VALUES (?, ?, ${marks(VISIT)}, ?)`,
          )
          .bind(
            value.id,
            value.applianceId,
            ...VISIT_FIELDS.map((field) => bound(value[field])),
            value.recordedAt,
          ),
        this.auditVisit('maintained-appliance.visit-added', value.id, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (duplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async setReported(
    id: string,
    reportedOn: string | null,
    actorId: string,
    at: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare('UPDATE appliance_visits SET reported_on = ? WHERE id = ?')
        .bind(reportedOn, id),
      this.auditVisit('maintained-appliance.visit-reported', id, actorId, at),
    ]);
  }

  async removeVisit(id: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.auditVisit('maintained-appliance.visit-removed', id, actorId, at),
      this.db.prepare('DELETE FROM appliance_visits WHERE id = ?').bind(id),
    ]);
    // At least one: a detached file or a cascade counts in the number of rows changed too.
    return (result?.meta.changes ?? 0) >= 1;
  }
}
