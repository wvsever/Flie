import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Domain and application tests that use no Worker API run in plain Node (vitest.unit.config.ts),
 * about 8 seconds faster than in workerd; the ones that import `cloudflare:` stay in workerd
 * (vitest.config.ts). Decided per file from its imports, so a new test lands in the right runtime.
 */
export const plainNodeTests: readonly string[] = ['test/domain', 'test/application'].flatMap(
  (dir) =>
    readdirSync(fileURLToPath(new URL(dir, import.meta.url)), { recursive: true })
      .map((file) => `${dir}/${String(file).replaceAll('\\', '/')}`)
      .filter((file) => file.endsWith('.test.ts'))
      .filter(
        (file) =>
          !/from ['"]cloudflare:/.test(readFileSync(new URL(file, import.meta.url), 'utf8')),
      ),
);
