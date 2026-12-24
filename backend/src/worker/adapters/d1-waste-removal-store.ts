import type {
  StoredReceiptPhoto,
  WasteInvoice,
  WasteRemovalStore,
} from '../../application/waste-removals';
import type { LocalDate } from '../../domain/dates';
import type { PhotoType } from '../../domain/photos';
import {
  REMOVALS_PER_SITE,
  type WasteRemoval,
  type WasteRemovalFields,
} from '../../domain/waste-removals';

/** The column of each field; names come from here only, never from a request. */
const COLUMNS: Readonly<Record<keyof WasteRemovalFields, string>> = {
  removedOn: 'removed_on',
  stream: 'stream',
  description: 'description',
  wasteCode: 'waste_code',
  kilograms: 'kilograms',
  carrier: 'carrier',
  transportMode: 'transport_mode',
  collectorRole: 'collector_role',
  collectorName: 'collector_name',
  collectorAddress: 'collector_address',
  collectorNumber: 'collector_number',
  destinationName: 'destination_name',
  destinationAddress: 'destination_address',
  destinationNumber: 'destination_number',
  processing: 'processing',
  documentKind: 'document_kind',
  documentNumber: 'document_number',
  paperPlace: 'paper_place',
  supplierInvoiceId: 'supplier_invoice_id',
};
const FIELDS = Object.keys(COLUMNS) as (keyof WasteRemovalFields)[];

const SELECT = `SELECT id, worksite_id AS worksiteId, version, stored_at AS storedAt,
  ${FIELDS.map((field) => `${COLUMNS[field]} AS ${field}`).join(', ')} FROM waste_removals`;

type Row = WasteRemovalFields & {
  readonly id: string;
  readonly worksiteId: string;
  readonly version: number;
  readonly storedAt: string | null;
};

const toRemoval = ({ storedAt, ...row }: Row): WasteRemoval => ({
  ...row,
  hasPhoto: storedAt !== null,
});
const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) > 0;

/**
 * Waste removals (BC52, ADR 0115). Each change is written with its audit event, which holds the
 * day, the stream and the site, never what was typed.
 */
export class D1WasteRemovalStore implements WasteRemovalStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(worksiteId: string): Promise<WasteRemoval[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE worksite_id = ?
         ORDER BY removed_on DESC, created_at DESC, id LIMIT ${String(REMOVALS_PER_SITE)}`,
      )
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toRemoval);
  }

  async get(id: string): Promise<WasteRemoval | null> {
    const row = await this.db.prepare(`${SELECT} WHERE id = ?`).bind(id).first<Row>();
    return row === null ? null : toRemoval(row);
  }

  /** Written after a change, only when that change was made; before a removal with `always`. */
  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    always = false,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'waste-removal', id, ?5,
           json_object('worksiteId', worksite_id, 'removedOn', removed_on, 'stream', stream)
         FROM waste_removals WHERE id = ?4 ${always ? '' : 'AND changes() > 0'}`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    removal: WasteRemoval,
    max: number,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'full'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO waste_removals (${FIELDS.map((field) => COLUMNS[field]).join(', ')},
             id, worksite_id, created_at, updated_at)
           SELECT ${FIELDS.map(() => '?').join(', ')}, ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM waste_removals WHERE worksite_id = ?) < ?
           ON CONFLICT DO NOTHING`,
        )
        .bind(
          ...FIELDS.map((field) => removal[field]),
          removal.id,
          removal.worksiteId,
          at,
          at,
          removal.worksiteId,
          max,
        ),
      this.audit('waste-removal.added', removal.id, actorId, at),
    ]);
    if (changed(result)) return 'added';
    return (await this.get(removal.id)) === null ? 'full' : 'duplicate';
  }

  async update(
    removal: WasteRemoval,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE waste_removals SET ${FIELDS.map((field) => `${COLUMNS[field]} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...FIELDS.map((field) => removal[field]), at, removal.id, expectedVersion),
      this.audit('waste-removal.changed', removal.id, actorId, at),
    ]);
    return changed(result);
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('waste-removal.removed', id, actorId, at, true),
      this.db.prepare('DELETE FROM waste_removals WHERE id = ?').bind(id),
    ]);
    return changed(result);
  }

  async photo(id: string): Promise<StoredReceiptPhoto | null> {
    const row = await this.db
      .prepare(
        `SELECT object_key, content_type, size_bytes, stored_at FROM waste_removals
         WHERE id = ? AND object_key IS NOT NULL`,
      )
      .bind(id)
      .first<{
        object_key: string;
        content_type: PhotoType;
        size_bytes: number;
        stored_at: string | null;
      }>();
    return row === null
      ? null
      : {
          objectKey: row.object_key,
          contentType: row.content_type,
          sizeBytes: row.size_bytes,
          stored: row.stored_at !== null,
        };
  }

  async reservePhoto(
    id: string,
    objectKey: string,
    contentType: PhotoType,
    sizeBytes: number,
  ): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE waste_removals SET object_key = ?2, content_type = ?3, size_bytes = ?4, stored_at = NULL
         WHERE id = ?1 AND (object_key IS NULL OR object_key = ?2)`,
      )
      .bind(id, objectKey, contentType, sizeBytes)
      .run();
    return changed(result);
  }

  async markPhotoStored(id: string, objectKey: string, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare('UPDATE waste_removals SET stored_at = ? WHERE id = ? AND object_key = ?')
        .bind(at, id, objectKey),
      this.audit('waste-removal.photo-stored', id, actorId, at),
    ]);
  }

  async invoices(worksiteId: string): Promise<WasteInvoice[]> {
    const rows = await this.db
      .prepare(
        `SELECT i.id, i.kind, i.supplier_name AS supplierName, i.number, i.issued_on AS issuedOn
         FROM waste_invoices w JOIN supplier_invoices i ON i.id = w.supplier_invoice_id
         WHERE w.worksite_id = ? ORDER BY i.issued_on DESC, i.id`,
      )
      .bind(worksiteId)
      .all<WasteInvoice>();
    return rows.results;
  }

  private invoiceAudit(
    action: string,
    worksiteId: string,
    invoiceId: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'supplier-invoice', ?, ?, json_object('worksiteId', ?) WHERE changes() > 0`,
      )
      .bind(this.newId(), actorId, action, invoiceId, at, worksiteId);
  }

  async linkInvoice(
    worksiteId: string,
    invoiceId: string,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [, , found] = await this.db.batch<{ found: number }>([
      this.db
        .prepare(
          `INSERT INTO waste_invoices (supplier_invoice_id, worksite_id, created_at)
           SELECT id, ?2, ?3 FROM supplier_invoices WHERE id = ?1 ON CONFLICT DO NOTHING`,
        )
        .bind(invoiceId, worksiteId, at),
      this.invoiceAudit('waste-invoice.linked', worksiteId, invoiceId, actorId, at),
      this.db
        .prepare(
          'SELECT 1 AS found FROM waste_invoices WHERE supplier_invoice_id = ? AND worksite_id = ?',
        )
        .bind(invoiceId, worksiteId),
    ]);
    return (found?.results.length ?? 0) > 0;
  }

  async unlinkInvoice(
    worksiteId: string,
    invoiceId: string,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE waste_removals SET supplier_invoice_id = NULL, version = version + 1, updated_at = ?3
           WHERE worksite_id = ?1 AND supplier_invoice_id = ?2`,
        )
        .bind(worksiteId, invoiceId, at),
      this.db
        .prepare('DELETE FROM waste_invoices WHERE worksite_id = ? AND supplier_invoice_id = ?')
        .bind(worksiteId, invoiceId),
      this.invoiceAudit('waste-invoice.unlinked', worksiteId, invoiceId, actorId, at),
    ]);
    return changed(result);
  }

  async before(
    day: LocalDate,
    limit: number,
  ): Promise<{ readonly id: string; readonly objectKey: string | null }[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, object_key AS objectKey FROM waste_removals WHERE removed_on < ?
         ORDER BY removed_on, id LIMIT ?`,
      )
      .bind(day, limit)
      .all<{ id: string; objectKey: string | null }>();
    return rows.results;
  }

  async deleteOld(ids: readonly string[]): Promise<void> {
    await this.db
      .prepare('DELETE FROM waste_removals WHERE id IN (SELECT value FROM json_each(?))')
      .bind(JSON.stringify(ids))
      .run();
  }
}
