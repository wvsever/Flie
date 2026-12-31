import type { StoredTachograph, TachographStore } from '../../application/tachographs';

export interface TachographRow {
  readonly vehicle_id: string;
  readonly needed: number;
  readonly downloaded_on: string | null;
  readonly inspected_on: string | null;
  readonly version: number;
}

export const toTachograph = (row: TachographRow): StoredTachograph => ({
  vehicleId: row.vehicle_id,
  needed: row.needed === 1,
  downloadedOn: row.downloaded_on,
  inspectedOn: row.inspected_on,
  version: row.version,
});

/** The answers of the vehicles in use, for the weekly office e-mail's batch. */
export const tachographsStatement = (db: D1Database): D1PreparedStatement =>
  db.prepare(
    `SELECT t.* FROM vehicle_tachographs t JOIN vehicles v ON v.id = t.vehicle_id
     WHERE v.state = 'active'`,
  );

/** The tachograph's answer and days per vehicle (BC119, ADR 0248); it goes with its vehicle. */
export class D1TachographStore implements TachographStore {
  constructor(private readonly db: D1Database) {}

  async list(): Promise<StoredTachograph[]> {
    const rows = await this.db.prepare('SELECT * FROM vehicle_tachographs').all<TachographRow>();
    return rows.results.map(toTachograph);
  }

  async save(value: StoredTachograph, actorId: string, at: string): Promise<boolean> {
    const { vehicleId, needed, downloadedOn, inspectedOn, version } = value;
    const facts = [needed ? 1 : 0, downloadedOn, inspectedOn, at] as const;
    const [result] = await this.db.batch([
      version === 0
        ? this.db
            .prepare(
              `INSERT INTO vehicle_tachographs (vehicle_id, needed, downloaded_on, inspected_on,
                 created_at, updated_at)
               VALUES (?1, ?2, ?3, ?4, ?5, ?5) ON CONFLICT (vehicle_id) DO NOTHING`,
            )
            .bind(vehicleId, ...facts)
        : this.db
            .prepare(
              `UPDATE vehicle_tachographs SET needed = ?2, downloaded_on = ?3, inspected_on = ?4,
                 updated_at = ?5, version = version + 1
               WHERE vehicle_id = ?1 AND version = ?6`,
            )
            .bind(vehicleId, ...facts, version),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'vehicle-tachograph.saved', 'vehicle-tachograph', ?3, ?4,
             json_object('needed', ?5, 'version', ?6) WHERE changes() >= 1`,
        )
        .bind(crypto.randomUUID(), actorId, vehicleId, at, needed ? 1 : 0, version + 1),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
