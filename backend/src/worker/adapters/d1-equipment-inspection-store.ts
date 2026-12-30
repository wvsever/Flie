import type { EquipmentInspectionStore } from '../../application/equipment-inspections';
import {
  EQUIPMENT_INSPECTIONS_MAX,
  type EquipmentInspection,
  type EquipmentKind,
  type InspectionResult,
  type ToolPlacing,
} from '../../domain/equipment-inspections';

interface Row {
  id: string;
  kind: EquipmentKind;
  equipment: string;
  identifier: string | null;
  worksite_id: string | null;
  inspected_on: string;
  inspected_by: string;
  result: InspectionResult;
  reference: string | null;
  next_on: string | null;
  created_at: string;
}

const toInspection = (r: Row): EquipmentInspection => ({
  id: r.id,
  kind: r.kind,
  equipment: r.equipment,
  identifier: r.identifier,
  worksiteId: r.worksite_id,
  inspectedOn: r.inspected_on,
  inspectedBy: r.inspected_by,
  result: r.result,
  reference: r.reference,
  nextOn: r.next_on,
  recordedAt: r.created_at,
});

/**
 * Equipment inspections (BC37, ADR 0111). Each change is written with its audit event, which
 * names the kind, day and result, never what the office typed.
 */
export class D1EquipmentInspectionStore implements EquipmentInspectionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<EquipmentInspection[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM equipment_inspections
         ORDER BY inspected_on DESC, created_at DESC, id LIMIT ${String(EQUIPMENT_INSPECTIONS_MAX)}`,
      )
      .all<Row>();
    return rows.results.map(toInspection);
  }

  async get(id: string): Promise<EquipmentInspection | null> {
    const row = await this.db
      .prepare('SELECT * FROM equipment_inspections WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toInspection(row);
  }

  async toolPlacings(): Promise<ToolPlacing[]> {
    const rows = await this.db
      .prepare(
        `SELECT name, identifier, worksite_id AS worksiteId, placed_on AS placedOn, gone_on AS goneOn
         FROM tools`,
      )
      .all<ToolPlacing>();
    return rows.results;
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'equipment-inspection', id, ?5,
           json_object('kind', kind, 'inspectedOn', inspected_on, 'result', result)
         FROM equipment_inspections WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(value: EquipmentInspection, actorId: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO equipment_inspections (id, kind, equipment, identifier, worksite_id,
               inspected_on, inspected_by, result, reference, next_on, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.kind,
            value.equipment,
            value.identifier,
            value.worksiteId,
            value.inspectedOn,
            value.inspectedBy,
            value.result,
            value.reference,
            value.nextOn,
            value.recordedAt,
          ),
        this.audit('equipment-inspection.added', value.id, actorId, value.recordedAt),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('equipment-inspection.removed', id, actorId, at),
      this.db.prepare('DELETE FROM equipment_inspections WHERE id = ?').bind(id),
    ]);
    // At least one: a detached file or a cascade counts in the number of rows changed too.
    return (result?.meta.changes ?? 0) >= 1;
  }
}
