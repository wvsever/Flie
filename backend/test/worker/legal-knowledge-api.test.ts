import { env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';
import registry from '../../../infrastructure/legal-knowledge/registry.sql?raw';
import { call, DEMO, resetDatabase, signIn } from '../support/api';
import { meteredD1, newMeter } from '../workload/metered-d1';

const asOf = '2026-12-19';
const id = 'lk-00000001-0000-4000-8000-000000000000';
const digest = 'a'.repeat(64);

function bytes(value: string): ArrayBuffer {
  const encoded = new TextEncoder().encode(value);
  const buffer = new ArrayBuffer(encoded.byteLength);
  new Uint8Array(buffer).set(encoded);
  return buffer;
}

async function fixture() {
  const objects = new Map<string, ArrayBuffer>();
  async function put(value: unknown) {
    const data = bytes(JSON.stringify(value));
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (b) =>
      b.toString(16).padStart(2, '0'),
    ).join('');
    objects.set(hash, data);
    return hash;
  }
  const provenance = {
    propositionId: id,
    propositionDigest: digest,
    mappingDigest: 'b'.repeat(64),
    baseCommit: 'c'.repeat(40),
    corpusDigest: 'd'.repeat(64),
    sourceRegistryDigest: 'e'.repeat(64),
    policyVersion: 'synthetic',
  };
  const mapping = {
    propositionId: id,
    propositionDigest: digest,
    kind: 'OBLIGATION',
    validFrom: '2026-01-01',
    validUntil: '2027-01-01',
    action: 'Synthetic action',
    timing: 'Before work',
    condition: {
      op: 'all',
      args: [
        { op: 'eq', field: 'actor', value: 'employer' },
        { op: 'gte', field: 'worksiteValueExclVatCents', value: 50000000 },
      ],
    },
    exceptions: { op: 'eq', field: 'exceptionApplies', value: true },
    transition: { op: 'eq', field: 'transitionalProvisionApplies', value: false },
  };
  const detail = await put({
    id,
    digest,
    kind: 'obligation',
    applicability: 'UNKNOWN',
    sourceReferences: ['example-act#example-passage'],
    approvedEvaluation: { engineVersion: '1.0.0', asOf, mapping, provenance },
  });
  const page = await put([{ id, digest, jurisdiction: 'BE', detailDigest: detail }]);
  const version = await put({
    schema: 'flie-legal-distribution-v2',
    domain: 'construction',
    asOf,
    trustedRetrievalVersion: '1.0.0',
    applicabilityVersion: '1.0.0',
    baseCommit: provenance.baseCommit,
    corpusDigest: provenance.corpusDigest,
    sourceRegistryDigest: provenance.sourceRegistryDigest,
    policyVersion: provenance.policyVersion,
    partitions: [{ kind: 'obligation', pages: [page] }],
  });
  for (const [hash, data] of objects) await env.FILES.put('legal/v2/objects/' + hash, data);
  await env.DB.prepare('INSERT INTO legal_knowledge_versions(version, as_of) VALUES (?, ?)')
    .bind(version, asOf)
    .run();
  return { version, page, detail, objects };
}

describe('legal knowledge D1/R2 and authorized API', () => {
  it('enforces access, evaluation, immutable revocation and measures a bounded workload', async () => {
    await resetDatabase();
    const statements = registry.match(/CREATE TABLE[\s\S]*?;|CREATE TRIGGER[\s\S]*?END;/g) ?? [];
    expect(statements).toHaveLength(4);
    for (const statement of statements) await env.DB.prepare(statement).run();
    const f = await fixture();
    const admin = await signIn(DEMO.admin);
    const worker = await signIn(DEMO.employee);
    const supervisor = await signIn(DEMO.supervisor);
    const meter = newMeter();
    const bindings = { LEGAL_DB: meteredD1(env.DB, meter), LEGAL_OBJECTS: env.FILES };
    const base = '/api/v1/legal-knowledge?version=' + f.version + '&asOf=' + asOf;
    const detail = base + '&kind=obligation&page=0&id=' + id;
    const facts = {
      actor: 'employer',
      worksiteValueExclVatCents: 50000000,
      exceptionApplies: false,
      transitionalProvisionApplies: false,
    };
    expect((await call(base, { env: bindings })).status).toBe(401);
    expect((await call(base, { cookie: worker, env: bindings })).status).toBe(403);
    expect((await call(base, { cookie: supervisor, env: bindings })).status).toBe(403);
    expect((await call(base, { cookie: admin })).status).toBe(503);
    expect(meter.calls).toBe(0);
    const limited = await call(base, {
      cookie: admin,
      env: {
        ...bindings,
        MUTATION_RATE_LIMIT: { limit: () => Promise.resolve({ success: false }) },
      },
    });
    expect(limited.status).toBe(429);
    expect(meter.calls).toBe(0);

    const evalFacts = (body: unknown) =>
      call(detail, { method: 'POST', cookie: admin, body, env: bindings });
    const applied = await evalFacts(facts);
    expect(applied.status).toBe(200);
    expect(applied.headers.get('cache-control')).toBe('no-store');
    expect(applied.headers.get('etag')).toBeNull();
    expect(await applied.json()).toMatchObject({
      data: { state: 'APPLIES', action: 'Synthetic action' },
    });
    expect(
      await (await evalFacts({ ...facts, worksiteValueExclVatCents: 49999999 })).json(),
    ).toMatchObject({ data: { state: 'NOT_APPLICABLE' } });
    expect(await (await evalFacts({ ...facts, exceptionApplies: true })).json()).toMatchObject({
      data: { state: 'NOT_APPLICABLE' },
    });
    expect(
      await (await evalFacts({ ...facts, transitionalProvisionApplies: true })).json(),
    ).toMatchObject({ data: { state: 'NOT_APPLICABLE' } });
    expect(await (await evalFacts({ ...facts, exceptionApplies: null })).json()).toMatchObject({
      data: { state: 'UNKNOWN', unresolvedInformation: ['exceptionApplies'] },
    });
    expect((await evalFacts({ mapping: {} })).status).toBe(400);
    expect((await evalFacts({ actor: 'x'.repeat(9000) })).status).toBe(413);
    expect(
      (await call(base.replace(asOf, '2026-02-30'), { cookie: admin, env: bindings })).status,
    ).toBe(400);

    const latency: number[] = [];
    let objectReads = 0;
    let contextBytes = 0;
    let storageReadBytes = 0;
    const before = meter.calls;
    const beforeRows = meter.rowsRead;
    for (let i = 0; i < 30; i++) {
      const start = performance.now();
      const path = i % 3 === 0 ? base : i % 3 === 1 ? base + '&kind=obligation' : detail;
      const response = await call(path, { cookie: admin, env: bindings });
      expect(response.status).toBe(200);
      const data = await response.arrayBuffer();
      latency.push(performance.now() - start);
      objectReads += Number(response.headers.get('X-Flie-Object-Reads'));
      storageReadBytes += Number(response.headers.get('X-Flie-Object-Bytes'));
      contextBytes += data.byteLength;
    }
    latency.sort((a, b) => a - b);
    const percentile = (p: number) => latency[Math.ceil(latency.length * p) - 1];
    const bundleBytes = [...f.objects.values()].reduce((sum, object) => sum + object.byteLength, 0);
    expect(meter.calls - before).toBe(30);
    expect(meter.rowsRead - beforeRows).toBeLessThanOrEqual(60);
    expect(objectReads).toBe(60);
    console.log(
      JSON.stringify({
        metric: 'legal-knowledge-emulator',
        requests: latency.length,
        wallMilliseconds: { p50: percentile(0.5), p95: percentile(0.95), p99: percentile(0.99) },
        d1RegistryQueries: meter.calls - before,
        d1RegistryRowsRead: meter.rowsRead - beforeRows,
        r2ObjectReads: objectReads,
        r2ObjectReadBytes: storageReadBytes,
        contextBytes,
        bundleBytes,
        tokenCount: null,
        edgeCpuMilliseconds: null,
      }),
    );
    const response = await call(detail, { cookie: admin, env: bindings });
    const etag = response.headers.get('etag') ?? '';
    expect(
      (await call(detail, { cookie: admin, env: bindings, headers: { 'if-none-match': etag } }))
        .status,
    ).toBe(304);
    await env.DB.prepare('UPDATE legal_knowledge_versions SET revoked=1 WHERE version=?')
      .bind(f.version)
      .run();
    expect(
      (await call(detail, { cookie: admin, env: bindings, headers: { 'if-none-match': etag } }))
        .status,
    ).toBe(404);
    await expect(
      env.DB.prepare('UPDATE legal_knowledge_versions SET revoked=0 WHERE version=?')
        .bind(f.version)
        .run(),
    ).rejects.toThrow();
    await expect(
      env.DB.prepare(
        'INSERT OR REPLACE INTO legal_knowledge_versions(version, as_of, revoked) VALUES (?, ?, 0)',
      )
        .bind(f.version, asOf)
        .run(),
    ).rejects.toThrow();
    await expect(
      env.DB.prepare('DELETE FROM legal_knowledge_versions WHERE version=?').bind(f.version).run(),
    ).rejects.toThrow();
  }, 30000);
});
