import type {
  LetterFacts,
  LetterMail,
  LetterMailStore,
  LetterState,
  LetterSubject,
  StoredLetterMail,
} from '../../application/letter-mails';
import type { MailFailure } from '../../application/mail-ports';
import type { LocalDate } from '../../domain/dates';
import { customerKey } from '../../domain/customer-payments';
import type { LetterKind } from '../../domain/letter-mails';
import { HELD_INVOICE_CENTS, OPEN_INVOICE_CENTS } from './d1-customer-payment-store';
import { UNANSWERED } from './d1-follow-up-store';

const COLUMN = {
  'street-invitation': 'worksite_id',
  'after-sales': 'file_id',
  'payment-reminder': 'invoice_id',
  'quotation-question': 'revision_id',
  'contract-renewal': 'contract_id',
  'late-claim': 'invoice_id',
  'access-notice': 'notice_id',
  'purchase-order': 'order_id',
  'snag-list': 'worksite_id',
  'company-snags': 'employer_id',
  quotation: 'revision_id',
  'carrier-reservation': 'delivery_id',
  'invoice-contest': 'supplier_invoice_id',
  'service-due': 'appliance_id',
  'contract-term': 'project_id',
} as const satisfies Record<LetterKind, string>;

const NO_INVOICE = '0 AS disputed, 0 AS askableCents, 0 AS entries';
/** Only the version that still waits for the customer's answer. */
const WAITING_QUOTATION = `SELECT NOT (r.state = 'in-review' AND ${UNANSWERED}) AS closed,
      ${NO_INVOICE} FROM quotation_revisions r WHERE r.id = ?`;
const FACTS: Readonly<Record<LetterKind, string>> = {
  'street-invitation': `SELECT s.state <> 'active' AS closed, ${NO_INVOICE}
    FROM worksites s WHERE s.id = ?`,
  'access-notice': `SELECT s.state <> 'active' AS closed, ${NO_INVOICE}
    FROM site_access_notices n JOIN worksites s ON s.id = n.worksite_id WHERE n.id = ?`,
  'purchase-order': `SELECT o.state <> 'ordered' AS closed, ${NO_INVOICE}
    FROM purchase_orders o WHERE o.id = ?`,
  // Only a company with snags on this site, or one that got a list before; never the own company.
  'snag-list': `SELECT s.state <> 'active' OR NOT EXISTS (SELECT 1 FROM snags n
        WHERE n.worksite_id = s.id AND n.responsible_employer_id = e.id AND n.state = 'open') AS closed,
      ${NO_INVOICE}
    FROM worksites s JOIN employers e ON e.id = ?2 AND e.own_company = 0
    WHERE s.id = ?1 AND (
      EXISTS (SELECT 1 FROM snags n WHERE n.worksite_id = s.id AND n.responsible_employer_id = e.id)
      OR EXISTS (SELECT 1 FROM letter_mails m WHERE m.employer_id = e.id AND m.worksite_id = s.id))`,
  // The same company, for its open snags on every active site.
  'company-snags': `SELECT NOT EXISTS (SELECT 1 FROM snags n
        JOIN worksites s ON s.id = n.worksite_id AND s.state = 'active'
        WHERE n.responsible_employer_id = e.id AND n.state = 'open') AS closed, ${NO_INVOICE}
    FROM employers e WHERE e.id = ?1 AND e.own_company = 0 AND (
      EXISTS (SELECT 1 FROM snags n WHERE n.responsible_employer_id = e.id)
      OR EXISTS (SELECT 1 FROM letter_mails m WHERE m.employer_id = e.id AND m.kind = 'company-snags'))`,
  // The office names who brought the goods first; the supplier's own lorry has no carrier to write to.
  'carrier-reservation': `SELECT m.brought_by IS NOT 'carrier' AS closed, ${NO_INVOICE}
    FROM delivery_damages m JOIN purchase_deliveries d ON d.id = m.delivery_id
    WHERE m.delivery_id = ? AND d.state = 'recorded'`,
  // Only with a contest the office saved, and not once it is solved or the invoice approved.
  'invoice-contest': `SELECT NOT EXISTS (SELECT 1 FROM supplier_invoice_answers a
        WHERE a.invoice_id = i.id AND a.answer = 'contested' AND a.solved_on IS NULL)
      OR EXISTS (SELECT 1 FROM supplier_invoice_orders o
        WHERE o.invoice_id = i.id AND o.state = 'approved') AS closed, ${NO_INVOICE}
    FROM supplier_invoices i WHERE i.id = ? AND i.kind = 'invoice'`,
  // Not once the company stopped looking after it.
  'service-due': `SELECT a.ended_on IS NOT NULL OR s.state <> 'active' AS closed, ${NO_INVOICE}
    FROM maintained_appliances a JOIN worksites s ON s.id = a.worksite_id WHERE a.id = ?`,
  // A public works contract has letters of its own, which the office sends itself.
  'contract-term': `SELECT p.state <> 'active'
      OR NOT EXISTS (SELECT 1 FROM project_terms t WHERE t.project_id = p.id)
      OR EXISTS (SELECT 1 FROM public_contracts c WHERE c.project_id = p.id) AS closed, ${NO_INVOICE}
    FROM projects p WHERE p.id = ?`,
  'after-sales': `SELECT 0 AS closed, ${NO_INVOICE} FROM after_sales_files f WHERE f.id = ?`,
  'payment-reminder': `SELECT 0 AS closed,
      EXISTS (SELECT 1 FROM invoice_collections c
        WHERE c.invoice_id = i.id AND c.disputed_since IS NOT NULL) AS disputed,
      ${OPEN_INVOICE_CENTS} - ${HELD_INVOICE_CENTS} AS askableCents,
      (SELECT count(*) FROM invoice_payment_entries n WHERE n.invoice_id = i.id) AS entries
    FROM invoices i WHERE i.id = ? AND i.kind = 'invoice' AND i.state = 'issued'`,
  'quotation-question': WAITING_QUOTATION,
  quotation: WAITING_QUOTATION,
  // Only while it renews by itself and the customer can still object.
  'contract-renewal': `SELECT c.renewal_months IS NULL OR c.ended_on IS NOT NULL
      OR COALESCE(c.object_by, c.ends_on) < ?2 AS closed, ${NO_INVOICE}
    FROM maintenance_contracts c WHERE c.id = ?1`,
  // Not for an unknown kind of customer. A private person owes nothing before a first reminder and
  // its fourteen days, nor once all is paid (ADR 0177); the page works out the exact term.
  'late-claim': `SELECT CASE (SELECT c.customer_kind FROM invoice_collections c WHERE c.invoice_id = i.id)
        WHEN 'consumer' THEN ${OPEN_INVOICE_CENTS} - ${HELD_INVOICE_CENTS} <= 0
          OR NOT EXISTS (SELECT 1 FROM invoice_payment_entries n
            WHERE n.invoice_id = i.id AND n.kind = 'reminder' AND n.happened_on < date(?2, '-14 days'))
        WHEN 'business' THEN 0 WHEN 'authority' THEN 0 ELSE 1 END AS closed,
      EXISTS (SELECT 1 FROM invoice_collections c
        WHERE c.invoice_id = i.id AND c.disputed_since IS NOT NULL) AS disputed,
      0 AS askableCents, 0 AS entries
    FROM invoices i WHERE i.id = ?1 AND i.kind = 'invoice' AND i.state = 'issued'`,
};

/** The last address used for the same party or the same appliance. */
const LAST_USED: Partial<Readonly<Record<LetterKind, string>>> = {
  // By company number, or else by name.
  'purchase-order': `SELECT m.recipient FROM purchase_orders o
      JOIN purchase_orders p ON CASE WHEN o.supplier_number IS NULL
        THEN p.supplier_number IS NULL AND lower(trim(p.supplier_name)) = lower(trim(o.supplier_name))
        ELSE p.supplier_number = o.supplier_number END
      JOIN letter_mails m ON m.order_id = p.id AND m.state = 'sent'
    WHERE o.id = ? ORDER BY m.created_at DESC LIMIT 1`,
  'carrier-reservation': `SELECT m.recipient FROM delivery_damages d
      JOIN delivery_damages e ON lower(trim(e.carrier_name)) = lower(trim(d.carrier_name))
      JOIN letter_mails m ON m.delivery_id = e.delivery_id AND m.state = 'sent'
    WHERE d.delivery_id = ? ORDER BY m.created_at DESC LIMIT 1`,
  // Not the address its orders go to: another desk often answers for invoices.
  'invoice-contest': `SELECT m.recipient FROM supplier_invoices i
      JOIN supplier_invoices j ON j.company_number = i.company_number
      JOIN letter_mails m ON m.supplier_invoice_id = j.id AND m.state = 'sent'
    WHERE i.id = ? ORDER BY m.created_at DESC LIMIT 1`,
  // Not that of another appliance at the site: a building can have several customers.
  'service-due': `SELECT recipient FROM letter_mails WHERE appliance_id = ? AND state = 'sent'
    ORDER BY created_at DESC LIMIT 1`,
};

const QUOTATION_PROJECT = `SELECT q.project_id FROM quotations q
    JOIN quotation_revisions r ON r.quotation_id = q.id WHERE r.id = ?1`;
/** The project of an invoice, a quotation version, a site's notice or a contract's term; only those have one customer. */
const PROJECT: Partial<Readonly<Record<LetterKind, string>>> = {
  'payment-reminder': 'SELECT project_id FROM invoices WHERE id = ?1',
  'late-claim': 'SELECT project_id FROM invoices WHERE id = ?1',
  'quotation-question': QUOTATION_PROJECT,
  quotation: QUOTATION_PROJECT,
  'access-notice': `SELECT s.project_id FROM site_access_notices n
    JOIN worksites s ON s.id = n.worksite_id WHERE n.id = ?1`,
  'contract-term': 'SELECT id AS project_id FROM projects WHERE id = ?1',
};

interface Row {
  id: string;
  kind: LetterKind;
  worksite_id: string | null;
  file_id: string | null;
  invoice_id: string | null;
  revision_id: string | null;
  contract_id: string | null;
  notice_id: string | null;
  order_id: string | null;
  employer_id: string | null;
  delivery_id: string | null;
  supplier_invoice_id: string | null;
  appliance_id: string | null;
  project_id: string | null;
  also_invoices: string | null;
  recipient: string;
  copy_to: string | null;
  subject: string;
  body: string;
  written_on: string;
  provider: string;
  state: LetterState;
  failure: MailFailure | null;
  provider_message_id: string | null;
  created_at: string;
  updated_at: string;
}

const toMail = (row: Row): LetterMail => ({
  id: row.id,
  kind: row.kind,
  subjectId: row[COLUMN[row.kind]] ?? '',
  companyId: row.kind === 'snag-list' ? row.employer_id : null,
  alsoInvoiceIds: row.also_invoices === null ? [] : (JSON.parse(row.also_invoices) as string[]),
  recipient: row.recipient,
  copyTo: row.copy_to,
  subject: row.subject,
  text: row.body,
  writtenOn: row.written_on,
  provider: row.provider,
  state: row.state,
  failure: row.failure,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

/**
 * Letters e-mailed from Flie (ADR 0190). Each change is written with its audit event on the letter,
 * which holds its kind and state only: never the address or the text.
 */
export class D1LetterMailStore implements LetterMailStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(about: LetterSubject, on: LocalDate): Promise<LetterFacts | null> {
    const { kind, subjectId, companyId, alsoInvoiceIds } = about;
    if (alsoInvoiceIds.length > 0) return this.severalInvoices([subjectId, ...alsoInvoiceIds]);
    const dated = kind === 'contract-renewal' || kind === 'late-claim';
    const values = dated
      ? [subjectId, on]
      : companyId === null
        ? [subjectId]
        : [subjectId, companyId];
    const row = await this.db
      .prepare(FACTS[kind])
      .bind(...values)
      .first<{
        closed: number;
        disputed: number;
        askableCents: number;
        entries: number;
      }>();
    return row === null
      ? null
      : { ...row, closed: row.closed === 1, disputed: row.disputed === 1, sameCustomer: true };
  }

  /** A reminder about several invoices goes only when one about each of them could go. */
  private async severalInvoices(ids: readonly string[]): Promise<LetterFacts | null> {
    interface InvoiceFacts {
      readonly disputed: number;
      readonly askableCents: number;
      readonly entries: number;
    }
    interface Billed {
      readonly name: string;
      readonly address: string;
      readonly vatNumber: string | null;
    }
    const [billed, ...each] = await this.db.batch([
      this.db
        .prepare(
          `SELECT bill_to_name AS name, bill_to_address AS address, bill_to_vat_number AS vatNumber
           FROM invoices WHERE id IN (SELECT value FROM json_each(?))`,
        )
        .bind(JSON.stringify(ids)),
      ...ids.map((id) => this.db.prepare(FACTS['payment-reminder']).bind(id)),
    ]);
    const rows = each.flatMap(({ results }) => results as InvoiceFacts[]);
    if (rows.length !== ids.length) return null;
    return {
      closed: false,
      disputed: rows.some(({ disputed }) => disputed === 1),
      askableCents: Math.min(...rows.map(({ askableCents }) => askableCents)),
      entries: Math.max(...rows.map(({ entries }) => entries)),
      sameCustomer: new Set(((billed?.results ?? []) as Billed[]).map(customerKey)).size === 1,
    };
  }

  async suggested(about: LetterSubject, on: LocalDate): Promise<string | null> {
    const { kind, subjectId, companyId } = about;
    // The last address a list for the same company went to, whatever the site.
    if (kind === 'snag-list' || kind === 'company-snags') {
      const last = await this.db
        .prepare(
          `SELECT recipient FROM letter_mails WHERE employer_id = ? AND state = 'sent'
           ORDER BY created_at DESC LIMIT 1`,
        )
        .bind(companyId ?? subjectId)
        .first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    // A contract's customer is typed text, so only an earlier letter about it says the address.
    if (kind === 'contract-renewal') {
      const last = await this.db
        .prepare(
          `SELECT recipient FROM letter_mails WHERE contract_id = ? AND state = 'sent'
           ORDER BY created_at DESC LIMIT 1`,
        )
        .bind(subjectId)
        .first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    const lastUsed = LAST_USED[kind];
    if (lastUsed !== undefined) {
      const last = await this.db.prepare(lastUsed).bind(subjectId).first<{ recipient: string }>();
      return last?.recipient ?? null;
    }
    const project = PROJECT[kind];
    if (project === undefined) return null;
    // The last letter about the same project, or else its only customer with access today.
    const row = await this.db
      .prepare(
        `WITH project AS (${project})
         SELECT COALESCE(
           (SELECT m.recipient FROM letter_mails m
              LEFT JOIN invoices i ON i.id = m.invoice_id
              LEFT JOIN quotation_revisions v ON v.id = m.revision_id
              LEFT JOIN quotations q ON q.id = v.quotation_id
              LEFT JOIN site_access_notices n ON n.id = m.notice_id
              LEFT JOIN worksites s ON s.id = n.worksite_id
            WHERE m.state = 'sent'
              AND COALESCE(i.project_id, q.project_id, s.project_id, m.project_id) = (SELECT project_id FROM project)
            ORDER BY m.created_at DESC LIMIT 1),
           (SELECT CASE WHEN count(DISTINCT c.id) = 1 THEN min(c.email) END
            FROM customer_project_access a JOIN customers c ON c.id = a.customer_id
            WHERE a.project_id = (SELECT project_id FROM project) AND c.state = 'active'
              AND a.starts_on <= ?2 AND (a.ends_on IS NULL OR a.ends_on >= ?2))) AS address`,
      )
      .bind(subjectId, on)
      .first<{ address: string | null }>();
    return row?.address ?? null;
  }

  async list({ kind, subjectId, companyId }: LetterSubject): Promise<LetterMail[]> {
    const { results } = await this.db
      .prepare(
        `SELECT * FROM letter_mails WHERE (${COLUMN[kind]} = ?1 OR (also_invoices IS NOT NULL
             AND ?1 IN (SELECT value FROM json_each(also_invoices))))
           AND kind = ?2 AND (?3 IS NULL OR employer_id = ?3)
         ORDER BY created_at DESC, id LIMIT 100`,
      )
      .bind(subjectId, kind, companyId)
      .all<Row>();
    return results.map(toMail);
  }

  async get(id: string): Promise<StoredLetterMail | null> {
    const row = await this.db
      .prepare('SELECT * FROM letter_mails WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : { ...toMail(row), providerMessageId: row.provider_message_id };
  }

  async countSince(at: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM letter_mails WHERE created_at > ?')
      .bind(at)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  /** Written only when the statement before it changed a row, so a lost race leaves no event. */
  private audit(value: LetterMail, actorId: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, 'letter-mail.' || ?5, 'letter-mail', ?3, ?4, json_object('kind', ?6)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, value.id, value.updatedAt, value.state, value.kind);
  }

  async add(value: StoredLetterMail, actorId: string): Promise<boolean> {
    // Only the snag list of a site is about two records.
    const about = [COLUMN[value.kind], ...(value.companyId === null ? [] : ['employer_id'])];
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO letter_mails (id, kind, ${about.join(', ')}, also_invoices, recipient, copy_to, subject, body,
               written_on, provider, state, created_at, updated_at)
             VALUES (?, ?, ${about.map(() => '?').join(', ')}, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.kind,
            value.subjectId,
            ...(value.companyId === null ? [] : [value.companyId]),
            value.alsoInvoiceIds.length === 0 ? null : JSON.stringify(value.alsoInvoiceIds),
            value.recipient,
            value.copyTo,
            value.subject,
            value.text,
            value.writtenOn,
            value.provider,
            value.state,
            value.createdAt,
            value.updatedAt,
          ),
        this.audit(value, actorId),
      ]);
      return true;
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return false;
      throw error;
    }
  }

  async answer(value: StoredLetterMail, actorId: string): Promise<boolean> {
    const statements = [
      this.db
        .prepare(
          `UPDATE letter_mails SET state = ?, failure = ?, provider_message_id = ?, updated_at = ?
           WHERE id = ? AND state = 'unconfirmed'`,
        )
        .bind(value.state, value.failure, value.providerMessageId, value.updatedAt, value.id),
      this.audit(value, actorId),
    ];
    if (value.kind === 'payment-reminder' && value.state === 'sent')
      // Each acts only when the one before it did: the reminder is recorded once (BC66, ADR 0133).
      statements.push(
        this.db
          .prepare(
            `INSERT INTO invoice_payment_entries
               (id, invoice_id, kind, happened_on, amount_cents, channel, recorded_at)
             SELECT ?1, ?2, 'reminder', ?3, NULL, 'electronic', ?4
             WHERE changes() = 1 AND NOT EXISTS (SELECT 1 FROM invoice_payment_entries WHERE id = ?1)`,
          )
          .bind(value.id, value.subjectId, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'invoice.payment-entry-added', 'invoice', ?3, ?4,
               json_object('kind', 'reminder') WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    if (value.alsoInvoiceIds.length > 0 && value.state === 'sent') {
      // The same for each other invoice the reminder names, with an id of its own.
      const others = JSON.stringify(
        value.alsoInvoiceIds.map((invoice) => ({
          invoice,
          entry: this.newId(),
          event: this.newId(),
        })),
      );
      statements.push(
        this.db
          .prepare(
            `INSERT INTO invoice_payment_entries
               (id, invoice_id, kind, happened_on, amount_cents, channel, recorded_at)
             SELECT value ->> 'entry', value ->> 'invoice', 'reminder', ?2, NULL, 'electronic', ?3
             FROM json_each(?1) WHERE changes() = 1`,
          )
          .bind(others, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT value ->> 'event', ?2, 'invoice.payment-entry-added', 'invoice', value ->> 'invoice', ?3,
               json_object('kind', 'reminder') FROM json_each(?1) WHERE changes() = ?4`,
          )
          .bind(others, actorId, value.updatedAt, value.alsoInvoiceIds.length),
      );
    }
    if (value.kind === 'contract-renewal' && value.state === 'sent')
      // The day the customer was reminded (BC76, ADR 0132); an earlier day stays, it counts first.
      statements.push(
        this.db
          .prepare(
            `UPDATE maintenance_contracts SET reminded_on = ?2, version = version + 1, updated_at = ?3
             WHERE changes() = 1 AND id = ?1 AND reminded_on IS NULL AND renewal_months IS NOT NULL`,
          )
          .bind(value.subjectId, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'maintenance-contract.updated', 'maintenance-contract', ?3, ?4, '{}'
             WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    if (value.kind === 'carrier-reservation' && value.state === 'sent')
      // The day the letter went out (BC116, ADR 0225); an earlier day stays, it counts first.
      statements.push(
        this.db
          .prepare(
            `UPDATE delivery_damages SET sent_on = ?2, version = version + 1, updated_at = ?3
             WHERE changes() = 1 AND delivery_id = ?1 AND sent_on IS NULL`,
          )
          .bind(value.subjectId, value.writtenOn, value.updatedAt),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'purchase-delivery.damage-changed', 'purchase-delivery', ?3, ?4, '{}'
             WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    if (value.kind === 'invoice-contest' && value.state === 'sent')
      // A draft becomes the answer, with the words that went out (BC124, ADR 0226). An answer already
      // sent stays; a text longer than an answer holds stays with the letter only.
      statements.push(
        this.db
          .prepare(
            `UPDATE supplier_invoice_answers SET answered_on = ?2, contested_at = ?3,
               letter = CASE WHEN length(?4) <= 6000 THEN ?4 ELSE letter END,
               version = version + 1, updated_at = ?3
             WHERE changes() = 1 AND invoice_id = ?1 AND answer = 'contested' AND answered_on IS NULL`,
          )
          .bind(value.subjectId, value.writtenOn, value.updatedAt, value.text),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?1, ?2, 'supplier-invoice.answered', 'supplier-invoice', ?3, ?4,
               json_object('answer', 'contested') WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, value.subjectId, value.updatedAt),
      );
    const [result] = await this.db.batch(statements);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?1, ?2, 'letter-mail.removed', 'letter-mail', id, ?4, json_object('kind', kind)
           FROM letter_mails WHERE id = ?3`,
        )
        .bind(this.newId(), actorId, id, at),
      this.db.prepare('DELETE FROM letter_mails WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
