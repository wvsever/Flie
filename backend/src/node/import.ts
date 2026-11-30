/**
 * Moves a Cloudflare installation to the Node host (REL2, ADR 0020): a `wrangler d1 export`
 * file becomes a new SQLite file, and every photo object the database lists as stored goes
 * into the S3-compatible bucket. Every object is checked against the SHA-256 the database
 * recorded when it was uploaded, before it is written and again after it is read back.
 *
 * Input is the backup the runbook in docs/deployment.md produces: the export and a directory of
 * objects, each saved under its key or under its key with "/" replaced by "_".
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pendingMigrations } from './migrations';
import { S3Bucket, type S3BucketConfig } from './s3-bucket';
import { SqliteD1Database } from './sqlite-d1';

export interface ImportOptions {
  readonly d1Export: string;
  readonly objectsDir: string;
  /** Must not exist yet: an import never writes over a database. */
  readonly databasePath: string;
  readonly migrationsDir: string;
  readonly s3: S3BucketConfig;
}

export interface ImportReport {
  readonly ok: boolean;
  readonly tables: number;
  readonly rows: number;
  readonly photos: number;
  readonly bytes: number;
  readonly missing: readonly string[];
  readonly mismatched: readonly string[];
  readonly pendingMigrations: readonly string[];
  readonly problems: readonly string[];
}

const sha256 = (bytes: Uint8Array): string => createHash('sha256').update(bytes).digest('hex');

function objectFile(directory: string, key: string): string | null {
  for (const candidate of [join(directory, key), join(directory, key.replaceAll('/', '_'))])
    if (existsSync(candidate)) return candidate;
  return null;
}

export async function importInstallation(options: ImportOptions): Promise<ImportReport> {
  if (existsSync(options.databasePath))
    throw new Error('the database file already exists; an import only creates a new one');
  const database = new SqliteD1Database(options.databasePath);
  const problems: string[] = [];
  try {
    const db = database.handle;
    const sql = readFileSync(options.d1Export, 'utf8');
    const wrapped = !/^\s*BEGIN\b/im.test(sql);
    if (wrapped) db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(sql);
      if (wrapped) db.exec('COMMIT');
    } catch (error: unknown) {
      if (wrapped && db.isTransaction) db.exec('ROLLBACK');
      throw error;
    }

    const integrity = db.prepare('PRAGMA integrity_check').all() as { integrity_check: string }[];
    if (integrity[0]?.integrity_check !== 'ok') problems.push('SQLite integrity check failed');
    if (db.prepare('PRAGMA foreign_key_check').all().length > 0)
      problems.push('the export has rows whose references are missing');

    const tables = (
      db
        .prepare(
          "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%'",
        )
        .all() as { name: string }[]
    ).map((row) => row.name);
    let rows = 0;
    for (const table of tables)
      rows += (
        db.prepare(`SELECT COUNT(*) AS n FROM "${table.replaceAll('"', '""')}"`).get() as {
          n: number;
        }
      ).n;

    const photos = db
      .prepare(
        "SELECT object_key, sha256, content_type FROM work_order_photos WHERE state = 'stored' ORDER BY object_key",
      )
      .all() as { object_key: string; sha256: string; content_type: string }[];
    const bucket = new S3Bucket(options.s3);
    const missing: string[] = [];
    const mismatched: string[] = [];
    let bytes = 0;
    for (const photo of photos) {
      const file = objectFile(options.objectsDir, photo.object_key);
      if (file === null) {
        missing.push(photo.object_key);
        continue;
      }
      const content = new Uint8Array(readFileSync(file));
      if (sha256(content) !== photo.sha256) {
        mismatched.push(photo.object_key);
        continue;
      }
      await bucket.put(photo.object_key, content, {
        httpMetadata: { contentType: photo.content_type },
      });
      // Read back: the adapter checks the stored hash, and this checks the database's.
      const stored = await bucket.get(photo.object_key);
      const back = stored === null ? null : new Uint8Array(await stored.arrayBuffer());
      if (back === null || sha256(back) !== photo.sha256) mismatched.push(photo.object_key);
      else bytes += back.byteLength;
    }
    if (missing.length > 0) problems.push(`${String(missing.length)} photo object(s) missing`);
    if (mismatched.length > 0)
      problems.push(`${String(mismatched.length)} photo object(s) do not match their checksum`);

    return {
      ok: problems.length === 0,
      tables: tables.length,
      rows,
      photos: photos.length - missing.length - mismatched.length,
      bytes,
      missing,
      mismatched,
      pendingMigrations: pendingMigrations(db, options.migrationsDir),
      problems,
    };
  } finally {
    database.close();
  }
}
