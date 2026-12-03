import type { CustomerAccessPort } from '../../application/customer-ports';

/**
 * Whether a customer may see a project today (BC18, ADR 0029): the customer is active, an access
 * row covers the date, and the project is not archived. One indexed query; customer endpoints
 * answer "not found" when this is false.
 */
export class D1CustomerAccess implements CustomerAccessPort {
  constructor(private readonly db: D1Database) {}

  async canSeeProject(customerId: string, projectId: string, today: string): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT 1 AS ok FROM customer_project_access a
         JOIN customers c ON c.id = a.customer_id
         JOIN projects p ON p.id = a.project_id
         WHERE a.customer_id = ?1 AND a.project_id = ?2
           AND c.state = 'active' AND p.state = 'active'
           AND a.starts_on <= ?3 AND (a.ends_on IS NULL OR a.ends_on >= ?3)
         LIMIT 1`,
      )
      .bind(customerId, projectId, today)
      .first<{ ok: number }>();
    return row !== null;
  }
}
