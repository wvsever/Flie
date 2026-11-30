import type { DeclarationStore } from '../../application/declarations';
import type { DeclarationSource } from '../../application/official-attendance-ports';
import type { LocalDate } from '../../domain/dates';
import { declarationOn, type SiteDeclaration } from '../../domain/declarations';
import type { OfficialActivity } from '../../domain/official-attendance';

interface Row {
  id: string;
  worksite_id: string;
  starts_on: string;
  ends_on: string | null;
  activity: OfficialActivity;
  declaration_reference: string;
  amount_excl_vat_cents: number;
  subcontracting_levels: number | null;
  version: number;
}

const toDeclaration = (r: Row): SiteDeclaration => ({
  id: r.id,
  worksiteId: r.worksite_id,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  activity: r.activity,
  declarationReference: r.declaration_reference,
  amountExclVatCents: r.amount_excl_vat_cents,
  subcontractingLevels: r.subcontracting_levels,
  version: r.version,
});

/** Declarations of works in D1; also the source the official attendance resolver reads. */
export class D1DeclarationStore implements DeclarationStore, DeclarationSource {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async listForSite(worksiteId: string): Promise<SiteDeclaration[]> {
    const rows = await this.db
      .prepare('SELECT * FROM site_declarations WHERE worksite_id = ? ORDER BY starts_on LIMIT 200')
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toDeclaration);
  }

  /** Every declaration in force on a day, at any site. */
  async listOn(date: LocalDate): Promise<SiteDeclaration[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM site_declarations WHERE starts_on <= ?1 AND (ends_on IS NULL OR ends_on >= ?1) LIMIT 500',
      )
      .bind(date)
      .all<Row>();
    return rows.results.map(toDeclaration);
  }

  async get(id: string): Promise<SiteDeclaration | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_declarations WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toDeclaration(row);
  }

  async create(d: SiteDeclaration, actorId: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO site_declarations (id, worksite_id, starts_on, ends_on, activity, declaration_reference,
             amount_excl_vat_cents, subcontracting_levels, version, created_by, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`,
        )
        .bind(
          d.id,
          d.worksiteId,
          d.startsOn,
          d.endsOn,
          d.activity,
          d.declarationReference,
          d.amountExclVatCents,
          d.subcontractingLevels,
          actorId,
          now,
          now,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           VALUES (?, ?, 'declaration.created', 'declaration', ?, ?, json_object('worksiteId', ?))`,
        )
        .bind(this.newId(), actorId, d.id, now, d.worksiteId),
    ]);
  }

  async remove(id: string, version: number, actorId: string, now: string): Promise<boolean> {
    const [deleted] = await this.db.batch([
      this.db
        .prepare('DELETE FROM site_declarations WHERE id = ? AND version = ?')
        .bind(id, version),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'declaration.removed', 'declaration', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, id, now),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async forSite(
    worksiteId: string,
    date: LocalDate,
  ): Promise<Awaited<ReturnType<DeclarationSource['forSite']>>> {
    const declaration = declarationOn(await this.listForSite(worksiteId), date);
    return declaration === null
      ? null
      : {
          activity: declaration.activity,
          declarationReference: declaration.declarationReference,
          amountExclVatEur: declaration.amountExclVatCents / 100,
          subcontractingLevels: declaration.subcontractingLevels,
        };
  }
}
