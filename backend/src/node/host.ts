/**
 * The Node.js host (REL2, ADR 0020): the same Worker module, served by Node's HTTP server, with
 * SQLite in place of D1, a private S3-compatible bucket in place of R2 and the built app from a
 * directory in place of static assets. The Worker's code is not changed or forked; only its
 * bindings are.
 */
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { Readable } from 'node:stream';
import worker from '../worker/index';
import type { Env } from '../worker/env';
import { pendingMigrations } from './migrations';
import { S3Bucket, type S3BucketConfig } from './s3-bucket';
import { SqliteD1Database } from './sqlite-d1';
import { StaticAssets } from './static-assets';

/** Worker variables a Node installation may set; anything else in the environment is ignored. */
export const WORKER_VARIABLES = [
  'OIDC_ISSUER',
  'OIDC_CLIENT_ID',
  'OIDC_CLIENT_SECRET',
  'OIDC_PROVIDERS',
  'OIDC_CLIENT_SECRETS',
  'DEV_SIGN_IN',
  'CIAO_START_DATE',
] as const;

export type WorkerVariables = Partial<Record<(typeof WORKER_VARIABLES)[number], string>>;

export interface NodeHostConfig {
  /** SQLite file, created if missing. */
  readonly databasePath: string;
  readonly migrationsDir: string;
  /** The built app, normally frontend/dist/frontend/browser. */
  readonly staticDir: string;
  /** Without a bucket, photo uploads are refused, as on a Worker without R2. */
  readonly s3?: S3BucketConfig;
  readonly variables?: WorkerVariables;
  /**
   * The address people use, e.g. https://flie.example.invalid, when a TLS reverse proxy sits in
   * front. Requests are seen with this origin; unset, the Host header and plain http are used.
   */
  readonly publicOrigin?: string;
}

export interface NodeHost {
  readonly env: Env;
  readonly database: SqliteD1Database;
  /** Serves the Worker over Node's HTTP server; resolves with the bound port. */
  listen(port: number, hostname: string): Promise<number>;
  /** One run of the Worker's daily maintenance (the cron trigger on Cloudflare). */
  maintenance(): Promise<void>;
  fetch(request: Request): Promise<Response>;
  close(): Promise<void>;
}

const LOOPBACK_LISTEN = new Set(['127.0.0.1', '::1', 'localhost']);

/** Node's request as a web Request. The client address replaces any header of the same name. */
export function toRequest(message: IncomingMessage, origin: string): Request {
  const headers = new Headers();
  for (const [name, value] of Object.entries(message.headers)) {
    if (value === undefined || name === 'cf-connecting-ip') continue;
    for (const item of Array.isArray(value) ? value : [value]) headers.append(name, item);
  }
  const address = message.socket.remoteAddress;
  if (address !== undefined) headers.set('cf-connecting-ip', address);
  const method = message.method ?? 'GET';
  const hasBody = method !== 'GET' && method !== 'HEAD';
  return new Request(new URL(message.url ?? '/', origin), {
    method,
    headers,
    ...(hasBody
      ? { body: Readable.toWeb(message) as ReadableStream<Uint8Array>, duplex: 'half' }
      : {}),
  });
}

export async function writeResponse(response: Response, out: ServerResponse): Promise<void> {
  const headers: Record<string, string | string[]> = {};
  response.headers.forEach((value, name) => {
    if (name !== 'set-cookie') headers[name] = value;
  });
  const cookies = response.headers.getSetCookie();
  if (cookies.length > 0) headers['set-cookie'] = cookies;
  out.writeHead(response.status, headers);
  if (response.body === null) {
    out.end();
    return;
  }
  const reader = response.body.getReader() as ReadableStreamDefaultReader<Uint8Array>;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!out.write(value)) await new Promise((resolve) => out.once('drain', resolve));
  }
  out.end();
}

export function createNodeHost(config: NodeHostConfig): NodeHost {
  const database = new SqliteD1Database(config.databasePath);
  const pending = pendingMigrations(database.handle, config.migrationsDir);
  if (pending.length > 0) {
    database.close();
    throw new Error(
      `${String(pending.length)} migration(s) not applied (first: ${pending[0] ?? ''}); run the migrate command first`,
    );
  }
  const variables: Record<string, string> = {};
  for (const name of WORKER_VARIABLES) {
    const value = config.variables?.[name];
    if (value !== undefined && value !== '') variables[name] = value;
  }
  const env: Env = {
    ...variables,
    DB: database.asBinding(),
    ASSETS: new StaticAssets(config.staticDir).asBinding(),
    ...(config.s3 === undefined ? {} : { FILES: new S3Bucket(config.s3).asBinding() }),
  };
  let server: Server | null = null;

  const fetch = (request: Request): Promise<Response> =>
    worker.fetch(request as Request<unknown, IncomingRequestCfProperties>, env);

  return {
    env,
    database,
    fetch,
    listen(port, hostname) {
      // The development sign-in trusts a loopback Host header; never offer it beyond loopback.
      if (
        env.DEV_SIGN_IN === 'enabled' &&
        (config.publicOrigin !== undefined || !LOOPBACK_LISTEN.has(hostname))
      )
        return Promise.reject(
          new Error('DEV_SIGN_IN is for local development: listen on loopback only'),
        );
      server = createServer((message, out) => {
        const origin = config.publicOrigin ?? `http://${message.headers.host ?? hostname}`;
        let request: Request;
        try {
          request = toRequest(message, origin);
        } catch {
          out.writeHead(400).end();
          return;
        }
        fetch(request)
          .then((response) => writeResponse(response, out))
          .catch((error: unknown) => {
            const detail = error instanceof Error ? error.name : 'non-error thrown';
            console.error(JSON.stringify({ level: 'error', message: 'host error', detail }));
            if (!out.headersSent) out.writeHead(500);
            out.end();
          });
      });
      const listening = server;
      return new Promise((resolve, reject) => {
        listening.once('error', reject);
        listening.listen(port, hostname, () => {
          resolve((listening.address() as AddressInfo).port);
        });
      });
    },
    async maintenance() {
      await worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        env,
      );
    },
    async close() {
      const running = server;
      if (running !== null)
        await new Promise<void>((resolve) => {
          running.close(() => {
            resolve();
          });
          running.closeAllConnections();
        });
      database.close();
    },
  };
}

/** Milliseconds until the next 03:17 UTC, the Worker's cron time. */
export function untilNextMaintenance(now: number): number {
  const next = new Date(now);
  next.setUTCHours(3, 17, 0, 0);
  if (next.getTime() <= now) next.setUTCDate(next.getUTCDate() + 1);
  return next.getTime() - now;
}
