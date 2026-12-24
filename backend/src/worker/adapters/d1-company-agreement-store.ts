import {
  MAX_COMPANY_AGREEMENTS,
  type CompanyAgreementStore,
} from '../../application/company-agreements';
import type { CompanyAgreement } from '../../domain/company-agreements';

interface Row {
  id: string;
  title: string;
  number: string | null;
  concluded_on: string;
  starts_on: string;
  ends_on: string | null;
  notice_on: string | null;
  decree_signed_on: string | null;
  decree_published_on: string | null;
}

const toAgreement = (r: Row): CompanyAgreement => ({
  id: r.id,
  title: r.title,
  number: r.number,
  concludedOn: r.concluded_on,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  noticeOn: r.notice_on,
  decreeSignedOn: r.decree_signed_on,
  decreePublishedOn: r.decree_published_on,
});

/**
 * The agreements a company adds (BC30, ADR 0074). Each change is written with its audit event,
 * which names the registration number and the start day, never the title the office typed.
 */
export class D1CompanyAgreementStore implements CompanyAgreementStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<CompanyAgreement[]> {
    const rows = await this.db
      .prepare('SELECT * FROM company_agreements ORDER BY starts_on DESC, id LIMIT ?')
      .bind(MAX_COMPANY_AGREEMENTS)
      .all<Row>();
    return rows.results.map(toAgreement);
  }

  async get(id: string): Promise<CompanyAgreement | null> {
    const row = await this.db
      .prepare('SELECT * FROM company_agreements WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toAgreement(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'company-agreement', id, ?5,
           json_object('number', number, 'startsOn', starts_on)
         FROM company_agreements WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: CompanyAgreement,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'number-taken' | 'full'> {
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO company_agreements (id, title, number, concluded_on, starts_on, ends_on, notice_on, decree_signed_on, decree_published_on, created_at)
             SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
             WHERE (SELECT COUNT(*) FROM company_agreements) < ?`,
          )
          .bind(
            value.id,
            value.title,
            value.number,
            value.concludedOn,
            value.startsOn,
            value.endsOn,
            value.noticeOn,
            value.decreeSignedOn,
            value.decreePublishedOn,
            at,
            MAX_COMPANY_AGREEMENTS,
          ),
        this.audit('company.agreement-added', value.id, actorId, at),
      ]);
      return inserted?.meta.changes === 1 ? 'added' : 'full';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return error.message.includes('company_agreements.number') ? 'number-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('company.agreement-removed', id, actorId, at),
      this.db.prepare('DELETE FROM company_agreements WHERE id = ?').bind(id),
    ]);
    return result?.meta.changes === 1;
  }
}
