import type { BankruptcyStore } from '../../application/bankruptcy-files';
import {
  FILES_MAX,
  type BankruptcyFile,
  type ClaimLine,
  type ClaimLineKind,
  type PartyKind,
} from '../../domain/bankruptcy-files';

interface FileRow {
  id: string;
  party_kind: PartyKind;
  party_name: string;
  company_number: string | null;
  judgment_on: string;
  claim_by: string | null;
  court: string | null;
  trustee: string | null;
  entered_on: string | null;
  reference: string | null;
  closed_on: string | null;
  version: number;
}
interface LineRow {
  file_id: string;
  kind: ClaimLineKind;
  invoice_id: string | null;
  description: string;
  amount_cents: number | null;
}

const COLUMNS: Readonly<
  Record<Exclude<keyof FileRow, 'id' | 'version'>, (file: BankruptcyFile) => string | null>
> = {
  party_kind: (f) => f.partyKind,
  party_name: (f) => f.partyName,
  company_number: (f) => f.companyNumber,
  judgment_on: (f) => f.judgmentOn,
  claim_by: (f) => f.claimBy,
  court: (f) => f.court,
  trustee: (f) => f.trustee,
  entered_on: (f) => f.enteredOn,
  reference: (f) => f.reference,
  closed_on: (f) => f.closedOn,
};
const NAMES = Object.keys(COLUMNS);
const values = (file: BankruptcyFile): (string | null)[] =>
  Object.values(COLUMNS).map((read) => read(file));

const toFile = (r: FileRow, lines: readonly ClaimLine[]): BankruptcyFile => ({
  id: r.id,
  partyKind: r.party_kind,
  partyName: r.party_name,
  companyNumber: r.company_number,
  judgmentOn: r.judgment_on,
  claimBy: r.claim_by,
  court: r.court,
  trustee: r.trustee,
  enteredOn: r.entered_on,
  reference: r.reference,
  closedOn: r.closed_on,
  lines,
  version: r.version,
});
const toLine = (r: LineRow): ClaimLine => ({
  kind: r.kind,
  invoiceId: r.invoice_id,
  description: r.description,
  amountCents: r.amount_cents,
});

/**
 * Files for a claim in a bankruptcy (BC77, ADR 0136). Each change is written with its audit event,
 * which holds the file's id and version only: not the party, a day or an amount.
 */
export class D1BankruptcyStore implements BankruptcyStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private async read(where: string, ...binds: string[]): Promise<BankruptcyFile[]> {
    const [files, lines] = await this.db.batch([
      this.db
        .prepare(
          `SELECT * FROM bankruptcy_files ${where}
           ORDER BY closed_on IS NOT NULL, judgment_on DESC, id LIMIT ${String(FILES_MAX)}`,
        )
        .bind(...binds),
      this.db
        .prepare(
          `SELECT * FROM bankruptcy_lines
           WHERE file_id IN (SELECT id FROM bankruptcy_files ${where}) ORDER BY file_id, position`,
        )
        .bind(...binds),
    ]);
    const rows = (lines?.results ?? []) as LineRow[];
    return ((files?.results ?? []) as FileRow[]).map((file) =>
      toFile(file, rows.filter((line) => line.file_id === file.id).map(toLine)),
    );
  }

  list(): Promise<BankruptcyFile[]> {
    return this.read('');
  }

  async get(id: string): Promise<BankruptcyFile | null> {
    return (await this.read('WHERE id = ?', id))[0] ?? null;
  }

  async count(): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM bankruptcy_files')
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async areIssuedInvoices(ids: readonly string[]): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT count(*) AS n FROM invoices WHERE kind = 'invoice' AND state = 'issued'
           AND id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(ids))
      .first<{ n: number }>();
    return row?.n === ids.length;
  }

  /** Written only for a file at that version, so a refused change leaves no event. */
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
         SELECT ?1, ?2, ?3, 'bankruptcy-file', id, ?5, json_object('version', version)
         FROM bankruptcy_files WHERE id = ?4 AND (?6 IS NULL OR (version = ?6 AND updated_at = ?5))`,
      )
      .bind(this.newId(), actorId, action, id, at, version);
  }

  /** The lines of a file, written only while it is at this version of this moment. */
  private lines(file: BankruptcyFile, version: number, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO bankruptcy_lines
           (file_id, position, kind, invoice_id, description, amount_cents)
         SELECT f.id, j.key + 1, j.value ->> 'kind', j.value ->> 'invoiceId',
           j.value ->> 'description', j.value ->> 'amountCents'
         FROM bankruptcy_files f, json_each(?2) j
         WHERE f.id = ?1 AND f.version = ?3 AND f.updated_at = ?4`,
      )
      .bind(file.id, JSON.stringify(file.lines), version, at);
  }

  async add(value: BankruptcyFile, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO bankruptcy_files (id, ${NAMES.join(', ')}, created_at, updated_at)
             VALUES (?, ${NAMES.map(() => '?').join(', ')}, ?, ?)`,
          )
          .bind(value.id, ...values(value), at, at),
        this.lines(value, 1, at),
        this.audit('bankruptcy-file.added', value.id, null, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(value: BankruptcyFile, actorId: string, at: string): Promise<boolean> {
    const next = value.version + 1;
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE bankruptcy_files SET ${NAMES.map((name) => `${name} = ?`).join(', ')},
             version = version + 1, updated_at = ? WHERE id = ? AND version = ?`,
        )
        .bind(...values(value), at, value.id, value.version),
      this.db
        .prepare(
          `DELETE FROM bankruptcy_lines WHERE file_id = (
             SELECT id FROM bankruptcy_files WHERE id = ? AND version = ? AND updated_at = ?)`,
        )
        .bind(value.id, next, at),
      this.lines(value, next, at),
      this.audit('bankruptcy-file.changed', value.id, next, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still exists.
    const [, , result] = await this.db.batch([
      this.audit('bankruptcy-file.removed', id, null, actorId, at),
      this.db.prepare('DELETE FROM bankruptcy_lines WHERE file_id = ?').bind(id),
      this.db.prepare('DELETE FROM bankruptcy_files WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async viewed(actorId: string, at: string, files: number): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'bankruptcy-files.viewed', 'bankruptcy-files', '1', ?, json_object('files', ?))`,
      )
      .bind(this.newId(), actorId, at, files)
      .run();
  }
}
