import { beforeAll } from 'vitest';
import worker from '../../src/worker/index';
import { conformanceSuite } from '../conformance/suite';
import { ORIGIN, resetDatabase, workerEnv } from '../support/api';

// The Cloudflare host: the Worker in workerd with local D1 and R2 (REL2, ADR 0020).
beforeAll(resetDatabase);

conformanceSuite('Worker in workerd, D1 and R2', () => ({
  origin: ORIGIN,
  fetch: (request) =>
    worker.fetch(request as Request<unknown, IncomingRequestCfProperties>, workerEnv()),
  maintenance: () =>
    worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    ),
}));
