import { defineConfig } from 'vitest/config';

// Domain and application rules are plain TypeScript with no Worker or Node API, and the same code
// runs on both hosts. Their tests run in plain Node: about 8 seconds faster than starting a Worker
// runtime and migrating a database for each file. test/worker/ runs in workerd (vitest.config.ts).
export default defineConfig({
  test: {
    include: ['test/domain/**/*.test.ts', 'test/application/**/*.test.ts'],
    environment: 'node',
    passWithNoTests: false,
  },
});
