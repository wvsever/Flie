import type { HeldAmountStore, HeldView } from '../../application/held-amounts';
import { HELD_MAX, type HeldFields, type HeldRelease } from '../../domain/held-amounts';
import { D1Records, type Row } from './d1-records';

const COLUMNS = {
  projectId: 'project_id',
  side: 'side',
  party: 'party',
  form: 'form',
  amountCents: 'amount_cents',
  rule: 'rule',
  condition: 'condition',
  reference: 'reference',
  heldOn: 'held_on',
  endsOn: 'ends_on',
  invoiceId: 'invoice_id',
  supplierInvoiceId: 'supplier_invoice_id',
} as const satisfies Record<keyof HeldFields, string>;

const toRelease = (row: Row): HeldRelease => ({
  id: String(row['id']),
  heldId: String(row['held_id']),
  part: row['part'] as HeldRelease['part'],
  amountCents: Number(row['amount_cents']),
  askedOn: String(row['asked_on']),
  releasedOn: row['released_on'] as string | null,
});

/** Money held back and guarantees, with the requests to release them (BC68, ADR 0131). */
export class D1HeldAmountStore extends D1Records<HeldFields> implements HeldAmountStore {
  constructor(db: D1Database, newId?: () => string) {
    super(db, { table: 'held_amounts', type: 'held-amount', columns: COLUMNS }, newId);
  }

  async list(): Promise<HeldView[]> {
    // The days of a public contract win over the ones typed for the project, and those over the
    // latest quotation marked as falling under the Breyne Act.
    const breyne = (column: string): string =>
      `(SELECT k.${column} FROM quotation_contract_checks k JOIN quotations q
          ON q.id = k.quotation_id WHERE q.project_id = h.project_id AND k.breyne = 'yes'
        ORDER BY k.updated_at DESC, q.id LIMIT 1)`;
    const [amounts, releases] = await this.db.batch<Row>([
      this.db.prepare(
        `SELECT h.*, p.label AS project_label,
           COALESCE(c.provisional_on, a.provisional_on, ${breyne('provisional_on')}) AS provisional_on,
           COALESCE(c.final_on, a.final_on, ${breyne('final_on')}) AS final_on,
           COALESCE(i.number, s.number) AS invoice_number
         FROM held_amounts h JOIN projects p ON p.id = h.project_id
         LEFT JOIN project_acceptances a ON a.project_id = h.project_id
         LEFT JOIN public_contracts c ON c.project_id = h.project_id
         LEFT JOIN invoices i ON i.id = h.invoice_id
         LEFT JOIN supplier_invoices s ON s.id = h.supplier_invoice_id
         ORDER BY p.label, h.party, h.id LIMIT ${String(HELD_MAX)}`,
      ),
      this.db.prepare('SELECT * FROM held_releases ORDER BY asked_on, created_at, id'),
    ]);
    const byAmount = new Map<string, HeldRelease[]>();
    for (const release of (releases?.results ?? []).map(toRelease))
      byAmount.set(release.heldId, [...(byAmount.get(release.heldId) ?? []), release]);
    return (amounts?.results ?? []).map((row) => {
      const amount = this.read(row);
      return {
        ...amount,
        projectLabel: String(row['project_label']),
        provisionalOn: row['provisional_on'] as string | null,
        finalOn: row['final_on'] as string | null,
        invoiceNumber: row['invoice_number'] as string | null,
        releases: byAmount.get(amount.id) ?? [],
      };
    });
  }

  private async exists(sql: string, id: string, projectId: string): Promise<boolean> {
    return (await this.db.prepare(sql).bind(id, projectId).first()) !== null;
  }

  hasInvoice(id: string, projectId: string): Promise<boolean> {
    return this.exists(
      `SELECT 1 FROM invoices
       WHERE id = ? AND project_id = ? AND kind = 'invoice' AND state = 'issued'`,
      id,
      projectId,
    );
  }

  hasSupplierInvoice(id: string, projectId: string): Promise<boolean> {
    return this.exists(
      `SELECT 1 FROM supplier_invoices
       WHERE id = ? AND kind = 'invoice' AND (project_id = ? OR project_id IS NULL)`,
      id,
      projectId,
    );
  }

  override remove(id: string, actorId: string, at: string): Promise<boolean> {
    return super.remove(id, actorId, at, ['DELETE FROM held_releases WHERE held_id = ?']);
  }

  async releases(heldId: string): Promise<HeldRelease[]> {
    const rows = await this.db
      .prepare('SELECT * FROM held_releases WHERE held_id = ? ORDER BY asked_on, created_at, id')
      .bind(heldId)
      .all<Row>();
    return rows.results.map(toRelease);
  }

  async getRelease(id: string): Promise<HeldRelease | null> {
    const row = await this.db
      .prepare('SELECT * FROM held_releases WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toRelease(row);
  }

  /** The change, then the amount's next version, both only at the version read. */
  private async change(
    statement: D1PreparedStatement,
    heldId: string,
    version: number,
    by: { readonly actorId: string; readonly at: string },
  ): Promise<boolean> {
    const [, moved] = await this.db.batch([
      statement,
      this.db
        .prepare(
          'UPDATE held_amounts SET version = version + 1, updated_at = ? WHERE id = ? AND version = ?',
        )
        .bind(by.at, heldId, version),
      this.audit('release-changed', heldId, by.actorId, by.at, version + 1),
    ]);
    return (moved?.meta.changes ?? 0) === 1;
  }

  saveRelease(
    value: HeldRelease,
    heldVersion: number,
    by: { readonly actorId: string; readonly at: string },
  ): Promise<boolean> {
    return this.change(
      this.db
        .prepare(
          `INSERT INTO held_releases (id, held_id, part, amount_cents, asked_on, released_on, created_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7
           WHERE EXISTS (SELECT 1 FROM held_amounts WHERE id = ?2 AND version = ?8)
           ON CONFLICT (id) DO UPDATE SET part = excluded.part, amount_cents = excluded.amount_cents,
             asked_on = excluded.asked_on, released_on = excluded.released_on`,
        )
        .bind(
          value.id,
          value.heldId,
          value.part,
          value.amountCents,
          value.askedOn,
          value.releasedOn,
          by.at,
          heldVersion,
        ),
      value.heldId,
      heldVersion,
      by,
    );
  }

  removeRelease(
    value: HeldRelease,
    heldVersion: number,
    by: { readonly actorId: string; readonly at: string },
  ): Promise<boolean> {
    return this.change(
      this.db
        .prepare(
          `DELETE FROM held_releases WHERE id = ?1
             AND EXISTS (SELECT 1 FROM held_amounts WHERE id = ?2 AND version = ?3)`,
        )
        .bind(value.id, value.heldId, heldVersion),
      value.heldId,
      heldVersion,
      by,
    );
  }
}
