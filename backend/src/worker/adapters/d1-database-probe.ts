import type { DatabaseProbe } from '../../application/ports';

/**
 * Reads the single company_settings table so a missing migration reports the
 * database as unavailable. Reads at most one row.
 */
export class D1DatabaseProbe implements DatabaseProbe {
  constructor(private readonly db: D1Database) {}

  async ping(): Promise<void> {
    await this.db.prepare('SELECT id FROM company_settings LIMIT 1').all();
  }
}
