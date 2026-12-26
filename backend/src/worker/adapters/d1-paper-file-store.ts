import type { AttachedFile, FileContent } from '../../application/attached-files';
import type { PaperFile, PaperFileStore, PaperOwner } from '../../application/company-paper-files';
import type { FileType } from '../../domain/attached-files';
import { isDuplicate } from './d1-records';

interface Row {
  id: string;
  paper_id: string | null;
  object_key: string;
  content_type: FileType;
  size_bytes: number;
  sha256: string;
  state: AttachedFile['state'];
  created_at: string;
}

const toFile = (row: Row): AttachedFile<PaperOwner> => ({
  id: row.id,
  owner: row.paper_id === null ? null : { kind: 'company-paper', id: row.paper_id },
  document: null,
  objectKey: row.object_key,
  content: { contentType: row.content_type, sizeBytes: row.size_bytes, sha256: row.sha256 },
  state: row.state,
  createdAt: row.created_at,
});

/**
 * The files of the company's papers (BC67, ADR 0137 amendment). Each change is written with an audit
 * event on the paper that holds the file's id only.
 */
export class D1PaperFileStore implements PaperFileStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async all(): Promise<PaperFile[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, paper_id AS paperId, content_type AS contentType, size_bytes AS sizeBytes,
           created_at AS addedAt
         FROM company_paper_files WHERE state = 'stored' AND paper_id IS NOT NULL
         ORDER BY created_at, id LIMIT 10000`,
      )
      .all<PaperFile>();
    return rows.results;
  }

  async get(id: string): Promise<AttachedFile<PaperOwner> | null> {
    const row = await this.db
      .prepare('SELECT * FROM company_paper_files WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toFile(row);
  }

  async of({ id }: PaperOwner): Promise<AttachedFile<PaperOwner>[]> {
    const rows = await this.db
      .prepare('SELECT * FROM company_paper_files WHERE paper_id = ? ORDER BY created_at, id')
      .bind(id)
      .all<Row>();
    return rows.results.map(toFile);
  }

  async reserve(
    { id, objectKey, content, createdAt }: Omit<AttachedFile, 'owner' | 'state'>,
    owner: PaperOwner,
  ): Promise<boolean> {
    if (content === null) return false;
    try {
      await this.db
        .prepare(
          `INSERT INTO company_paper_files
             (id, paper_id, object_key, content_type, size_bytes, sha256, state, created_at)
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
    paperId: string,
    change: 'added' | 'removed',
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'company-paper', ?, ?, json_object('fileId', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, `company-paper.file-${change}`, paperId, at, id);
  }

  async markStored(id: string, owner: PaperOwner, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          "UPDATE company_paper_files SET state = 'stored' WHERE id = ? AND state = 'reserved'",
        )
        .bind(id),
      this.audit(id, owner.id, 'added', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, owner: PaperOwner, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM company_paper_files WHERE id = ?').bind(id),
      this.audit(id, owner.id, 'removed', actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
