/** A throwaway Node.js host for tests: migrated SQLite with the demo seed, and a test S3 server. */
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createNodeHost, type NodeHost, type NodeHostConfig } from '../../src/node/host';
import { applyMigrations } from '../../src/node/migrations';
import { SqliteD1Database } from '../../src/node/sqlite-d1';
import { S3TestServer } from './s3-test-server';

export const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const MIGRATIONS = join(REPO, 'database/migrations');
export const CREDENTIALS = {
  accessKeyId: 'TESTKEYEXAMPLE',
  secretAccessKey: 'test-secret-not-a-real-key',
  region: 'test-region-1',
};

export interface TestHost {
  readonly host: NodeHost;
  readonly s3: S3TestServer;
  readonly dir: string;
  readonly origin: string;
  stop(): Promise<void>;
}

/** Creates the database file with every migration and the synthetic demo seed. */
export function seededDatabase(path: string): void {
  const database = new SqliteD1Database(path);
  try {
    applyMigrations(database.handle, MIGRATIONS);
    database.handle.exec(readFileSync(join(REPO, 'database/seed/demo.sql'), 'utf8'));
  } finally {
    database.close();
  }
}

export async function startTestHost(overrides: Partial<NodeHostConfig> = {}): Promise<TestHost> {
  const dir = mkdtempSync(join(tmpdir(), 'flie-node-host-'));
  const databasePath = join(dir, 'flie.sqlite');
  seededDatabase(databasePath);
  // A stand-in for the built app, with the app's real _headers file.
  const staticDir = join(dir, 'app');
  mkdirSync(staticDir);
  writeFileSync(join(staticDir, 'index.html'), '<!doctype html><flie-root></flie-root>');
  copyFileSync(join(REPO, 'frontend/public/_headers'), join(staticDir, '_headers'));
  const s3 = await new S3TestServer('flie-files', CREDENTIALS).start();
  const host = createNodeHost({
    databasePath,
    migrationsDir: MIGRATIONS,
    staticDir,
    s3: { endpoint: s3.endpoint, bucket: 'flie-files', ...CREDENTIALS },
    variables: { DEV_SIGN_IN: 'enabled' },
    ...overrides,
  });
  const port = await host.listen(0, '127.0.0.1');
  return {
    host,
    s3,
    dir,
    origin: `http://127.0.0.1:${String(port)}`,
    async stop() {
      await host.close();
      await s3.stop();
      rmSync(dir, { recursive: true, force: true });
    },
  };
}
