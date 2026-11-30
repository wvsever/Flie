// Wrangler bundles .sql files as text modules (its default module rules); the test
// configuration does the same with a small Vite plugin.
declare module '*.sql' {
  const sql: string;
  export default sql;
}
