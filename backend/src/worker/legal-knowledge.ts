// Read-only transport for published research snapshots and non-persistent evaluations.
import { evaluatePublishedMapping, legalDate, legalFacts } from './legal-evaluation';

const maxBytes = 131072;
const digestPattern = /^[0-9a-f]{64}$/;
const kindPattern = /^[a-z_]{1,40}$/;
const idPattern = /^lk-[0-9a-f-]{36}$/;

export interface LegalKnowledgeStore {
  published(version: string, asOf: string): Promise<boolean>;
  read(digest: string): Promise<ArrayBuffer | null>;
  registryRowsRead?(): number;
}

export function cloudflareLegalKnowledgeStore(
  db: D1Database,
  bucket: R2Bucket,
): LegalKnowledgeStore {
  let rowsRead = 0;
  return {
    async published(version, asOf): Promise<boolean> {
      const result = await db
        .prepare(
          'SELECT version FROM legal_knowledge_versions WHERE version = ? AND as_of = ? AND revoked = 0',
        )
        .bind(version, asOf)
        .all<{ version: string }>();
      rowsRead = result.meta.rows_read;
      return result.results[0]?.version === version;
    },
    registryRowsRead: () => rowsRead,
    async read(digest): Promise<ArrayBuffer | null> {
      const object = await bucket.get('legal/v2/objects/' + digest);
      if (!object || object.size > maxBytes) return null;
      return object.arrayBuffer();
    },
  };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isDigest(value: unknown): value is string {
  return typeof value === 'string' && digestPattern.test(value);
}

async function hash(data: ArrayBuffer): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function error(status: number, reason: string): Response {
  return Response.json(
    { error: reason, applicability: 'UNKNOWN' },
    {
      status,
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}

/**
 * Caller supplies a trusted, separately authorized published-version registry.
 * Explicit snapshot/date only; never assume a version remains current today.
 * POST evaluates bounded non-persistent scenario facts against approved mappings only.
 */
export async function readLegalKnowledge(
  request: Request,
  store: LegalKnowledgeStore,
): Promise<Response> {
  const start = performance.now();
  const evaluation = request.method === 'POST';
  if (!evaluation && request.method !== 'GET') return error(405, 'METHOD_NOT_ALLOWED');
  const params = new URL(request.url).searchParams;
  const allowed = new Set(['version', 'asOf', 'kind', 'page', 'id', 'jurisdiction']);
  for (const key of params.keys()) {
    if (!allowed.has(key) || params.getAll(key).length !== 1) {
      return error(400, 'INVALID_QUERY');
    }
  }
  const version = params.get('version');
  const asOf = params.get('asOf');
  const kind = params.get('kind');
  const page = params.get('page');
  const id = params.get('id');
  const jurisdiction = params.get('jurisdiction');
  if (
    !isDigest(version) ||
    !legalDate(asOf) ||
    (kind !== null && !kindPattern.test(kind)) ||
    (page !== null && (!/^(0|[1-9][0-9]{0,2})$/.test(page) || Number(page) > 511)) ||
    (id !== null && !idPattern.test(id)) ||
    (jurisdiction !== null && !/^(BE|BE-VLG|BE-WAL|BE-BRU|EU)$/.test(jurisdiction)) ||
    (kind === null && (page !== null || id !== null || jurisdiction !== null)) ||
    (id !== null && jurisdiction !== null) ||
    (id !== null && page === null) ||
    (evaluation && id === null)
  ) {
    return error(400, 'INVALID_QUERY');
  }

  let facts: Record<string, unknown> = {};
  if (evaluation) {
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
      return error(415, 'JSON_REQUIRED');
    }
    const reader = request.body?.getReader();
    if (!reader) return error(400, 'FACTS_REQUIRED');
    const buffer = new Uint8Array(8192);
    let length = 0;
    try {
      for (;;) {
        const chunk = await reader.read();
        if (chunk.done) break;
        const value: unknown = chunk.value;
        if (!(value instanceof Uint8Array)) {
          await reader.cancel();
          return error(400, 'INVALID_FACTS');
        }
        if (length + value.byteLength > buffer.length) {
          await reader.cancel();
          return error(413, 'FACTS_TOO_LARGE');
        }
        buffer.set(value, length);
        length += value.byteLength;
      }
      const raw = buffer.subarray(0, length);
      const text = new TextDecoder().decode(raw);
      const roundTrip = new TextEncoder().encode(text);
      if (roundTrip.length !== raw.length || roundTrip.some((b, i) => b !== raw[i]))
        return error(400, 'INVALID_FACTS');
      const parsed: unknown = JSON.parse(text);
      if (!legalFacts(parsed)) return error(400, 'INVALID_FACTS');
      facts = parsed;
    } catch {
      return error(400, 'INVALID_FACTS');
    } finally {
      reader.releaseLock();
    }
  }

  let reads = 0;
  let bytes = 0;
  async function load(digest: string): Promise<unknown> {
    reads++;
    const data = await store.read(digest);
    if (!data || data.byteLength > maxBytes || (await hash(data)) !== digest) {
      throw new Error('Unverified object');
    }
    bytes += data.byteLength;
    const decoded = new TextDecoder().decode(data);
    // Workers typings do not expose fatal decoding. Reject replacement decoding
    // (and other non-round-tripping inputs) before parsing verified JSON.
    const roundTrip = new TextEncoder().encode(decoded);
    const original = new Uint8Array(data);
    if (
      roundTrip.length !== original.length ||
      roundTrip.some((byte, index) => byte !== original[index])
    ) {
      throw new Error('Invalid UTF-8 object');
    }
    const value: unknown = JSON.parse(decoded);
    return value;
  }

  async function respond(payload: unknown): Promise<Response> {
    const body = JSON.stringify({ version, asOf, data: payload });
    const data = new TextEncoder().encode(body);
    const buffer = new ArrayBuffer(data.byteLength);
    new Uint8Array(buffer).set(data);
    const etag = evaluation ? null : '"' + (await hash(buffer)) + '"';
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': evaluation ? 'no-store' : 'private, no-cache',
      ...(etag === null ? {} : { ETag: etag }),
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Flie-Object-Reads': String(reads),
      'X-Flie-Registry-Rows-Read': String(store.registryRowsRead?.() ?? 0),
      'X-Flie-Object-Bytes': String(bytes),
      'X-Flie-Response-Bytes': String(
        etag !== null && request.headers.get('If-None-Match') === etag ? 0 : data.byteLength,
      ),
      'Server-Timing': 'legal;dur=' + (performance.now() - start).toFixed(2),
    };
    if (!evaluation && request.headers.get('If-None-Match') === etag) {
      return new Response(null, { status: 304, headers });
    }
    return new Response(body, { headers });
  }

  try {
    // Recheck even conditional requests; a revoked version must never return 304.
    if (!(await store.published(version, asOf))) return error(404, 'VERSION_UNAVAILABLE');
    const manifest = await load(version);
    if (
      !record(manifest) ||
      manifest['schema'] !== 'flie-legal-distribution-v2' ||
      manifest['domain'] !== 'construction' ||
      typeof manifest['baseCommit'] !== 'string' ||
      !/^[a-f0-9]{40}$/.test(manifest['baseCommit']) ||
      !isDigest(manifest['corpusDigest']) ||
      !isDigest(manifest['sourceRegistryDigest']) ||
      typeof manifest['policyVersion'] !== 'string' ||
      !manifest['policyVersion'] ||
      manifest['asOf'] !== asOf ||
      manifest['trustedRetrievalVersion'] !== '1.0.0' ||
      manifest['applicabilityVersion'] !== '1.0.0' ||
      !Array.isArray(manifest['partitions'])
    ) {
      throw new Error('Invalid manifest');
    }
    if (kind === null) return await respond(manifest);
    const partitions: unknown[] = manifest['partitions'];
    const group = partitions.find((entry) => record(entry) && entry['kind'] === kind);
    if (!record(group)) return error(404, 'PARTITION_UNAVAILABLE');
    const pages = group['pages'];
    if (!Array.isArray(pages) || pages.length > 512 || !pages.every(isDigest)) {
      throw new Error('Invalid page index');
    }
    const index = Number(page ?? '0');
    const pageDigest: unknown = pages[index];
    if (!isDigest(pageDigest)) return error(404, 'PAGE_UNAVAILABLE');
    const entries = await load(pageDigest);
    if (!Array.isArray(entries) || entries.length > 20) throw new Error('Invalid page');
    const rows: unknown[] = entries;
    if (id === null) {
      return await respond({
        entries:
          jurisdiction === null
            ? rows
            : rows.filter((entry) => record(entry) && entry['jurisdiction'] === jurisdiction),
        nextPage: index + 1 < pages.length ? index + 1 : null,
        applicability: 'UNKNOWN',
      });
    }
    const selected = rows.find((entry) => record(entry) && entry['id'] === id);
    if (!record(selected) || !isDigest(selected['detailDigest'])) {
      return error(404, 'PROPOSITION_UNAVAILABLE');
    }
    const detail = await load(selected['detailDigest']);
    if (
      !record(detail) ||
      detail['id'] !== id ||
      detail['kind'] !== kind ||
      !isDigest(detail['digest']) ||
      detail['digest'] !== selected['digest'] ||
      detail['applicability'] !== 'UNKNOWN'
    ) {
      throw new Error('Invalid detail binding');
    }
    if (evaluation) {
      return await respond({
        id,
        propositionDigest: detail['digest'],
        sourceReferences: detail['sourceReferences'],
        ...evaluatePublishedMapping(
          detail['approvedEvaluation'],
          manifest,
          id,
          detail['digest'],
          facts,
          asOf,
        ),
        notice: 'Research evaluation only; not compliance certification.',
      });
    }
    return await respond(detail);
  } catch {
    return error(503, 'KNOWLEDGE_INTEGRITY_UNAVAILABLE');
  }
}
