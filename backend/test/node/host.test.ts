import type { IncomingMessage } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createNodeHost, toRequest, untilNextMaintenance } from '../../src/node/host';
import { pendingMigrations } from '../../src/node/migrations';
import { ObjectIntegrityError, S3Bucket } from '../../src/node/s3-bucket';
import { SqliteD1Database } from '../../src/node/sqlite-d1';
import { sigV4Signature, S3TestServer } from './s3-test-server';
import { CREDENTIALS, MIGRATIONS, seededDatabase, startTestHost, type TestHost } from './support';

const ADMIN = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01';
const ROBIN_USER = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(500).fill(9)]);

describe('SQLite in place of D1', () => {
  const db = new SqliteD1Database(':memory:');
  beforeAll(async () => {
    await db.exec(
      'CREATE TABLE parent (id TEXT PRIMARY KEY, n INTEGER, flag INTEGER); CREATE TABLE child (id TEXT PRIMARY KEY, parent_id TEXT NOT NULL REFERENCES parent(id))',
    );
  });

  it('returns D1-shaped results, binds booleans as numbers and refuses undefined', async () => {
    const inserted = await db
      .prepare('INSERT INTO parent VALUES (?, ?, ?)')
      .bind('a', 1, true)
      .run();
    expect(inserted).toMatchObject({ success: true, results: [], meta: { changes: 1 } });
    expect(await db.prepare('SELECT * FROM parent').first()).toEqual({ id: 'a', n: 1, flag: 1 });
    expect(await db.prepare('SELECT n FROM parent WHERE id = ?').bind('a').first('n')).toBe(1);
    expect(await db.prepare('SELECT * FROM parent WHERE id = ?').bind('zz').first()).toBeNull();
    expect(await db.prepare('SELECT id, n FROM parent').raw()).toEqual([['a', 1]]);
    expect(() => db.prepare('SELECT ?').bind(undefined)).toThrow(/D1_TYPE_ERROR/);
    const updated = await db.prepare('UPDATE parent SET n = n + 1').run();
    expect(updated.meta.changes).toBe(1);
    const read = await db.prepare('SELECT * FROM parent').all();
    expect(read.meta.changes).toBe(0);
  });

  it('rolls a whole batch back on any error, keeping SQLite’s constraint message', async () => {
    await expect(
      db.batch([
        db.prepare('INSERT INTO parent VALUES (?, ?, ?)').bind('b', 2, false),
        db.prepare('INSERT INTO parent VALUES (?, ?, ?)').bind('a', 3, false),
      ]),
    ).rejects.toThrow(/UNIQUE constraint failed/);
    expect(await db.prepare("SELECT * FROM parent WHERE id = 'b'").first()).toBeNull();
    await expect(
      db.prepare('INSERT INTO child VALUES (?, ?)').bind('c', 'missing').run(),
    ).rejects.toThrow(/FOREIGN KEY/);
  });

  it('checks deferred foreign keys at the end of a batch, as the demo reset needs', async () => {
    const results = await db.batch([
      db.prepare('PRAGMA defer_foreign_keys = ON'),
      db.prepare("INSERT INTO child VALUES ('c1', 'later')"),
      db.prepare("INSERT INTO parent VALUES ('later', 0, 0)"),
    ]);
    expect(results.map((result) => result.meta.changes)).toEqual([0, 1, 1]);
  });
});

describe('the Node.js host', () => {
  let running: TestHost;
  beforeAll(async () => {
    running = await startTestHost();
  });
  afterAll(async () => {
    await running.stop();
  });

  const call = (path: string, init: RequestInit = {}): Promise<Response> =>
    fetch(`${running.origin}${path}`, init);
  const signIn = async (userId: string): Promise<string> => {
    const response = await call('/api/v1/dev/sign-in', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ userId }),
    });
    return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
  };

  it('serves the app with the security headers from its _headers file, and nothing outside it', async () => {
    const page = await call('/');
    expect(page.headers.get('content-security-policy')).toContain("default-src 'self'");
    expect(page.headers.get('x-frame-options')).toBe('DENY');
    expect(page.headers.get('content-type')).toBe('text/html; charset=utf-8');
    for (const path of ['/_headers', '/%2e%2e/flie.sqlite', '/..%2fflie.sqlite', '/.env']) {
      const response = await call(path);
      expect(await response.text(), path).toBe('<!doctype html><flie-root></flie-root>');
    }
  });

  it('keeps photos in the bucket, and refuses to serve one whose bytes changed', async () => {
    const [admin, robin] = [await signIn(ADMIN), await signIn(ROBIN_USER)];
    const post = (path: string, cookie: string, body: unknown): Promise<Response> =>
      call(path, {
        method: 'POST',
        headers: { cookie, 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
        body: JSON.stringify(body),
      });
    type Order = { id: string; version: number };
    const orderOf = async (response: Promise<Response>): Promise<Order> =>
      (await (await response).json<{ workOrder: Order }>()).workOrder;
    let order = await orderOf(
      post(`/api/v1/worksites/${HARBOUR}/work-orders`, admin, {
        id: crypto.randomUUID(),
        title: 'Integrity (demo)',
        plannedOn: new Date().toISOString().slice(0, 10),
      }),
    );
    for (const [action, cookie, extra] of [
      ['assign', admin, { workerId: ROBIN }],
      ['start', robin, {}],
    ] as const)
      order = await orderOf(
        post(`/api/v1/work-orders/${order.id}/actions`, cookie, {
          mutationId: crypto.randomUUID(),
          action,
          version: order.version,
          ...extra,
        }),
      );
    const path = `/api/v1/work-orders/${order.id}/photos/${crypto.randomUUID()}`;
    const stored = await call(path, {
      method: 'PUT',
      headers: { cookie: robin, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: JPEG,
    });
    expect(stored.status).toBe(201);
    const keys = [...running.s3.objects.keys()];
    expect(keys).toHaveLength(1);
    expect(keys[0]).toMatch(/^photos\/[0-9a-f-]{36}$/);
    expect(running.s3.objects.get(keys[0] ?? '')?.metadata['x-amz-meta-sha256']).toMatch(
      /^[0-9a-f]{64}$/,
    );

    running.s3.corrupt(keys[0] ?? '');
    const corrupted = await call(path, { headers: { cookie: robin } });
    expect(corrupted.status).toBe(500);
    expect(new Uint8Array(await corrupted.arrayBuffer())).not.toEqual(JPEG);
    expect(running.s3.refusals).toEqual([]);
  });

  it('runs the daily maintenance at 03:17 UTC', () => {
    expect(untilNextMaintenance(Date.parse('2026-06-01T03:00:00Z'))).toBe(17 * 60_000);
    expect(untilNextMaintenance(Date.parse('2026-06-01T03:17:00Z'))).toBe(24 * 3_600_000);
  });
});

describe('the S3-compatible bucket', () => {
  let server: S3TestServer;
  let bucket: S3Bucket;
  beforeAll(async () => {
    server = await new S3TestServer('bucket', CREDENTIALS).start();
    bucket = new S3Bucket({ endpoint: server.endpoint, bucket: 'bucket', ...CREDENTIALS });
  });
  afterAll(async () => {
    await server.stop();
  });

  it('puts, reads, lists in pages and deletes, all signed', async () => {
    for (const name of ['a', 'b', 'c']) await bucket.put(`photos/${name}`, `body ${name}`);
    expect(await (await bucket.get('photos/b'))?.text()).toBe('body b');
    expect((await bucket.head('photos/c'))?.size).toBe(6);
    const first = await bucket.list({ limit: 2 });
    expect(first).toMatchObject({
      truncated: true,
      objects: [{ key: 'photos/a' }, { key: 'photos/b' }],
    });
    const second = await bucket.list({ limit: 2, cursor: first.cursor ?? '' });
    expect(second).toMatchObject({ truncated: false, objects: [{ key: 'photos/c', size: 6 }] });
    await bucket.delete(['photos/a', 'photos/b']);
    await bucket.delete('photos/missing');
    expect(await bucket.get('photos/a')).toBeNull();
    expect(await bucket.head('photos/a')).toBeNull();
    expect(server.refusals).toEqual([]);
  });

  it('notices a changed object on read', async () => {
    await bucket.put('photos/x', new Uint8Array([1, 2, 3]));
    server.corrupt('photos/x');
    await expect(bucket.get('photos/x')).rejects.toBeInstanceOf(ObjectIntegrityError);
  });

  it('is refused with the wrong secret, without revealing it', async () => {
    const wrong = new S3Bucket({
      endpoint: server.endpoint,
      bucket: 'bucket',
      ...CREDENTIALS,
      secretAccessKey: 'wrong-secret',
    });
    const failure = await wrong.put('photos/y', 'y').catch((error: unknown) => error);
    expect(String(failure)).toContain('SignatureDoesNotMatch');
    expect(String(failure)).not.toContain('wrong-secret');
    expect(server.objects.has('photos/y')).toBe(false);
  });

  it('checks signatures with the published algorithm (AWS GET object example)', () => {
    // From the Amazon S3 documentation, "Signature Calculations for the Authorization Header".
    expect(
      sigV4Signature({
        method: 'GET',
        path: '/test.txt',
        query: '',
        headers: {
          host: 'examplebucket.s3.amazonaws.com',
          range: 'bytes=0-9',
          'x-amz-content-sha256':
            'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          'x-amz-date': '20130524T000000Z',
        },
        signedHeaders: ['host', 'range', 'x-amz-content-sha256', 'x-amz-date'],
        payloadHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        amzDate: '20130524T000000Z',
        region: 'us-east-1',
        service: 's3',
        secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      }),
    ).toBe('f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41');
  });
});

describe('starting the host', () => {
  it('refuses to start while a migration is not applied', () => {
    const dir = mkdtempSync(join(tmpdir(), 'flie-node-pending-'));
    try {
      const path = join(dir, 'empty.sqlite');
      expect(() =>
        createNodeHost({ databasePath: path, migrationsDir: MIGRATIONS, staticDir: dir }),
      ).toThrow(/run the migrate command/);
      const database = new SqliteD1Database(path);
      expect(pendingMigrations(database.handle, MIGRATIONS)[0]).toBe('0001_company_settings.sql');
      database.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('refuses the development sign-in on anything but loopback', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'flie-node-dev-'));
    try {
      seededDatabase(join(dir, 'flie.sqlite'));
      const host = createNodeHost({
        databasePath: join(dir, 'flie.sqlite'),
        migrationsDir: MIGRATIONS,
        staticDir: dir,
        variables: { DEV_SIGN_IN: 'enabled' },
      });
      await expect(host.listen(0, '0.0.0.0')).rejects.toThrow(/loopback only/);
      await host.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('takes the client address from the connection, never from a request header', () => {
    const request = toRequest(
      {
        method: 'GET',
        url: '/api/v1/health',
        headers: { host: 'localhost', 'cf-connecting-ip': '203.0.113.9' },
        socket: { remoteAddress: '192.0.2.4' },
      } as unknown as IncomingMessage,
      'http://localhost',
    );
    expect(request.headers.get('cf-connecting-ip')).toBe('192.0.2.4');
  });
});
