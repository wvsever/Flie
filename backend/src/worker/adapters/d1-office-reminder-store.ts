import type { OfficeReminderStore } from '../../application/office-reminders';
import { HELD_INVOICE_CENTS, OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';
import { paperworkStatements, readPaperwork } from './d1-open-paperwork';
import { OPEN_DOCUMENT_CENTS } from './d1-settlement-store';
import { PUBLIC_LETTERS_DUE } from './public-letters-due';

/** The Overview's counts about money (BC66, BC69, BC70, BC77), and the open paperwork (ADR 0171), read together. */
export class D1OfficeReminderStore implements OfficeReminderStore {
  constructor(private readonly db: D1Database) {}

  async read(
    days: Parameters<OfficeReminderStore['read']>[0],
  ): ReturnType<OfficeReminderStore['read']> {
    const [money, open, holds] = await this.db.batch([
      this.db
        .prepare(
          `SELECT
           (SELECT count(*) FROM invoices i LEFT JOIN invoice_collections c ON c.invoice_id = i.id
            WHERE i.kind = 'invoice' AND i.state = 'issued' AND i.due_on < ?1
              AND i.issued_on >= ?2 AND c.disputed_since IS NULL
              AND ${OPEN_INVOICE_CENTS} > ${HELD_INVOICE_CENTS}) AS lateInvoices,
           (SELECT count(*) FROM quotation_follow_ups f
            JOIN quotation_revisions r ON r.id = f.revision_id
            WHERE f.ask_again_on <= ?1 AND r.state = 'in-review' AND ${UNANSWERED})
             AS quotationsToAsk,
           (SELECT count(*) FROM supplier_invoices d
            WHERE d.kind = 'invoice' AND d.due_on <= ?3 AND ${OPEN_DOCUMENT_CENTS} > 0)
             AS supplierInvoicesDue,
           (SELECT json_group_array(b.claim_by ORDER BY b.claim_by) FROM bankruptcy_files b
            WHERE b.claim_by <= ?4 AND b.entered_on IS NULL AND b.closed_on IS NULL) AS claimDays,
           -- Above 10 m³ per hour into a public sewer, in Flanders or a region nobody recorded, during last year.
           (SELECT count(*) FROM pumping_jobs j JOIN worksites s ON s.id = j.worksite_id
            WHERE (s.region IS NULL OR s.region = 'flanders') AND j.route IN ('sewer-plant', 'sewer')
              AND j.litres_per_hour > 10000 AND j.started_on < substr(?1, 1, 4) || '-01-01'
              AND (j.stopped_on IS NULL OR substr(j.stopped_on, 1, 4) >= substr(?1, 1, 4) - 1)
              AND COALESCE(j.return_checked_year, 0) < substr(?1, 1, 4) - 1) AS pumpingReturns,
           (SELECT count(*) FROM maintained_appliances) AS maintainedAppliances,
           ${PUBLIC_LETTERS_DUE} AS publicLetters`,
        )
        .bind(days.today, days.invoicesSince, days.dueUntil, days.claimsUntil),
      ...paperworkStatements(this.db, days.today),
    ]);
    const row = money?.results[0] as (Record<string, number> & { claimDays: string }) | undefined;
    return {
      lateInvoices: row?.['lateInvoices'] ?? 0,
      quotationsToAsk: row?.['quotationsToAsk'] ?? 0,
      supplierInvoicesDue: row?.['supplierInvoicesDue'] ?? 0,
      claimDays: JSON.parse(row?.claimDays ?? '[]') as string[],
      pumpingReturns: row?.['pumpingReturns'] ?? 0,
      maintainedAppliances: row?.['maintainedAppliances'] ?? 0,
      publicLetters: row?.['publicLetters'] ?? 0,
      paperwork: readPaperwork(open, holds),
    };
  }
}
