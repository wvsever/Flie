import { describe, expect, it } from 'vitest';
import { classifyRoute } from '../../src/worker/routes';

describe('classifyRoute', () => {
  it('matches a known route and method', () => {
    expect(classifyRoute('GET', '/api/v1/health')).toEqual({ kind: 'api', route: 'health' });
  });

  it.each(['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'])(
    'rejects %s on a known route with the allowed methods',
    (method) => {
      expect(classifyRoute(method, '/api/v1/health')).toEqual({
        kind: 'method-not-allowed',
        allow: ['GET'],
      });
    },
  );

  it.each([
    '/api',
    '/api/',
    '/api/v1',
    '/api/v1/',
    '/api/v1/health/',
    '/api/v1/unknown',
    '/api/v2/health',
    '/api/v1/health/../secrets',
  ])('classifies the unknown API path %s as an API 404', (path) => {
    expect(classifyRoute('GET', path)).toEqual({ kind: 'api-not-found' });
  });

  it.each(['/', '/today', '/apix', '/assets/app.js', '/index.html'])(
    'leaves %s to static assets',
    (path) => {
      expect(classifyRoute('GET', path)).toEqual({ kind: 'not-api' });
    },
  );
});
