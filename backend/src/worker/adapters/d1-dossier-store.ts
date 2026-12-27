import type {
  DossierStore,
  LimosaSeen,
  OnwardSubcontracting,
  UnreadablePermit,
} from '../../application/dossier';
import type { DocumentKind, DossierDocument } from '../../domain/dossier';
import {
  isUnreadable,
  movePermit,
  noSealer,
  openPermit,
  requireKey,
  sealPermit,
  type PermitRow,
  type Sealer,
} from './d1-work-permits';

interface Row {
  id: string;
  worker_id: string | null;
  employer_id: string | null;
  kind: DocumentKind;
  label: string | null;
  reference: string | null;
  issuing_country: string | null;
  valid_from: string;
  valid_until: string | null;
  note: string | null;
  checked_on: string | null;
  checked_by: string | null;
  withdrawn_on: string | null;
  version: number;
}

const toDocument = (r: Row): DossierDocument => ({
  id: r.id,
  workerId: r.worker_id,
  employerId: r.employer_id,
  kind: r.kind,
  label: r.label,
  reference: r.reference,
  issuingCountry: r.issuing_country,
  validFrom: r.valid_from,
  validUntil: r.valid_until,
  note: r.note,
  checkedOn: r.checked_on,
  checkedBy: r.checked_by,
  withdrawnOn: r.withdrawn_on,
  version: r.version,
});

/** The oldest first, as the page lists them; encrypted days cannot be sorted in SQL. */
const byStart = (a: DossierDocument, b: DossierDocument): number =>
  a.validFrom.localeCompare(b.validFrom) || a.id.localeCompare(b.id);

const COLUMNS = [
  'kind',
  'label',
  'reference',
  'issuing_country',
  'valid_from',
  'valid_until',
  'note',
  'checked_on',
  'checked_by',
  'withdrawn_on',
];
const values = (d: DossierDocument): unknown[] => [
  d.kind,
  d.label,
  d.reference,
  d.issuingCountry,
  d.validFrom,
  d.validUntil,
  d.note,
  d.checkedOn,
  d.checkedBy,
  d.withdrawnOn,
];

/**
 * The dossier (BC4, ADR 0031); every change writes an audit event without the values. A work permit
 * is saved encrypted in a table of its own (ADR 0209); one from before is still read from here.
 */
export class D1DossierStore implements DossierStore {
  constructor(
    private readonly db: D1Database,
    /** Asked only when a work permit is read or saved, so the rest works without a key. */
    private readonly sealer: Sealer = noSealer,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private async open(rows: readonly PermitRow[]): Promise<DossierDocument[]> {
    if (rows.length === 0) return [];
    const key = await requireKey(this.sealer);
    return Promise.all(rows.map((row) => openPermit(key, row)));
  }

  async list(): Promise<{
    readonly documents: DossierDocument[];
    readonly unreadable: UnreadablePermit[];
  }> {
    const [rows, permits] = await this.db.batch([
      this.db.prepare(
        `SELECT d.* FROM dossier_documents d
         LEFT JOIN workers w ON w.id = d.worker_id
         LEFT JOIN employers e ON e.id = d.employer_id
         WHERE d.withdrawn_on IS NULL AND (w.active = 1 OR e.state = 'active')
         ORDER BY d.valid_from, d.id LIMIT 4000`,
      ),
      this.db.prepare(
        `SELECT p.* FROM sealed_work_permits p JOIN workers w ON w.id = p.worker_id
         WHERE p.withdrawn = 0 AND w.active = 1 ORDER BY p.id LIMIT 4000`,
      ),
    ]);
    const unreadable: UnreadablePermit[] = [];
    const opened = await Promise.all(
      ((permits?.results ?? []) as unknown as PermitRow[]).map(async (row) => {
        try {
          return await this.open([row]);
        } catch (error: unknown) {
          if (!isUnreadable(error)) throw error;
          unreadable.push({ id: row.id, workerId: row.worker_id });
          return [];
        }
      }),
    );
    const plain = ((rows?.results ?? []) as unknown as Row[]).map(toDocument);
    return { documents: [...plain, ...opened.flat()].sort(byStart), unreadable };
  }

  async listCurrentFor(subjects: {
    readonly workerIds: readonly string[];
    readonly employerIds: readonly string[];
  }): Promise<DossierDocument[]> {
    if (subjects.workerIds.length === 0 && subjects.employerIds.length === 0) return [];
    // Each list is one JSON parameter, so its length never meets D1's bound-parameter limit.
    const [rows, permits] = await this.db.batch([
      this.db
        .prepare(
          `SELECT d.* FROM dossier_documents d
         LEFT JOIN workers w ON w.id = d.worker_id
         LEFT JOIN employers e ON e.id = d.employer_id
         WHERE d.withdrawn_on IS NULL
           AND ((w.active = 1 AND d.worker_id IN (SELECT value FROM json_each(?)))
             OR (e.state = 'active' AND d.employer_id IN (SELECT value FROM json_each(?))))
         ORDER BY d.valid_from, d.id LIMIT 4000`,
        )
        .bind(JSON.stringify(subjects.workerIds), JSON.stringify(subjects.employerIds)),
      this.db
        .prepare(
          `SELECT p.* FROM sealed_work_permits p JOIN workers w ON w.id = p.worker_id
         WHERE p.withdrawn = 0 AND w.active = 1
           AND p.worker_id IN (SELECT value FROM json_each(?)) ORDER BY p.id LIMIT 4000`,
        )
        .bind(JSON.stringify(subjects.workerIds)),
    ]);
    const plain = ((rows?.results ?? []) as unknown as Row[]).map(toDocument);
    const opened = await this.open((permits?.results ?? []) as unknown as PermitRow[]);
    return [...plain, ...opened].sort(byStart);
  }

  async listLimosaSeen(): Promise<LimosaSeen[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, limosa_seen_on FROM engagements
         WHERE limosa_seen_on IS NOT NULL AND posting_status = 'posted'`,
      )
      .all<{ id: string; limosa_seen_on: string }>();
    return rows.results.map((row) => ({ engagementId: row.id, seenOn: row.limosa_seen_on }));
  }

  async setLimosaSeen(
    actorId: string,
    engagementId: string,
    seenOn: string | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE engagements SET limosa_seen_on = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(seenOn, now, engagementId, expectedVersion),
      // Names the change, never the day, as the other dossier events.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'engagement.limosa-seen.set', 'engagement', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, engagementId, now),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async get(id: string): Promise<DossierDocument | null> {
    const [plain, permit] = await this.db.batch([
      this.db.prepare('SELECT * FROM dossier_documents WHERE id = ?').bind(id),
      this.db.prepare('SELECT * FROM sealed_work_permits WHERE id = ?').bind(id),
    ]);
    const row = plain?.results[0] as Row | undefined;
    if (row !== undefined) return toDocument(row);
    return (await this.open((permit?.results ?? []) as unknown as PermitRow[]))[0] ?? null;
  }

  async countCurrent(subject: {
    readonly workerId: string | null;
    readonly employerId: string | null;
  }): Promise<number> {
    const row = await this.db
      .prepare(
        subject.workerId !== null
          ? `SELECT (SELECT count(*) FROM dossier_documents WHERE worker_id = ?1 AND withdrawn_on IS NULL)
               + (SELECT count(*) FROM sealed_work_permits WHERE worker_id = ?1 AND withdrawn = 0) AS n`
          : 'SELECT count(*) AS n FROM dossier_documents WHERE employer_id = ? AND withdrawn_on IS NULL',
      )
      .bind(subject.workerId ?? subject.employerId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private audit(
    actorId: string,
    action: string,
    document: DossierDocument,
    now: string,
  ): D1PreparedStatement {
    // No references, names or dates in the audit trail: the kind and the version.
    const [type, subject] =
      document.workerId !== null
        ? ['worker', document.workerId]
        : ['employer', document.employerId];
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, json_object('documentId', ?, 'kind', ?, 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        action,
        type,
        subject,
        now,
        document.id,
        document.kind,
        document.version,
      );
  }

  /**
   * Adds a document with its audit event, for a batch of its own or after another statement whose
   * change it depends on.
   */
  async adding(
    actorId: string,
    document: DossierDocument,
    now: string,
    when: 'always' | 'after-a-change',
  ): Promise<D1PreparedStatement[]> {
    const condition = when === 'always' ? '' : ' WHERE changes() = 1';
    if (document.kind === 'work-permit')
      return [
        this.db
          .prepare(
            `INSERT INTO sealed_work_permits (id, worker_id, sealed, version, created_at, updated_at)
             SELECT ?, ?, ?, 1, ?, ?${condition}`,
          )
          .bind(
            document.id,
            document.workerId,
            await sealPermit(await requireKey(this.sealer), document),
            now,
            now,
          ),
        this.audit(actorId, 'dossier.document-added', document, now),
      ];
    return [
      this.db
        .prepare(
          `INSERT INTO dossier_documents (id, worker_id, employer_id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
           SELECT ?, ?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?${condition}`,
        )
        .bind(document.id, document.workerId, document.employerId, ...values(document), now, now),
      this.audit(actorId, 'dossier.document-added', document, now),
    ];
  }

  async create(
    actorId: string,
    document: DossierDocument,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch(await this.adding(actorId, document, now, 'always'));
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    document: DossierDocument,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const action =
      document.withdrawnOn !== null ? 'dossier.document-withdrawn' : 'dossier.document-changed';
    if (document.kind === 'work-permit')
      return this.updatePermit(actorId, action, document, expectedVersion, now);
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE dossier_documents SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND withdrawn_on IS NULL`,
        )
        .bind(...values(document), now, document.id, expectedVersion),
      this.audit(actorId, action, document, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  private async updatePermit(
    actorId: string,
    action: string,
    document: DossierDocument,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const sealed = await sealPermit(await requireKey(this.sealer), document);
    const withdrawn = document.withdrawnOn !== null;
    const audit = this.audit(actorId, action, document, now);
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE sealed_work_permits SET sealed = ?, withdrawn = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND withdrawn = 0`,
        )
        .bind(sealed, withdrawn ? 1 : 0, now, document.id, expectedVersion),
      audit,
    ]);
    if ((updated?.meta.changes ?? 0) === 1) return true;
    // A permit from before: the correction moves it here, encrypted.
    const [moved] = await this.db.batch(
      movePermit(this.db, { id: document.id, version: expectedVersion, sealed, withdrawn }, now, [
        audit,
      ]),
    );
    return (moved?.meta.changes ?? 0) === 1;
  }

  async removePermit(actorId: string, id: string, now: string): Promise<boolean> {
    // The audit event comes first, while a row still says whose permit it was.
    const results = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'dossier.document-removed', 'worker', worker_id, ?3,
             json_object('documentId', id, 'kind', 'work-permit', 'version', version)
           FROM (SELECT id, worker_id, version FROM sealed_work_permits WHERE id = ?4
             UNION ALL
             SELECT id, worker_id, version FROM dossier_documents WHERE id = ?4 AND kind = 'work-permit')
           LIMIT 1`,
        )
        .bind(this.newId(), actorId, now, id),
      this.db.prepare('DELETE FROM sealed_work_permits WHERE id = ?').bind(id),
      this.db
        .prepare("DELETE FROM dossier_documents WHERE id = ? AND kind = 'work-permit'")
        .bind(id),
    ]);
    return results.slice(1).some((result) => result.meta.changes > 0);
  }

  async onwardSubcontracting(): Promise<OnwardSubcontracting[]> {
    // An active employer whose company number is a party, on an active project, that hired
    // further subcontractors. Matched on the 10 digits both tables keep.
    const rows = await this.db
      .prepare(
        `SELECT DISTINCT e.id AS employer_id, p.id AS project_id, p.label AS project_label
         FROM employer_official_ids o
         JOIN employers e ON e.id = o.employer_id AND e.state = 'active'
         JOIN project_chain_parties c ON c.company_number = o.number
         JOIN projects p ON p.id = c.project_id AND p.state = 'active'
         WHERE o.kind = 'enterprise'
           AND EXISTS (SELECT 1 FROM project_chain_parties s WHERE s.parent_id = c.id)
         ORDER BY p.label LIMIT 500`,
      )
      .all<{ employer_id: string; project_id: string; project_label: string }>();
    return rows.results.map((r) => ({
      employerId: r.employer_id,
      projectId: r.project_id,
      projectLabel: r.project_label,
    }));
  }
}
