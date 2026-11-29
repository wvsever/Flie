import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.ts';

/** The A3 cost workload; separate from the unit and API suites because it takes longer. */
export default defineConfig(async (environment) =>
  mergeConfig(await base(environment), {
    test: { include: ['test/workload/**/*.workload.ts'] },
  }),
);
