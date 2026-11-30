/**
 * The part of Cloudflare's R2Bucket binding that Flie calls, over a private S3-compatible bucket
 * (REL2, ADR 0022). The Worker's R2ObjectStore and the demo reset run on it unchanged.
 *
 * Requests are signed with AWS Signature Version 4 by aws4fetch (MIT). Every write signs the
 * SHA-256 of its body, sends it as `x-amz-checksum-sha256` so the store refuses a body that
 * changed on the way, and keeps it as `x-amz-meta-sha256`. Every read hashes the bytes it
 * received and refuses an object whose hash differs, so a corrupted or swapped object is never
 * served as a photo.
 *
 * Path-style addressing only (`<endpoint>/<bucket>/<key>`). Tested against an in-process test
 * server that verifies the signatures, not against a hosted S3 provider.
 */
import { AwsClient } from 'aws4fetch';

export interface S3BucketConfig {
  /** e.g. https://s3.example.invalid; no trailing slash needed. */
  readonly endpoint: string;
  readonly bucket: string;
  readonly region: string;
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
}

export interface S3ObjectInfo {
  readonly key: string;
  readonly size: number;
  readonly etag: string;
  readonly uploaded: Date;
  readonly httpMetadata: { readonly contentType?: string };
  readonly customMetadata: Readonly<Record<string, string>>;
  /** Hex SHA-256 recorded when the object was written through this adapter. */
  readonly sha256: string | null;
}

export interface S3ObjectBody extends S3ObjectInfo {
  readonly body: ReadableStream<Uint8Array>;
  arrayBuffer(): Promise<ArrayBuffer>;
  text(): Promise<string>;
}

export class ObjectIntegrityError extends Error {
  constructor(key: string) {
    super(`object ${key} does not match its recorded SHA-256`);
    this.name = 'ObjectIntegrityError';
  }
}

async function sha256(bytes: Uint8Array): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
}

const hex = (bytes: Uint8Array): string =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

const base64 = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes));

async function toBytes(
  value: ArrayBuffer | ArrayBufferView | string | ReadableStream | Blob | null,
): Promise<Uint8Array> {
  if (value === null) return new Uint8Array();
  if (typeof value === 'string') return new TextEncoder().encode(value);
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value))
    return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  return new Uint8Array(await new Response(value).arrayBuffer());
}

function xmlText(value: string): string {
  return value
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&amp;', '&');
}

function tag(xml: string, name: string): string | undefined {
  const match = new RegExp(`<${name}>([\\s\\S]*?)</${name}>`).exec(xml);
  return match?.[1] === undefined ? undefined : xmlText(match[1]);
}

export class S3Bucket {
  readonly #client: AwsClient;
  readonly #base: string;
  readonly #bucket: string;

  constructor(config: S3BucketConfig) {
    this.#client = new AwsClient({
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
      service: 's3',
      region: config.region,
      retries: 2,
    });
    this.#base = config.endpoint.replace(/\/+$/, '');
    this.#bucket = config.bucket;
  }

  #url(key = '', query = ''): string {
    const path = key
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');
    return `${this.#base}/${encodeURIComponent(this.#bucket)}${key === '' ? '' : `/${path}`}${query}`;
  }

  async #send(
    method: string,
    url: string,
    headers: Record<string, string> = {},
    body?: Uint8Array,
  ): Promise<Response> {
    return this.#client.fetch(url, {
      method,
      headers: { 'x-amz-content-sha256': hex(await sha256(body ?? new Uint8Array())), ...headers },
      ...(body === undefined ? {} : { body }),
    });
  }

  async #fail(response: Response, action: string): Promise<never> {
    // Only the S3 error code: never the request, headers or credentials.
    const code = tag(await response.text(), 'Code') ?? 'unknown';
    throw new Error(`S3 ${action} failed with ${String(response.status)} (${code})`);
  }

  async put(
    key: string,
    value: ArrayBuffer | ArrayBufferView | string | ReadableStream | Blob | null,
    options: { httpMetadata?: { contentType?: string } } = {},
  ): Promise<S3ObjectInfo> {
    const bytes = await toBytes(value);
    const digest = await sha256(bytes);
    const contentType = options.httpMetadata?.contentType;
    const response = await this.#send(
      'PUT',
      this.#url(key),
      {
        'x-amz-checksum-sha256': base64(digest),
        'x-amz-meta-sha256': hex(digest),
        ...(contentType === undefined ? {} : { 'content-type': contentType }),
      },
      bytes,
    );
    if (!response.ok) await this.#fail(response, 'put');
    await response.body?.cancel();
    return {
      key,
      size: bytes.byteLength,
      etag: (response.headers.get('etag') ?? '').replaceAll('"', ''),
      uploaded: new Date(),
      httpMetadata: contentType === undefined ? {} : { contentType },
      customMetadata: {},
      sha256: hex(digest),
    };
  }

  #info(key: string, response: Response, size: number): S3ObjectInfo {
    const contentType = response.headers.get('content-type');
    const modified = response.headers.get('last-modified');
    return {
      key,
      size,
      etag: (response.headers.get('etag') ?? '').replaceAll('"', ''),
      uploaded: modified === null ? new Date(0) : new Date(modified),
      httpMetadata: contentType === null ? {} : { contentType },
      customMetadata: {},
      sha256: response.headers.get('x-amz-meta-sha256'),
    };
  }

  async head(key: string): Promise<S3ObjectInfo | null> {
    const response = await this.#send('HEAD', this.#url(key));
    if (response.status === 404) return null;
    if (!response.ok) await this.#fail(response, 'head');
    return this.#info(key, response, Number(response.headers.get('content-length') ?? '0'));
  }

  /** Reads the whole object and checks it against its recorded hash before returning it. */
  async get(key: string): Promise<S3ObjectBody | null> {
    const response = await this.#send('GET', this.#url(key));
    if (response.status === 404) {
      await response.body?.cancel();
      return null;
    }
    if (!response.ok) await this.#fail(response, 'get');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const info = this.#info(key, response, bytes.byteLength);
    // An object written by another tool may lack the hash; only one written here is checked.
    if (info.sha256 !== null && info.sha256 !== hex(await sha256(bytes)))
      throw new ObjectIntegrityError(key);
    return {
      ...info,
      body: new Response(bytes).body as ReadableStream<Uint8Array>,
      arrayBuffer: () => Promise.resolve(bytes.slice().buffer),
      text: () => Promise.resolve(new TextDecoder().decode(bytes)),
    };
  }

  async delete(keys: string | readonly string[]): Promise<void> {
    for (const key of typeof keys === 'string' ? [keys] : keys) {
      const response = await this.#send('DELETE', this.#url(key));
      // Deleting an object that is not there succeeds, as in R2.
      if (!response.ok && response.status !== 404) await this.#fail(response, 'delete');
      await response.body?.cancel();
    }
  }

  async list(
    options: { prefix?: string; cursor?: string; limit?: number } = {},
  ): Promise<{ objects: { key: string; size: number }[]; truncated: boolean; cursor?: string }> {
    const query = new URLSearchParams({ 'list-type': '2' });
    if (options.prefix !== undefined) query.set('prefix', options.prefix);
    if (options.cursor !== undefined) query.set('continuation-token', options.cursor);
    query.set('max-keys', String(options.limit ?? 1000));
    const response = await this.#send('GET', this.#url('', `?${query.toString()}`));
    if (!response.ok) await this.#fail(response, 'list');
    const xml = await response.text();
    const objects = [...xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)].map((match) => ({
      key: tag(match[1] ?? '', 'Key') ?? '',
      size: Number(tag(match[1] ?? '', 'Size') ?? '0'),
    }));
    const truncated = tag(xml, 'IsTruncated') === 'true';
    const cursor = tag(xml, 'NextContinuationToken');
    return { objects, truncated, ...(truncated && cursor !== undefined ? { cursor } : {}) };
  }

  /** The Worker's `FILES` binding type; the R2 methods Flie does not call are absent. */
  asBinding(): R2Bucket {
    return this as unknown as R2Bucket;
  }
}
