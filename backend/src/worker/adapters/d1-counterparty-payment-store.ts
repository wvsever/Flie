import type {
  CounterpartyPaymentStore,
  NewPaymentEntry,
  PaidCompany,
} from '../../application/counterparty-payments';
import type { PaymentCheck, PaymentEntry } from '../../domain/counterparty-payments';
import type { CheckOutcome } from '../../domain/withholding-checks';

interface Row {
  id: string;
  payment_id: string;
  revision: number;
  company_number: string;
  paid_on: string;
  amount_cents: number;
  invoice_reference: string | null;
  withheld_rsz_cents: number | null;
  withheld_tax_cents: number | null;
  withheld_rsvz_cents: number | null;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  check_id: string | null;
  checked_at: string | null;
  outcome: CheckOutcome | null;
  evidence_reference: string | null;
}

const toEntry = (r: Row): PaymentEntry => ({
  id: r.id,
  paymentId: r.payment_id,
  revision: r.revision,
  companyNumber: r.company_number,
  paidOn: r.paid_on,
  amountCents: r.amount_cents,
  invoiceReference: r.invoice_reference,
  withheld:
    r.withheld_rsz_cents === null || r.withheld_tax_cents === null || r.withheld_rsvz_cents === null
      ? null
      : {
          rszCents: r.withheld_rsz_cents,
          taxCents: r.withheld_tax_cents,
          rsvzCents: r.withheld_rsvz_cents,
        },
  check:
    r.check_id === null || r.checked_at === null || r.outcome === null
      ? null
      : {
          id: r.check_id,
          checkedAt: r.checked_at,
          outcome: r.outcome,
          evidenceReference: r.evidence_reference,
        },
  recordedBy: r.recorded_by,
  recordedByName: r.recorded_by_name,
  recordedAt: r.recorded_at,
});

const SELECT = `SELECT p.*, u.display_name AS recorded_by_name, c.checked_at, c.outcome,
    c.evidence_reference
  FROM counterparty_payments p JOIN users u ON u.id = p.recorded_by
  LEFT JOIN withholding_checks c ON c.id = p.check_id`;

/** True while any entry of payment `p` was paid on or after the cutoff: its revisions go together. */
const RECENT_REVISION = (cutoff: string): string =>
  `EXISTS (SELECT 1 FROM counterparty_payments r
    WHERE r.payment_id = p.payment_id AND r.paid_on >= ${cutoff})`;

/** The oldest payments wholly before day ?1, at most ?2. */
export const OLD_PAYMENTS = `SELECT p.payment_id FROM counterparty_payments p
  WHERE p.paid_on < ?1 AND p.revision = 1 AND NOT ${RECENT_REVISION('?1')}
  ORDER BY p.paid_on, p.payment_id LIMIT ?2`;

/** Payments to counterparties in D1 (BC3, ADR 0053 amendment). Entries are never updated. */
export class D1CounterpartyPaymentStore implements CounterpartyPaymentStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async companies(): Promise<PaidCompany[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.company_number, count(DISTINCT p.payment_id) AS payments,
           COALESCE(
             (SELECT min(q.name) FROM project_chain_parties q
              WHERE q.company_number = p.company_number AND q.own_company = 0),
             (SELECT min(e.display_name) FROM employer_official_ids o
              JOIN employers e ON e.id = o.employer_id
              WHERE o.kind = 'enterprise' AND o.number = p.company_number),
             (SELECT c.counterparty_name FROM withholding_checks c
              WHERE c.company_number = p.company_number AND c.counterparty_name IS NOT NULL
              ORDER BY c.checked_at DESC, c.recorded_at DESC LIMIT 1)) AS name
         FROM counterparty_payments p
         GROUP BY p.company_number ORDER BY name, p.company_number LIMIT 5000`,
      )
      .all<{ company_number: string; name: string | null; payments: number }>();
    return rows.results.map((r) => ({
      companyNumber: r.company_number,
      name: r.name,
      payments: r.payments,
    }));
  }

  async entries(companyNumber: string, limit: number): Promise<PaymentEntry[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE p.company_number = ?
         ORDER BY p.paid_on DESC, p.payment_id, p.revision DESC LIMIT ?`,
      )
      .bind(companyNumber, limit)
      .all<Row>();
    return rows.results.map(toEntry);
  }

  async get(id: string): Promise<PaymentEntry | null> {
    const row = await this.db.prepare(`${SELECT} WHERE p.id = ?`).bind(id).first<Row>();
    return row === null ? null : toEntry(row);
  }

  async latest(paymentId: string): Promise<PaymentEntry | null> {
    const row = await this.db
      .prepare(`${SELECT} WHERE p.payment_id = ? ORDER BY p.revision DESC LIMIT 1`)
      .bind(paymentId)
      .first<Row>();
    return row === null ? null : toEntry(row);
  }

  async checkBefore(companyNumber: string, beforeIso: string): Promise<PaymentCheck | null> {
    const row = await this.db
      .prepare(
        `SELECT id, checked_at, outcome, evidence_reference FROM withholding_checks
         WHERE company_number = ? AND checked_at < ?
         ORDER BY checked_at DESC, recorded_at DESC, id DESC LIMIT 1`,
      )
      .bind(companyNumber, beforeIso)
      .first<{
        id: string;
        checked_at: string;
        outcome: CheckOutcome;
        evidence_reference: string | null;
      }>();
    return row === null
      ? null
      : {
          id: row.id,
          checkedAt: row.checked_at,
          outcome: row.outcome,
          evidenceReference: row.evidence_reference,
        };
  }

  async create(entry: NewPaymentEntry): Promise<'created' | 'conflict'> {
    try {
      const [written] = await this.db.batch([
        // A correction is written only right after the revision it corrects, so one that raced
        // with another correction or with a deletion writes nothing.
        this.db
          .prepare(
            `INSERT INTO counterparty_payments (id, payment_id, revision, company_number, paid_on,
               amount_cents, invoice_reference, check_id, recorded_by, recorded_at,
               withheld_rsz_cents, withheld_tax_cents, withheld_rsvz_cents)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13
             WHERE ?3 = 1 OR EXISTS (SELECT 1 FROM counterparty_payments p
               WHERE p.payment_id = ?2 AND p.revision = ?3 - 1 AND p.company_number = ?4)`,
          )
          .bind(
            entry.id,
            entry.paymentId,
            entry.revision,
            entry.companyNumber,
            entry.paidOn,
            entry.amountCents,
            entry.invoiceReference,
            entry.check?.id ?? null,
            entry.recordedBy,
            entry.recordedAt,
            entry.withheld?.rszCents ?? null,
            entry.withheld?.taxCents ?? null,
            entry.withheld?.rsvzCents ?? null,
          ),
        // The entry's id and revision only: never the company, the amount or the invoice.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, ?, 'counterparty-payment', ?, ?, json_object('revision', ?)
             WHERE changes() = 1`,
          )
          .bind(
            this.newId(),
            entry.recordedBy,
            entry.revision === 1
              ? 'counterparty-payment.recorded'
              : 'counterparty-payment.corrected',
            entry.id,
            entry.recordedAt,
            entry.revision,
          ),
      ]);
      return (written?.meta.changes ?? 0) >= 1 ? 'created' : 'conflict';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'conflict';
      throw error;
    }
  }

  async deleteCompany(
    companyNumber: string,
    actorId: string,
    now: string,
  ): Promise<{ payments: number; entries: number }> {
    const [counted] = await this.db.batch<{ payments: number; entries: number }>([
      this.db
        .prepare(
          `SELECT count(DISTINCT payment_id) AS payments, count(*) AS entries
           FROM counterparty_payments WHERE company_number = ?`,
        )
        .bind(companyNumber),
      // Who deleted and how many, but not for which company: the number identifies a sole trader,
      // whose request this usually answers.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'counterparty-payments.deleted', 'counterparty-payments', '1', ?3,
             json_object('payments', count(DISTINCT payment_id), 'entries', count(*))
           FROM counterparty_payments WHERE company_number = ?4 HAVING count(*) > 0`,
        )
        .bind(this.newId(), actorId, now, companyNumber),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'counterparty-payment'
             AND resource_id IN (SELECT id FROM counterparty_payments WHERE company_number = ?)`,
        )
        .bind(companyNumber),
      // Their links to supplier invoices (BC70, ADR 0135): those invoices read as open again.
      this.db
        .prepare(
          `DELETE FROM supplier_invoice_settlements WHERE payment_id IN
             (SELECT payment_id FROM counterparty_payments WHERE company_number = ?)`,
        )
        .bind(companyNumber),
      this.db
        .prepare('DELETE FROM counterparty_payments WHERE company_number = ?')
        .bind(companyNumber),
    ]);
    return counted?.results[0] ?? { payments: 0, entries: 0 };
  }

  async countPastPeriod(cutoffs: readonly string[]): Promise<number[]> {
    if (cutoffs.length === 0 || cutoffs.length > 30) throw new RangeError('cutoffs');
    // Each payment once, by the latest day among its revisions: it goes when that day is past.
    const sums = cutoffs
      .map((_, index) => `COALESCE(SUM(last_day < ?${index + 1}), 0) AS n${index}`)
      .join(', ');
    const row = await this.db
      .prepare(
        `SELECT ${sums} FROM (SELECT max(paid_on) AS last_day FROM counterparty_payments
         GROUP BY payment_id)`,
      )
      .bind(...cutoffs)
      .first<Record<string, number>>();
    return cutoffs.map((_, index) => row?.[`n${index}`] ?? 0);
  }
}
