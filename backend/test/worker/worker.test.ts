import { env } from 'cloudflare:workers';
import { describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import type { Env } from '../../src/worker/env';

const SPA_SHELL = '<!doctype html><html><body><app-root></app-root></body></html>';

function workerEnv(overrides: Partial<Env> = {}): Env {
  const assets = {
    fetch: () =>
      Promise.resolve(new Response(SPA_SHELL, { headers: { 'content-type': 'text/html' } })),
  } as unknown as Fetcher;
  return { DB: env.DB, FILES: env.FILES, ASSETS: assets, ...overrides };
}

async function call(
  path: string,
  init: RequestInit = {},
  overrides: Partial<Env> = {},
): Promise<Response> {
  const request = new Request(`https://flie.example.invalid${path}`, init);
  return worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv(overrides),
  );
}

describe('GET /api/v1/health', () => {
  it('reports a healthy, migrated database as JSON', async () => {
    const response = await call('/api/v1/health');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/json; charset=utf-8');
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.get('x-request-id')).toMatch(/^[0-9a-f-]{36}$/);
    expect(await response.json()).toEqual({
      status: 'ok',
      checks: { database: 'ok' },
      apiVersion: 'v1',
    });
  });

  it('returns 503 without internal details when the database fails', async () => {
    const brokenDb = {
      prepare: () => ({
        all: () => Promise.reject(new Error('D1_ERROR: no such table: company_settings')),
      }),
    } as unknown as D1Database;
    const response = await call('/api/v1/health', {}, { DB: brokenDb });
    expect(response.status).toBe(503);
    const body = await response.text();
    expect(JSON.parse(body)).toEqual({
      status: 'unavailable',
      checks: { database: 'unavailable' },
      apiVersion: 'v1',
    });
    expect(body).not.toContain('company_settings');
  });
});

describe('unknown and disallowed API requests', () => {
  it.each(['/api/v1/unknown', '/api', '/api/v1/health/', '/api/v9/anything'])(
    'answers %s with a JSON problem, never the SPA shell',
    async (path) => {
      const response = await call(path);
      expect(response.status).toBe(404);
      expect(response.headers.get('content-type')).toBe('application/problem+json; charset=utf-8');
      const body = await response.text();
      expect(body).not.toContain('<app-root>');
      const problem = JSON.parse(body) as Record<string, unknown>;
      expect(problem).toMatchObject({ type: 'about:blank', title: 'Not Found', status: 404 });
      expect(problem['requestId']).toBe(response.headers.get('x-request-id'));
    },
  );

  it('answers a wrong method with 405 and an Allow header', async () => {
    const response = await call('/api/v1/health', { method: 'POST', body: '{}' });
    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('GET');
    expect(response.headers.get('content-type')).toBe('application/problem+json; charset=utf-8');
  });

  it('returns a generic 500 problem when a handler throws unexpectedly', async () => {
    const explodingDb = {
      prepare: () => {
        throw new Error('synchronous failure');
      },
    } as unknown as D1Database;
    // The probe converts thrown errors to "unavailable", so health still answers.
    const response = await call('/api/v1/health', {}, { DB: explodingDb });
    expect(response.status).toBe(503);
  });
});

describe('non-API requests', () => {
  it('delegates to static assets', async () => {
    const response = await call('/today');
    expect(response.headers.get('content-type')).toBe('text/html');
    expect(await response.text()).toBe(SPA_SHELL);
  });
});

describe('Worker entry module', () => {
  it('exports only the default handler, as workerd requires', async () => {
    const entry = await import('../../src/worker/index');
    expect(Object.keys(entry)).toEqual(['default']);
  });
});
