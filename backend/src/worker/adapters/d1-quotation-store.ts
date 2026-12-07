import type { QuotationStore, StoredRevision } from '../../application/quotations';
import type {
  LineKind,
  Quotation,
  QuotationLine,
  QuotationRevision,
  QuotationUnit,
  RevisionState,
  TaxCode,
} from '../../domain/quotations';

interface TaxCodeRow {
  id: string;
  label: string;
  rate_basis_points: number;
  state: 'active' | 'archived';
  version: number;
}

interface QuotationRow {
  id: string;
  project_id: string;
  created_at: string;
}

interface RevisionRow {
  id: string;
  quotation_id: string;
  number: number;
  based_on_id: string | null;
  title: string;
  state: RevisionState;
  net_cents: number | null;
  tax_cents: number | null;
  gross_cents: number | null;
  cost_cents: number | null;
  version: number;
  created_by: string;
  created_at: string;
  sent_at: string | null;
  decided_by: string | null;
  decided_at: string | null;
}

interface LineRow {
  id: string;
  revision_id: string;
  position: number;
  source_line_id: string | null;
  kind: LineKind;
  description: string;
  quantity_thousandths: number;
  unit: QuotationUnit;
  unit_price_cents: number;
  unit_cost_cents: number | null;
  tax_code_id: string;
  tax_label: string;
  tax_rate_basis_points: number;
  net_cents: number;
}

const toTaxCode = (r: TaxCodeRow): TaxCode => ({
  id: r.id,
  label: r.label,
  rateBasisPoints: r.rate_basis_points,
  archived: r.state === 'archived',
  version: r.version,
});

const toQuotation = (r: QuotationRow): Quotation => ({
  id: r.id,
  projectId: r.project_id,
  createdAt: r.created_at,
});

const toRevision = (r: RevisionRow): StoredRevision => ({
  id: r.id,
  quotationId: r.quotation_id,
  number: r.number,
  basedOnId: r.based_on_id,
  title: r.title,
  state: r.state,
  version: r.version,
  createdBy: r.created_by,
  createdAt: r.created_at,
  sentAt: r.sent_at,
  decidedAt: r.decided_at,
  decidedBy: r.decided_by,
  totals:
    r.net_cents === null || r.tax_cents === null || r.gross_cents === null
      ? null
      : {
          netCents: r.net_cents,
          taxCents: r.tax_cents,
          grossCents: r.gross_cents,
          costCents: r.cost_cents,
        },
});

const toLine = (r: LineRow): QuotationLine => ({
  id: r.id,
  revisionId: r.revision_id,
  position: r.position,
  sourceLineId: r.source_line_id,
  kind: r.kind,
  description: r.description,
  quantityThousandths: r.quantity_thousandths,
  unit: r.unit,
  unitPriceCents: r.unit_price_cents,
  unitCostCents: r.unit_cost_cents,
  taxCodeId: r.tax_code_id,
  taxLabel: r.tax_label,
  taxRateBasisPoints: r.tax_rate_basis_points,
  netCents: r.net_cents,
});

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/**
 * Quotations (B1, ADR 0058). Every change writes an audit event that names the record and its
 * version, never an amount, a rate or a line's text. Only a draft's row and lines are written
 * after it is made; the SQL itself refuses to change a version that is no longer a draft.
 */
export class D1QuotationStore implements QuotationStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    type: 'quotation-tax-code' | 'quotation' | 'quotation-revision',
    id: string,
    version: number,
    now: string,
    onlyIfChanged = true,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, json_object('version', ?)
         ${onlyIfChanged ? 'WHERE changes() = 1' : ''}`,
      )
      .bind(this.newId(), actorId, action, type, id, now, version);
  }

  async listTaxCodes(): Promise<TaxCode[]> {
    const rows = await this.db
      .prepare('SELECT * FROM quotation_tax_codes ORDER BY state, label, id LIMIT 500')
      .all<TaxCodeRow>();
    return rows.results.map(toTaxCode);
  }

  async getTaxCode(id: string): Promise<TaxCode | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotation_tax_codes WHERE id = ?')
      .bind(id)
      .first<TaxCodeRow>();
    return row === null ? null : toTaxCode(row);
  }

  async createTaxCode(
    actorId: string,
    code: TaxCode,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO quotation_tax_codes (id, label, rate_basis_points, state, version, created_at, updated_at)
             VALUES (?, ?, ?, 'active', 1, ?, ?)`,
          )
          .bind(code.id, code.label, code.rateBasisPoints, now, now),
        this.audit(actorId, 'quotation-tax-code.added', 'quotation-tax-code', code.id, 1, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async updateTaxCode(
    actorId: string,
    code: TaxCode,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE quotation_tax_codes SET state = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(code.archived ? 'archived' : 'active', now, code.id, expectedVersion),
      this.audit(
        actorId,
        code.archived ? 'quotation-tax-code.archived' : 'quotation-tax-code.restored',
        'quotation-tax-code',
        code.id,
        code.version,
        now,
      ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async listQuotations(): Promise<Quotation[]> {
    const rows = await this.db
      .prepare('SELECT * FROM quotations ORDER BY created_at, id LIMIT 2000')
      .all<QuotationRow>();
    return rows.results.map(toQuotation);
  }

  async getQuotation(id: string): Promise<Quotation | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotations WHERE id = ?')
      .bind(id)
      .first<QuotationRow>();
    return row === null ? null : toQuotation(row);
  }

  async countForProject(projectId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM quotations WHERE project_id = ?')
      .bind(projectId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async listRevisions(quotationId?: string): Promise<StoredRevision[]> {
    const rows =
      quotationId === undefined
        ? await this.db
            .prepare('SELECT * FROM quotation_revisions ORDER BY quotation_id, number LIMIT 10000')
            .all<RevisionRow>()
        : await this.db
            .prepare('SELECT * FROM quotation_revisions WHERE quotation_id = ? ORDER BY number')
            .bind(quotationId)
            .all<RevisionRow>();
    return rows.results.map(toRevision);
  }

  async getRevision(id: string): Promise<StoredRevision | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotation_revisions WHERE id = ?')
      .bind(id)
      .first<RevisionRow>();
    return row === null ? null : toRevision(row);
  }

  async listLines(revisionId: string): Promise<QuotationLine[]> {
    const rows = await this.db
      .prepare('SELECT * FROM quotation_lines WHERE revision_id = ? ORDER BY position')
      .bind(revisionId)
      .all<LineRow>();
    return rows.results.map(toLine);
  }

  async lineOwners(ids: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (ids.length === 0) return new Map();
    const rows = await this.db
      .prepare(
        `SELECT id, revision_id FROM quotation_lines
         WHERE id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(ids))
      .all<{ id: string; revision_id: string }>();
    return new Map(rows.results.map((row) => [row.id, row.revision_id]));
  }

  private insertRevision(revision: QuotationRevision): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO quotation_revisions (id, quotation_id, number, based_on_id, title, state,
           version, created_by, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 'draft', 1, ?, ?, ?)`,
      )
      .bind(
        revision.id,
        revision.quotationId,
        revision.number,
        revision.basedOnId,
        revision.title,
        revision.createdBy,
        revision.createdAt,
        revision.createdAt,
      );
  }

  /** Inserts a line only while its version is a draft. */
  private insertLine(line: QuotationLine): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO quotation_lines (id, revision_id, position, source_line_id, kind, description,
           quantity_thousandths, unit, unit_price_cents, unit_cost_cents, tax_code_id, tax_label,
           tax_rate_basis_points, net_cents)
         SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
         WHERE EXISTS (SELECT 1 FROM quotation_revisions WHERE id = ? AND state = 'draft')`,
      )
      .bind(
        line.id,
        line.revisionId,
        line.position,
        line.sourceLineId,
        line.kind,
        line.description,
        line.quantityThousandths,
        line.unit,
        line.unitPriceCents,
        line.unitCostCents,
        line.taxCodeId,
        line.taxLabel,
        line.taxRateBasisPoints,
        line.netCents,
        line.revisionId,
      );
  }

  async createQuotation(
    actorId: string,
    quotation: Quotation,
    revision: QuotationRevision,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            'INSERT INTO quotations (id, project_id, created_by, created_at) VALUES (?, ?, ?, ?)',
          )
          .bind(quotation.id, quotation.projectId, actorId, now),
        this.insertRevision(revision),
        this.audit(actorId, 'quotation.added', 'quotation', quotation.id, 1, now, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async createRevision(
    actorId: string,
    revision: QuotationRevision,
    lines: readonly QuotationLine[],
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.insertRevision(revision),
        ...lines.map((line) => this.insertLine(line)),
        this.audit(
          actorId,
          'quotation-revision.amended',
          'quotation-revision',
          revision.id,
          1,
          now,
          false,
        ),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async saveDraft(
    actorId: string,
    revision: QuotationRevision,
    lines: readonly QuotationLine[],
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `UPDATE quotation_revisions SET title = ?, version = version + 1, updated_at = ?
             WHERE id = ? AND version = ? AND state = 'draft'`,
          )
          .bind(revision.title, now, revision.id, expectedVersion),
        // When the version check changed nothing, this breaks the number's CHECK, so the whole
        // batch is rolled back and no line of another save is touched.
        this.db
          .prepare('UPDATE quotation_revisions SET number = 0 WHERE id = ? AND changes() = 0')
          .bind(revision.id),
        this.db.prepare('DELETE FROM quotation_lines WHERE revision_id = ?').bind(revision.id),
        ...lines.map((line) => this.insertLine(line)),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, ?, 'quotation-revision.saved', 'quotation-revision', ?, ?, json_object('version', ?, 'lines', ?))`,
          )
          .bind(this.newId(), actorId, revision.id, now, revision.version, lines.length),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /CHECK constraint|UNIQUE|PRIMARY KEY/i.test(error.message))
        return false;
      throw error;
    }
  }

  async move(
    actorId: string,
    revision: StoredRevision,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const statement =
      revision.state === 'in-review'
        ? this.db
            .prepare(
              `UPDATE quotation_revisions SET state = 'in-review', net_cents = ?, tax_cents = ?,
                 gross_cents = ?, cost_cents = ?, sent_by = ?, sent_at = ?, version = version + 1,
                 updated_at = ?
               WHERE id = ? AND version = ? AND state = 'draft'`,
            )
            .bind(
              revision.totals?.netCents ?? 0,
              revision.totals?.taxCents ?? 0,
              revision.totals?.grossCents ?? 0,
              revision.totals?.costCents ?? null,
              actorId,
              now,
              now,
              revision.id,
              expectedVersion,
            )
        : this.db
            .prepare(
              `UPDATE quotation_revisions SET state = ?, decided_by = ?, decided_at = ?,
                 version = version + 1, updated_at = ?
               WHERE id = ? AND version = ? AND state = 'in-review'`,
            )
            .bind(revision.state, actorId, now, now, revision.id, expectedVersion);
    const [updated] = await this.db.batch([
      statement,
      this.audit(
        actorId,
        `quotation-revision.${revision.state === 'in-review' ? 'sent' : revision.state}`,
        'quotation-revision',
        revision.id,
        revision.version,
        now,
      ),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
