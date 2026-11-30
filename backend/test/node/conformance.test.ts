import { afterAll, beforeAll, expect } from 'vitest';
import { conformanceSuite } from '../conformance/suite';
import { startTestHost, type TestHost } from './support';

// The Node.js host: Node's HTTP server, SQLite and an S3-compatible bucket (REL2, ADR 0022).
// Every request goes over a real HTTP connection to the host.
let running: TestHost | null = null;
beforeAll(async () => {
  running = await startTestHost();
});
afterAll(async () => {
  // Every request to the bucket was signed correctly and carried a matching checksum.
  expect(running?.s3.refusals).toEqual([]);
  await running?.stop();
});

const current = (): TestHost => {
  if (running === null) throw new Error('host not started');
  return running;
};

conformanceSuite('Node.js, SQLite and S3', () => ({
  origin: current().origin,
  fetch: (request) => fetch(request),
  maintenance: () => current().host.maintenance(),
}));
