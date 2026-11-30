/**
 * Command line for the Node.js host (REL2, ADR 0022). Built into one file by
 * `npm run build:node -w backend`; see docs/node-host.md.
 *
 *   node flie-node.mjs migrate       apply pending migrations to the SQLite file
 *   node flie-node.mjs serve         serve the app and API, and run maintenance daily at 03:17 UTC
 *   node flie-node.mjs maintenance   run the daily maintenance once and exit
 *   node flie-node.mjs import --d1-export <file.sql> --objects <dir>
 *                                    create the SQLite file from a D1 export and copy the photos
 *
 * Configuration comes from environment variables only (secrets included), never from a file in
 * the repository.
 */
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import {
  createNodeHost,
  untilNextMaintenance,
  WORKER_VARIABLES,
  type WorkerVariables,
} from './host';
import { importInstallation } from './import';
import { applyMigrations } from './migrations';
import type { S3BucketConfig } from './s3-bucket';
import { SqliteD1Database } from './sqlite-d1';

function setting(name: string, fallback?: string): string {
  const value = process.env[name];
  if (value !== undefined && value !== '') return value;
  if (fallback !== undefined) return fallback;
  throw new Error(`${name} is not set`);
}

function s3Config(): S3BucketConfig | undefined {
  const endpoint = process.env['FLIE_S3_ENDPOINT'];
  if (endpoint === undefined || endpoint === '') return undefined;
  return {
    endpoint,
    bucket: setting('FLIE_S3_BUCKET'),
    region: setting('FLIE_S3_REGION', 'us-east-1'),
    accessKeyId: setting('FLIE_S3_ACCESS_KEY_ID'),
    secretAccessKey: setting('FLIE_S3_SECRET_ACCESS_KEY'),
  };
}

function workerVariables(): WorkerVariables {
  const variables: WorkerVariables = {};
  for (const name of WORKER_VARIABLES) {
    const value = process.env[name];
    if (value !== undefined) variables[name] = value;
  }
  return variables;
}

const log = (entry: Record<string, unknown>): void => {
  console.log(JSON.stringify(entry));
};

async function main(): Promise<void> {
  const [command, ...rest] = process.argv.slice(2);
  const databasePath = resolve(setting('FLIE_DATABASE'));
  const migrationsDir = resolve(setting('FLIE_MIGRATIONS', 'database/migrations'));

  switch (command) {
    case 'migrate': {
      const database = new SqliteD1Database(databasePath);
      try {
        const applied = applyMigrations(database.handle, migrationsDir);
        log({ level: 'info', message: 'migrations applied', count: applied.length, applied });
      } finally {
        database.close();
      }
      return;
    }
    case 'import': {
      const { values } = parseArgs({
        args: rest,
        options: { 'd1-export': { type: 'string' }, objects: { type: 'string' } },
      });
      const s3 = s3Config();
      if (values['d1-export'] === undefined || values.objects === undefined || s3 === undefined)
        throw new Error('import needs --d1-export, --objects and the FLIE_S3_* settings');
      const report = await importInstallation({
        d1Export: resolve(values['d1-export']),
        objectsDir: resolve(values.objects),
        databasePath,
        migrationsDir,
        s3,
      });
      log({ level: report.ok ? 'info' : 'error', message: 'import', ...report });
      if (!report.ok) process.exitCode = 1;
      return;
    }
    case 'maintenance':
    case 'serve': {
      const s3 = s3Config();
      const host = createNodeHost({
        databasePath,
        migrationsDir,
        staticDir: resolve(setting('FLIE_STATIC_DIR', 'frontend/dist/frontend/browser')),
        ...(s3 === undefined ? {} : { s3 }),
        variables: workerVariables(),
        ...(process.env['FLIE_PUBLIC_ORIGIN'] === undefined
          ? {}
          : { publicOrigin: process.env['FLIE_PUBLIC_ORIGIN'] }),
      });
      if (command === 'maintenance') {
        try {
          await host.maintenance();
        } finally {
          await host.close();
        }
        return;
      }
      const port = await host.listen(
        Number(setting('FLIE_PORT', '8787')),
        setting('FLIE_LISTEN', '127.0.0.1'),
      );
      log({ level: 'info', message: 'listening', port, photoStorage: s3 !== undefined });
      let timer: NodeJS.Timeout | undefined;
      const schedule = (): void => {
        timer = setTimeout(() => {
          host
            .maintenance()
            .catch((error: unknown) => {
              const detail = error instanceof Error ? error.message : 'non-error thrown';
              log({ level: 'error', message: 'maintenance failed', detail });
            })
            .finally(schedule);
        }, untilNextMaintenance(Date.now()));
      };
      if (process.env['FLIE_MAINTENANCE'] !== 'off') schedule();
      const stop = (): void => {
        clearTimeout(timer);
        void host.close().then(() => process.exit(0));
      };
      process.once('SIGTERM', stop);
      process.once('SIGINT', stop);
      return;
    }
    default:
      throw new Error('usage: flie-node.mjs migrate | serve | maintenance | import');
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
