import type { OfficeReminderStore, PlannedSite } from '../../application/office-reminders';
import { PLANNED_SITES, STARTERS } from './crew-dates';
import { DAMAGES_TO_REPORT } from './d1-delivery-damage-store';
import { INVOICES_UNANSWERED } from './d1-invoice-answer-store';
import { paperworkStatements, readPaperwork } from './d1-open-paperwork';
import {
  CLAIMS_DUE,
  INBOX_UNREAD,
  LATE_INVOICES,
  OVERPAID_INVOICES,
  QUOTATIONS_TO_ASK,
  RECEIPTS_TO_REPAY,
  SUPPLIER_INVOICES_DUE,
} from './money-due';
import { LAYERS_TO_REMOVE } from './d1-recycled-load-store';
import { datedWorkStatements, uninvoicedCount, uninvoicedDays } from './d1-uninvoiced-store';
import { OWN_AGREEMENTS_DUE } from './own-agreements-due';
import { PREVENTION_DUE } from './prevention-due';
import { PREVENTION_VISIT_DUE } from './prevention-visit-due';
import { PUBLIC_ADVANCES_WAITING } from './public-advances-waiting';
import { PUBLIC_LETTERS_DUE } from './public-letters-due';
import { PUMPING_RETURNS_DUE } from './pumping-returns-due';

/** The Overview's counts about money (BC66, BC69, BC70, BC77), and the open paperwork (ADR 0171), read together. */
export class D1OfficeReminderStore implements OfficeReminderStore {
  constructor(private readonly db: D1Database) {}

  async read(
    days: Parameters<OfficeReminderStore['read']>[0],
  ): ReturnType<OfficeReminderStore['read']> {
    const [money, open, holds, ...dated] = await this.db.batch([
      this.db
        .prepare(
          `SELECT
           ${LATE_INVOICES} AS lateInvoices,
           ${OVERPAID_INVOICES} AS overpaidInvoices,
           ${QUOTATIONS_TO_ASK} AS quotationsToAsk,
           ${SUPPLIER_INVOICES_DUE} AS supplierInvoicesDue,
           (SELECT json_group_array(b.claim_by ORDER BY b.claim_by) FROM ${CLAIMS_DUE}) AS claimDays,
           ${PUMPING_RETURNS_DUE} AS pumpingReturns,
           (SELECT count(*) FROM maintained_appliances) AS maintainedAppliances,
           ${RECEIPTS_TO_REPAY} AS receiptsToRepay,
           (SELECT count(*) FROM ${STARTERS}) AS starters,
           ${PLANNED_SITES} AS plannedSites,
           ${PUBLIC_LETTERS_DUE} AS publicLetters,
           ${PUBLIC_ADVANCES_WAITING} AS publicAdvances,
           ${PREVENTION_DUE} AS preventionDue,
           ${PREVENTION_VISIT_DUE} AS serviceVisit,
           ${OWN_AGREEMENTS_DUE} AS ownAgreements,
           ${INBOX_UNREAD} AS inboxUnread,
           ${DAMAGES_TO_REPORT} AS damagesToReport,
           ${LAYERS_TO_REMOVE} AS layersToRemove,
           ${INVOICES_UNANSWERED} AS invoicesUnanswered`,
        )
        .bind(days.today, days.invoicesSince, days.answerBefore),
      ...paperworkStatements(this.db, days.today),
      ...datedWorkStatements(this.db, ...uninvoicedDays(days.today)),
    ]);
    const row = money?.results[0] as
      (Record<string, number> & { claimDays: string; plannedSites: string }) | undefined;
    return {
      lateInvoices: row?.['lateInvoices'] ?? 0,
      overpaidInvoices: row?.['overpaidInvoices'] ?? 0,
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
      ownAgreements: row?.['ownAgreements'] ?? 0,
      preventionDue: row?.['preventionDue'] ?? 0,
      serviceVisit: row?.['serviceVisit'] ?? 0,
      inboxUnread: row?.['inboxUnread'] ?? 0,
      damagesToReport: row?.['damagesToReport'] ?? 0,
      layersToRemove: row?.['layersToRemove'] ?? 0,
      invoicesUnanswered: row?.['invoicesUnanswered'] ?? 0,
      projectsToInvoice: uninvoicedCount(dated, days.today, days.timeZone),
      paperwork: readPaperwork(open, holds),
    };
  }
}
