import type { AttachedFile, FileContent } from '../../application/attached-files';
import type {
  RecordFile,
  RecordFileStore,
  RecordKind,
  RecordOwner,
} from '../../application/record-files';
import type { FileType } from '../../domain/attached-files';
import { isDuplicate } from './d1-records';

interface Row {
  id: string;
  record_id: string | null;
  object_key: string;
  content_type: FileType;
  size_bytes: number;
  sha256: string;
  state: AttachedFile['state'];
  created_at: string;
}

/** Where the files of each kind of record are, and the audit events they leave. */
const TABLES = {
  'company-paper': {
    table: 'company_paper_files',
    column: 'paper_id',
    resource: 'company-paper',
    action: 'company-paper.file',
    /** The audited record, from the owner's id in ?4. */
    audited: '?4',
  },
  'appliance-visit': {
    table: 'appliance_visit_files',
    column: 'visit_id',
    resource: 'maintained-appliance',
    action: 'maintained-appliance.visit-file',
    audited: 'COALESCE((SELECT appliance_id FROM appliance_visits WHERE id = ?4), ?4)',
  },
  'equipment-inspection': {
    table: 'equipment_inspection_files',
    column: 'inspection_id',
    resource: 'equipment-inspection',
    action: 'equipment-inspection.file',
    audited: '?4',
  },
  'vehicle-paper': {
    table: 'vehicle_paper_files',
    column: 'paper_id',
    resource: 'vehicle-paper',
    action: 'vehicle-paper.file',
    audited: '?4',
  },
  'waste-removal': {
    table: 'waste_removal_files',
    column: 'removal_id',
    resource: 'waste-removal',
    action: 'waste-removal.file',
    audited: '?4',
  },
  'supplier-invoice': {
    table: 'supplier_invoice_files',
    column: 'invoice_id',
    resource: 'supplier-invoice',
    action: 'supplier-invoice.file',
    audited: '?4',
  },
  'damage-file': {
    table: 'damage_papers',
    column: 'file_id',
    resource: 'damage-file',
    action: 'damage-file.paper',
    audited: '?4',
  },
  'signed-quotation': {
    table: 'quotation_signed_copies',
    column: 'revision_id',
    resource: 'quotation-revision',
    action: 'quotation-revision.signed-copy',
    audited: '?4',
  },
  'recycled-load': {
    table: 'recycled_load_files',
    column: 'delivery_id',
    resource: 'purchase-delivery',
    action: 'purchase-delivery.recycled-file',
    audited: '?4',
  },
  'fire-part': {
    table: 'fire_part_files',
    column: 'part_id',
    resource: 'fire-part',
    action: 'fire-part.file',
    audited: '?4',
  },
} as const satisfies Record<RecordKind, unknown>;

/**
 * The files of the company's papers (BC67, ADR 0137), of maintenance visits (BC57, ADR 0116), of
 * equipment inspections (BC37, ADR 0111), of vehicles' papers (BC45, ADR 0049), of waste
 * removals (BC52, ADR 0115), of supplier invoices (BC38, ADR 0080), of damage files (BC73, ADR
 * 0139), of sent quotations (BC69, ADR 0067), of recycled material (BC104, ADR 0229) and of the
 * parts of a building's fire file (BC120, ADR 0233).
 * Each change is written with an audit event on the record that holds the file's id only.
 */
export class D1RecordFileStore implements RecordFileStore {
  private readonly at: (typeof TABLES)[RecordKind];

  constructor(
    private readonly db: D1Database,
    private readonly kind: RecordKind,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {
    this.at = TABLES[kind];
  }

  private toFile(row: Row): AttachedFile<RecordOwner> {
    return {
      id: row.id,
      owner: row.record_id === null ? null : { kind: this.kind, id: row.record_id },
      document: null,
      objectKey: row.object_key,
      content: { contentType: row.content_type, sizeBytes: row.size_bytes, sha256: row.sha256 },
      state: row.state,
      createdAt: row.created_at,
    };
  }

  async all(recordId?: string): Promise<RecordFile[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, ${this.at.column} AS recordId, content_type AS contentType, size_bytes AS sizeBytes,
           created_at AS addedAt
         FROM ${this.at.table} WHERE state = 'stored' AND ${this.at.column} IS NOT NULL
           AND (?1 IS NULL OR ${this.at.column} = ?1)
         ORDER BY created_at, id LIMIT 10000`,
      )
      .bind(recordId ?? null)
      .all<RecordFile>();
    return rows.results;
  }

  async get(id: string): Promise<AttachedFile<RecordOwner> | null> {
    const row = await this.db
      .prepare(`SELECT *, ${this.at.column} AS record_id FROM ${this.at.table} WHERE id = ?`)
      .bind(id)
      .first<Row>();
    return row === null ? null : this.toFile(row);
  }

  async of({ id }: RecordOwner): Promise<AttachedFile<RecordOwner>[]> {
    const rows = await this.db
      .prepare(
        `SELECT *, ${this.at.column} AS record_id FROM ${this.at.table} WHERE ${this.at.column} = ? ORDER BY created_at, id`,
      )
      .bind(id)
      .all<Row>();
    return rows.results.map((row) => this.toFile(row));
  }

  async reserve(
    { id, objectKey, content, createdAt }: Omit<AttachedFile, 'owner' | 'state'>,
    owner: RecordOwner,
  ): Promise<boolean> {
    if (content === null) return false;
    try {
      await this.db
        .prepare(
          `INSERT INTO ${this.at.table}
             (id, ${this.at.column}, object_key, content_type, size_bytes, sha256, state, created_at)
           VALUES (?, ?, ?, ?, ?, ?, 'reserved', ?)`,
        )
        .bind(
          id,
          owner.id,
          objectKey,
          content.contentType,
          content.sizeBytes,
          content.sha256,
          createdAt,
        )
        .run();
      return true;
    } catch (error: unknown) {
      if (isDuplicate(error)) return false;
      throw error;
    }
  }

  async describe(id: string, content: FileContent): Promise<boolean> {
    return (await this.get(id))?.content?.sha256 === content.sha256;
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    id: string,
    recordId: string,
    change: 'added' | 'removed',
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, '${this.at.resource}', ${this.at.audited}, ?5, json_object('fileId', ?6) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, `${this.at.action}-${change}`, recordId, at, id);
  }

  async markStored(id: string, owner: RecordOwner, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(`UPDATE ${this.at.table} SET state = 'stored' WHERE id = ? AND state = 'reserved'`)
        .bind(id),
      this.audit(id, owner.id, 'added', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, owner: RecordOwner, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare(`DELETE FROM ${this.at.table} WHERE id = ?`).bind(id),
      this.audit(id, owner.id, 'removed', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
