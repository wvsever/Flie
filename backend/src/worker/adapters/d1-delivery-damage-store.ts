import type {
  BroughtBy,
  DamageFacts,
  DamageKind,
  DeliveryDamage,
  DeliveryDamageStore,
  NewDamage,
  StoredDamage,
} from '../../application/delivery-damages';
import type { LocalDate } from '../../domain/dates';
import type { PhotoType } from '../../domain/photos';

interface ListRow {
  id: string;
  kind: DamageKind;
  found_on: LocalDate;
  note: string | null;
  brought_by: BroughtBy | null;
  carrier_name: string | null;
  inspection_offered: number;
  sent_on: LocalDate | null;
  has_image: number;
  photos: string;
  version: number;
  order_id: string;
  supplier_name: string;
  reference: string | null;
  worksite_label: string;
  delivered_on: LocalDate;
  note_number: string | null;
  items: string;
}

/**
 * Reports without a letter whose delivery is at most three weeks old: the longest period to write to
 * a carrier by road is 21 days, for delay. Unless the office said that the supplier brought the goods. ?1 is today.
 */
export const DAMAGES_TO_REPORT = `(SELECT count(*) FROM delivery_damages m
  JOIN purchase_deliveries d ON d.id = m.delivery_id
  WHERE d.state = 'recorded' AND m.sent_on IS NULL AND m.brought_by IS NOT 'supplier'
    AND d.delivered_on >= date(?1, '-21 days'))`;

const AUDIT = `INSERT INTO audit_events
  (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)`;

/** Damage on deliveries (BC116, ADR 0225); each change writes its audit event in the same batch. */
export class D1DeliveryDamageStore implements DeliveryDamageStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** Names the delivery and what happened, never what was typed. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    version: number | null = null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `${AUDIT} SELECT ?2, ?3, ?4, 'purchase-delivery', delivery_id, ?5, '{}'
         FROM delivery_damages WHERE delivery_id = ?1 AND (?6 IS NULL OR version = ?6)`,
      )
      .bind(id, this.newId(), actorId, `purchase-delivery.${action}`, at, version);
  }

  async list(limit: number): Promise<DeliveryDamage[]> {
    const { results } = await this.db
      .prepare(
        `SELECT m.delivery_id AS id, m.kind, m.found_on, m.note, m.brought_by, m.carrier_name,
           m.inspection_offered, m.sent_on, m.object_key IS NOT NULL AS has_image, m.version,
           d.order_id, d.delivered_on, d.note_number, o.supplier_name, o.reference,
           s.label AS worksite_label,
           (SELECT json_group_array(p.id ORDER BY p.created_at, p.id) FROM site_log_photos p
             WHERE p.damaged_delivery_id = d.id AND p.state = 'stored') AS photos,
           (SELECT json_group_array(json_object('item', l.item, 'unit', l.unit,
               'quantityThousandths', t.quantity_thousandths) ORDER BY l.position)
             FROM purchase_delivery_lines t
             JOIN purchase_order_lines l ON l.order_id = d.order_id AND l.position = t.order_line
             WHERE t.delivery_id = d.id AND t.quantity_thousandths > 0) AS items
         FROM delivery_damages m
         JOIN purchase_deliveries d ON d.id = m.delivery_id
         JOIN purchase_orders o ON o.id = d.order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE d.state = 'recorded'
         ORDER BY d.delivered_on DESC, m.reported_at DESC, d.id LIMIT ?`,
      )
      .bind(limit)
      .all<ListRow>();
    return results.map((row) => ({
      id: row.id,
      kind: row.kind,
      foundOn: row.found_on,
      note: row.note,
      broughtBy: row.brought_by,
      carrierName: row.carrier_name,
      inspectionOffered: row.inspection_offered === 1,
      sentOn: row.sent_on,
      hasImage: row.has_image === 1,
      photos: JSON.parse(row.photos) as string[],
      version: row.version,
      orderId: row.order_id,
      supplierName: row.supplier_name,
      reference: row.reference,
      worksiteLabel: row.worksite_label,
      deliveredOn: row.delivered_on,
      noteNumber: row.note_number,
      items: JSON.parse(row.items) as DeliveryDamage['items'],
    }));
  }

  async find(deliveryId: string): Promise<StoredDamage | null> {
    const row = await this.db
      .prepare(
        `SELECT request_sha256, object_key, content_type, size_bytes, reported_by
         FROM delivery_damages WHERE delivery_id = ?`,
      )
      .bind(deliveryId)
      .first<{
        request_sha256: string | null;
        object_key: string | null;
        content_type: PhotoType | null;
        size_bytes: number | null;
        reported_by: string;
      }>();
    return row === null
      ? null
      : {
          requestSha256: row.request_sha256,
          objectKey: row.object_key,
          contentType: row.content_type,
          sizeBytes: row.size_bytes,
          reportedBy: row.reported_by,
        };
  }

  async add(damage: NewDamage): Promise<boolean> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO delivery_damages (delivery_id, found_on, kind, note, request_sha256,
               object_key, content_type, size_bytes, reported_by, reported_at, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?10)`,
          )
          .bind(
            damage.deliveryId,
            damage.foundOn,
            damage.kind,
            damage.note,
            damage.requestSha256,
            damage.image?.objectKey ?? null,
            damage.image?.contentType ?? null,
            damage.image?.sizeBytes ?? null,
            damage.reportedBy,
            damage.at,
          ),
        this.audit('damage-reported', damage.deliveryId, damage.reportedBy, damage.at),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return false;
      throw error;
    }
  }

  async update(
    deliveryId: string,
    version: number,
    facts: DamageFacts,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    // First, on the version it changes: with the update in one batch, both or neither.
    const [, updated] = await this.db.batch([
      this.audit('damage-changed', deliveryId, actorId, at, version),
      this.db
        .prepare(
          `UPDATE delivery_damages SET kind = ?3, found_on = ?4, note = ?5, brought_by = ?6,
           carrier_name = ?7, inspection_offered = ?8, sent_on = ?9, version = version + 1,
           updated_at = ?10
         WHERE delivery_id = ?1 AND version = ?2`,
        )
        .bind(
          deliveryId,
          version,
          facts.kind,
          facts.foundOn,
          facts.note,
          facts.broughtBy,
          facts.carrierName,
          facts.inspectionOffered ? 1 : 0,
          facts.sentOn,
          at,
        ),
    ]);
    return updated?.meta.changes === 1;
  }

  async remove(deliveryId: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.audit('damage-removed', deliveryId, actorId, at),
      this.db.prepare('DELETE FROM delivery_damages WHERE delivery_id = ?').bind(deliveryId),
    ]);
  }
}
