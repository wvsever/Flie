import type { PrivacyLogStore } from '../../application/privacy-log';
import {
  PRIVACY_LOG_MAX,
  type AuthorityAnswer,
  type PrivacyLogEntry,
  type RequestType,
} from '../../domain/privacy-log';

interface Row {
  id: string;
  kind: 'request' | 'incident';
  received_on: string | null;
  request_type: RequestType | null;
  worker_id: string | null;
  who: string | null;
  extended: number;
  noticed_at: string | null;
  authority: AuthorityAnswer | null;
  authority_at: string | null;
  people_told_on: string | null;
  note: string | null;
  closed_on: string | null;
  version: number;
  created_at: string;
}

const COLUMNS = [
  'received_on',
  'request_type',
  'worker_id',
  'who',
  'extended',
  'noticed_at',
  'authority',
  'authority_at',
  'people_told_on',
  'note',
  'closed_on',
] as const;

/** The values of COLUMNS, in the same order. */
const values = (one: PrivacyLogEntry): (string | number | null)[] =>
  one.kind === 'request'
    ? [
        one.receivedOn,
        one.requestType,
        one.workerId,
        one.who,
        one.extended ? 1 : 0,
        null,
        null,
        null,
        null,
        one.note,
        one.closedOn,
      ]
    : [
        null,
        null,
        null,
        null,
        0,
        one.noticedAt,
        one.authority,
        one.authorityAt,
        one.peopleToldOn,
        one.note,
        one.closedOn,
      ];

function toEntry(r: Row): PrivacyLogEntry {
  const shared = {
    id: r.id,
    note: r.note,
    closedOn: r.closed_on,
    version: r.version,
    recordedAt: r.created_at,
  };
  // The table's CHECK keeps a request's day and type, and an incident's instant, always there.
  return r.kind === 'request'
    ? {
        ...shared,
        kind: 'request',
        receivedOn: r.received_on ?? '',
        requestType: r.request_type ?? 'other',
        workerId: r.worker_id,
        who: r.who,
        extended: r.extended === 1,
      }
    : {
        ...shared,
        kind: 'incident',
        noticedAt: r.noticed_at ?? '',
        authority: r.authority ?? 'open',
        authorityAt: r.authority_at,
        peopleToldOn: r.people_told_on,
      };
}

/**
 * The log of privacy requests and data incidents (BC63, ADR 0119). Each change is written with its
 * audit event, which holds the line's kind and version only: not the person or anything typed.
 */
export class D1PrivacyLogStore implements PrivacyLogStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<PrivacyLogEntry[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM privacy_log
         ORDER BY closed_on IS NOT NULL, coalesce(received_on, noticed_at) DESC, id
         LIMIT ${String(PRIVACY_LOG_MAX)}`,
      )
      .all<Row>();
    return rows.results.map(toEntry);
  }

  async count(): Promise<number> {
    return (await this.db.prepare('SELECT count(*) AS n FROM privacy_log').first<number>('n')) ?? 0;
  }

  async get(id: string): Promise<PrivacyLogEntry | null> {
    const row = await this.db
      .prepare('SELECT * FROM privacy_log WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toEntry(row);
  }

  /** Written only for a line at that version, so a refused change leaves no event. */
  private audit(
    action: string,
    id: string,
    version: number | null,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'privacy-log', id, ?5, json_object('kind', kind, 'version', version)
         FROM privacy_log WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  async add(entry: PrivacyLogEntry, actorId: string): Promise<'added' | 'duplicate'> {
    const at = entry.recordedAt;
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO privacy_log (id, kind, ${COLUMNS.join(', ')}, created_at, updated_at)
             VALUES (?, ?, ${COLUMNS.map(() => '?').join(', ')}, ?, ?)`,
          )
          .bind(entry.id, entry.kind, ...values(entry), at, at),
        this.audit('privacy-log.added', entry.id, null, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(entry: PrivacyLogEntry, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE privacy_log SET ${COLUMNS.map((column) => `${column} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(entry), at, entry.id, entry.version),
      this.audit('privacy-log.changed', entry.id, entry.version + 1, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists.
    const [, result] = await this.db.batch([
      this.audit('privacy-log.removed', id, null, actorId, at),
      this.db.prepare('DELETE FROM privacy_log WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
