import { describe, expect, it } from 'vitest';
import { readLegalKnowledge, type LegalKnowledgeStore } from '../../src/worker/legal-knowledge';

const asOf = '2026-12-19';
const id = 'lk-00000001-0000-4000-8000-000000000000';

function encode(value: string): ArrayBuffer {
  const bytes = new TextEncoder().encode(value);
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return buffer;
}

async function fixture() {
  const objects = new Map<string, ArrayBuffer>();
  async function put(value: unknown) {
    const bytes = encode(JSON.stringify(value));
    const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), (b) =>
      b.toString(16).padStart(2, '0'),
    ).join('');
    objects.set(digest, bytes);
    return digest;
  }
  const digest = 'a'.repeat(64);
  const detail = await put({ id, digest, kind: 'obligation', applicability: 'UNKNOWN' });
  const page = await put([{ id, digest, jurisdiction: 'BE', detailDigest: detail }]);
  const version = await put({
    schema: 'flie-legal-distribution-v2',
    domain: 'construction',
    trustedRetrievalVersion: '1.0.0',
    applicabilityVersion: '1.0.0',
    baseCommit: 'b'.repeat(40),
    corpusDigest: 'c'.repeat(64),
    sourceRegistryDigest: 'd'.repeat(64),
    policyVersion: 'synthetic',
    asOf,
    partitions: [{ kind: 'obligation', pages: [page] }],
  });
  let active = true;
  const reads: string[] = [];
  const store: LegalKnowledgeStore = {
    published(v, date) {
      return Promise.resolve(active && v === version && date === asOf);
    },
    read(key) {
      reads.push(key);
      return Promise.resolve(objects.get(key) ?? null);
    },
  };
  function request(extra = '', headers?: HeadersInit) {
    const url = 'https://example.invalid/?version=' + version + '&asOf=' + asOf + extra;
    return new Request(url, { headers: headers ?? {} });
  }
  return { store, reads, version, page, detail, objects, request, revoke: () => (active = false) };
}

describe('versioned legal knowledge transport', () => {
  it('only reads the selected index and detail, with a digest-bound ETag', async () => {
    const f = await fixture();
    const response = await readLegalKnowledge(f.request('&kind=obligation'), f.store);
    expect(response.status).toBe(200);
    expect(f.reads).toEqual([f.version, f.page]);
    expect(response.headers.get('X-Flie-Object-Reads')).toBe('2');
    f.reads.length = 0;
    const query = '&kind=obligation&page=0&id=' + id;
    const detail = await readLegalKnowledge(f.request(query), f.store);
    expect(detail.status).toBe(200);
    expect(f.reads).toEqual([f.version, f.page, f.detail]);
    expect(await detail.json()).toMatchObject({ data: { applicability: 'UNKNOWN' } });
    const tag = detail.headers.get('ETag') ?? '';
    const cached = await readLegalKnowledge(f.request(query, { 'If-None-Match': tag }), f.store);
    expect(cached.status).toBe(304);
    f.revoke();
    const revoked = await readLegalKnowledge(f.request(query, { 'If-None-Match': tag }), f.store);
    expect(revoked.status).toBe(404);
  });

  it('rejects path injection, duplicate parameters, and unlisted object access', async () => {
    const f = await fixture();
    for (const query of ['&kind=../secret', '&version=' + f.version, '&object=' + f.detail]) {
      expect((await readLegalKnowledge(f.request(query), f.store)).status).toBe(400);
    }
    expect(f.reads).toEqual([]);
    const unlisted = '&kind=obligation&page=0&id=lk-00000002-0000-4000-8000-000000000000';
    expect((await readLegalKnowledge(f.request(unlisted), f.store)).status).toBe(404);
    expect(f.reads).toEqual([f.version, f.page]);
  });

  it('returns UNKNOWN for a proposition without an approved mapping', async () => {
    const f = await fixture();
    const query = '&kind=obligation&page=0&id=' + id;
    const response = await readLegalKnowledge(
      new Request(f.request(query).url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ actor: 'employer' }),
      }),
      f.store,
    );
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toMatchObject({
      data: { state: 'UNKNOWN', reason: 'NO_INDEPENDENTLY_APPROVED_MAPPING' },
    });
  });

  it('fails closed on corrupt or missing bytes', async () => {
    const f = await fixture();
    f.objects.set(f.page, encode('[]'));
    expect((await readLegalKnowledge(f.request('&kind=obligation'), f.store)).status).toBe(503);
    f.objects.delete(f.version);
    expect((await readLegalKnowledge(f.request(), f.store)).status).toBe(503);
  });
});
