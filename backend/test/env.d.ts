import type { D1Migration } from 'cloudflare:test';
import type { Env as WorkerEnv } from '../src/worker/env';

declare global {
  namespace Cloudflare {
    interface Env extends WorkerEnv {
      readonly TEST_MIGRATIONS: D1Migration[];
      /** Always bound in the test configuration; a test removes it to simulate a demo without R2. */
      readonly FILES: R2Bucket;
      /** Bound in the test configuration for the free-demo photo tests. */
      readonly FILES_KV: KVNamespace;
    }
  }
}
