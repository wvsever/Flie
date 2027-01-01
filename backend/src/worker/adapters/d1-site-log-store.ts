import type { FileSealer, RecordSealer } from '../../application/sealed-records';
import { openRecord } from '../../application/sealed-records';
import type {
  LogLinks,
  LogPhoto,
  LogPhotoStore,
  LogRecord,
  LogStore,
  LogSweepLimits,
  NoticeFields,
  PhotoOwner,
  PollutionStores,
  PumpingStores,
  RunningJob,
  ReadingFields,
  ShownRecord,
  SignStores,
  SiteJob,
  SweptLogs,
} from '../../application/site-logs';
import type { ReadyPowerReader } from '../../application/ready-check';
import type { OpenPowerReader, StreetStores } from '../../application/street-records';
import type { PhotoType } from '../../domain/photos';
import {
  LOG_RECORDS_PER_SITE,
  type PollutionEvent,
  type PumpingJob,
  type SignCall,
  type SignContact,
  type SignRound,
} from '../../domain/site-logs';
import type { LocalDate } from '../../domain/dates';
import type { OpenPower, ReadyPower, SitePowerCard } from '../../domain/site-power';
import type { NeighbourLetter, ParkingSigns } from '../../domain/street-records';
import { D1Records, isDuplicate, type RecordTable, type Row } from './d1-records';

/** Who recorded a row, as named now. */
const BY_NAME = `(SELECT u.display_name FROM users u WHERE u.id = r.recorded_by) AS recorded_by_name`;
const LINKS = { worksiteId: 'worksite_id', recordedBy: 'recorded_by' } as const;

interface LogTable<F> {
  readonly table: string;
  readonly type: string;
  readonly columns: RecordTable<F>['columns'];
  /** The column a site's records are read in order of. */
  readonly order: string;
  /** Deletes what belongs to a record, each bound to its id. */
  readonly first?: readonly string[];
}

/** A log whose facts stand in columns of their own (BC84, BC88). */
class D1SiteLog<F extends object> implements LogStore<F> {
  private readonly records: D1Records<F & LogLinks>;

  constructor(
    protected readonly db: D1Database,
    protected readonly def: LogTable<F>,
  ) {
    this.records = new D1Records<F & LogLinks>(db, {
      table: def.table,
      type: def.type,
      columns: { ...def.columns, ...LINKS },
    });
  }

  shown(row: Row): ShownRecord<F> {
    return {
      ...this.records.read(row),
      recordedByName: String(row['recorded_by_name'] ?? ''),
      recordedAt: String(row['created_at']),
    };
  }

  async list(worksiteId: string): Promise<ShownRecord<F>[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.*, ${BY_NAME} FROM ${this.def.table} r WHERE r.worksite_id = ?
         ORDER BY r.${this.def.order}, r.created_at, r.id LIMIT ${LOG_RECORDS_PER_SITE}`,
      )
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map((row) => this.shown(row));
  }

  get(id: string): Promise<LogRecord<F> | null> {
    return this.records.get(id);
  }

  links(id: string): Promise<LogLinks | null> {
    return this.records.get(id);
  }

  add(record: LogRecord<F>, at: string): Promise<'added' | 'duplicate'> {
    return this.records.add(record, record.recordedBy, at);
  }

  update(record: LogRecord<F>, actorId: string, at: string): Promise<boolean> {
    return this.records.update(record, actorId, at);
  }

  remove(id: string, actorId: string, at: string): Promise<boolean> {
    return this.records.remove(id, actorId, at, this.def.first);
  }
}

export const d1PollutionStores = (db: D1Database): PollutionStores => ({
  events: new D1SiteLog<PollutionEvent>(db, {
    table: 'pollution_events',
    type: 'pollution-event',
    order: 'happened_on',
    first: [
      'DELETE FROM site_log_photos WHERE pollution_event_id = ?',
      'DELETE FROM pollution_notices WHERE event_id = ?',
    ],
    columns: {
      cause: 'cause',
      happenedOn: 'happened_on',
      happenedTime: 'happened_time',
      place: 'place',
      product: 'product',
      litres: 'litres',
      measures: 'measures',
      decisionOn: 'decision_on',
    },
  }),
  notices: new D1SiteLog<NoticeFields>(db, {
    table: 'pollution_notices',
    type: 'pollution-notice',
    order: 'told_on',
    columns: {
      eventId: 'event_id',
      party: 'party',
      whom: 'whom',
      toldOn: 'told_on',
      toldTime: 'told_time',
      how: 'how',
    },
  }),
});

const JOBS: LogTable<PumpingJob> = {
  table: 'pumping_jobs',
  type: 'pumping-job',
  order: 'started_on',
  first: ['DELETE FROM pumping_readings WHERE job_id = ?'],
  columns: {
    label: 'label',
    reference: 'reference',
    acknowledgedOn: 'acknowledged_on',
    holder: 'holder',
    driller: 'driller',
    startedOn: 'started_on',
    stoppedOn: 'stopped_on',
    litresPerHour: 'litres_per_hour',
    route: 'route',
    consentOn: 'consent_on',
    consentReference: 'consent_reference',
    returnCheckedYear: 'return_checked_year',
  },
};
const READINGS: LogTable<ReadingFields> = {
  table: 'pumping_readings',
  type: 'pumping-reading',
  order: 'read_on',
  columns: { jobId: 'job_id', meter: 'meter', readOn: 'read_on', litres: 'litres' },
};

export function d1PumpingStores(db: D1Database): PumpingStores {
  const jobs = new D1SiteLog(db, JOBS);
  const readings = new D1SiteLog(db, READINGS);
  const inYear = `j.started_on <= ?1 || '-12-31' AND (j.stopped_on IS NULL OR j.stopped_on >= ?1 || '-01-01')`;
  return {
    jobs,
    readings,
    async year(year) {
      const [found, read] = await db.batch<Row>([
        db
          .prepare(
            `SELECT r.*, ${BY_NAME}, s.label AS site_label, s.region AS site_region
             FROM pumping_jobs r JOIN worksites s ON s.id = r.worksite_id
             WHERE r.id IN (SELECT j.id FROM pumping_jobs j WHERE ${inYear})
             ORDER BY s.label, r.started_on, r.id`,
          )
          .bind(String(year)),
        db
          .prepare(
            `SELECT r.*, ${BY_NAME} FROM pumping_readings r
             WHERE r.job_id IN (SELECT j.id FROM pumping_jobs j WHERE ${inYear})
             ORDER BY r.read_on, r.created_at, r.id`,
          )
          .bind(String(year)),
      ]);
      return {
        jobs: (found?.results ?? []).map((row): SiteJob => ({
          ...jobs.shown(row),
          siteLabel: String(row['site_label']),
          region: row['site_region'] as SiteJob['region'],
        })),
        readings: (read?.results ?? []).map((row) => readings.shown(row)),
      };
    },
    async running(scope, day) {
      const own = scope === 'active' ? '' : 'AND s.id IN (SELECT value FROM json_each(?2))';
      const { results } = await db
        .prepare(
          `SELECT j.id, j.label, s.id AS worksiteId, s.label AS siteLabel,
             j.acknowledged_on AS acknowledgedOn, j.started_on AS startedOn,
             j.stopped_on AS stoppedOn,
             (SELECT max(r.read_on) FROM pumping_readings r
              WHERE r.job_id = j.id AND r.read_on <= ?1) AS lastReadOn
           FROM pumping_jobs j JOIN worksites s ON s.id = j.worksite_id
           WHERE j.started_on <= ?1 AND (j.stopped_on IS NULL OR j.stopped_on >= ?1)
             AND s.state = 'active' AND s.country = 'BE' AND coalesce(s.region, 'flanders') = 'flanders'
             ${own}
           ORDER BY s.label, j.started_on, j.id`,
        )
        .bind(day, ...(scope === 'active' ? [] : [JSON.stringify(scope)]))
        .all<RunningJob>();
      return results;
    },
  };
}

// ---- Signs: what a record says is sealed (ADR 0153) ---------------------------

export const SIGN_SCOPE = 'sign_records.sealed';
export const STREET_SCOPE = 'street_records.sealed';

/** A table whose records are encrypted, with the audit type and the photos' column. */
interface SealedTable {
  readonly table: 'sign_records' | 'street_records';
  readonly scope: string;
  readonly type: string;
  readonly photos: string;
}
const SIGNS: SealedTable = {
  table: 'sign_records',
  scope: SIGN_SCOPE,
  type: 'sign-record',
  photos: 'sign_record_id',
};
const STREET: SealedTable = {
  table: 'street_records',
  scope: STREET_SCOPE,
  type: 'street-record',
  photos: 'street_record_id',
};

interface SealedRow {
  readonly id: string;
  readonly worksite_id: string;
  readonly recorded_by: string;
  readonly recorded_by_name: string | null;
  readonly sealed: string;
  readonly version: number;
  readonly created_at: string;
}

/** What each kind leaves readable in columns of its own, to find and delete a record by. */
interface SealedShape<F> {
  readonly kind: 'contact' | 'round' | 'call' | 'letter' | 'parking';
  readonly columns: Readonly<Record<string, (fields: F, at: string) => string | null>>;
}

/** Written only when the statement before it changed a row; it never says what a record holds. */
const sealedAudit = (
  db: D1Database,
  { type }: SealedTable,
  action: 'added' | 'changed' | 'removed',
  id: string,
  actorId: string,
  at: string,
): D1PreparedStatement =>
  db
    .prepare(
      `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
       SELECT ?, ?, ?, '${type}', ?, ?, '{}' WHERE changes() >= 1`,
    )
    .bind(crypto.randomUUID(), actorId, `${type}.${action}`, id, at);

/** A record of any kind, to remove it with its photos' rows; never needs the key. */
const anySealed = (
  db: D1Database,
  of: SealedTable,
): Pick<LogStore<object>, 'links' | 'remove'> => ({
  links: (id) =>
    db
      .prepare(
        `SELECT worksite_id AS worksiteId, recorded_by AS recordedBy FROM ${of.table} WHERE id = ?`,
      )
      .bind(id)
      .first<LogLinks>(),
  async remove(id, actorId, at) {
    const [, result] = await db.batch([
      db.prepare(`DELETE FROM site_log_photos WHERE ${of.photos} = ?`).bind(id),
      db.prepare(`DELETE FROM ${of.table} WHERE id = ?`).bind(id),
      sealedAudit(db, of, 'removed', id, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  },
});

const sealedIds = async (
  db: D1Database,
  { table }: SealedTable,
  worksiteId: string,
): Promise<string[]> => {
  const rows = await db
    .prepare(`SELECT id FROM ${table} WHERE worksite_id = ?`)
    .bind(worksiteId)
    .all<{ id: string }>();
  return rows.results.map(({ id }) => id);
};

class D1SealedLog<F extends object> implements LogStore<F> {
  constructor(
    private readonly db: D1Database,
    /** Null without a key; the use cases then stop before a record is read or written. */
    private readonly sealer: RecordSealer | null,
    private readonly of: SealedTable,
    private readonly shape: SealedShape<F>,
  ) {}

  private key(): RecordSealer {
    if (this.sealer === null) throw new Error('No key for sealed records');
    return this.sealer;
  }

  private async toRecord(row: SealedRow): Promise<LogRecord<F>> {
    return {
      ...(await openRecord<F>(this.key(), this.of.scope, row.id, row.sealed)),
      id: row.id,
      worksiteId: row.worksite_id,
      recordedBy: row.recorded_by,
      version: row.version,
    };
  }

  private async shown(rows: readonly SealedRow[]): Promise<ShownRecord<F>[]> {
    return Promise.all(
      rows.map(async (row) => ({
        ...(await this.toRecord(row)),
        recordedByName: row.recorded_by_name ?? '',
        recordedAt: row.created_at,
      })),
    );
  }

  /** The records of this kind on several sites. */
  async listFor(worksiteIds: readonly string[]): Promise<ShownRecord<F>[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.*, ${BY_NAME} FROM ${this.of.table} r
         WHERE r.kind = ? AND r.worksite_id IN (SELECT value FROM json_each(?))
         ORDER BY r.created_at, r.id LIMIT ${LOG_RECORDS_PER_SITE}`,
      )
      .bind(this.shape.kind, JSON.stringify(worksiteIds))
      .all<SealedRow>();
    return this.shown(rows.results);
  }

  list(worksiteId: string): Promise<ShownRecord<F>[]> {
    return this.listFor([worksiteId]);
  }

  async get(id: string): Promise<LogRecord<F> | null> {
    const row = await this.db
      .prepare(`SELECT * FROM ${this.of.table} WHERE id = ? AND kind = ?`)
      .bind(id, this.shape.kind)
      .first<SealedRow>();
    return row === null ? null : this.toRecord(row);
  }

  async links(id: string): Promise<LogLinks | null> {
    return this.db
      .prepare(
        `SELECT worksite_id AS worksiteId, recorded_by AS recordedBy FROM ${this.of.table}
         WHERE id = ? AND kind = ?`,
      )
      .bind(id, this.shape.kind)
      .first<LogLinks>();
  }

  /** The facts to seal: without what stands beside them. */
  private async sealed(record: LogRecord<F>): Promise<string> {
    const beside: readonly string[] = ['id', 'worksiteId', 'recordedBy', 'version'];
    const fields = Object.entries(record).filter(([name]) => !beside.includes(name));
    return this.key().seal(this.of.scope, record.id, Object.fromEntries(fields));
  }

  async add(record: LogRecord<F>, at: string): Promise<'added' | 'duplicate'> {
    const beside = Object.entries(this.shape.columns);
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${this.of.table} (id, worksite_id, kind, recorded_by, sealed, created_at,
               updated_at, ${beside.map(([column]) => column).join(', ')})
             VALUES (?, ?, ?, ?, ?, ?, ?, ${beside.map(() => '?').join(', ')})`,
          )
          .bind(
            record.id,
            record.worksiteId,
            this.shape.kind,
            record.recordedBy,
            await this.sealed(record),
            at,
            at,
            ...beside.map(([, value]) => value(record, at)),
          ),
        sealedAudit(this.db, this.of, 'added', record.id, record.recordedBy, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async update(record: LogRecord<F>, actorId: string, at: string): Promise<boolean> {
    const beside = Object.entries(this.shape.columns);
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE ${this.of.table} SET ${beside.map(([column]) => `${column} = ?`).join(', ')},
             sealed = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ?`,
        )
        .bind(
          ...beside.map(([, value]) => value(record, at)),
          await this.sealed(record),
          at,
          record.id,
          record.version,
        ),
      sealedAudit(this.db, this.of, 'changed', record.id, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  remove(id: string, actorId: string, at: string): Promise<boolean> {
    return anySealed(this.db, this.of).remove(id, actorId, at);
  }
}

export const d1SignStores = (
  db: D1Database,
  sealer: (RecordSealer & FileSealer) | null,
): SignStores => ({
  files: sealer,
  contacts: new D1SealedLog<SignContact>(db, sealer, SIGNS, {
    kind: 'contact',
    columns: {
      worker_id: ({ workerId }) => workerId,
      // Somebody who is no longer looked at goes after the same years as a round.
      counts_from: (_, at) => at.slice(0, 10),
    },
  }),
  rounds: new D1SealedLog<SignRound>(db, sealer, SIGNS, {
    kind: 'round',
    columns: { counts_from: ({ madeOn }) => madeOn },
  }),
  calls: new D1SealedLog<SignCall>(db, sealer, SIGNS, {
    kind: 'call',
    columns: { counts_from: ({ receivedOn }) => receivedOn },
  }),
  any: anySealed(db, SIGNS),
  async lastRounds(worksiteIds) {
    // A round's period counts from the day it was made.
    const rows = await db
      .prepare(
        `SELECT worksite_id AS site, MAX(counts_from) AS day FROM sign_records
         WHERE kind = 'round' AND worksite_id IN (SELECT value FROM json_each(?))
         GROUP BY worksite_id`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<{ site: string; day: string }>();
    return new Map(rows.results.map(({ site, day }) => [site, day]));
  },
  ids: (worksiteId) => sealedIds(db, SIGNS, worksiteId),
});

/** The letter to the neighbours and the signs for parking places (BC103, BC123). */
export const d1StreetStores = (
  db: D1Database,
  sealer: (RecordSealer & FileSealer) | null,
): StreetStores => ({
  files: sealer,
  letters: new D1SealedLog<NeighbourLetter>(db, sealer, STREET, {
    kind: 'letter',
    columns: { permit_id: ({ permitId }) => permitId, worker_id: ({ workerId }) => workerId },
  }),
  parking: new D1SealedLog<ParkingSigns>(db, sealer, STREET, {
    kind: 'parking',
    columns: { permit_id: ({ permitId }) => permitId },
  }),
  any: anySealed(db, STREET),
  ids: (worksiteId) => sealedIds(db, STREET, worksiteId),
});

/** The planned sites' connections not ended yet without a check in the year before the day (BC112). */
export const d1ReadyPower = (db: D1Database): ReadyPowerReader => ({
  async unchecked(worksiteIds, date) {
    const rows = await db
      .prepare(
        `SELECT worksite_id AS worksiteId, checked_on AS checkedOn FROM site_power_cards
         WHERE supply = 'electricity' AND ended_on IS NULL AND worksite_id IN (SELECT value FROM json_each(?1))
           AND (checked_on IS NULL OR date(checked_on, '+1 year') < ?2)
         ORDER BY worksite_id, created_at, id`,
      )
      .bind(JSON.stringify(worksiteIds), date)
      .all<ReadyPower>();
    return rows.results;
  },
});

/**
 * Cards on active Belgian sites with a late connection to claim for (Flanders, thirty days) or a
 * yearly check within thirty days or past (BC112). A day too wide at most: the browser counts, and
 * `site-power-dates.ts` for the weekly e-mail.
 */
export const openPowerStatement = (db: D1Database, today: LocalDate): D1PreparedStatement =>
  db
    .prepare(
      `SELECT c.id, c.worksite_id AS worksiteId, w.label AS siteLabel, w.region, c.kind,
           c.promised_on AS promisedOn, c.connected_on AS connectedOn, c.claimed_on AS claimedOn,
           c.checked_on AS checkedOn, c.ended_on AS endedOn
         FROM site_power_cards c JOIN worksites w ON w.id = c.worksite_id
         WHERE w.state = 'active' AND w.country = 'BE' AND c.supply = 'electricity'
           AND ((w.region = 'flanders' AND c.claimed_on IS NULL AND c.connected_on > c.promised_on
                 AND c.connected_on >= date(?1, '-30 days'))
             OR (c.ended_on IS NULL AND c.checked_on <= date(?1, '-1 year', '+31 days')))
         ORDER BY coalesce(c.checked_on, c.connected_on), c.id LIMIT 200`,
    )
    .bind(today);

export const d1OpenPower = (db: D1Database): OpenPowerReader => ({
  async open(today) {
    return (await openPowerStatement(db, today).all<OpenPower>()).results;
  },
});

/** A site's temporary electricity and water connections (BC112). */
export const d1SitePowerStore = (db: D1Database): LogStore<SitePowerCard> =>
  new D1SiteLog<SitePowerCard>(db, {
    table: 'site_power_cards',
    type: 'site-power',
    order: 'created_at',
    columns: {
      supply: 'supply',
      kind: 'kind',
      reference: 'reference',
      askedOn: 'asked_on',
      promisedOn: 'promised_on',
      connectedOn: 'connected_on',
      claimedOn: 'claimed_on',
      checkedOn: 'checked_on',
      report: 'report',
      endAskedOn: 'end_asked_on',
      endedOn: 'ended_on',
    },
  });

// ---- Photos --------------------------------------------------------------------

const OWNERS: Readonly<
  Record<PhotoOwner, { readonly column: string; readonly table: string; readonly type: string }>
> = {
  pollution: {
    column: 'pollution_event_id',
    table: 'pollution_events',
    type: 'pollution-event',
  },
  sign: { column: 'sign_record_id', table: 'sign_records', type: 'sign-record' },
  street: { column: 'street_record_id', table: 'street_records', type: 'street-record' },
  // Goods that arrived damaged (BC116, ADR 0225); the audit names the delivery.
  damage: {
    column: 'damaged_delivery_id',
    table: 'delivery_damages',
    type: 'purchase-delivery',
  },
};

const toPhoto = (row: Row): LogPhoto => ({
  id: String(row['id']),
  ownerId: String(row['owner_id']),
  uploaderUserId: String(row['uploader_user_id']),
  objectKey: String(row['object_key']),
  contentType: row['content_type'] as PhotoType,
  sizeBytes: Number(row['size_bytes']),
  sha256: String(row['sha256']),
  state: row['state'] as LogPhoto['state'],
  createdAt: String(row['created_at']),
});

export class D1LogPhotoStore implements LogPhotoStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(owner: PhotoOwner, worksiteId: string): Promise<Pick<LogPhoto, 'id' | 'ownerId'>[]> {
    const { column, table } = OWNERS[owner];
    const rows = await this.db
      .prepare(
        `SELECT p.id, p.${column} AS ownerId FROM site_log_photos p
         JOIN ${table} r ON r.id = p.${column}
         WHERE r.worksite_id = ? AND p.state = 'stored' ORDER BY p.created_at, p.id`,
      )
      .bind(worksiteId)
      .all<Pick<LogPhoto, 'id' | 'ownerId'>>();
    return rows.results;
  }

  private async read(owner: PhotoOwner, where: string, value: string): Promise<LogPhoto[]> {
    const { column } = OWNERS[owner];
    const rows = await this.db
      .prepare(
        `SELECT p.*, p.${column} AS owner_id FROM site_log_photos p
         WHERE p.${where} = ? AND p.${column} IS NOT NULL ORDER BY p.created_at, p.id`,
      )
      .bind(value)
      .all<Row>();
    return rows.results.map(toPhoto);
  }

  async get(owner: PhotoOwner, id: string): Promise<LogPhoto | null> {
    return (await this.read(owner, 'id', id))[0] ?? null;
  }

  of(owner: PhotoOwner, ownerId: string): Promise<LogPhoto[]> {
    return this.read(owner, OWNERS[owner].column, ownerId);
  }

  async reserve(owner: PhotoOwner, p: LogPhoto): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO site_log_photos (id, ${OWNERS[owner].column}, uploader_user_id, object_key,
             content_type, size_bytes, sha256, state, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'reserved', ?)`,
        )
        .bind(
          p.id,
          p.ownerId,
          p.uploaderUserId,
          p.objectKey,
          p.contentType,
          p.sizeBytes,
          p.sha256,
          p.createdAt,
        )
        .run();
      return 'reserved';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate-id';
      throw error;
    }
  }

  private audit(
    owner: PhotoOwner,
    action: string,
    photo: LogPhoto,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    const { type } = OWNERS[owner];
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, '${type}.${action}', '${type}', ?, ?, json_object('photo', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, photo.ownerId, at, photo.id);
  }

  async markStored(owner: PhotoOwner, photo: LogPhoto, actorId: string, at: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          "UPDATE site_log_photos SET state = 'stored', stored_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(at, photo.id),
      this.audit(owner, 'photo', photo, actorId, at),
    ]);
  }

  async remove(owner: PhotoOwner, photo: LogPhoto, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM site_log_photos WHERE id = ?').bind(photo.id),
      this.audit(owner, 'photo-removed', photo, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}

// ---- The nightly run ---------------------------------------------------------------

/** Records a night takes at most of each kind; the rest follows the next night. */
const SWEPT_PER_NIGHT = 20;

/**
 * What one night deletes, as statements for a batch another step already sends: the run may make
 * fewer than 50 calls to the database. `readSweptLogs` reads their results.
 */
export function logSweepStatements(db: D1Database, limits: LogSweepLimits): D1PreparedStatement[] {
  const { reservedBefore, signsBefore, streetBefore, archivedBefore, permitFilesBefore } = limits;
  const archived = (site: string): string =>
    `EXISTS (SELECT 1 FROM worksites s WHERE s.id = ${site} AND s.state = 'archived' AND s.updated_at < ?1)`;
  const pollution = `SELECT e.id FROM pollution_events e WHERE ${archived('e.worksite_id')}
    ORDER BY e.id LIMIT ${SWEPT_PER_NIGHT}`;
  const signs = `SELECT r.id FROM sign_records r
    WHERE r.counts_from < ?2 OR ${archived('r.worksite_id')}
    ORDER BY r.counts_from, r.id LIMIT ${SWEPT_PER_NIGHT * 5}`;
  const street = `SELECT t.id FROM street_records t JOIN site_permits m ON m.id = t.permit_id
    WHERE m.valid_until < ?4 OR ${archived('t.worksite_id')}
    ORDER BY m.valid_until, t.id LIMIT ${SWEPT_PER_NIGHT * 5}`;
  return [
    db
      .prepare(
        `SELECT p.id, p.object_key AS objectKey FROM site_log_photos p
         WHERE (p.state = 'reserved' AND p.created_at < ?3)
           OR p.pollution_event_id IN (${pollution}) OR p.sign_record_id IN (${signs})
           OR p.street_record_id IN (${street})
           -- Its street record went with the permit, or its damaged delivery with the order.
           OR (p.pollution_event_id IS NULL AND p.sign_record_id IS NULL
             AND p.street_record_id IS NULL AND p.damaged_delivery_id IS NULL)`,
      )
      .bind(archivedBefore, signsBefore, reservedBefore, streetBefore),
    db.prepare(pollution).bind(archivedBefore),
    db.prepare(signs).bind(archivedBefore, signsBefore),
    db.prepare(street.replace('?4', '?2')).bind(archivedBefore, streetBefore),
    // The PDF of an ended permit (BC16, ADR 0167).
    db
      .prepare(
        `SELECT id, object_key AS objectKey FROM site_permits
         WHERE object_key IS NOT NULL AND valid_until < ?
         ORDER BY valid_until, id LIMIT ${SWEPT_PER_NIGHT}`,
      )
      .bind(permitFilesBefore),
    // Attached files (ADRs 0188 and 0189): an upload nobody finished, a record that is gone, and
    // the photo of a signed fire permission past its period. Files of company papers, maintenance visits,
    // equipment inspections and vehicles' papers go alike. D1 takes at most five SELECTs in one
    // UNION, so a further table needs a statement of its own.
    db
      .prepare(
        `SELECT id, objectKey FROM (
         SELECT id, object_key AS objectKey, created_at FROM attached_files
         WHERE (state = 'reserved' AND created_at < ?1)
           OR (public_event_id IS NULL AND work_order_id IS NULL AND project_id IS NULL)
           OR (work_order_id IS NOT NULL AND created_at < ?2)
         UNION ALL SELECT id, object_key, created_at FROM company_paper_files
         WHERE (state = 'reserved' AND created_at < ?1) OR paper_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM appliance_visit_files
         WHERE (state = 'reserved' AND created_at < ?1) OR visit_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM equipment_inspection_files
         WHERE (state = 'reserved' AND created_at < ?1) OR inspection_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM vehicle_paper_files
         WHERE (state = 'reserved' AND created_at < ?1) OR paper_id IS NULL)
         ORDER BY created_at, id LIMIT ${SWEPT_PER_NIGHT * 5}`,
      )
      .bind(reservedBefore, permitFilesBefore),
    // The receipts of waste removals (BC52, ADR 0115), the invoices of suppliers (BC38, ADR 0080),
    // the papers of damage files (BC73, ADR 0139), the signed copies of quotations (BC69, ADR 0067)
    // and the papers of recycled material (BC104, ADR 0229): the statement of its own said above. It
    // joins five tables, D1's limit, so a further one needs its own.
    db
      .prepare(
        `SELECT id, objectKey FROM (
         SELECT id, object_key AS objectKey, created_at FROM waste_removal_files
         WHERE (state = 'reserved' AND created_at < ?1) OR removal_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM supplier_invoice_files
         WHERE (state = 'reserved' AND created_at < ?1) OR invoice_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM damage_papers
         WHERE (state = 'reserved' AND created_at < ?1) OR file_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM quotation_signed_copies
         WHERE (state = 'reserved' AND created_at < ?1) OR revision_id IS NULL
         UNION ALL SELECT id, object_key, created_at FROM recycled_load_files
         WHERE (state = 'reserved' AND created_at < ?1) OR delivery_id IS NULL)
         ORDER BY created_at, id LIMIT ${SWEPT_PER_NIGHT * 5}`,
      )
      .bind(reservedBefore),
    // The papers of a building's fire file (BC120, ADR 0233); four more tables fit in this one.
    db
      .prepare(
        `SELECT id, object_key AS objectKey FROM fire_part_files
         WHERE (state = 'reserved' AND created_at < ?1) OR part_id IS NULL
         ORDER BY created_at, id LIMIT ${SWEPT_PER_NIGHT * 5}`,
      )
      .bind(reservedBefore),
  ];
}

export function readSweptLogs(results: readonly D1Result<Record<string, string>>[]): SweptLogs {
  const rows = (index: number): Record<string, string>[] => results[index]?.results ?? [];
  const ids = (index: number): string[] => rows(index).map((row) => row['id'] ?? '');
  const files = (index: number): SweptLogs['photos'] =>
    rows(index).map((row) => ({ id: row['id'] ?? '', objectKey: row['objectKey'] ?? '' }));
  return {
    photos: files(0),
    pollution: ids(1),
    signs: ids(2),
    street: ids(3),
    permitFiles: files(4),
    attached: [...files(5), ...files(6), ...files(7)],
  };
}

/** Deletes what was found, once its objects are gone, with the audit events. */
export function deleteSweptLogs(db: D1Database, swept: SweptLogs): D1PreparedStatement[] {
  const listed = 'IN (SELECT value FROM json_each(?1))';
  const run = (sql: string, ids: readonly string[]): D1PreparedStatement =>
    db.prepare(sql).bind(JSON.stringify(ids));
  return [
    run(
      `DELETE FROM site_log_photos WHERE id ${listed}`,
      swept.photos.map(({ id }) => id),
    ),
    run(
      `DELETE FROM audit_events WHERE resource_type = 'pollution-event' AND resource_id ${listed}`,
      swept.pollution,
    ),
    run(`DELETE FROM pollution_notices WHERE event_id ${listed}`, swept.pollution),
    run(`DELETE FROM pollution_events WHERE id ${listed}`, swept.pollution),
    run(
      `DELETE FROM audit_events WHERE resource_type = 'sign-record' AND resource_id ${listed}`,
      swept.signs,
    ),
    run(`DELETE FROM sign_records WHERE id ${listed}`, swept.signs),
    run(
      `DELETE FROM audit_events WHERE resource_type = 'street-record' AND resource_id ${listed}`,
      swept.street,
    ),
    run(`DELETE FROM street_records WHERE id ${listed}`, swept.street),
    run(
      `UPDATE site_permits SET object_key = NULL, size_bytes = NULL, file_stored_at = NULL
       WHERE object_key ${listed}`,
      swept.permitFiles.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM attached_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM company_paper_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM appliance_visit_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM equipment_inspection_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM vehicle_paper_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM waste_removal_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM quotation_signed_copies WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM recycled_load_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM fire_part_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM damage_papers WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
    run(
      `DELETE FROM supplier_invoice_files WHERE object_key ${listed}`,
      swept.attached.map(({ objectKey }) => objectKey),
    ),
  ];
}
