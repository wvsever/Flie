import type { MaterialStore } from '../../application/materials';
import type { MaterialRow, MaterialUnit } from '../../domain/materials';

interface Row {
  id: string;
  work_order_id: string;
  item: string;
  quantity_thousandths: number;
  unit: MaterialUnit;
  reverses_id: string | null;
  booked_by: string;
  booked_at: string;
}

const toRow = (r: Row): MaterialRow => ({
  id: r.id,
  workOrderId: r.work_order_id,
  item: r.item,
  quantityThousandths: r.quantity_thousandths,
  unit: r.unit,
  reversesId: r.reverses_id,
  bookedBy: r.booked_by,
  bookedAt: r.booked_at,
});

/** Materials booked on work orders (E1, ADR 0026); rows are only ever inserted. */
export class D1MaterialStore implements MaterialStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<MaterialRow | null> {
    const row = await this.db
      .prepare('SELECT * FROM work_order_materials WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toRow(row);
  }

  async listForOrder(workOrderId: string): Promise<(MaterialRow & { bookedByName: string })[]> {
    const rows = await this.db
      .prepare(
        `SELECT m.*, u.display_name AS booked_by_name FROM work_order_materials m
         JOIN users u ON u.id = m.booked_by
         WHERE m.work_order_id = ? ORDER BY m.booked_at, m.id LIMIT 1000`,
      )
      .bind(workOrderId)
      .all<Row & { booked_by_name: string }>();
    return rows.results.map((row) => ({ ...toRow(row), bookedByName: row.booked_by_name }));
  }

  async create(row: MaterialRow): Promise<'created' | 'duplicate-id' | 'already-reversed'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO work_order_materials
               (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            row.id,
            row.workOrderId,
            row.item,
            row.quantityThousandths,
            row.unit,
            row.reversesId,
            row.bookedBy,
            row.bookedAt,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, ?, 'work-order-material', ?, ?,
               json_object('workOrderId', ?, 'quantityThousandths', ?, 'unit', ?))`,
          )
          .bind(
            this.newId(),
            row.bookedBy,
            row.reversesId === null ? 'work-order.material' : 'work-order.material-reversal',
            row.id,
            row.bookedAt,
            row.workOrderId,
            row.quantityThousandths,
            row.unit,
          ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (!(error instanceof Error) || !/UNIQUE|PRIMARY KEY/i.test(error.message)) throw error;
      // The id or the reversed row was taken meanwhile; tell which.
      return (await this.get(row.id)) === null ? 'already-reversed' : 'duplicate-id';
    }
  }
}
