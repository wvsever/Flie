import type { DossierStore, LimosaSeen, OnwardSubcontracting } from '../../application/dossier';
import type { DocumentKind, DossierDocument } from '../../domain/dossier';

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

/** The dossier (BC4, ADR 0031); every change writes an audit event without the values. */
export class D1DossierStore implements DossierStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<DossierDocument[]> {
    const rows = await this.db
      .prepare(
        `SELECT d.* FROM dossier_documents d
         LEFT JOIN workers w ON w.id = d.worker_id
         LEFT JOIN employers e ON e.id = d.employer_id
         WHERE d.withdrawn_on IS NULL AND (w.active = 1 OR e.state = 'active')
         ORDER BY d.valid_from, d.id LIMIT 4000`,
      )
      .all<Row>();
    return rows.results.map(toDocument);
  }

  async listCurrentFor(subjects: {
    readonly workerIds: readonly string[];
    readonly employerIds: readonly string[];
  }): Promise<DossierDocument[]> {
    if (subjects.workerIds.length === 0 && subjects.employerIds.length === 0) return [];
    // Each list is one JSON parameter, so its length never meets D1's bound-parameter limit.
    const rows = await this.db
      .prepare(
        `SELECT d.* FROM dossier_documents d
         LEFT JOIN workers w ON w.id = d.worker_id
         LEFT JOIN employers e ON e.id = d.employer_id
         WHERE d.withdrawn_on IS NULL
           AND ((w.active = 1 AND d.worker_id IN (SELECT value FROM json_each(?)))
             OR (e.state = 'active' AND d.employer_id IN (SELECT value FROM json_each(?))))
         ORDER BY d.valid_from, d.id LIMIT 4000`,
      )
      .bind(JSON.stringify(subjects.workerIds), JSON.stringify(subjects.employerIds))
      .all<Row>();
    return rows.results.map(toDocument);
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
    const row = await this.db
      .prepare('SELECT * FROM dossier_documents WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toDocument(row);
  }

  async countCurrent(subject: {
    readonly workerId: string | null;
    readonly employerId: string | null;
  }): Promise<number> {
    const row = await this.db
      .prepare(
        subject.workerId !== null
          ? 'SELECT count(*) AS n FROM dossier_documents WHERE worker_id = ? AND withdrawn_on IS NULL'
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
  adding(
    actorId: string,
    document: DossierDocument,
    now: string,
    when: 'always' | 'after-a-change',
  ): D1PreparedStatement[] {
    return [
      this.db
        .prepare(
          `INSERT INTO dossier_documents (id, worker_id, employer_id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
           SELECT ?, ?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?${when === 'always' ? '' : ' WHERE changes() = 1'}`,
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
      await this.db.batch(this.adding(actorId, document, now, 'always'));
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
