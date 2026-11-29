import { checkHealth } from '../application/check-health';
import { D1DatabaseProbe } from './adapters/d1-database-probe';
import type { Env } from './env';
import { jsonResponse, problemResponse } from './http';
import { API_VERSION, classifyRoute, type RouteId } from './routes';

type RouteHandler = (env: Env, requestId: string) => Promise<Response>;

async function handleHealth(env: Env, requestId: string): Promise<Response> {
  const report = await checkHealth({
    database: new D1DatabaseProbe(env.DB),
    onProbeFailure: (component, error) => {
      logError(requestId, `health probe failed: ${component}`, error);
    },
  });
  return jsonResponse(
    { status: report.status, checks: report.checks, apiVersion: API_VERSION },
    report.status === 'ok' ? 200 : 503,
    requestId,
  );
}

/** Every RouteId must have a handler; the compiler enforces completeness. */
const HANDLERS: Readonly<Record<RouteId, RouteHandler>> = {
  health: handleHealth,
};

function logError(requestId: string, message: string, error: unknown): void {
  // Log the error class and message only: never request bodies, headers or personal data.
  const detail = error instanceof Error ? `${error.name}: ${error.message}` : 'non-error thrown';
  console.error(JSON.stringify({ level: 'error', requestId, message, detail }));
}

// The entry module may export only handlers: workerd rejects any other named export.
export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const match = classifyRoute(request.method, url.pathname);
    if (match.kind === 'not-api') {
      // Static assets normally answer before the Worker runs; this is a safety net.
      return env.ASSETS.fetch(request);
    }

    const requestId = crypto.randomUUID();
    try {
      switch (match.kind) {
        case 'api':
          return await HANDLERS[match.route](env, requestId);
        case 'method-not-allowed':
          return problemResponse({ status: 405, title: 'Method Not Allowed' }, requestId, {
            allow: match.allow.join(', '),
          });
        case 'api-not-found':
          return problemResponse(
            { status: 404, title: 'Not Found', detail: 'No API resource exists at this path.' },
            requestId,
          );
      }
    } catch (error: unknown) {
      logError(requestId, 'unhandled API error', error);
      return problemResponse({ status: 500, title: 'Internal Server Error' }, requestId);
    }
  },
} satisfies ExportedHandler<Env>;
