import type {
  DayPass,
  Derogation,
  SiteZone,
  ZoneException,
  ZonePatch,
  ZoneStore,
} from '../../application/low-emission-zones';
import type { LocalDate } from '../../domain/dates';
import type {
  LowEmissionZone,
  Region,
  ZoneCriterion,
  ZoneRule,
} from '../../domain/low-emission-zones';

interface ZoneRow {
  id: string;
  name: string;
  state: 'active' | 'archived';
  region: Region | null;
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
  day_passes_per_year: number | null;
  recorded_by: string;
  recorded_at: string;
}

interface DayPassRow {
  id: string;
  vehicle_id: string;
  zone_id: string;
  day: string;
  reference: string | null;
  recorded_by: string;
  recorded_at: string;
  withdrawn_at: string | null;
  withdrawal_reason: string | null;
}

interface DerogationRow {
  id: string;
  vehicle_id: string;
  zone_id: string;
  first_day: string;
  last_day: string;
  reference: string | null;
  recorded_by: string;
  recorded_at: string;
  withdrawn_at: string | null;
  withdrawal_reason: string | null;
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
  region: r.region,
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
  dayPassesPerYear: r.day_passes_per_year,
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

const toDayPass = (r: DayPassRow): DayPass => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  zoneId: r.zone_id,
  date: r.day,
  reference: r.reference,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
  withdrawnAt: r.withdrawn_at,
  withdrawalReason: r.withdrawal_reason,
});

const toDerogation = (r: DerogationRow): Derogation => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  zoneId: r.zone_id,
  firstDay: r.first_day,
  lastDay: r.last_day,
  reference: r.reference,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
  withdrawnAt: r.withdrawn_at,
  withdrawalReason: r.withdrawal_reason,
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
    type:
      | 'low-emission-zone'
      | 'low-emission-exception'
      | 'low-emission-day-pass'
      | 'low-emission-derogation'
      | 'worksite',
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
        'SELECT id, name, state, region, version FROM low_emission_zones ORDER BY state, name LIMIT 200',
      )
      .all<ZoneRow>();
    return rows.results.map(toZone);
  }

  async getZone(id: string): Promise<LowEmissionZone | null> {
    const row = await this.db
      .prepare('SELECT id, name, state, region, version FROM low_emission_zones WHERE id = ?')
      .bind(id)
      .first<ZoneRow>();
    return row === null ? null : toZone(row);
  }

  async createZone(zone: LowEmissionZone, actorId: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO low_emission_zones (id, name, state, region, version, created_at, updated_at)
           VALUES (?, ?, 'active', ?, 1, ?, ?)`,
        )
        .bind(zone.id, zone.name, zone.region, now, now),
      this.audit(actorId, 'low-emission-zone.created', 'low-emission-zone', zone.id, now),
    ]);
  }

  async updateZone(
    id: string,
    patch: ZonePatch,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    const sets: string[] = [];
    const values: (string | null)[] = [];
    if (patch.name !== undefined) {
      sets.push('name = ?');
      values.push(patch.name);
    }
    if (patch.state !== undefined) {
      sets.push('state = ?');
      values.push(patch.state);
    }
    if (patch.region !== undefined) {
      sets.push('region = ?');
      values.push(patch.region);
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
             source_checked_on, criteria, day_passes_per_year, recorded_by, recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          rule.id,
          rule.zoneId,
          rule.effectiveFrom,
          rule.sourceTitle,
          rule.sourceUrl,
          rule.sourceCheckedOn,
          JSON.stringify(rule.criteria),
          rule.dayPassesPerYear,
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

  async listDayPasses(from: LocalDate, to: LocalDate, limit: number): Promise<DayPass[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM low_emission_day_passes WHERE day BETWEEN ? AND ? AND withdrawn_at IS NULL
         ORDER BY day, recorded_at LIMIT ?`,
      )
      .bind(from, to, limit)
      .all<DayPassRow>();
    return rows.results.map(toDayPass);
  }

  async getDayPass(id: string): Promise<DayPass | null> {
    const row = await this.db
      .prepare('SELECT * FROM low_emission_day_passes WHERE id = ?')
      .bind(id)
      .first<DayPassRow>();
    return row === null ? null : toDayPass(row);
  }

  async addDayPass(pass: DayPass): Promise<'added' | 'duplicate-id' | 'duplicate-day'> {
    const [result] = await this.db.batch([
      // Neither a second id nor a second pass not withdrawn for the vehicle, zone and day.
      this.db
        .prepare(
          `INSERT INTO low_emission_day_passes (id, vehicle_id, zone_id, day, reference, recorded_by,
             recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
        )
        .bind(
          pass.id,
          pass.vehicleId,
          pass.zoneId,
          pass.date,
          pass.reference,
          pass.recordedBy,
          pass.recordedAt,
        ),
      // The reference stays in its row; the audit trail names the records only.
      this.audit(
        pass.recordedBy,
        'low-emission-day-pass.recorded',
        'low-emission-day-pass',
        pass.id,
        pass.recordedAt,
        { vehicleId: pass.vehicleId, zoneId: pass.zoneId, day: pass.date },
        true,
      ),
    ]);
    if (changes(result) === 1) return 'added';
    return (await this.getDayPass(pass.id)) === null ? 'duplicate-day' : 'duplicate-id';
  }

  async withdrawDayPass(pass: DayPass, actorId: string): Promise<boolean> {
    const at = pass.withdrawnAt ?? new Date().toISOString();
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE low_emission_day_passes SET withdrawn_at = ?, withdrawal_reason = ?
           WHERE id = ? AND withdrawn_at IS NULL`,
        )
        .bind(at, pass.withdrawalReason, pass.id),
      // The reason stays in its row; the audit trail names the records only.
      this.audit(
        actorId,
        'low-emission-day-pass.withdrawn',
        'low-emission-day-pass',
        pass.id,
        at,
        { vehicleId: pass.vehicleId, zoneId: pass.zoneId, day: pass.date },
        true,
      ),
    ]);
    return changes(result) === 1;
  }

  async listDerogations(from: LocalDate, to: LocalDate, limit: number): Promise<Derogation[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM low_emission_derogations
         WHERE last_day >= ?1 AND first_day <= ?2 AND withdrawn_at IS NULL
         ORDER BY last_day, recorded_at LIMIT ?3`,
      )
      .bind(from, to, limit)
      .all<DerogationRow>();
    return rows.results.map(toDerogation);
  }

  async getDerogation(id: string): Promise<Derogation | null> {
    const row = await this.db
      .prepare('SELECT * FROM low_emission_derogations WHERE id = ?')
      .bind(id)
      .first<DerogationRow>();
    return row === null ? null : toDerogation(row);
  }

  async addDerogation(derogation: Derogation): Promise<'added' | 'duplicate-id'> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO low_emission_derogations (id, vehicle_id, zone_id, first_day, last_day,
             reference, recorded_by, recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          derogation.id,
          derogation.vehicleId,
          derogation.zoneId,
          derogation.firstDay,
          derogation.lastDay,
          derogation.reference,
          derogation.recordedBy,
          derogation.recordedAt,
        ),
      // The reference stays in its row; the audit trail names the records only.
      this.audit(
        derogation.recordedBy,
        'low-emission-derogation.recorded',
        'low-emission-derogation',
        derogation.id,
        derogation.recordedAt,
        { vehicleId: derogation.vehicleId, zoneId: derogation.zoneId },
        true,
      ),
    ]);
    return changes(result) === 1 ? 'added' : 'duplicate-id';
  }

  async withdrawDerogation(derogation: Derogation, actorId: string): Promise<boolean> {
    const at = derogation.withdrawnAt ?? new Date().toISOString();
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE low_emission_derogations SET withdrawn_at = ?, withdrawal_reason = ?
           WHERE id = ? AND withdrawn_at IS NULL`,
        )
        .bind(at, derogation.withdrawalReason, derogation.id),
      this.audit(
        actorId,
        'low-emission-derogation.withdrawn',
        'low-emission-derogation',
        derogation.id,
        at,
        { vehicleId: derogation.vehicleId, zoneId: derogation.zoneId },
        true,
      ),
    ]);
    return changes(result) === 1;
  }
}
