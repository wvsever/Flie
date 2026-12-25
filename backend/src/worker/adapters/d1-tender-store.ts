import type { ListedTender, TenderStore } from '../../application/tenders';
import type { Tender, TenderAnswer, TenderProcedure } from '../../domain/tenders';

export interface TenderRow {
  quotation_id: string;
  authority: string;
  reference: string | null;
  procedure: TenderProcedure;
  special_sectors: TenderAnswer;
  closes_on: string | null;
  estimate_cents: number | null;
  binding_days: number;
  price_check: TenderAnswer;
  price_question_on: string | null;
  price_answer_days: number;
  price_answered_on: string | null;
  refused_on: string | null;
  award_cents: number | null;
  reasons_asked_on: string | null;
  reasons_sent_on: string | null;
  version: number;
}

export const toTender = (r: TenderRow): Tender => ({
  quotationId: r.quotation_id,
  authority: r.authority,
  reference: r.reference,
  procedure: r.procedure,
  specialSectors: r.special_sectors,
  closesOn: r.closes_on,
  estimateCents: r.estimate_cents,
  bindingDays: r.binding_days,
  priceCheck: r.price_check,
  priceQuestionOn: r.price_question_on,
  priceAnswerDays: r.price_answer_days,
  priceAnsweredOn: r.price_answered_on,
  refusedOn: r.refused_on,
  awardCents: r.award_cents,
  reasonsAskedOn: r.reasons_asked_on,
  reasonsSentOn: r.reasons_sent_on,
  version: r.version,
});

const COLUMNS: Readonly<
  Record<Exclude<keyof TenderRow, 'quotation_id'>, (tender: Tender) => string | number | null>
> = {
  authority: (t) => t.authority,
  reference: (t) => t.reference,
  procedure: (t) => t.procedure,
  special_sectors: (t) => t.specialSectors,
  closes_on: (t) => t.closesOn,
  estimate_cents: (t) => t.estimateCents,
  binding_days: (t) => t.bindingDays,
  price_check: (t) => t.priceCheck,
  price_question_on: (t) => t.priceQuestionOn,
  price_answer_days: (t) => t.priceAnswerDays,
  price_answered_on: (t) => t.priceAnsweredOn,
  refused_on: (t) => t.refusedOn,
  award_cents: (t) => t.awardCents,
  reasons_asked_on: (t) => t.reasonsAskedOn,
  reasons_sent_on: (t) => t.reasonsSentOn,
  version: (t) => t.version,
};
const NAMES = Object.keys(COLUMNS);

/**
 * Public tenders per quotation (BC58, ADR 0126). Each change is written with its audit event on the
 * quotation, which holds the version only: never the authority, a day or an amount.
 */
export class D1TenderStore implements TenderStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<ListedTender[]> {
    const rows = await this.db
      .prepare(
        `SELECT t.*, q.project_id FROM quotation_tenders t JOIN quotations q ON q.id = t.quotation_id
         ORDER BY t.closes_on DESC, t.quotation_id LIMIT 500`,
      )
      .all<TenderRow & { project_id: string }>();
    return rows.results.map((row) => ({ ...toTender(row), projectId: row.project_id }));
  }

  async get(quotationId: string): Promise<Tender | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotation_tenders WHERE quotation_id = ?')
      .bind(quotationId)
      .first<TenderRow>();
    return row === null ? null : toTender(row);
  }

  /** Runs the change with an audit event that is written only when it changed a row. */
  private async write(
    statement: D1PreparedStatement,
    action: string,
    quotationId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      statement,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'quotation', ?, ?, ? WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, action, quotationId, at, JSON.stringify(metadata)),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  save(value: Tender, actorId: string, at: string): Promise<boolean> {
    const values = Object.values(COLUMNS).map((read) => read(value));
    const statement =
      value.version === 1
        ? this.db
            .prepare(
              `INSERT INTO quotation_tenders (quotation_id, ${NAMES.join(', ')}, updated_at)
               VALUES (?, ${NAMES.map(() => '?').join(', ')}, ?)
               ON CONFLICT (quotation_id) DO NOTHING`,
            )
            .bind(value.quotationId, ...values, at)
        : this.db
            .prepare(
              `UPDATE quotation_tenders SET ${NAMES.map((name) => `${name} = ?`).join(', ')},
                 updated_at = ?
               WHERE quotation_id = ? AND version = ?`,
            )
            .bind(...values, at, value.quotationId, value.version - 1);
    return this.write(
      statement,
      'quotation.tender-saved',
      value.quotationId,
      { version: value.version },
      actorId,
      at,
    );
  }

  remove(quotationId: string, actorId: string, at: string): Promise<boolean> {
    return this.write(
      this.db.prepare('DELETE FROM quotation_tenders WHERE quotation_id = ?').bind(quotationId),
      'quotation.tender-removed',
      quotationId,
      {},
      actorId,
      at,
    );
  }
}
