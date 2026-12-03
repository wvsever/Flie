/**
 * The local ports `npm run check` and its steps listen on. Each has a fixed default and its own
 * environment variable; `CHECK_PORT_OFFSET` (a whole number, default 0) is added to every default,
 * so a second checkout on the same machine can run `CHECK_PORT_OFFSET=100 npm run check` beside
 * the first. A port named by its own variable is used as given.
 *
 * No imports: the browser test configuration loads this file as well as the scripts.
 */
export function checkPortOffset(): number {
  const raw = process.env['CHECK_PORT_OFFSET'] ?? '';
  if (raw.trim() === '') return 0;
  const offset = Number(raw);
  if (!Number.isInteger(offset) || offset < 0 || offset > 50_000) {
    throw new Error(`CHECK_PORT_OFFSET must be a whole number from 0 to 50000, not "${raw}"`);
  }
  return offset;
}

/** The port in `variable` when it is set, otherwise `defaultPort` plus `CHECK_PORT_OFFSET`. */
export function checkPort(variable: string | undefined, defaultPort: number): number {
  const explicit = variable === undefined ? undefined : process.env[variable];
  if (explicit !== undefined && explicit.trim() !== '') return Number(explicit);
  return defaultPort + checkPortOffset();
}
