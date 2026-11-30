import type {
  EmployerNumber,
  OfficialIdStore,
  OfficialIdentifierSummary,
} from '../../application/official-identifiers';
import type {
  OfficialContextSource,
  OfficialRegistrationContext,
  Submission,
} from '../../application/official-attendance-ports';
import type { OfficialPlace } from '../../domain/official-identifiers';
import type { OfficialIdCipher } from './official-id-cipher';

interface PlaceRow {
  worksite_id: string;
  kind: 'coordinates' | 'address';
  latitude: number | null;
  longitude: number | null;
  post_code: string | null;
  municipality_name: string | null;
  street_name: string | null;
  house_number: string | null;
  box_number: string | null;
  updated_at: string;
}

const toPlace = (r: PlaceRow): OfficialPlace =>
  r.kind === 'coordinates'
    ? { kind: 'coordinates', latitude: r.latitude ?? 0, longitude: r.longitude ?? 0 }
    : {
        kind: 'address',
        postCode: r.post_code ?? '',
        municipalityName: r.municipality_name ?? '',
        streetName: r.street_name ?? '',
        houseNumber: r.house_number,
        boxNumber: r.box_number,
      };

/**
 * Restricted official identifiers in D1 (ADR 0019). Audit events carry identifiers only, never
 * a number. The national number is stored only as the cipher's output.
 */
export class D1OfficialIdStore implements OfficialIdStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    action: string,
    type: string,
    id: string,
    actorId: string,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, ?, ?, ?, ?, '{}')`,
      )
      .bind(this.newId(), actorId, action, type, id, now);
  }

  private auditIfChanged(
    action: string,
    type: string,
    id: string,
    actorId: string,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, '{}' WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, type, id, now);
  }

  async summary(): Promise<Omit<OfficialIdentifierSummary, 'canStoreNationalNumbers'>> {
    const [workers, employers, places] = await this.db.batch([
      this.db.prepare(
        'SELECT worker_id, national_number_last4, updated_at FROM worker_official_ids LIMIT 2000',
      ),
      this.db.prepare(
        'SELECT employer_id, kind, number, updated_at FROM employer_official_ids LIMIT 500',
      ),
      this.db.prepare('SELECT * FROM site_official_places LIMIT 2000'),
    ]);
    return {
      workers: (
        (workers?.results ?? []) as {
          worker_id: string;
          national_number_last4: string;
          updated_at: string;
        }[]
      ).map((r) => ({
        workerId: r.worker_id,
        last4: r.national_number_last4,
        updatedAt: r.updated_at,
      })),
      employers: (
        (employers?.results ?? []) as {
          employer_id: string;
          kind: EmployerNumber['kind'];
          number: string;
          updated_at: string;
        }[]
      ).map((r) => ({
        employerId: r.employer_id,
        kind: r.kind,
        number: r.number,
        updatedAt: r.updated_at,
      })),
      sites: ((places?.results ?? []) as PlaceRow[]).map((r) => ({
        worksiteId: r.worksite_id,
        place: toPlace(r),
        updatedAt: r.updated_at,
      })),
    };
  }

  async setNationalNumber(
    workerId: string,
    ciphertext: string,
    last4: string,
    actorId: string,
    now: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO worker_official_ids (worker_id, national_number_ciphertext, national_number_last4, updated_by, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5)
           ON CONFLICT (worker_id) DO UPDATE SET national_number_ciphertext = ?2,
             national_number_last4 = ?3, updated_by = ?4, updated_at = ?5`,
        )
        .bind(workerId, ciphertext, last4, actorId, now),
      this.audit('official-id.set', 'worker', workerId, actorId, now),
    ]);
  }

  async removeNationalNumber(workerId: string, actorId: string, now: string): Promise<boolean> {
    const [deleted] = await this.db.batch([
      this.db.prepare('DELETE FROM worker_official_ids WHERE worker_id = ?').bind(workerId),
      this.auditIfChanged('official-id.removed', 'worker', workerId, actorId, now),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async setEmployerNumber(
    employerId: string,
    value: EmployerNumber,
    actorId: string,
    now: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO employer_official_ids (employer_id, kind, number, updated_by, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5)
           ON CONFLICT (employer_id) DO UPDATE SET kind = ?2, number = ?3, updated_by = ?4, updated_at = ?5`,
        )
        .bind(employerId, value.kind, value.number, actorId, now),
      this.audit('employer-official-id.set', 'employer', employerId, actorId, now),
    ]);
  }

  async removeEmployerNumber(employerId: string, actorId: string, now: string): Promise<boolean> {
    const [deleted] = await this.db.batch([
      this.db.prepare('DELETE FROM employer_official_ids WHERE employer_id = ?').bind(employerId),
      this.auditIfChanged('employer-official-id.removed', 'employer', employerId, actorId, now),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }

  async setPlace(
    worksiteId: string,
    place: OfficialPlace,
    actorId: string,
    now: string,
  ): Promise<void> {
    const values =
      place.kind === 'coordinates'
        ? [place.latitude, place.longitude, null, null, null, null, null]
        : [
            null,
            null,
            place.postCode,
            place.municipalityName,
            place.streetName,
            place.houseNumber,
            place.boxNumber,
          ];
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO site_official_places (worksite_id, kind, latitude, longitude, post_code, municipality_name,
             street_name, house_number, box_number, updated_by, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)
           ON CONFLICT (worksite_id) DO UPDATE SET kind = ?2, latitude = ?3, longitude = ?4, post_code = ?5,
             municipality_name = ?6, street_name = ?7, house_number = ?8, box_number = ?9,
             updated_by = ?10, updated_at = ?11`,
        )
        .bind(worksiteId, place.kind, ...values, actorId, now),
      this.audit('site-official-place.set', 'worksite', worksiteId, actorId, now),
    ]);
  }

  async removePlace(worksiteId: string, actorId: string, now: string): Promise<boolean> {
    const [deleted] = await this.db.batch([
      this.db.prepare('DELETE FROM site_official_places WHERE worksite_id = ?').bind(worksiteId),
      this.auditIfChanged('site-official-place.removed', 'worksite', worksiteId, actorId, now),
    ]);
    return (deleted?.meta.changes ?? 0) === 1;
  }
}

/**
 * The adapter's internal read (ADR 0019): the worker's national number, the employer number of
 * the engagement in force on the registration day and the site's place, or null when any is
 * missing or does not decrypt.
 */
export class D1OfficialContexts implements OfficialContextSource {
  constructor(
    private readonly db: D1Database,
    private readonly cipher: OfficialIdCipher,
  ) {}

  async forSubmission(submission: Submission): Promise<OfficialRegistrationContext | null> {
    const [worker, employer, place] = await this.db.batch([
      this.db
        .prepare('SELECT national_number_ciphertext FROM worker_official_ids WHERE worker_id = ?')
        .bind(submission.workerId),
      this.db
        .prepare(
          `SELECT o.kind, o.number FROM engagements e JOIN employer_official_ids o ON o.employer_id = e.employer_id
           WHERE e.worker_id = ?1 AND e.starts_on <= ?2 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
           ORDER BY e.starts_on DESC LIMIT 1`,
        )
        .bind(submission.workerId, submission.registrationDate),
      this.db
        .prepare('SELECT * FROM site_official_places WHERE worksite_id = ?')
        .bind(submission.worksiteId),
    ]);
    const sealed = (worker?.results[0] as { national_number_ciphertext: string } | undefined)
      ?.national_number_ciphertext;
    const number = (employer?.results[0] as EmployerNumber | undefined) ?? null;
    const row = (place?.results[0] as PlaceRow | undefined) ?? null;
    if (sealed === undefined || number === null || row === null) return null;
    const nationalNumber = await this.cipher.decrypt(sealed, submission.workerId);
    if (nationalNumber === null) return null;
    return {
      nationalNumber,
      employer: { kind: number.kind, number: number.number },
      placeOfWork: toPlace(row),
    };
  }
}
