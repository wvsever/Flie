/**
 * Route classification for the same-origin API. Every path under /api is
 * answered by the Worker with JSON, so an unknown API path can never fall
 * through to the single-page application shell.
 */
export const API_VERSION = 'v1';

export type RouteId = 'health';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RouteMatch =
  | { readonly kind: 'api'; readonly route: RouteId }
  | { readonly kind: 'method-not-allowed'; readonly allow: readonly HttpMethod[] }
  | { readonly kind: 'api-not-found' }
  | { readonly kind: 'not-api' };

interface RouteDefinition {
  readonly path: string;
  readonly methods: Readonly<Partial<Record<HttpMethod, RouteId>>>;
}

const ROUTES: readonly RouteDefinition[] = [{ path: '/api/v1/health', methods: { GET: 'health' } }];

/** Paths with at least one method, for contract drift checks. */
export const ROUTE_PATHS: readonly string[] = ROUTES.map((route) => route.path);

export function isApiPath(pathname: string): boolean {
  return pathname === '/api' || pathname.startsWith('/api/');
}

export function classifyRoute(method: string, pathname: string): RouteMatch {
  if (!isApiPath(pathname)) {
    return { kind: 'not-api' };
  }
  const definition = ROUTES.find((route) => route.path === pathname);
  if (definition === undefined) {
    return { kind: 'api-not-found' };
  }
  const route = definition.methods[method as HttpMethod];
  if (route === undefined) {
    return { kind: 'method-not-allowed', allow: Object.keys(definition.methods) as HttpMethod[] };
  }
  return { kind: 'api', route };
}
