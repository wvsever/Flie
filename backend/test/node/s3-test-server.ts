/**
 * A small in-process S3-compatible server for tests and rehearsals of the Node.js host (REL2,
 * ADR 0020). It is not a production store and holds objects in memory.
 *
 * It checks what a hosted S3 service checks for the requests Flie makes, independently of the
 * client library: the AWS Signature Version 4 of every request (against its own implementation
 * of the published algorithm), the signed SHA-256 of the body and `x-amz-checksum-sha256`.
 * It answers PUT, GET, HEAD and DELETE of objects with path-style addressing, and
 * ListObjectsV2.
 *
 * Written with Node built-ins and erasable TypeScript only, so the scripts in scripts/ can run
 * it with plain `node`.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';

export interface S3Credentials {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly region: string;
}

interface StoredObject {
  bytes: Uint8Array;
  contentType: string | undefined;
  metadata: Record<string, string>;
  modified: Date;
}

const sha256Hex = (data: string | Uint8Array): string =>
  createHash('sha256').update(data).digest('hex');
const hmac = (key: Uint8Array | string, data: string): Uint8Array =>
  new Uint8Array(createHmac('sha256', key).update(data).digest());

/** RFC 3986 encoding as SigV4 requires: everything but unreserved characters. */
const encode = (value: string): string =>
  encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );

export interface SignatureInput {
  readonly method: string;
  /** The path as sent, percent-encoded. */
  readonly path: string;
  readonly query: string;
  /** Lower-case header names. */
  readonly headers: Readonly<Record<string, string>>;
  readonly signedHeaders: readonly string[];
  readonly payloadHash: string;
  readonly amzDate: string;
  readonly region: string;
  readonly service: string;
  readonly secretAccessKey: string;
}

/** The SigV4 signature for a request, from the published algorithm (S3: one URI encoding). */
export function sigV4Signature(input: SignatureInput): string {
  const canonicalPath = input.path
    .split('/')
    .map((segment) => encode(decodeURIComponent(segment)))
    .join('/');
  const canonicalQuery = [...new URLSearchParams(input.query)]
    .map(([name, value]) => [encode(name), encode(value)] as const)
    .sort(([a, x], [b, y]) => (a === b ? (x < y ? -1 : 1) : a < b ? -1 : 1))
    .map(([name, value]) => `${name}=${value}`)
    .join('&');
  const canonicalHeaders = input.signedHeaders
    .map((name) => `${name}:${(input.headers[name] ?? '').trim().replace(/\s+/g, ' ')}\n`)
    .join('');
  const canonicalRequest = [
    input.method,
    canonicalPath,
    canonicalQuery,
    canonicalHeaders,
    input.signedHeaders.join(';'),
    input.payloadHash,
  ].join('\n');
  const day = input.amzDate.slice(0, 8);
  const scope = `${day}/${input.region}/${input.service}/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', input.amzDate, scope, sha256Hex(canonicalRequest)].join(
    '\n',
  );
  let key = hmac(`AWS4${input.secretAccessKey}`, day);
  key = hmac(key, input.region);
  key = hmac(key, input.service);
  key = hmac(key, 'aws4_request');
  return createHmac('sha256', key).update(stringToSign).digest('hex');
}

const xmlEscape = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function errorXml(code: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?><Error><Code>${code}</Code></Error>`;
}

export class S3TestServer {
  readonly bucket: string;
  readonly credentials: S3Credentials;
  readonly objects = new Map<string, StoredObject>();
  /** Requests refused for their signature or checksum, by S3 error code. */
  readonly refusals: string[] = [];
  requests = 0;
  #server = createServer((request, response) => {
    this.#handle(request, response).catch(() => {
      response.writeHead(500).end(errorXml('InternalError'));
    });
  });
  #port = 0;

  constructor(bucket: string, credentials: S3Credentials) {
    this.bucket = bucket;
    this.credentials = credentials;
  }

  get endpoint(): string {
    return `http://127.0.0.1:${String(this.#port)}`;
  }

  async start(): Promise<this> {
    await new Promise<void>((resolve) => {
      this.#server.listen(0, '127.0.0.1', () => {
        resolve();
      });
    });
    this.#port = (this.#server.address() as AddressInfo).port;
    return this;
  }

  async stop(): Promise<void> {
    this.#server.closeAllConnections();
    await new Promise<void>((resolve) => {
      this.#server.close(() => {
        resolve();
      });
    });
  }

  /** Flips one byte of a stored object, to show that a corrupted object is noticed. */
  corrupt(key: string): void {
    const object = this.objects.get(key);
    if (object === undefined || object.bytes.length === 0) throw new Error(`no object ${key}`);
    object.bytes[0] = (object.bytes[0] ?? 0) ^ 0xff;
  }

  #refuse(response: ServerResponse, status: number, code: string, record = false): void {
    if (record) this.refusals.push(code);
    response.writeHead(status, { 'content-type': 'application/xml' }).end(errorXml(code));
  }

  /** Checks the request's signature and body hash; returns an error code or null. */
  #verify(request: IncomingMessage, body: Uint8Array): string | null {
    const authorization = request.headers.authorization ?? '';
    const match =
      /^AWS4-HMAC-SHA256 Credential=([^/]+)\/(\d{8})\/([^/]+)\/s3\/aws4_request, ?SignedHeaders=([^,]+), ?Signature=([0-9a-f]{64})$/.exec(
        authorization,
      );
    if (match === null) return 'AccessDenied';
    const [, accessKeyId, day, region, signedList, signature] = match;
    if (accessKeyId !== this.credentials.accessKeyId) return 'InvalidAccessKeyId';
    if (region !== this.credentials.region) return 'AuthorizationHeaderMalformed';
    const amzDate = String(request.headers['x-amz-date'] ?? '');
    if (!amzDate.startsWith(day ?? '-')) return 'AccessDenied';
    const at = Date.parse(
      `${amzDate.slice(0, 4)}-${amzDate.slice(4, 6)}-${amzDate.slice(6, 8)}T${amzDate.slice(9, 11)}:${amzDate.slice(11, 13)}:${amzDate.slice(13, 15)}Z`,
    );
    if (!(Math.abs(Date.now() - at) < 15 * 60_000)) return 'RequestTimeTooSkewed';
    const signedHeaders = (signedList ?? '').split(';');
    if (!signedHeaders.includes('host') || !signedHeaders.includes('x-amz-content-sha256'))
      return 'AccessDenied';
    const payloadHash = String(request.headers['x-amz-content-sha256'] ?? '');
    if (payloadHash !== sha256Hex(body)) return 'XAmzContentSHA256Mismatch';
    const headers: Record<string, string> = {};
    for (const name of signedHeaders) {
      const value = request.headers[name];
      headers[name] = Array.isArray(value) ? value.join(',') : (value ?? '');
    }
    const url = new URL(request.url ?? '/', 'http://localhost');
    const expected = sigV4Signature({
      method: request.method ?? 'GET',
      path: (request.url ?? '/').split('?')[0] ?? '/',
      query: url.search,
      headers,
      signedHeaders,
      payloadHash,
      amzDate,
      region,
      service: 's3',
      secretAccessKey: this.credentials.secretAccessKey,
    });
    const given = new TextEncoder().encode(signature ?? '');
    const wanted = new TextEncoder().encode(expected);
    if (given.length !== wanted.length || !timingSafeEqual(given, wanted))
      return 'SignatureDoesNotMatch';
    const checksum = request.headers['x-amz-checksum-sha256'];
    if (
      typeof checksum === 'string' &&
      checksum !== createHash('sha256').update(body).digest('base64')
    )
      return 'BadDigest';
    return null;
  }

  async #handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
    this.requests += 1;
    const chunks: Uint8Array[] = [];
    for await (const chunk of request) chunks.push(chunk as Uint8Array);
    const body = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0));
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const refusal = this.#verify(request, body);
    if (refusal !== null) {
      this.#refuse(response, refusal === 'BadDigest' ? 400 : 403, refusal, true);
      return;
    }
    const url = new URL(request.url ?? '/', 'http://localhost');
    const [, bucket, ...rest] = url.pathname.split('/');
    if (bucket !== this.bucket) {
      this.#refuse(response, 404, 'NoSuchBucket');
      return;
    }
    const key = rest.map((part) => decodeURIComponent(part)).join('/');
    const method = request.method ?? 'GET';

    if (key === '' && method === 'GET' && url.searchParams.get('list-type') === '2') {
      const prefix = url.searchParams.get('prefix') ?? '';
      const after = url.searchParams.get('continuation-token') ?? '';
      const max = Number(url.searchParams.get('max-keys') ?? '1000');
      const keys = [...this.objects.keys()]
        .filter((name) => name.startsWith(prefix) && name > after)
        .sort();
      const page = keys.slice(0, max);
      const truncated = keys.length > page.length;
      const contents = page
        .map(
          (name) =>
            `<Contents><Key>${xmlEscape(name)}</Key><Size>${String(this.objects.get(name)?.bytes.length ?? 0)}</Size></Contents>`,
        )
        .join('');
      const next = truncated
        ? `<NextContinuationToken>${xmlEscape(page.at(-1) ?? '')}</NextContinuationToken>`
        : '';
      response
        .writeHead(200, { 'content-type': 'application/xml' })
        .end(
          `<?xml version="1.0" encoding="UTF-8"?><ListBucketResult><KeyCount>${String(page.length)}</KeyCount><IsTruncated>${String(truncated)}</IsTruncated>${next}${contents}</ListBucketResult>`,
        );
      return;
    }
    if (key === '') {
      this.#refuse(response, 400, 'InvalidRequest');
      return;
    }

    if (method === 'PUT') {
      const metadata: Record<string, string> = {};
      for (const [name, value] of Object.entries(request.headers))
        if (name.startsWith('x-amz-meta-') && typeof value === 'string') metadata[name] = value;
      this.objects.set(key, {
        bytes: body,
        contentType: request.headers['content-type'],
        metadata,
        modified: new Date(),
      });
      response.writeHead(200, { etag: `"${createHash('md5').update(body).digest('hex')}"` }).end();
      return;
    }
    if (method === 'DELETE') {
      this.objects.delete(key);
      response.writeHead(204).end();
      return;
    }
    if (method === 'GET' || method === 'HEAD') {
      const object = this.objects.get(key);
      if (object === undefined) {
        if (method === 'HEAD') response.writeHead(404).end();
        else this.#refuse(response, 404, 'NoSuchKey');
        return;
      }
      response.writeHead(200, {
        'content-length': String(object.bytes.length),
        'last-modified': object.modified.toUTCString(),
        etag: `"${createHash('md5').update(object.bytes).digest('hex')}"`,
        ...(object.contentType === undefined ? {} : { 'content-type': object.contentType }),
        ...object.metadata,
      });
      response.end(method === 'HEAD' ? undefined : object.bytes);
      return;
    }
    this.#refuse(response, 405, 'MethodNotAllowed');
  }
}
