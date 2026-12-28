import type { QuotationStore, StoredRevision } from '../../application/quotations';
import { mirrorTaxCodes } from './d1-tax-code-store';
import type {
  LineKind,
  Quotation,
  QuotationLine,
  QuotationRevision,
  QuotationUnit,
  RevisionState,
} from '../../domain/quotations';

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
  safety_plan: number;
  safety_plan_reference: string | null;
  safety_plan_parts: string | null;
  safety_plan_approach: string | null;
}

export interface LineRow {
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
  prevention: number;
  premium: string | null;
}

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
  safetyPlan: {
    requested: r.safety_plan === 1,
    reference: r.safety_plan_reference,
    parts: r.safety_plan_parts,
    approach: r.safety_plan_approach,
  },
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

export const toLine = (r: LineRow): QuotationLine => ({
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
  prevention: r.prevention === 1,
  premium: r.premium === null ? null : (JSON.parse(r.premium) as QuotationLine['premium']),
});

/** The four safety plan columns, in the order the statements below name them. */
const planValues = ({
  safetyPlan,
}: Pick<QuotationRevision, 'safetyPlan'>): (string | number | null)[] => [
  safetyPlan.requested ? 1 : 0,
  safetyPlan.reference,
  safetyPlan.parts,
  safetyPlan.approach,
];

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

/**
 * Quotations (B1, ADR 0067). Every change writes an audit event that names the record and its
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
    type: 'quotation' | 'quotation-revision',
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
           version, created_by, created_at, updated_at, safety_plan, safety_plan_reference,
           safety_plan_parts, safety_plan_approach)
         VALUES (?, ?, ?, ?, ?, 'draft', 1, ?, ?, ?, ?, ?, ?, ?)`,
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
        ...planValues(revision),
      );
  }

  /** Inserts a line only while its version is a draft. */
  private insertLine(line: QuotationLine): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO quotation_lines (id, revision_id, position, source_line_id, kind, description,
           quantity_thousandths, unit, unit_price_cents, unit_cost_cents, tax_code_id, tax_label,
           tax_rate_basis_points, net_cents, prevention, premium)
         SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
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
        line.prevention ? 1 : 0,
        line.premium === null ? null : JSON.stringify(line.premium),
        line.revisionId,
      );
  }

  async createQuotation(
    actorId: string,
    quotation: Quotation,
    revision: QuotationRevision,
    lines: readonly QuotationLine[],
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
        ...lines.map((line) => this.insertLine(line)),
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
        ...mirrorTaxCodes(this.db),
        this.db
          .prepare(
            `UPDATE quotation_revisions SET title = ?, version = version + 1, updated_at = ?,
               safety_plan = ?, safety_plan_reference = ?, safety_plan_parts = ?,
               safety_plan_approach = ?
             WHERE id = ? AND version = ? AND state = 'draft'`,
          )
          .bind(revision.title, now, ...planValues(revision), revision.id, expectedVersion),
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
    validUntil: string | null,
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
      ...(validUntil === null
        ? []
        : [
            // Only when this move took the version, and never over what the office saved.
            this.db
              .prepare(
                `INSERT INTO quotation_follow_ups (revision_id, valid_until, version, updated_at)
                 SELECT id, ?1, 1, ?2 FROM quotation_revisions
                 WHERE id = ?3 AND state = 'in-review' AND version = ?4 AND sent_at = ?2
                 ON CONFLICT (revision_id) DO NOTHING`,
              )
              .bind(validUntil, now, revision.id, revision.version),
          ]),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
