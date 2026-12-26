import {
  PLAN_AHEAD_DAYS,
  type OfficeReminderStore,
  type PlannedSite,
} from '../../application/office-reminders';
import { HELD_INVOICE_CENTS, OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';
import { paperworkStatements, readPaperwork } from './d1-open-paperwork';
import { OPEN_DOCUMENT_CENTS } from './d1-settlement-store';
import { PUBLIC_ADVANCES_WAITING } from './public-advances-waiting';
import { PUBLIC_LETTERS_DUE } from './public-letters-due';
import { PUMPING_RETURNS_DUE } from './pumping-returns-due';

/**
 * How many people the draft plans together per day in the coming weeks, on active Belgian sites
 * with a facilities card (BC80, ADR 0149). Nothing for a company recorded under another committee
 * than 124, whose rules give no numbers. ?1 is today.
 */
const PLANNED_SITES = `(SELECT json_group_array(json_object('worksiteId', id,
    'worksiteLabel', label, 'others', others, 'planned', json(planned))) FROM (
  SELECT s.id, s.label, COALESCE(f.other_workers, 0) AS others,
    json_group_array(json_object('date', d.day, 'workers', d.people) ORDER BY d.day) AS planned
  FROM site_facilities f JOIN worksites s ON s.id = f.worksite_id
  JOIN (SELECT worksite_id, shift_date AS day, COUNT(DISTINCT worker_id) AS people FROM shifts
        WHERE shift_date BETWEEN ?1 AND date(?1, '+${String(PLAN_AHEAD_DAYS)} days')
        GROUP BY worksite_id, shift_date) d ON d.worksite_id = s.id
  WHERE s.state = 'active' AND s.country = 'BE'
    AND COALESCE((SELECT c.committee FROM joint_committees c
      WHERE c.staff_group = 'manual' AND c.starts_on <= ?1
      ORDER BY c.starts_on DESC LIMIT 1), '124') LIKE '124%'
  GROUP BY s.id ORDER BY s.label COLLATE NOCASE, s.id))`;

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
           ${PUMPING_RETURNS_DUE} AS pumpingReturns,
           (SELECT count(*) FROM maintained_appliances) AS maintainedAppliances,
           (SELECT count(*) FROM expense_receipts e WHERE e.state = 'approved'
              AND e.repaid_on IS NULL AND e.repayment_not_needed = 0) AS receiptsToRepay,
           (SELECT count(*) FROM wage_categories c JOIN workers w ON w.id = c.worker_id
            WHERE w.active = 1 AND c.category IN ('I', 'I-A')
              AND c.starts_on BETWEEN date(?1, '-28 months') AND ?1
              AND NOT EXISTS (SELECT 1 FROM wage_categories b
                WHERE b.worker_id = c.worker_id AND b.starts_on < c.starts_on)) AS starters,
           ${PLANNED_SITES} AS plannedSites,
           ${PUBLIC_LETTERS_DUE} AS publicLetters,
           ${PUBLIC_ADVANCES_WAITING} AS publicAdvances`,
        )
        .bind(days.today, days.invoicesSince, days.dueUntil, days.claimsUntil),
      ...paperworkStatements(this.db, days.today),
    ]);
    const row = money?.results[0] as
      (Record<string, number> & { claimDays: string; plannedSites: string }) | undefined;
    return {
      lateInvoices: row?.['lateInvoices'] ?? 0,
      quotationsToAsk: row?.['quotationsToAsk'] ?? 0,
      supplierInvoicesDue: row?.['supplierInvoicesDue'] ?? 0,
      claimDays: JSON.parse(row?.claimDays ?? '[]') as string[],
      pumpingReturns: row?.['pumpingReturns'] ?? 0,
      plannedSites: JSON.parse(row?.plannedSites ?? '[]') as PlannedSite[],
      maintainedAppliances: row?.['maintainedAppliances'] ?? 0,
      receiptsToRepay: row?.['receiptsToRepay'] ?? 0,
      starters: row?.['starters'] ?? 0,
      publicLetters: row?.['publicLetters'] ?? 0,
      publicAdvances: row?.['publicAdvances'] ?? 0,
      paperwork: readPaperwork(open, holds),
    };
  }
}
