import type { VehiclePaperStore } from '../../application/vehicle-papers';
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
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }
}
