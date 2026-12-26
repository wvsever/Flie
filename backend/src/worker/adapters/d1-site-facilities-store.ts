import type {
  SiteFacilities,
  SiteFacilitiesStore,
  SiteFirstAid,
} from '../../application/site-facilities';
import {
  FACILITY_ITEMS,
  type FacilityAnswer,
  type FacilityFields,
  type FacilityItem,
  type FacilityProvider,
} from '../../domain/site-facilities';
import type { Row } from './d1-records';

/** The start of each item's three columns; fixed names, never from a request. */
const PREFIX: Readonly<Record<FacilityItem, string>> = {
  toilets: 'toilets',
  urinals: 'urinals',
  taps: 'taps',
  showers: 'showers',
  canteen: 'canteen',
  changing: 'changing',
  firstAid: 'first_aid',
};
const COLUMNS = [
  'other_workers',
  'shower_work',
  ...FACILITY_ITEMS.flatMap((item) => ['by', 'from', 'paper'].map((x) => `${PREFIX[item]}_${x}`)),
];

const toCard = (row: Row): SiteFacilities => ({
  worksiteId: String(row['worksite_id']),
  otherWorkers: row['other_workers'] as number | null,
  showerWork: row['shower_work'] as FacilityFields['showerWork'],
  items: Object.fromEntries(
    FACILITY_ITEMS.map((item): [FacilityItem, FacilityAnswer] => [
      item,
      {
        by: row[`${PREFIX[item]}_by`] as FacilityProvider | null,
        from: row[`${PREFIX[item]}_from`] as string | null,
        paper: row[`${PREFIX[item]}_paper`] as string | null,
      },
    ]),
  ) as SiteFacilities['items'],
  version: Number(row['version']),
});

/** The facilities card of a site (BC80, ADR 0149); its audit events are the site's. */
export class D1SiteFacilitiesStore implements SiteFacilitiesStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(worksiteId: string): Promise<SiteFacilities | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_facilities WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<Row>();
    return row === null ? null : toCard(row);
  }

  async previous(worksiteId: string): ReturnType<SiteFacilitiesStore['previous']> {
    const row = await this.db
      .prepare(
        `SELECT f.*, s.label AS site_label FROM site_facilities f
         JOIN worksites s ON s.id = f.worksite_id
         WHERE f.worksite_id <> ? ORDER BY f.updated_at DESC, f.worksite_id LIMIT 1`,
      )
      .bind(worksiteId)
      .first<Row>();
    return row === null ? null : { ...toCard(row), siteLabel: String(row['site_label']) };
  }

  async firstAid(worksiteIds: readonly string[]): Promise<SiteFirstAid[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT worksite_id AS worksiteId, first_aid_by AS "by", first_aid_from AS "from"
         FROM site_facilities WHERE worksite_id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<SiteFirstAid>();
    return rows.results;
  }

  /** Written only when the statement before it changed a row; it never says what the card holds. */
  private audit(
    action: string,
    worksiteId: string,
    actorId: string,
    at: string,
    version: number | null,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'worksite', ?, ?, json_object('version', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, worksiteId, at, version);
  }

  async save(value: SiteFacilities, actorId: string, at: string): Promise<boolean> {
    const cells = [
      value.otherWorkers,
      value.showerWork,
      ...FACILITY_ITEMS.flatMap((item) => {
        const { by, from, paper } = value.items[item];
        return [by, from, paper];
      }),
    ];
    // A new row only for version 1; a change only over the version before it.
    const first = value.version === 1;
    const [result] = await this.db.batch([
      first
        ? this.db
            .prepare(
              `INSERT INTO site_facilities (worksite_id, ${COLUMNS.join(', ')}, created_at, updated_at)
               VALUES (?, ${COLUMNS.map(() => '?').join(', ')}, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(value.worksiteId, ...cells, at, at)
        : this.db
            .prepare(
              `UPDATE site_facilities SET ${COLUMNS.map((name) => `${name} = ?`).join(', ')},
                 version = version + 1, updated_at = ? WHERE worksite_id = ? AND version = ?`,
            )
            .bind(...cells, at, value.worksiteId, value.version - 1),
      this.audit('worksite.facilities-saved', value.worksiteId, actorId, at, value.version),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(worksiteId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM site_facilities WHERE worksite_id = ?').bind(worksiteId),
      this.audit('worksite.facilities-removed', worksiteId, actorId, at, null),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
