import { resetDemoData } from '../../src/worker/demo';

/**
 * Browser tests only (scripts/e2e-server.ts): a Worker in front of the app in the same local
 * runtime, sharing its D1 database and R2 bucket. It passes every request to the app, except
 * `POST /__e2e/reset`, which empties every table and loads the statements in the body in one
 * transaction (the public demo's nightly reset), so each test file starts from the seeded
 * company whatever ran before it. It is never deployed, and the app itself has no such route.
 */
interface Env {
  readonly APP: Fetcher;
  readonly DB: D1Database;
  readonly FILES: R2Bucket;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'POST' && new URL(request.url).pathname === '/__e2e/reset') {
      const statements = await request.json<string[]>();
      return Response.json(await resetDemoData(env.DB, env.FILES, statements));
    }
    return env.APP.fetch(request);
  },
} satisfies ExportedHandler<Env>;
