import type { TaxCodeStore } from '../../application/tax-codes';
import { SHORT_TAX_NOTE_MAX, type TaxCode } from '../../domain/tax-codes';

interface TaxCodeRow {
  id: string;
  label: string;
  rate_basis_points: number;
  invoice_note: string | null;
  active: number;
  version: number;
}

const toTaxCode = (r: TaxCodeRow): TaxCode => ({
  id: r.id,
  label: r.label,
  rateBasisPoints: r.rate_basis_points,
  invoiceNote: r.invoice_note,
  active: r.active === 1,
  version: r.version,
});

/** The statement for the two columns that hold it: the short one, or the long one. */
const noteColumns = (note: string | null): [string | null, string | null] =>
  note !== null && note.length > SHORT_TAX_NOTE_MAX ? [null, note] : [note, null];

/** The list, with any code that only the older quotation list has (see the class comment). */
const LIST = `(
  SELECT id, label, rate_basis_points, COALESCE(long_note, invoice_note) AS invoice_note, active,
    version FROM invoice_tax_codes
  UNION ALL
  SELECT id, label, rate_basis_points, NULL, state = 'active', version FROM quotation_tax_codes
  WHERE id NOT IN (SELECT id FROM invoice_tax_codes))`;

/**
 * Copies a code that only one of the two tables has into the other. A batch that writes a line
 * starts with these, so the line may name any code of the list.
 */
export function mirrorTaxCodes(db: D1Database): D1PreparedStatement[] {
  return [
    db.prepare(
      `INSERT INTO invoice_tax_codes (id, label, rate_basis_points, invoice_note, active, version, created_at, updated_at)
       SELECT id, label, rate_basis_points, NULL, state = 'active', version, created_at, updated_at
       FROM quotation_tax_codes WHERE id NOT IN (SELECT id FROM invoice_tax_codes)`,
    ),
    db.prepare(
      `INSERT INTO quotation_tax_codes (id, label, rate_basis_points, state, version, created_at, updated_at)
       SELECT id, label, rate_basis_points, CASE active WHEN 1 THEN 'active' ELSE 'archived' END,
         version, created_at, updated_at
       FROM invoice_tax_codes WHERE id NOT IN (SELECT id FROM quotation_tax_codes)`,
    ),
  ];
}

/**
 * The company's own tax codes: one list in `invoice_tax_codes`. `quotation_tax_codes`, which
 * quotation lines refer to, holds the same codes until a later release drops it (migration 0101;
 * expand, migrate, contract). This store writes both; the previous release, live for a moment
 * during an upgrade or again after a rollback, wrote one of the two, so reads also take a code
 * that only the quotation list has and {@link mirrorTaxCodes} completes the other. Every change
 * writes an audit event in the same batch that names the code and its version, never the label,
 * rate or statement.
 */
export class D1TaxCodeStore implements TaxCodeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: 'tax-code.added' | 'tax-code.changed',
    code: TaxCode,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'tax-code', ?, ?, json_object('version', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, code.id, now, code.version);
  }

  async list(): Promise<TaxCode[]> {
    const rows = await this.db
      .prepare(`SELECT * FROM ${LIST} ORDER BY active DESC, label, id LIMIT 500`)
      .all<TaxCodeRow>();
    return rows.results.map(toTaxCode);
  }

  async get(id: string): Promise<TaxCode | null> {
    const row = await this.db
      .prepare(`SELECT * FROM ${LIST} WHERE id = ?`)
      .bind(id)
      .first<TaxCodeRow>();
    return row === null ? null : toTaxCode(row);
  }

  async create(actorId: string, code: TaxCode, now: string): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO invoice_tax_codes (id, label, rate_basis_points, invoice_note, long_note, active, version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, 1, 1, ?, ?)`,
          )
          .bind(
            code.id,
            code.label,
            code.rateBasisPoints,
            ...noteColumns(code.invoiceNote),
            now,
            now,
          ),
        this.audit(actorId, 'tax-code.added', code, now),
        ...mirrorTaxCodes(this.db),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    code: TaxCode,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [, , updated] = await this.db.batch([
      ...mirrorTaxCodes(this.db),
      this.db
        .prepare(
          `UPDATE invoice_tax_codes SET invoice_note = ?, long_note = ?, active = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...noteColumns(code.invoiceNote), code.active ? 1 : 0, now, code.id, expectedVersion),
      this.audit(actorId, 'tax-code.changed', code, now),
      this.db
        .prepare(
          `UPDATE quotation_tax_codes SET (state, version, updated_at) = (
             SELECT CASE t.active WHEN 1 THEN 'active' ELSE 'archived' END, t.version, t.updated_at
             FROM invoice_tax_codes t WHERE t.id = quotation_tax_codes.id)
           WHERE id = ?`,
        )
        .bind(code.id),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
