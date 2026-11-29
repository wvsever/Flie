import { describe, expect, it } from 'vitest';
import { classifyRoute } from '../../src/worker/routes';

const ID = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a01';

describe('classifyRoute', () => {
  it('matches a known route and method', () => {
    expect(classifyRoute('GET', '/api/v1/health')).toEqual({
      kind: 'api',
      route: 'health',
      params: {},
    });
  });

  it('extracts UUID path parameters', () => {
    expect(classifyRoute('PUT', `/api/v1/members/${ID}/role`)).toEqual({
      kind: 'api',
      route: 'member.role',
      params: { id: ID },
    });
  });

  it('prefers literal paths over parameterised ones', () => {
    expect(classifyRoute('POST', '/api/v1/invitations/preview')).toMatchObject({
      route: 'invitations.preview',
    });
    expect(classifyRoute('DELETE', `/api/v1/invitations/${ID}`)).toMatchObject({
      route: 'invitation.revoke',
    });
  });

  it.each(['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'])(
    'rejects %s on the health route with the allowed methods',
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
    '/api/v1/members/not-a-uuid/role',
    `/api/v1/members/${ID.toUpperCase()}/role`,
    `/api/v1/members/${ID}/role/extra`,
  ])('classifies the unknown API path %s as an API 404', (path) => {
    expect(classifyRoute('GET', path)).toEqual({ kind: 'api-not-found' });
  });

  it.each(['/', '/today', '/apix', '/assets/app.js', '/index.html', '/invite'])(
    'leaves %s to static assets',
    (path) => {
      expect(classifyRoute('GET', path)).toEqual({ kind: 'not-api' });
    },
  );
});
