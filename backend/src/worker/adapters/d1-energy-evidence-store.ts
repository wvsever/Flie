import type {
  EnergyEvidenceStore,
  EnergyFile,
  EvidenceRecord,
} from '../../application/energy-evidence';
import {
  ENERGY_PARTS,
  linkKey,
  type EnergyFields,
  type EnergyPart,
  type EvidenceKind,
  type EvidenceLink,
} from '../../domain/energy-evidence';

interface FileRow {
  asked_on: string | null;
  given_on: string | null;
  version: number;
}
interface PartRow {
  part: EnergyPart;
  product: string | null;
  thickness_mm: number | null;
}
interface LinkRow {
  part: EnergyPart;
  kind: EvidenceKind;
  record_id: string;
  line: number;
}
interface RecordRow {
  kind: EvidenceKind;
  record_id: string;
  line: number;
  label: string;
  quantity: number | null;
  unit: string | null;
  day: string;
  work_order_id: string | null;
  image: number;
}

/** Records offered per kind; the newest come first. */
const RECORDS = 300;
/**
 * What can show a part. A delivered line that arrived, booked material that was not undone, a stored
 * work-order photo, and the lines of accepted quotations except labour and machines.
 */
const RECORD_QUERIES: readonly string[] = [
  `SELECT 'delivery' AS kind, d.id AS record_id, l.order_line AS line, o.item AS label,
     l.quantity_thousandths AS quantity, o.unit, d.delivered_on AS day, NULL AS work_order_id,
     d.object_key IS NOT NULL AS image
   FROM purchase_deliveries d
   JOIN purchase_orders p ON p.id = d.order_id
   JOIN worksites s ON s.id = p.worksite_id
   JOIN purchase_delivery_lines l ON l.delivery_id = d.id
   JOIN purchase_order_lines o ON o.order_id = d.order_id AND o.position = l.order_line
   WHERE s.project_id = ?1 AND d.state = 'recorded' AND l.quantity_thousandths > 0
   ORDER BY d.delivered_on DESC, d.id, l.order_line`,
  `SELECT 'material' AS kind, m.id AS record_id, 0 AS line, m.item AS label,
     m.quantity_thousandths AS quantity, m.unit, substr(m.booked_at, 1, 10) AS day,
     m.work_order_id, 0 AS image
   FROM work_order_materials m
   JOIN work_orders w ON w.id = m.work_order_id
   JOIN worksites s ON s.id = w.worksite_id
   WHERE s.project_id = ?1 AND m.reverses_id IS NULL
     AND NOT EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = m.id)
   ORDER BY m.booked_at DESC, m.id`,
  `SELECT 'photo' AS kind, p.id AS record_id, 0 AS line, w.title AS label, NULL AS quantity,
     NULL AS unit, substr(p.created_at, 1, 10) AS day, p.work_order_id, 1 AS image
   FROM work_order_photos p
   JOIN work_orders w ON w.id = p.work_order_id
   JOIN worksites s ON s.id = w.worksite_id
   WHERE s.project_id = ?1 AND p.state = 'stored'
   ORDER BY p.created_at DESC, p.id`,
  `SELECT 'quotation' AS kind, l.id AS record_id, 0 AS line, l.description AS label,
     l.quantity_thousandths AS quantity, l.unit, substr(r.decided_at, 1, 10) AS day,
     NULL AS work_order_id, 0 AS image
   FROM quotation_lines l
   JOIN quotation_revisions r ON r.id = l.revision_id
   JOIN quotations q ON q.id = r.quotation_id
   WHERE q.project_id = ?1 AND r.state = 'accepted' AND l.kind IN ('material', 'other')
   ORDER BY r.decided_at DESC, l.position`,
];

/**
 * A project's energy evidence (BC62, ADR 0117). Each change is written with its audit event on the
 * project, which names the parts and the days, never a product or a linked record.
 */
export class D1EnergyEvidenceStore implements EnergyEvidenceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(projectId: string): Promise<EnergyFile | null> {
    const [files, parts, links] = await this.db.batch([
      this.db.prepare('SELECT * FROM project_energy_files WHERE project_id = ?').bind(projectId),
      this.db.prepare('SELECT * FROM project_energy_parts WHERE project_id = ?').bind(projectId),
      this.db.prepare('SELECT * FROM project_energy_links WHERE project_id = ?').bind(projectId),
    ]);
    const file = (files?.results as FileRow[] | undefined)?.[0];
    if (file === undefined) return null;
    const partRows = (parts?.results ?? []) as PartRow[];
    const linkRows = (links?.results ?? []) as LinkRow[];
    const linksOf = (part: EnergyPart): EvidenceLink[] =>
      linkRows
        .filter((row) => row.part === part)
        .map((row) => ({ kind: row.kind, recordId: row.record_id, line: row.line }))
        .sort((a, b) => (linkKey(a) < linkKey(b) ? -1 : 1));
    return {
      askedOn: file.asked_on,
      givenOn: file.given_on,
      parts: ENERGY_PARTS.flatMap((part) =>
        partRows
          .filter((row) => row.part === part)
          .map((row) => ({
            part,
            product: row.product,
            thicknessMm: row.thickness_mm,
            links: linksOf(part),
          })),
      ),
      version: file.version,
    };
  }

  async records(projectId: string): Promise<EvidenceRecord[]> {
    const results = await this.db.batch<RecordRow>(
      RECORD_QUERIES.map((sql) =>
        this.db.prepare(`${sql} LIMIT ${String(RECORDS)}`).bind(projectId),
      ),
    );
    return results
      .flatMap((result) => result.results)
      .map((row) => ({
        kind: row.kind,
        recordId: row.record_id,
        line: row.line,
        label: row.label,
        quantityThousandths: row.quantity,
        unit: row.unit,
        day: row.day,
        workOrderId: row.work_order_id,
        hasImage: row.image === 1,
      }));
  }

  async save(
    projectId: string,
    fields: EnergyFields,
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const { askedOn, givenOn, parts } = fields;
    const links = parts.flatMap((part) => part.links.map((link) => ({ part: part.part, ...link })));
    // Every later statement runs only when the first one wrote this very version.
    const written = `EXISTS (SELECT 1 FROM project_energy_files
      WHERE project_id = ?1 AND version = ?2 AND updated_at = ?3)`;
    const mark = [projectId, version + 1, at] as const;
    const [result] = await this.db.batch([
      version === 0
        ? this.db
            .prepare(
              `INSERT INTO project_energy_files (project_id, asked_on, given_on, version, updated_at)
               VALUES (?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(projectId, askedOn, givenOn, at)
        : this.db
            .prepare(
              `UPDATE project_energy_files
               SET asked_on = ?, given_on = ?, version = version + 1, updated_at = ?
               WHERE project_id = ? AND version = ?`,
            )
            .bind(askedOn, givenOn, at, projectId, version),
      this.db
        .prepare(`DELETE FROM project_energy_links WHERE project_id = ?1 AND ${written}`)
        .bind(...mark),
      this.db
        .prepare(`DELETE FROM project_energy_parts WHERE project_id = ?1 AND ${written}`)
        .bind(...mark),
      this.db
        .prepare(
          `INSERT INTO project_energy_parts (project_id, part, product, thickness_mm)
           SELECT ?1, j.value ->> 'part', j.value ->> 'product', j.value ->> 'thicknessMm'
           FROM json_each(?4) j WHERE ${written}`,
        )
        .bind(...mark, JSON.stringify(parts)),
      this.db
        .prepare(
          `INSERT INTO project_energy_links (project_id, part, kind, record_id, line)
           SELECT ?1, j.value ->> 'part', j.value ->> 'kind', j.value ->> 'recordId', j.value ->> 'line'
           FROM json_each(?4) j WHERE ${written}`,
        )
        .bind(...mark, JSON.stringify(links)),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?4, ?5, 'project.energy-evidence-saved', 'project', ?1, ?3,
             json_object('parts', json(?6), 'askedOn', ?7, 'givenOn', ?8, 'version', ?2)
           WHERE ${written}`,
        )
        .bind(
          ...mark,
          this.newId(),
          actorId,
          JSON.stringify(parts.map((part) => part.part)),
          askedOn,
          givenOn,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const results = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'project.energy-evidence-removed', 'project', project_id, ?, '{}'
           FROM project_energy_files WHERE project_id = ?`,
        )
        .bind(this.newId(), actorId, at, projectId),
      ...['project_energy_links', 'project_energy_parts', 'project_energy_files'].map((table) =>
        this.db.prepare(`DELETE FROM ${table} WHERE project_id = ?`).bind(projectId),
      ),
    ]);
    return (results.at(-1)?.meta.changes ?? 0) === 1;
  }

  /** Of these sites, the ones whose project names insulation; for the note on a work order. */
  async insulationSites(worksiteIds: readonly string[]): Promise<string[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT s.id FROM worksites s
         JOIN project_energy_parts p ON p.project_id = s.project_id AND p.part = 'insulation'
         WHERE s.id IN (SELECT value FROM json_each(?)) ORDER BY s.id`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<{ id: string }>();
    return rows.results.map((row) => row.id);
  }
}
