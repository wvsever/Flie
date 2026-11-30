/**
 * Applies database/migrations to a SQLite file the way `wrangler d1 migrations apply` does
 * (REL2, ADR 0022): files in name order, each in its own transaction, recorded in the same
 * `d1_migrations` table. A D1 export carries that table, so an imported database continues
 * from the migrations it already has.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';

const LOG_TABLE = `CREATE TABLE IF NOT EXISTS d1_migrations(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)`;

export function migrationFiles(directory: string): string[] {
  return readdirSync(directory)
    .filter((name) => name.endsWith('.sql'))
    .sort();
}

/** Migration files not yet recorded as applied. */
export function pendingMigrations(db: DatabaseSync, directory: string): string[] {
  db.exec(LOG_TABLE);
  const applied = new Set(
    (db.prepare('SELECT name FROM d1_migrations').all() as { name: string }[]).map(
      (row) => row.name,
    ),
  );
  return migrationFiles(directory).filter((name) => !applied.has(name));
}

/** Applies every pending migration and returns their names; stops at the first failure. */
export function applyMigrations(db: DatabaseSync, directory: string): string[] {
  const pending = pendingMigrations(db, directory);
  const record = db.prepare('INSERT INTO d1_migrations (name) VALUES (?)');
  for (const name of pending) {
    const sql = readFileSync(join(directory, name), 'utf8');
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(sql);
      record.run(name);
      db.exec('COMMIT');
    } catch (error: unknown) {
      db.exec('ROLLBACK');
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`migration ${name} failed: ${detail}`, { cause: error });
    }
  }
  return pending;
}
