import type {
  AttachedFile,
  AttachedFileStore,
  DocumentSites,
  FileContent,
  FileOwner,
  SiteFile,
} from '../../application/attached-files';
import type { DocumentKind, FileType, SiteAccess } from '../../domain/attached-files';
import type { EnergyPart } from '../../domain/energy-evidence';
import { isDuplicate } from './d1-records';

interface Row {
  id: string;
  public_event_id: string | null;
  work_order_id: string | null;
  project_id: string | null;
  document_kind: DocumentKind | null;
  title: string | null;
  energy_part: EnergyPart | null;
  object_key: string;
  content_type: FileType | null;
  size_bytes: number | null;
  sha256: string | null;
  state: AttachedFile['state'];
  site_access: SiteAccess | null;
  only_worksite_id: string | null;
  also_worksite_ids: string | null;
  replaces_id: string | null;
  created_at: string;
}

/** The column that names what a file belongs to. */
const COLUMN = {
  'public-event': 'public_event_id',
  'fire-permission': 'work_order_id',
  project: 'project_id',
} as const satisfies Record<FileOwner['kind'], keyof Row>;
const KINDS = Object.keys(COLUMN) as FileOwner['kind'][];

/** Where the audit event of a change goes, and how it is called. */
const AUDIT = {
  'public-event': { type: 'project', action: 'project.public-event-photo' },
  'fire-permission': { type: 'work-order', action: 'work-order.fire-permission-photo' },
  project: { type: 'project', action: 'project.document' },
} as const satisfies Record<FileOwner['kind'], { type: string; action: string }>;

function toFile(row: Row): AttachedFile {
  const kind = KINDS.find((one) => row[COLUMN[one]] !== null);
  const { document_kind, title, content_type, size_bytes, sha256 } = row;
  return {
    id: row.id,
    owner: kind === undefined ? null : { kind, id: row[COLUMN[kind]] ?? '' },
    document:
      document_kind === null || title === null
        ? null
        : { kind: document_kind, title, part: row.energy_part, replacesId: row.replaces_id },
    objectKey: row.object_key,
    content:
      content_type === null || size_bytes === null || sha256 === null
        ? null
        : { contentType: content_type, sizeBytes: size_bytes, sha256 },
    state: row.state,
    siteAccess: row.site_access,
    onlyWorksiteId: row.only_worksite_id,
    alsoWorksiteIds:
      row.also_worksite_ids === null ? [] : (JSON.parse(row.also_worksite_ids) as string[]),
    createdAt: row.created_at,
  };
}

/** Null for none, so that the same choice compares as the same. */
const further = (ids: readonly string[] | undefined): string | null =>
  ids === undefined || ids.length === 0 ? null : JSON.stringify([...ids].sort());

/**
 * Files attached to a record (ADRs 0188 and 0189). Each change is written with an audit event that
 * holds ids only, never a title or an object key.
 */
export class D1AttachedFileStore implements AttachedFileStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<AttachedFile | null> {
    const row = await this.db
      .prepare('SELECT * FROM attached_files WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toFile(row);
  }

  async of(owner: Pick<FileOwner, 'kind' | 'id'>): Promise<AttachedFile[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM attached_files WHERE ${COLUMN[owner.kind]} = ? ORDER BY created_at, id`,
      )
      .bind(owner.id)
      .all<Row>();
    return rows.results.map(toFile);
  }

  async eventPhotos(projectId: string): Promise<{ id: string; eventId: string }[]> {
    const rows = await this.db
      .prepare(
        `SELECT f.id, f.public_event_id AS eventId FROM public_events e
         JOIN attached_files f ON f.public_event_id = e.id
         WHERE e.project_id = ? AND f.state = 'stored' ORDER BY f.created_at, f.id`,
      )
      .bind(projectId)
      .all<{ id: string; eventId: string }>();
    return rows.results;
  }

  async forSites(worksiteIds: readonly string[]): Promise<SiteFile[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT f.*, s.id AS worksite_id, s.label AS worksite_label FROM worksites s
         JOIN attached_files f ON f.project_id = s.project_id
         WHERE s.id IN (${worksiteIds.map(() => '?').join(', ')})
           AND f.site_access IS NOT NULL AND f.state = 'stored'
           AND (f.only_worksite_id IS NULL OR f.only_worksite_id = s.id
             OR EXISTS (SELECT 1 FROM json_each(f.also_worksite_ids) j WHERE j.value = s.id))
           AND NOT EXISTS (
             SELECT 1 FROM attached_files n WHERE n.replaces_id = f.id AND n.state = 'stored')
         ORDER BY s.label, s.id, f.title, f.id`,
      )
      .bind(...worksiteIds)
      .all<Row & { worksite_id: string; worksite_label: string }>();
    return rows.results.map((row) => ({
      worksiteId: row.worksite_id,
      worksiteLabel: row.worksite_label,
      file: toFile(row),
    }));
  }

  async setSiteAccess(
    id: string,
    projectId: string,
    access: SiteAccess | null,
    { onlyWorksiteId, alsoWorksiteIds }: DocumentSites,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE attached_files SET site_access = ?3, only_worksite_id = ?4, also_worksite_ids = ?5
           WHERE id = ?1 AND project_id = ?2
             AND (site_access IS NOT ?3 OR only_worksite_id IS NOT ?4
               OR also_worksite_ids IS NOT ?5)`,
        )
        .bind(id, projectId, access, onlyWorksiteId, further(alsoWorksiteIds)),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'project.document-access', 'project', ?, ?, json_object('fileId', ?, 'siteAccess', ?,
             'worksiteId', ?, 'alsoWorksiteIds', json(?))
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          projectId,
          at,
          id,
          access,
          onlyWorksiteId,
          further(alsoWorksiteIds),
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async reserve(file: Omit<AttachedFile, 'owner' | 'state'>, owner: FileOwner): Promise<boolean> {
    const { document, content } = file;
    try {
      await this.db
        .prepare(
          `INSERT INTO attached_files (id, ${COLUMN[owner.kind]}, document_kind, title, energy_part,
             object_key, content_type, size_bytes, sha256, state, created_at, site_access, only_worksite_id,
             also_worksite_ids, replaces_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'reserved', ?, ?, ?, ?, ?)`,
        )
        .bind(
          file.id,
          owner.id,
          document?.kind ?? null,
          document?.title ?? null,
          document?.part ?? null,
          file.objectKey,
          content?.contentType ?? null,
          content?.sizeBytes ?? null,
          content?.sha256 ?? null,
          file.createdAt,
          file.siteAccess ?? null,
          file.onlyWorksiteId ?? null,
          further(file.alsoWorksiteIds),
          document?.replacesId ?? null,
        )
        .run();
      return true;
    } catch (error: unknown) {
      if (isDuplicate(error)) return false;
      throw error;
    }
  }

  async describe(id: string, content: FileContent): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE attached_files SET content_type = ?2, size_bytes = ?3, sha256 = ?4
         WHERE id = ?1 AND (sha256 IS NULL OR sha256 = ?4)`,
      )
      .bind(id, content.contentType, content.sizeBytes, content.sha256)
      .run();
    return result.meta.changes === 1;
  }

  /**
   * Written only when the statement before it changed a row. A new version is open to the site at
   * once when the older one was, so its event says so.
   */
  private audit(
    id: string,
    owner: FileOwner,
    change: 'added' | 'removed',
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    const { type, action } = AUDIT[owner.kind];
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, json_patch(
           json_patch(json_object('fileId', ?7), json_object('eventId', ?8)),
           COALESCE((SELECT json_object('replacesId', replaces_id, 'siteAccess', site_access,
                       'worksiteId', only_worksite_id, 'alsoWorksiteIds', json(also_worksite_ids))
                     FROM attached_files WHERE id = ?7), '{}'))
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        `${action}-${change}`,
        type,
        owner.kind === 'public-event' ? owner.projectId : owner.id,
        at,
        id,
        owner.kind === 'public-event' ? owner.id : null,
      );
  }

  async markStored(id: string, owner: FileOwner, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare("UPDATE attached_files SET state = 'stored' WHERE id = ? AND state = 'reserved'")
        .bind(id),
      this.audit(id, owner, 'added', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, owner: FileOwner, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      // What replaced this one now replaces what this one replaced, so that one stays away.
      this.db
        .prepare(
          `UPDATE attached_files SET replaces_id =
             (SELECT o.replaces_id FROM attached_files o WHERE o.id = ?1)
           WHERE replaces_id = ?1`,
        )
        .bind(id),
      this.db.prepare('DELETE FROM attached_files WHERE id = ?').bind(id),
      this.audit(id, owner, 'removed', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
