import { defineConfig } from 'vitest/config';

// The Node.js host's tests (REL2, ADR 0020) run in plain Node, not workerd: they need
// node:sqlite and node:http. test/worker/ runs in workerd through vitest.config.ts.
export default defineConfig({
  plugins: [
    // Bundlers import .sql files as text; do the same here so the Worker's demo seed loads.
    {
      name: 'sql-as-text',
      transform(code: string, id: string) {
        return id.endsWith('.sql') ? { code: `export default ${JSON.stringify(code)};` } : null;
      },
    },
  ],
  test: {
    include: ['test/node/**/*.test.ts'],
    environment: 'node',
    passWithNoTests: false,
  },
});
