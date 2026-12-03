import { defineConfig } from 'vitest/config';
import { plainNodeTests } from './vitest.split.ts';

// Domain and application rules are plain TypeScript, and the same code runs on both hosts. Their
// tests that use no Worker API run here in plain Node (vitest.split.ts); the rest run in workerd.
export default defineConfig({
  test: {
    include: [...plainNodeTests],
    environment: 'node',
    passWithNoTests: false,
  },
});
