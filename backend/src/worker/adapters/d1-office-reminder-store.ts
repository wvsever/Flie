import type { OfficeReminders, OfficeReminderStore } from '../../application/office-reminders';
import { OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';
import { OPEN_DOCUMENT_CENTS } from './d1-settlement-store';

/** The Overview's counts about money (BC66, BC69, BC70, BC77), read together. */
export class D1OfficeReminderStore implements OfficeReminderStore {
  constructor(private readonly db: D1Database) {}

  async read(
    days: Parameters<OfficeReminderStore['read']>[0],
  ): ReturnType<OfficeReminderStore['read']> {
    const row = await this.db
      .prepare(
        `SELECT
           (SELECT count(*) FROM invoices i LEFT JOIN invoice_collections c ON c.invoice_id = i.id
            WHERE i.kind = 'invoice' AND i.state = 'issued' AND i.due_on < ?1
              AND i.issued_on >= ?2 AND c.disputed_since IS NULL
              AND ${OPEN_INVOICE_CENTS} > 0) AS lateInvoices,
           (SELECT count(*) FROM quotation_follow_ups f
            JOIN quotation_revisions r ON r.id = f.revision_id
            WHERE f.ask_again_on <= ?1 AND r.state = 'in-review' AND ${UNANSWERED})
             AS quotationsToAsk,
           (SELECT count(*) FROM supplier_invoices d
            WHERE d.kind = 'invoice' AND d.due_on <= ?3 AND ${OPEN_DOCUMENT_CENTS} > 0)
             AS supplierInvoicesDue,
           (SELECT json_group_array(b.claim_by ORDER BY b.claim_by) FROM bankruptcy_files b
            WHERE b.claim_by <= ?4 AND b.entered_on IS NULL AND b.closed_on IS NULL) AS claimDays`,
      )
      .bind(days.today, days.invoicesSince, days.dueUntil, days.claimsUntil)
      .first<Omit<OfficeReminders, 'claimDays' | 'inspectionDay'> & { claimDays: string }>();
    return {
      lateInvoices: row?.lateInvoices ?? 0,
      quotationsToAsk: row?.quotationsToAsk ?? 0,
      supplierInvoicesDue: row?.supplierInvoicesDue ?? 0,
      claimDays: JSON.parse(row?.claimDays ?? '[]') as string[],
    };
  }
}
