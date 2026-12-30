import { CLAIM_WITHIN_DAYS, DUE_WITHIN_DAYS, INBOX_DAYS } from '../../application/office-reminders';
import { HELD_INVOICE_CENTS, OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';
import {
  DISPUTED_DOCUMENT_CENTS,
  HELD_DOCUMENT_CENTS,
  OPEN_DOCUMENT_CENTS,
} from './d1-settlement-store';

/**
 * What asks for a look about money (BC14, BC38, BC66, BC69, BC70 and BC77), counted alike on the Overview
 * and in the weekly office e-mail. ?1 is today; customer invoices issued before ?2 are no longer
 * followed.
 */
export const LATE_INVOICES = `(SELECT count(*) FROM invoices i
  LEFT JOIN invoice_collections c ON c.invoice_id = i.id
  WHERE i.kind = 'invoice' AND i.state = 'issued' AND i.due_on < ?1
    AND i.issued_on >= ?2 AND c.disputed_since IS NULL
    AND ${OPEN_INVOICE_CENTS} > ${HELD_INVOICE_CENTS})`;

/** Customers who paid more than their invoice asks, for example before a credit note. */
export const OVERPAID_INVOICES = `(SELECT count(*) FROM invoices i
  WHERE i.kind = 'invoice' AND i.state = 'issued' AND i.issued_on >= ?2
    AND ${OPEN_INVOICE_CENTS} < 0)`;

/** Quotations waiting for an answer whose day to ask again has come. */
export const QUOTATIONS_TO_ASK = `(SELECT count(*) FROM quotation_follow_ups f
  JOIN quotation_revisions r ON r.id = f.revision_id
  WHERE f.ask_again_on <= ?1 AND r.state = 'in-review' AND ${UNANSWERED})`;

/** Supplier invoices due soon or overdue that ask more than what the company holds back or contested. */
export const SUPPLIER_INVOICES_DUE = `(SELECT count(*) FROM supplier_invoices d
  WHERE d.kind = 'invoice' AND d.due_on <= date(?1, '+${String(DUE_WITHIN_DAYS)} days')
    AND ${OPEN_DOCUMENT_CENTS} > ${HELD_DOCUMENT_CENTS} + ${DISPUTED_DOCUMENT_CENTS})`;

/** The bankruptcy files whose claim is not entered and whose last day is near or past. */
export const CLAIMS_DUE = `bankruptcy_files b
  WHERE b.claim_by <= date(?1, '+${String(CLAIM_WITHIN_DAYS)} days')
    AND b.entered_on IS NULL AND b.closed_on IS NULL`;

/** Approved receipts nobody recorded a repayment for. */
export const RECEIPTS_TO_REPAY = `(SELECT count(*) FROM expense_receipts e
  WHERE e.state = 'approved' AND e.repaid_on IS NULL AND e.repayment_not_needed = 0)`;

/**
 * 1 when nobody looked for a week at what waits at the Peppol provider (BC38, ADR 0185), after
 * somebody did before. Its test environment holds no real invoices.
 */
export const INBOX_UNREAD = `(SELECT count(*) FROM e_invoice_connection
  WHERE test = 0 AND date(inbox_read_at) <= date(?1, '-${String(INBOX_DAYS)} days'))`;
