import type { SiteZone, ZoneException, ZoneStore } from '../../application/low-emission-zones';
import type { LocalDate } from '../../domain/dates';
import type { LowEmissionZone, ZoneCriterion, ZoneRule } from '../../domain/low-emission-zones';

interface ZoneRow {
  id: string;
  name: string;
  state: 'active' | 'archived';
  version: number;
}

interface RuleRow {
  id: string;
  zone_id: string;
  effective_from: string;
  source_title: string;
  source_url: string;
  source_checked_on: string;
  criteria: string;
  recorded_by: string;
  recorded_at: string;
}

interface ExceptionRow {
  id: string;
  vehicle_id: string;
  worksite_id: string;
  day: string;
  rule_id: string;
  reason: string;
  recorded_by: string;
  recorded_at: string;
}

const toZone = (r: ZoneRow): LowEmissionZone => ({
  id: r.id,
  name: r.name,
  state: r.state,
  version: r.version,
});

const toRule = (r: RuleRow): ZoneRule => ({
  id: r.id,
  zoneId: r.zone_id,
  effectiveFrom: r.effective_from,
  sourceTitle: r.source_title,
  sourceUrl: r.source_url,
  sourceCheckedOn: r.source_checked_on,
  // Written only by addRule from criteria the server checked.
  criteria: JSON.parse(r.criteria) as ZoneCriterion[],
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
});

const toException = (r: ExceptionRow): ZoneException => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  worksiteId: r.worksite_id,
  date: r.day,
  ruleId: r.rule_id,
  reason: r.reason,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
});

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

/** Low-emission zones in D1 (BC21, ADR 0035); every change audited by identifiers only. */
export class D1LowEmissionStore implements ZoneStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    type: 'low-emission-zone' | 'low-emission-exception' | 'worksite',
    id: string,
    at: string,
    metadata: Readonly<Record<string, string | number | null>> = {},
    onlyIfChanged = false,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, ? ${onlyIfChanged ? 'WHERE changes() = 1' : ''}`,
      )
      .bind(this.newId(), actorId, action, type, id, at, JSON.stringify(metadata));
  }

  async listZones(): Promise<LowEmissionZone[]> {
    const rows = await this.db
      .prepare(
        'SELECT id, name, state, version FROM low_emission_zones ORDER BY state, name LIMIT 200',
      )
      .all<ZoneRow>();
    return rows.results.map(toZone);
  }

  async getZone(id: string): Promise<LowEmissionZone | null> {
    const row = await this.db
      .prepare('SELECT id, name, state, version FROM low_emission_zones WHERE id = ?')
      .bind(id)
      .first<ZoneRow>();
    return row === null ? null : toZone(row);
  }

  async createZone(zone: LowEmissionZone, actorId: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO low_emission_zones (id, name, state, version, created_at, updated_at)
           VALUES (?, ?, 'active', 1, ?, ?)`,
        )
        .bind(zone.id, zone.name, now, now),
      this.audit(actorId, 'low-emission-zone.created', 'low-emission-zone', zone.id, now),
    ]);
  }

  async updateZone(
    id: string,
    patch: { readonly name?: string; readonly state?: LowEmissionZone['state'] },
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    const sets: string[] = [];
    const values: string[] = [];
    if (patch.name !== undefined) {
      sets.push('name = ?');
      values.push(patch.name);
    }
    if (patch.state !== undefined) {
      sets.push('state = ?');
      values.push(patch.state);
    }
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE low_emission_zones SET ${[...sets, 'version = version + 1', 'updated_at = ?'].join(', ')}
           WHERE id = ? AND version = ?`,
        )
        .bind(...values, now, id, version),
      this.audit(
        actorId,
        patch.state === 'archived'
          ? 'low-emission-zone.archived'
          : patch.state === 'active'
            ? 'low-emission-zone.restored'
            : 'low-emission-zone.updated',
        'low-emission-zone',
        id,
        now,
        {},
        true,
      ),
    ]);
    return changes(result) === 1;
  }

  async listRules(zoneId?: string): Promise<ZoneRule[]> {
    const rows =
      zoneId === undefined
        ? await this.db
            .prepare(
              'SELECT * FROM low_emission_zone_rules ORDER BY zone_id, effective_from, recorded_at LIMIT 2000',
            )
            .all<RuleRow>()
        : await this.db
            .prepare(
              'SELECT * FROM low_emission_zone_rules WHERE zone_id = ? ORDER BY effective_from, recorded_at',
            )
            .bind(zoneId)
            .all<RuleRow>();
    return rows.results.map(toRule);
  }

  async getRule(id: string): Promise<ZoneRule | null> {
    const row = await this.db
      .prepare('SELECT * FROM low_emission_zone_rules WHERE id = ?')
      .bind(id)
      .first<RuleRow>();
    return row === null ? null : toRule(row);
  }

  async addRule(rule: ZoneRule): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO low_emission_zone_rules (id, zone_id, effective_from, source_title, source_url,
             source_checked_on, criteria, recorded_by, recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          rule.id,
          rule.zoneId,
          rule.effectiveFrom,
          rule.sourceTitle,
          rule.sourceUrl,
          rule.sourceCheckedOn,
          JSON.stringify(rule.criteria),
          rule.recordedBy,
          rule.recordedAt,
        ),
      this.audit(
        rule.recordedBy,
        'low-emission-zone.rule-added',
        'low-emission-zone',
        rule.zoneId,
        rule.recordedAt,
        { ruleId: rule.id, effectiveFrom: rule.effectiveFrom },
      ),
    ]);
  }

  async siteZones(): Promise<SiteZone[]> {
    const rows = await this.db
      .prepare(
        `SELECT worksite_id AS worksiteId, zone_id AS zoneId FROM low_emission_zone_sites
         ORDER BY worksite_id LIMIT 2000`,
      )
      .all<SiteZone>();
    return rows.results;
  }

  async siteZone(worksiteId: string): Promise<string | null | undefined> {
    const row = await this.db
      .prepare(
        `SELECT z.zone_id AS zoneId FROM worksites s
         LEFT JOIN low_emission_zone_sites z ON z.worksite_id = s.id WHERE s.id = ?`,
      )
      .bind(worksiteId)
      .first<{ zoneId: string | null }>();
    return row === null ? undefined : row.zoneId;
  }

  async activeSitesIn(zoneId: string): Promise<number> {
    const row = await this.db
      .prepare(
        `SELECT count(*) AS n FROM low_emission_zone_sites z JOIN worksites s ON s.id = z.worksite_id
         WHERE z.zone_id = ? AND s.state = 'active'`,
      )
      .bind(zoneId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async setSiteZone(
    worksiteId: string,
    zoneId: string | null,
    actorId: string,
    now: string,
  ): Promise<void> {
    await this.db.batch([
      // Only a change is written and audited; the site itself is not touched.
      zoneId === null
        ? this.db
            .prepare('DELETE FROM low_emission_zone_sites WHERE worksite_id = ?')
            .bind(worksiteId)
        : this.db
            .prepare(
              `INSERT INTO low_emission_zone_sites (worksite_id, zone_id, updated_at) VALUES (?1, ?2, ?3)
               ON CONFLICT (worksite_id) DO UPDATE SET zone_id = excluded.zone_id, updated_at = excluded.updated_at
               WHERE low_emission_zone_sites.zone_id IS NOT excluded.zone_id`,
            )
            .bind(worksiteId, zoneId, now),
      this.audit(
        actorId,
        'worksite.low-emission-zone-set',
        'worksite',
        worksiteId,
        now,
        { zoneId },
        true,
      ),
    ]);
  }

  async vehicleExists(vehicleId: string): Promise<boolean> {
    const row = await this.db
      .prepare('SELECT 1 AS found FROM vehicles WHERE id = ?')
      .bind(vehicleId)
      .first<{ found: number }>();
    return row !== null;
  }

  async listExceptions(from: LocalDate, to: LocalDate, limit: number): Promise<ZoneException[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM low_emission_exceptions WHERE day BETWEEN ? AND ? ORDER BY day, recorded_at LIMIT ?',
      )
      .bind(from, to, limit)
      .all<ExceptionRow>();
    return rows.results.map(toException);
  }

  async getException(id: string): Promise<ZoneException | null> {
    const row = await this.db
      .prepare('SELECT * FROM low_emission_exceptions WHERE id = ?')
      .bind(id)
      .first<ExceptionRow>();
    return row === null ? null : toException(row);
  }

  async addException(exception: ZoneException): Promise<'added' | 'duplicate-id'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO low_emission_exceptions (id, vehicle_id, worksite_id, day, rule_id, reason,
             recorded_by, recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          exception.id,
          exception.vehicleId,
          exception.worksiteId,
          exception.date,
          exception.ruleId,
          exception.reason,
          exception.recordedBy,
          exception.recordedAt,
        ),
      // The reason stays in its row; the audit trail names the records only.
      this.audit(
        exception.recordedBy,
        'low-emission-exception.recorded',
        'low-emission-exception',
        exception.id,
        exception.recordedAt,
        {
          vehicleId: exception.vehicleId,
          worksiteId: exception.worksiteId,
          ruleId: exception.ruleId,
        },
        true,
      ),
    ]);
    return changes(result) === 1 ? 'added' : 'duplicate-id';
  }
}
