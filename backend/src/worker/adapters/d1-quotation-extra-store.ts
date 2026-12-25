import type { LocalDate } from '../../domain/dates';
import type { RevisionState } from '../../domain/quotations';
import {
  SHOWN_EXTRAS,
  type ExtraAnswer,
  type ExtraAnswerKind,
  type ExtraCustomer,
  type ExtraMark,
  type ExtraMeasure,
  type MeasureExtra,
  type QuotationExtraStore,
  type ShownRevision,
} from '../../application/quotation-extras';
import { toLine, type LineRow } from './d1-quotation-store';

interface ShownRow {
  id: string;
  number: number;
  title: string;
  state: RevisionState;
  version: number;
  sent_at: string;
  answer: ExtraAnswerKind | null;
  answered_on: LocalDate | null;
}

/** The versions ?1 (a customer) is shown on project ?2: sent, or answered by them. */
const SHOWN = `FROM quotation_extras e
  JOIN quotations q ON q.id = e.quotation_id
  JOIN quotation_revisions r ON r.quotation_id = q.id
  LEFT JOIN quotation_answers a ON a.revision_id = r.id AND a.customer_id = ?1
  WHERE e.customer_id = ?1 AND q.project_id = ?2
    AND (r.state = 'in-review' OR a.revision_id IS NOT NULL)
  ORDER BY r.sent_at DESC, r.id LIMIT ${String(SHOWN_EXTRAS)}`;

/**
 * Extras and the customer's answers (BC10, BC18, ADR 0163). Each change is written with an audit
 * event that holds the version, and never an amount, a text or a name.
 */
export class D1QuotationExtraStore implements QuotationExtraStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** Written only when the statement before it changed a row; a customer is named by id. */
  private audit(
    type: 'quotation' | 'quotation-revision',
    action: string,
    id: string,
    metadata: object,
    actorId: string | null,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, `${type}.${action}`, type, id, at, JSON.stringify(metadata));
  }

  async get(quotationId: string): Promise<ExtraMark | null> {
    return this.db
      .prepare(
        `SELECT customer_id AS customerId, measure_line_id AS measureLineId, version
         FROM quotation_extras WHERE quotation_id = ?`,
      )
      .bind(quotationId)
      .first<ExtraMark>();
  }

  async customers(projectId: string, today: LocalDate): Promise<ExtraCustomer[]> {
    const rows = await this.db
      .prepare(
        `SELECT DISTINCT c.id, c.display_name AS displayName
         FROM customers c JOIN customer_project_access a ON a.customer_id = c.id
           JOIN projects p ON p.id = a.project_id
         WHERE a.project_id = ?1 AND c.state = 'active' AND p.state = 'active'
           AND a.starts_on <= ?2 AND (a.ends_on IS NULL OR a.ends_on >= ?2)
         ORDER BY c.display_name, c.id LIMIT 200`,
      )
      .bind(projectId, today)
      .all<ExtraCustomer>();
    return rows.results;
  }

  async answers(quotationId: string): Promise<ExtraAnswer[]> {
    const rows = await this.db
      .prepare(
        `SELECT a.revision_id AS revisionId, a.answer, a.way, c.display_name AS customerName,
           a.answered_on AS answeredOn, a.reference
         FROM quotation_answers a JOIN quotation_revisions r ON r.id = a.revision_id
           LEFT JOIN customers c ON c.id = a.customer_id
         WHERE r.quotation_id = ? ORDER BY r.number`,
      )
      .bind(quotationId)
      .all<ExtraAnswer>();
    return rows.results;
  }

  async measure(lineId: string): Promise<(ExtraMeasure & { projectId: string }) | null> {
    return this.db
      .prepare(
        `SELECT l.id AS lineId, l.description, q.id AS quotationId, r.title,
           q.project_id AS projectId
         FROM quotation_lines l JOIN quotation_revisions r ON r.id = l.revision_id
           JOIN quotations q ON q.id = r.quotation_id
         WHERE l.id = ? AND l.prevention = 1 AND r.safety_plan = 1 AND r.state = 'accepted'`,
      )
      .bind(lineId)
      .first<ExtraMeasure & { projectId: string }>();
  }

  async ordered(quotationId: string): Promise<MeasureExtra[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.measure_line_id AS lineId, e.quotation_id AS quotationId, n.title, n.state,
           (SELECT coalesce(sum(x.net_cents), 0) FROM quotation_lines x
            WHERE x.revision_id = n.id) AS netCents
         FROM quotation_revisions r JOIN quotation_lines l ON l.revision_id = r.id
           JOIN quotation_extras e ON e.measure_line_id = l.id
           JOIN quotation_revisions n ON n.quotation_id = e.quotation_id
             AND n.number = (SELECT max(m.number) FROM quotation_revisions m
               WHERE m.quotation_id = e.quotation_id)
         WHERE r.quotation_id = ? ORDER BY n.created_at, n.id`,
      )
      .bind(quotationId)
      .all<MeasureExtra>();
    return rows.results;
  }

  async save(quotationId: string, mark: ExtraMark, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO quotation_extras (quotation_id, customer_id, version, created_at, updated_at,
             measure_line_id)
           SELECT ?1, ?2, ?3, ?4, ?4, ?5
           WHERE ?3 = 1 OR EXISTS (SELECT 1 FROM quotation_extras WHERE quotation_id = ?1)
           ON CONFLICT (quotation_id) DO UPDATE SET customer_id = excluded.customer_id,
             version = excluded.version, updated_at = excluded.updated_at,
             measure_line_id = excluded.measure_line_id
           WHERE quotation_extras.version = excluded.version - 1`,
        )
        .bind(quotationId, mark.customerId, mark.version, at, mark.measureLineId),
      this.audit(
        'quotation',
        'extra-saved',
        quotationId,
        { version: mark.version, customerId: mark.customerId, measureLineId: mark.measureLineId },
        actorId,
        at,
      ),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async unmark(
    quotationId: string,
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `DELETE FROM quotation_extras WHERE quotation_id = ?1 AND version = ?2
             AND NOT EXISTS (SELECT 1 FROM quotation_answers a
               JOIN quotation_revisions r ON r.id = a.revision_id WHERE r.quotation_id = ?1)`,
        )
        .bind(quotationId, version),
      this.audit('quotation', 'extra-removed', quotationId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async approveOnPaper(
    revision: { readonly id: string; readonly version: number },
    approval: { readonly answeredOn: LocalDate; readonly reference: string | null },
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [, stored] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE quotation_revisions SET state = 'accepted', decided_by = ?1, decided_at = ?2,
             version = version + 1, updated_at = ?2
           WHERE id = ?3 AND version = ?4 AND state = 'in-review'`,
        )
        .bind(actorId, at, revision.id, revision.version),
      // Only an accepted version of an extra: one refused or changed meanwhile stores nothing.
      this.db
        .prepare(
          `INSERT INTO quotation_answers (revision_id, answer, way, answered_on, reference,
             recorded_by, created_at)
           SELECT r.id, 'approved', 'paper', ?1, ?2, ?3, ?4
           FROM quotation_revisions r JOIN quotation_extras e ON e.quotation_id = r.quotation_id
           WHERE r.id = ?5 AND r.state = 'accepted'
           ON CONFLICT (revision_id) DO UPDATE SET answered_on = excluded.answered_on,
             reference = excluded.reference, recorded_by = excluded.recorded_by,
             created_at = excluded.created_at
           WHERE quotation_answers.way = 'paper'`,
        )
        .bind(approval.answeredOn, approval.reference, actorId, at, revision.id),
      this.audit('quotation-revision', 'approved-on-paper', revision.id, {}, actorId, at),
    ]);
    return (stored?.meta.changes ?? 0) >= 1;
  }

  async shown(customerId: string, projectId: string): Promise<ShownRevision[]> {
    const [revisions, lines] = await this.db.batch([
      this.db
        .prepare(
          `SELECT r.id, r.number, r.title, r.state, r.version, r.sent_at, a.answer, a.answered_on
           ${SHOWN}`,
        )
        .bind(customerId, projectId),
      this.db
        .prepare(
          `SELECT l.* FROM quotation_lines l WHERE l.revision_id IN (SELECT r.id ${SHOWN})
           ORDER BY l.revision_id, l.position`,
        )
        .bind(customerId, projectId),
    ]);
    const all = (lines?.results ?? []) as LineRow[];
    return ((revisions?.results ?? []) as ShownRow[]).map((r) => ({
      id: r.id,
      number: r.number,
      title: r.title,
      state: r.state,
      version: r.version,
      sentAt: r.sent_at,
      lines: all.filter((line) => line.revision_id === r.id).map(toLine),
      answer:
        r.answer === null || r.answered_on === null
          ? null
          : { answer: r.answer, answeredOn: r.answered_on },
    }));
  }

  async answer(
    customerId: string,
    revision: { readonly id: string; readonly version: number },
    value: {
      readonly answer: ExtraAnswerKind;
      readonly answeredOn: LocalDate;
      readonly digest: string;
    },
    at: string,
  ): Promise<boolean> {
    const [moved] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE quotation_revisions SET state = ?1, decided_by = NULL, decided_at = ?2,
             version = version + 1, updated_at = ?2
           WHERE id = ?3 AND version = ?4 AND state = 'in-review'
             AND EXISTS (SELECT 1 FROM quotation_extras e
               WHERE e.quotation_id = quotation_revisions.quotation_id AND e.customer_id = ?5)`,
        )
        .bind(
          value.answer === 'approved' ? 'accepted' : 'rejected',
          at,
          revision.id,
          revision.version,
          customerId,
        ),
      this.db
        .prepare(
          `INSERT INTO quotation_answers (revision_id, answer, way, customer_id, answered_on,
             shown_digest, created_at)
           SELECT ?, ?, 'account', ?, ?, ?, ? WHERE changes() = 1`,
        )
        .bind(revision.id, value.answer, customerId, value.answeredOn, value.digest, at),
      this.audit(
        'quotation-revision',
        `${value.answer}-by-customer`,
        revision.id,
        { version: revision.version, customerId },
        null,
        at,
      ),
    ]);
    return (moved?.meta.changes ?? 0) >= 1;
  }
}
