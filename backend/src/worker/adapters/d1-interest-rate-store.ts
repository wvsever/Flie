import type { InterestRate, InterestRateStore } from '../../application/interest-rates';

/** Official rates a company typed (ADR 0177); the audit holds the period and the rate. */
export class D1InterestRateStore implements InterestRateStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<InterestRate[]> {
    const rows = await this.db
      .prepare(
        `SELECT kind, starts_on AS startsOn, rate_bp AS rateBp FROM interest_rates
         ORDER BY kind, starts_on`,
      )
      .all<InterestRate>();
    return rows.results;
  }

  /** Written only when the statement before it in the batch changed something. */
  private audit(
    { kind, startsOn }: Omit<InterestRate, 'rateBp'>,
    rateBp: number | null,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'interest-rate', ?4, ?5, ?6 WHERE changes() > 0`,
      )
      .bind(
        this.newId(),
        actorId,
        rateBp === null ? 'interest-rate.removed' : 'interest-rate.saved',
        `${kind}:${startsOn}`,
        at,
        JSON.stringify({ rateBp }),
      );
  }

  async save(rate: InterestRate, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO interest_rates (kind, starts_on, rate_bp, updated_at) VALUES (?1, ?2, ?3, ?4)
           ON CONFLICT (kind, starts_on) DO UPDATE SET rate_bp = ?3, updated_at = ?4
           WHERE rate_bp <> ?3`,
        )
        .bind(rate.kind, rate.startsOn, rate.rateBp, at),
      this.audit(rate, rate.rateBp, actorId, at),
    ]);
  }

  async remove(rate: Omit<InterestRate, 'rateBp'>, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('DELETE FROM interest_rates WHERE kind = ? AND starts_on = ?')
        .bind(rate.kind, rate.startsOn),
      this.audit(rate, null, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
