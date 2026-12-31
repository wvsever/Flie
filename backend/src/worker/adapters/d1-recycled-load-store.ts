import type {
  RecycledFacts,
  RecycledLoad,
  RecycledLoadStore,
} from '../../application/recycled-loads';
import type { LocalDate } from '../../domain/dates';
import type { SiteRegion } from '../../domain/sites';

/** Days before the planned acceptance, or the last day in Brussels, that a layer is named. */
export const REMOVE_AHEAD_DAYS = 30;

/** Three years after a day, on the last day of a shorter month: 28 February for a 29th. */
const THREE_YEARS = (day: string): string =>
  `min(date(${day}, '+3 years'), date(${day}, 'start of month', '+3 years', '+1 month', '-1 day'))`;

/**
 * Temporary layers still marked as lying there, when the planned acceptance is near or past, or in
 * Brussels three years since they were laid (`removeBy` in the browser). Only for the two regions
 * whose text was read. ?1 is today.
 */
export const LAYERS_TO_REMOVE = `(SELECT count(*) FROM recycled_loads r
  JOIN purchase_deliveries d ON d.id = r.delivery_id JOIN purchase_orders o ON o.id = d.order_id
  JOIN worksites s ON s.id = o.worksite_id
  WHERE d.state = 'recorded' AND r.temporary = 1
    AND s.region IN ('flanders', 'brussels')
    AND (r.outcome IS NULL OR (r.outcome = 'reused' AND s.region = 'brussels'))
    AND (r.acceptance_on <= date(?1, '+${String(REMOVE_AHEAD_DAYS)} days')
      OR (s.region = 'brussels'
        AND ${THREE_YEARS('r.laid_on')} <= date(?1, '+${String(REMOVE_AHEAD_DAYS)} days'))))`;

const LOADS = `SELECT d.id, d.delivered_on, d.note_number, d.object_key IS NOT NULL AS has_image,
    o.supplier_name, s.id AS worksite_id, s.label AS worksite_label, s.region,
    (SELECT json_group_array(json_object('item', l.item, 'unit', l.unit,
        'quantityThousandths', t.quantity_thousandths) ORDER BY l.position)
      FROM purchase_delivery_lines t
      JOIN purchase_order_lines l ON l.order_id = d.order_id AND l.position = t.order_line
      WHERE t.delivery_id = d.id AND t.quantity_thousandths > 0) AS items,
    COALESCE(r.version, 0) AS version, r.paper, r.paper_reference, r.used_for, r.temporary, r.place,
    r.laid_on, r.acceptance_on, r.outcome, r.outcome_on
  FROM purchase_deliveries d JOIN purchase_orders o ON o.id = d.order_id
    JOIN worksites s ON s.id = o.worksite_id`;

interface LoadRow {
  id: string;
  delivered_on: LocalDate;
  note_number: string | null;
  has_image: number;
  supplier_name: string;
  worksite_id: string;
  worksite_label: string;
  region: SiteRegion | null;
  items: string;
  version: number;
  paper: RecycledFacts['paper'];
  paper_reference: string | null;
  used_for: RecycledFacts['usedFor'];
  temporary: number;
  place: string | null;
  laid_on: LocalDate | null;
  acceptance_on: LocalDate | null;
  outcome: RecycledFacts['outcome'];
  outcome_on: LocalDate | null;
}

const toLoad = (row: LoadRow): RecycledLoad => ({
  id: row.id,
  version: row.version,
  facts:
    row.version === 0
      ? null
      : {
          paper: row.paper,
          paperReference: row.paper_reference,
          usedFor: row.used_for,
          temporary: row.temporary === 1,
          place: row.place,
          laidOn: row.laid_on,
          acceptanceOn: row.acceptance_on,
          outcome: row.outcome,
          outcomeOn: row.outcome_on,
        },
  supplierName: row.supplier_name,
  worksiteId: row.worksite_id,
  worksiteLabel: row.worksite_label,
  region: row.region,
  deliveredOn: row.delivered_on,
  noteNumber: row.note_number,
  hasImage: row.has_image === 1,
  items: JSON.parse(row.items) as RecycledLoad['items'],
});

/** Marks on deliveries (BC104, ADR 0229); each change writes its audit event in the same batch. */
export class D1RecycledLoadStore implements RecycledLoadStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(limit: number): Promise<RecycledLoad[]> {
    const { results } = await this.db
      .prepare(
        `${LOADS} JOIN recycled_loads r ON r.delivery_id = d.id WHERE d.state = 'recorded'
         ORDER BY s.label COLLATE NOCASE, s.id, d.delivered_on DESC, d.id LIMIT ?`,
      )
      .bind(limit)
      .all<LoadRow>();
    return results.map(toLoad);
  }

  async find(deliveryId: string): Promise<RecycledLoad | null> {
    const row = await this.db
      .prepare(
        `${LOADS} LEFT JOIN recycled_loads r ON r.delivery_id = d.id
         WHERE d.id = ? AND d.state = 'recorded'`,
      )
      .bind(deliveryId)
      .first<LoadRow>();
    return row === null ? null : toLoad(row);
  }

  /** Names the delivery and what happened, never what was typed. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    version: number | null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events
           (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?2, ?3, ?4, 'purchase-delivery', delivery_id, ?5, '{}' FROM recycled_loads
         WHERE delivery_id = ?1 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(id, this.newId(), actorId, `purchase-delivery.${action}`, at, version);
  }

  async save(
    deliveryId: string,
    version: number,
    facts: RecycledFacts,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const values = [
      facts.paper,
      facts.paperReference,
      facts.usedFor,
      facts.temporary ? 1 : 0,
      facts.place,
      facts.laidOn,
      facts.acceptanceOn,
      facts.outcome,
      facts.outcomeOn,
    ];
    const write =
      version === 0
        ? this.db.prepare(
            `INSERT INTO recycled_loads (delivery_id, created_at, updated_at, paper,
               paper_reference, used_for, temporary, place, laid_on, acceptance_on, outcome,
               outcome_on)
             VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)
             ON CONFLICT (delivery_id) DO NOTHING`,
          )
        : this.db.prepare(
            `UPDATE recycled_loads SET updated_at = ?2, paper = ?3, paper_reference = ?4,
               used_for = ?5, temporary = ?6, place = ?7, laid_on = ?8, acceptance_on = ?9,
               outcome = ?10, outcome_on = ?11, version = version + 1
             WHERE delivery_id = ?1 AND version = ?12`,
          );
    const [written] = await this.db.batch([
      write.bind(deliveryId, at, ...values, ...(version === 0 ? [] : [version])),
      this.audit(
        version === 0 ? 'recycled-marked' : 'recycled-changed',
        deliveryId,
        actorId,
        at,
        version + 1,
      ),
    ]);
    return written?.meta.changes === 1;
  }

  async remove(deliveryId: string, actorId: string, at: string): Promise<boolean> {
    const [, removed] = await this.db.batch([
      this.audit('recycled-unmarked', deliveryId, actorId, at, null),
      this.db.prepare('DELETE FROM recycled_loads WHERE delivery_id = ?').bind(deliveryId),
    ]);
    // Files that lose their mark count as changed rows too.
    return (removed?.meta.changes ?? 0) >= 1;
  }
}
