import type {
  AccessNotice,
  ConditionPart,
  ConditionPhoto,
  ConditionPhotoView,
  ConditionPlace,
  ConditionRound,
  SiteConditionStore,
  ConditionStart,
  ConditionSweep,
  Stamp,
} from '../../application/site-condition';
import type { LogSweepLimits, SweptLogs } from '../../application/site-logs';
import type { LocalDate } from '../../domain/dates';
import { deleteSweptLogs, logSweepStatements, readSweptLogs } from './d1-site-log-store';
import type { PhotoType } from '../../domain/photos';
import type {
  AccessAnswer,
  AccessFields,
  RoundFields,
  RoundKind,
} from '../../domain/site-condition';

interface RoundRow {
  id: string;
  worksite_id: string;
  kind: RoundKind;
  taken_on: string;
  remarks: string | null;
  invited_on: string | null;
  other_present: number | null;
  signed_on: string | null;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
  version: number;
}

interface PlaceRow {
  id: string;
  round_id: string;
  worksite_id: string;
  place: string;
  remark: string | null;
  interior: number;
  recorded_by: string;
  recorded_by_name: string;
  recorded_at: string;
}

interface PhotoRow {
  id: string;
  place_id: string;
  uploader_user_id: string;
  object_key: string;
  content_type: PhotoType;
  size_bytes: number;
  sha256: string;
  taken_at: string | null;
  state: 'reserved' | 'stored';
  created_at: string;
}

interface AccessRow {
  id: string;
  worksite_id: string;
  address: string;
  purpose: string;
  from_on: string;
  until_on: string;
  area: string | null;
  protection: string | null;
  sent_on: string | null;
  answer: AccessAnswer | null;
  answered_on: string | null;
  restored_on: string | null;
  version: number;
}

const toPhoto = (row: PhotoRow): ConditionPhoto => ({
  id: row.id,
  placeId: row.place_id,
  uploaderUserId: row.uploader_user_id,
  objectKey: row.object_key,
  contentType: row.content_type,
  sizeBytes: row.size_bytes,
  sha256: row.sha256,
  takenAt: row.taken_at,
  state: row.state,
  createdAt: row.created_at,
});

const toView = (row: PhotoRow): ConditionPhotoView => ({
  id: row.id,
  contentType: row.content_type,
  sizeBytes: row.size_bytes,
  takenAt: row.taken_at,
  receivedAt: row.created_at,
});

const toPlace = (row: PlaceRow, photos: readonly PhotoRow[]): ConditionPlace => ({
  id: row.id,
  roundId: row.round_id,
  place: row.place,
  remark: row.remark,
  interior: row.interior === 1,
  recordedBy: row.recorded_by,
  recordedByName: row.recorded_by_name,
  recordedAt: row.recorded_at,
  photos: photos.filter((photo) => photo.place_id === row.id).map(toView),
});

const toRound = (
  row: RoundRow,
  places: readonly PlaceRow[],
  photos: readonly PhotoRow[],
): ConditionRound => ({
  id: row.id,
  worksiteId: row.worksite_id,
  kind: row.kind,
  takenOn: row.taken_on,
  remarks: row.remarks,
  invitedOn: row.invited_on,
  otherPresent: row.other_present === null ? null : row.other_present === 1,
  signedOn: row.signed_on,
  recordedBy: row.recorded_by,
  recordedByName: row.recorded_by_name,
  recordedAt: row.recorded_at,
  version: row.version,
  places: places.filter((place) => place.round_id === row.id).map((p) => toPlace(p, photos)),
});

const toAccess = (row: AccessRow): AccessNotice => ({
  id: row.id,
  worksiteId: row.worksite_id,
  address: row.address,
  purpose: row.purpose,
  fromOn: row.from_on,
  untilOn: row.until_on,
  area: row.area,
  protection: row.protection,
  sentOn: row.sent_on,
  answer: row.answer,
  answeredOn: row.answered_on,
  restoredOn: row.restored_on,
  version: row.version,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && error.message.includes('UNIQUE constraint failed');

const flag = (value: boolean | null): number | null => (value === null ? null : value ? 1 : 0);

const roundValues = (f: RoundFields): (string | number | null)[] => [
  f.kind,
  f.takenOn,
  f.remarks,
  f.invitedOn,
  flag(f.otherPresent),
  f.signedOn,
];

const accessValues = (f: AccessFields): (string | null)[] => [
  f.address,
  f.purpose,
  f.fromOn,
  f.untilOn,
  f.area,
  f.protection,
  f.sentOn,
  f.answer,
  f.answeredOn,
  f.restoredOn,
];

/** The latest day anything here is dated for a site: its rounds and its access notices. */
const LATEST = (site: string): string => `max(
  coalesce((SELECT max(t.taken_on) FROM condition_rounds t WHERE t.worksite_id = ${site}), ''),
  coalesce((SELECT max(t.until_on) FROM site_access_notices t WHERE t.worksite_id = ${site}), ''))`;

/** Photos under a part, as a condition on `condition_photos p`; the id is parameter 1. */
const PHOTOS_OF: Readonly<Record<ConditionPart['kind'], string>> = {
  photo: 'p.id = ?1',
  place: 'p.place_id = ?1',
  round: 'p.place_id IN (SELECT id FROM condition_places WHERE round_id = ?1)',
};

/** The round a part belongs to, for its audit event; the id is parameter 1. */
const ROUND_OF: Readonly<Record<ConditionPart['kind'], string>> = {
  photo: `SELECT c.round_id AS id FROM condition_photos p
    JOIN condition_places c ON c.id = p.place_id WHERE p.id = ?1`,
  place: 'SELECT round_id AS id FROM condition_places WHERE id = ?1',
  round: 'SELECT id FROM condition_rounds WHERE id = ?1',
};

/** Rounds, places, photos and access notices in D1 (BC54, ADR 0127); audits hold ids only. */
export class D1SiteConditionStore implements SiteConditionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  /** The rounds a condition names, with their places and stored photos; one bound value. */
  private async rounds(where: string, value: string): Promise<ConditionRound[]> {
    const [rounds, places, photos] = await this.db.batch([
      this.db
        .prepare(
          `SELECT r.*, u.display_name AS recorded_by_name FROM condition_rounds r
           JOIN users u ON u.id = r.recorded_by WHERE ${where} ORDER BY r.taken_on, r.recorded_at, r.id`,
        )
        .bind(value),
      this.db
        .prepare(
          `SELECT c.*, r.worksite_id, u.display_name AS recorded_by_name FROM condition_places c
           JOIN condition_rounds r ON r.id = c.round_id JOIN users u ON u.id = c.recorded_by
           WHERE ${where} ORDER BY c.recorded_at, c.rowid`,
        )
        .bind(value),
      this.db
        .prepare(
          `SELECT p.* FROM condition_photos p JOIN condition_places c ON c.id = p.place_id
           JOIN condition_rounds r ON r.id = c.round_id
           WHERE p.state = 'stored' AND ${where} ORDER BY p.created_at, p.id`,
        )
        .bind(value),
    ]);
    return ((rounds?.results ?? []) as RoundRow[]).map((row) =>
      toRound(row, (places?.results ?? []) as PlaceRow[], (photos?.results ?? []) as PhotoRow[]),
    );
  }

  listRounds(worksiteId: string): Promise<ConditionRound[]> {
    return this.rounds('r.worksite_id = ?', worksiteId);
  }

  async getRound(id: string): Promise<ConditionRound | null> {
    return (await this.rounds('r.id = ?', id))[0] ?? null;
  }

  async addRound(
    round: Omit<ConditionRound, 'recordedByName' | 'places' | 'version'>,
  ): Promise<'added' | 'duplicate'> {
    return this.insert([
      this.db
        .prepare(
          `INSERT INTO condition_rounds (id, worksite_id, kind, taken_on, remarks, invited_on,
             other_present, signed_on, recorded_by, recorded_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          round.id,
          round.worksiteId,
          ...roundValues(round),
          round.recordedBy,
          round.recordedAt,
          round.recordedAt,
        ),
      this.audit('add', 'condition-round', round.id, {
        actorId: round.recordedBy,
        at: round.recordedAt,
      }),
    ]);
  }

  async updateRound(
    id: string,
    fields: RoundFields,
    expected: number,
    by: Stamp,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE condition_rounds SET kind = ?, taken_on = ?, remarks = ?, invited_on = ?,
             other_present = ?, signed_on = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...roundValues(fields), by.at, id, expected),
      this.audit('update', 'condition-round', id, by, expected + 1),
    ]);
    return result?.meta.changes === 1;
  }

  async getPlace(id: string): Promise<(ConditionPlace & { readonly worksiteId: string }) | null> {
    const [places, photos] = await this.db.batch([
      this.db
        .prepare(
          `SELECT c.*, r.worksite_id, u.display_name AS recorded_by_name FROM condition_places c
           JOIN condition_rounds r ON r.id = c.round_id JOIN users u ON u.id = c.recorded_by
           WHERE c.id = ?`,
        )
        .bind(id),
      this.db
        .prepare(
          "SELECT * FROM condition_photos WHERE place_id = ? AND state = 'stored' ORDER BY created_at, id",
        )
        .bind(id),
    ]);
    const row = (places?.results as PlaceRow[] | undefined)?.[0];
    return row === undefined
      ? null
      : { ...toPlace(row, (photos?.results ?? []) as PhotoRow[]), worksiteId: row.worksite_id };
  }

  async addPlace(
    place: Omit<ConditionPlace, 'recordedByName' | 'photos'>,
  ): Promise<'added' | 'duplicate'> {
    return this.insert([
      this.db
        .prepare(
          `INSERT INTO condition_places (id, round_id, place, remark, interior, recorded_by, recorded_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          place.id,
          place.roundId,
          place.place,
          place.remark,
          place.interior ? 1 : 0,
          place.recordedBy,
          place.recordedAt,
        ),
      this.audit('place', 'condition-round', place.roundId, {
        actorId: place.recordedBy,
        at: place.recordedAt,
      }),
    ]);
  }

  async objectKeys(of: ConditionPart): Promise<string[]> {
    const rows = await this.db
      .prepare(`SELECT p.object_key FROM condition_photos p WHERE ${PHOTOS_OF[of.kind]}`)
      .bind(of.id)
      .all<{ object_key: string }>();
    return rows.results.map((row) => row.object_key);
  }

  async remove(of: ConditionPart, by: Stamp): Promise<boolean> {
    const statements = [
      // First, while the part still names its round. A removed round has no other event left.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?2, ?3, 'condition-round.${of.kind === 'round' ? 'remove' : `remove-${of.kind}`}',
             'condition-round', part.id, ?4, '{}' FROM (${ROUND_OF[of.kind]}) part`,
        )
        .bind(of.id, this.newId(), by.actorId, by.at),
      this.db
        .prepare(
          `DELETE FROM condition_photos WHERE id IN (
             SELECT p.id FROM condition_photos p WHERE ${PHOTOS_OF[of.kind]})`,
        )
        .bind(of.id),
    ];
    if (of.kind === 'place')
      statements.push(this.db.prepare('DELETE FROM condition_places WHERE id = ?1').bind(of.id));
    if (of.kind === 'round')
      statements.push(
        this.db.prepare('DELETE FROM condition_places WHERE round_id = ?1').bind(of.id),
        this.db.prepare('DELETE FROM condition_rounds WHERE id = ?1').bind(of.id),
      );
    const results = await this.db.batch(statements);
    return (results.at(-1)?.meta.changes ?? 0) > 0;
  }

  async getPhoto(id: string): Promise<ConditionPhoto | null> {
    const row = await this.db
      .prepare('SELECT * FROM condition_photos WHERE id = ?')
      .bind(id)
      .first<PhotoRow>();
    return row === null ? null : toPhoto(row);
  }

  async countPhotos(placeId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM condition_photos WHERE place_id = ?')
      .bind(placeId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async reservePhoto(p: ConditionPhoto): Promise<'reserved' | 'duplicate-id'> {
    try {
      await this.db
        .prepare(
          `INSERT INTO condition_photos (id, place_id, uploader_user_id, object_key, content_type,
             size_bytes, sha256, taken_at, state, created_at, stored_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'reserved', ?, NULL)`,
        )
        .bind(
          p.id,
          p.placeId,
          p.uploaderUserId,
          p.objectKey,
          p.contentType,
          p.sizeBytes,
          p.sha256,
          p.takenAt,
          p.createdAt,
        )
        .run();
      return 'reserved';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async markPhotoStored(id: string, by: Stamp): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          "UPDATE condition_photos SET state = 'stored', stored_at = ? WHERE id = ? AND state = 'reserved'",
        )
        .bind(by.at, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'condition-round.photo', 'condition-round', c.round_id, ?, json_object('photo', p.id)
           FROM condition_photos p JOIN condition_places c ON c.id = p.place_id
           WHERE p.id = ? AND changes() = 1`,
        )
        .bind(this.newId(), by.actorId, by.at, id),
    ]);
  }

  async listAccess(worksiteId: string): Promise<AccessNotice[]> {
    const rows = await this.db
      .prepare('SELECT * FROM site_access_notices WHERE worksite_id = ? ORDER BY from_on, id')
      .bind(worksiteId)
      .all<AccessRow>();
    return rows.results.map(toAccess);
  }

  async getAccess(id: string): Promise<AccessNotice | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_access_notices WHERE id = ?')
      .bind(id)
      .first<AccessRow>();
    return row === null ? null : toAccess(row);
  }

  async addAccess(notice: AccessNotice, by: Stamp): Promise<'added' | 'duplicate'> {
    return this.insert([
      this.db
        .prepare(
          `INSERT INTO site_access_notices (id, worksite_id, address, purpose, from_on, until_on,
             area, protection, sent_on, answer, answered_on, restored_on, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(notice.id, notice.worksiteId, ...accessValues(notice), by.at, by.at),
      this.audit('add', 'access-notice', notice.id, by),
    ]);
  }

  async updateAccess(
    id: string,
    fields: AccessFields,
    expected: number,
    by: Stamp,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE site_access_notices SET address = ?, purpose = ?, from_on = ?, until_on = ?,
             area = ?, protection = ?, sent_on = ?, answer = ?, answered_on = ?, restored_on = ?,
             version = version + 1, updated_at = ? WHERE id = ? AND version = ?`,
        )
        .bind(...accessValues(fields), by.at, id, expected),
      this.audit('update', 'access-notice', id, by, expected + 1),
    ]);
    return result?.meta.changes === 1;
  }

  async removeAccess(id: string, by: Stamp): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM site_access_notices WHERE id = ?').bind(id),
      this.audit('remove', 'access-notice', id, by),
    ]);
    // At least one: a detached file or a cascade counts in the number of rows changed too.
    return (result?.meta.changes ?? 0) >= 1;
  }

  async firstPlannedOn(worksiteId: string): Promise<LocalDate | null> {
    const row = await this.db
      .prepare('SELECT min(shift_date) AS day FROM shifts WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<{ day: string | null }>();
    return row?.day ?? null;
  }

  async startFacts(worksiteIds: readonly string[]): Promise<Map<string, ConditionStart>> {
    const rows = await this.db
      .prepare(
        `SELECT j.value AS id,
           (SELECT max(r.taken_on) FROM condition_rounds r
             WHERE r.worksite_id = j.value AND r.kind = 'before') AS before_on,
           (SELECT count(*) FROM site_access_notices n
             WHERE n.worksite_id = j.value AND n.sent_on IS NULL) AS to_send
         FROM json_each(?) j`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<{ id: string; before_on: string | null; to_send: number }>();
    return new Map(
      rows.results.map((row) => [row.id, { beforeOn: row.before_on, accessToSend: row.to_send }]),
    );
  }

  async sweep(
    reservedBefore: string,
    beforeDay: LocalDate,
    rounds: number,
    logs: LogSweepLimits,
  ): Promise<ConditionSweep> {
    const oldRounds = `SELECT r.id FROM condition_rounds r
      WHERE r.taken_on < ?1 AND ${LATEST('r.worksite_id')} < ?1 ORDER BY r.taken_on, r.id LIMIT ?2`;
    const oldAccess = `SELECT n.id FROM site_access_notices n
      WHERE n.until_on < ?1 AND ${LATEST('n.worksite_id')} < ?1 ORDER BY n.until_on, n.id LIMIT 100`;
    const [reserved, found, photos, , access, , ...logRows] = await this.db.batch<
      Record<string, string>
    >([
      this.db
        .prepare(
          `SELECT id, object_key FROM condition_photos
           WHERE state = 'reserved' AND created_at < ? ORDER BY created_at LIMIT 100`,
        )
        .bind(reservedBefore),
      this.db.prepare(oldRounds).bind(beforeDay, rounds),
      this.db
        .prepare(
          `SELECT id, object_key FROM condition_photos WHERE place_id IN (
             SELECT id FROM condition_places WHERE round_id IN (${oldRounds}))`,
        )
        .bind(beforeDay, rounds),
      this.db
        .prepare(
          `DELETE FROM audit_events WHERE resource_type = 'access-notice' AND resource_id IN (${oldAccess})`,
        )
        .bind(beforeDay),
      this.db.prepare(`DELETE FROM site_access_notices WHERE id IN (${oldAccess})`).bind(beforeDay),
      // Invitations and notices of access e-mailed from Flie, counted from their own day (ADR 0190).
      // A company's snags on several sites cannot go with one site, so they go after a year.
      this.db
        .prepare(
          `DELETE FROM letter_mails WHERE id IN (SELECT m.id FROM letter_mails m
             WHERE m.kind IN ('street-invitation', 'access-notice') AND m.written_on < ?1
               OR m.kind = 'company-snags' AND m.written_on < date('now', '-1 year')
             ORDER BY m.written_on, m.id LIMIT 100)`,
        )
        .bind(beforeDay),
      ...logSweepStatements(this.db, logs),
    ]);
    const objects = (
      rows: D1Result<Record<string, string>> | undefined,
    ): ConditionSweep['photos'] =>
      (rows?.results ?? []).map((row) => ({
        id: row['id'] ?? '',
        objectKey: row['object_key'] ?? '',
      }));
    return {
      reservations: objects(reserved),
      rounds: (found?.results ?? []).map((row) => row['id'] ?? ''),
      photos: objects(photos),
      accessNotices: access?.meta.changes ?? 0,
      logs: readSweptLogs(logRows),
    };
  }

  async deleteSwept(
    reservations: readonly string[],
    rounds: readonly string[],
    logs: SweptLogs,
  ): Promise<void> {
    const old = 'SELECT value FROM json_each(?1)';
    await this.db.batch([
      this.db
        .prepare(`DELETE FROM condition_photos WHERE state = 'reserved' AND id IN (${old})`)
        .bind(JSON.stringify(reservations)),
      ...[
        `DELETE FROM audit_events WHERE resource_type = 'condition-round' AND resource_id IN (${old})`,
        `DELETE FROM condition_photos WHERE place_id IN (
           SELECT id FROM condition_places WHERE round_id IN (${old}))`,
        `DELETE FROM condition_places WHERE round_id IN (${old})`,
        `DELETE FROM condition_rounds WHERE id IN (${old})`,
      ].map((sql) => this.db.prepare(sql).bind(JSON.stringify(rounds))),
      ...deleteSweptLogs(this.db, logs),
    ]);
  }

  private async insert(statements: D1PreparedStatement[]): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch(statements);
      return 'added';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate';
      throw error;
    }
  }

  /** Written only when the statement before it changed a row; holds the version, never a text. */
  private audit(
    action: 'add' | 'update' | 'remove' | 'place',
    type: 'condition-round' | 'access-notice',
    id: string,
    by: Stamp,
    version = 1,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, json_object('version', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), by.actorId, `${type}.${action}`, type, id, by.at, version);
  }
}
