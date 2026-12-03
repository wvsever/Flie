import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const migrationsDir = fileURLToPath(new URL('../database/migrations', import.meta.url));

export default defineConfig(async () => {
  const migrations = await readD1Migrations(migrationsDir);
  return {
    plugins: [
      // Wrangler imports .sql files as text; do the same here so the Worker's demo seed loads.
      {
        name: 'sql-as-text',
        transform(code: string, id: string) {
          return id.endsWith('.sql') ? { code: `export default ${JSON.stringify(code)};` } : null;
        },
      },
      cloudflareTest({
        wrangler: { configPath: './wrangler.jsonc' },
        remoteBindings: false,
        miniflare: {
          bindings: { TEST_MIGRATIONS: migrations },
        },
      }),
    ],
    test: {
      setupFiles: ['./test/apply-migrations.ts'],
      // The Node.js host's tests need Node itself: vitest.node-host.config.ts runs them. Domain and
      // application tests use no runtime API: vitest.unit.config.ts runs them in plain Node.
      exclude: ['test/node/**', 'test/domain/**', 'test/application/**', '**/node_modules/**'],
      passWithNoTests: false,
    },
  };
});
