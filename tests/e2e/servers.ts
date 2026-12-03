import { availableParallelism } from 'node:os';

/**
 * Browser tests run on several Playwright workers, each against its own `wrangler dev` server
 * with its own throwaway database (scripts/e2e-server.ts), so tests that change data never see
 * another worker's changes. Worker n uses port `firstPort + n`.
 */
export const firstPort = Number(process.env['E2E_PORT'] ?? 8810);

/** One worker per core, at most 4: more did not make a 4-core machine faster. */
export const workerCount = Number(
  process.env['E2E_WORKERS'] ?? Math.max(1, Math.min(4, availableParallelism())),
);

export function baseUrlFor(parallelIndex: number): string {
  return `http://127.0.0.1:${String(firstPort + parallelIndex)}`;
}
