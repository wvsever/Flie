/**
 * What the qualification commands share: the company's own access from its shell, and where the
 * evidence goes. Used by `qualify-ciao.ts` and `qualify-billretainment.ts` only.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { PackRow } from '../integrations/rsz/qualification-pack';
import { RszTokens } from '../integrations/rsz/rsz-tokens';

/**
 * The company's token client from `<prefix>_CLIENT_ID`, `_KEY_ALGORITHM` and `_PRIVATE_KEY_FILE`,
 * or null with no request made while one is missing.
 */
export function tokensFromEnvironment(prefix: string, scope: string): RszTokens | null {
  const clientId = process.env[`${prefix}_CLIENT_ID`]?.trim() ?? '';
  const algorithm = process.env[`${prefix}_KEY_ALGORITHM`];
  const keyFile = process.env[`${prefix}_PRIVATE_KEY_FILE`] ?? '';
  if (clientId === '' || keyFile === '' || (algorithm !== 'RS256' && algorithm !== 'ES384'))
    return null;
  return new RszTokens(
    { clientId, algorithm, privateKeyPem: readFileSync(keyFile, 'utf8'), scope },
    fetch,
  );
}

export function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf8')) as unknown;
}

function revision(): string {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

/** Writes the pack and prints each case. The exit code is 1 when a case failed. */
export function writePack(
  out: string,
  rows: readonly PackRow[],
  render: (facts: { readonly day: string; readonly release: string }) => string,
): { readonly directory: string; readonly stamp: string } {
  const now = new Date().toISOString();
  const stamp = now.slice(0, 19).replace(/[:T]/g, '-');
  const directory = resolve(out);
  mkdirSync(directory, { recursive: true });
  const pack = join(directory, `evidence-${stamp}.md`);
  writeFileSync(pack, render({ day: now.slice(0, 10), release: revision() }));
  for (const item of rows) console.log(`${item.result.padEnd(8)} ${item.id}: ${item.detail}`);
  console.log(`Evidence: ${pack}`);
  if (rows.some((item) => item.result === 'failed')) process.exitCode = 1;
  return { directory, stamp };
}
