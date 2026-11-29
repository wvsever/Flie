import { env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';
import seedSql from '../../../database/seed/demo.sql?raw';
import { newObjectKey } from '../../src/application/object-keys';
import { D1DatabaseProbe } from '../../src/worker/adapters/d1-database-probe';
import { R2ObjectStore } from '../../src/worker/adapters/r2-object-store';

/** D1 exec() runs one statement per line, so drop comments and join lines. */
function singleLineStatements(sql: string): string {
  return sql
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('--'))
    .join(' ');
}

describe('local D1 migration', () => {
  it('creates the company_settings table and the probe succeeds', async () => {
    await expect(new D1DatabaseProbe(env.DB).ping()).resolves.toBeUndefined();
  });

  it('applies the synthetic demo seed idempotently', async () => {
    await env.DB.exec(singleLineStatements(seedSql));
    await env.DB.exec(singleLineStatements(seedSql));
    const rows = await env.DB.prepare(
      'SELECT id, display_name AS displayName FROM company_settings',
    ).all();
    expect(rows.results).toEqual([{ id: 1, displayName: 'Example Construction (demo)' }]);
  });

  it('allows only one company row per installation', async () => {
    const insert = env.DB.prepare(
      "INSERT INTO company_settings (id, display_name, created_at, updated_at) VALUES (?, 'Second company', 'x', 'x')",
    );
    await expect(insert.bind(2).run()).rejects.toThrow(/CHECK constraint failed/);
  });

  it('rejects an empty display name', async () => {
    const insert = env.DB.prepare(
      "INSERT INTO company_settings (id, display_name, created_at, updated_at) VALUES (1, '', 'x', 'x')",
    );
    await expect(insert.run()).rejects.toThrow(/CHECK constraint failed/);
  });
});

describe('local private R2 object store', () => {
  const store = new R2ObjectStore(env.FILES);

  it('round-trips an object by random key', async () => {
    const key = newObjectKey('smoke');
    const payload = new TextEncoder().encode('synthetic smoke payload');
    await store.put(key, payload, { contentType: 'text/plain' });

    const stored = await store.get(key);
    expect(stored).not.toBeNull();
    expect(stored?.size).toBe(payload.byteLength);
    expect(stored?.contentType).toBe('text/plain');
    expect(await new Response(stored?.body).text()).toBe('synthetic smoke payload');

    await store.delete(key);
    expect(await store.get(key)).toBeNull();
  });

  it('returns null for a missing object', async () => {
    expect(await store.get(newObjectKey('smoke'))).toBeNull();
  });
});
