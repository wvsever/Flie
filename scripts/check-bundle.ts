/**
 * First-download check (ticket U1): the files a browser fetches before the first screen, read
 * from the built index.html, must stay within
 * - 300 kB uncompressed, which a phone must parse and compile however it was sent, and
 * - 90 kB Brotli-compressed, roughly what Cloudflare's static-asset serving sends.
 * Angular's own budget only warns at 300 kB; this check fails, so CI catches it.
 *
 * Usage: node scripts/check-bundle.ts (after `npm run build`)
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
import { repoRoot, report } from './lib.ts';

const LIMITS = { rawBytes: 300_000, brotliBytes: 90_000 };
const dist = join(repoRoot, 'frontend/dist/frontend/browser');
const problems: string[] = [];

/** Scripts, module preloads and stylesheets index.html loads before the app starts. */
function initialFiles(html: string): string[] {
  const files = new Set<string>();
  for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) files.add(match[1] ?? '');
  for (const match of html.matchAll(/<link\b[^>]*>/g)) {
    const tag = match[0];
    if (!/\brel="(?:stylesheet|modulepreload)"/.test(tag)) continue;
    const href = /\bhref="([^"]+)"/.exec(tag)?.[1];
    if (href !== undefined) files.add(href);
  }
  return [...files].filter((file) => file !== '' && !/^[a-z]+:/i.test(file));
}

const kB = (bytes: number): string => `${(bytes / 1000).toFixed(2)} kB`;

if (!existsSync(join(dist, 'index.html'))) {
  problems.push('frontend/dist/frontend/browser/index.html is missing: run `npm run build` first');
  report('check-bundle', problems, '');
} else {
  const files = initialFiles(readFileSync(join(dist, 'index.html'), 'utf8'));
  let raw = 0;
  let brotli = 0;
  for (const file of files) {
    const bytes = readFileSync(join(dist, file));
    raw += bytes.byteLength;
    brotli += brotliCompressSync(bytes, {
      params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
    }).byteLength;
  }
  if (files.length === 0) problems.push('index.html loads no script or stylesheet');
  if (raw > LIMITS.rawBytes)
    problems.push(`first download is ${kB(raw)} uncompressed, over ${kB(LIMITS.rawBytes)}`);
  if (brotli > LIMITS.brotliBytes)
    problems.push(`first download is ${kB(brotli)} with Brotli, over ${kB(LIMITS.brotliBytes)}`);
  report(
    'check-bundle',
    problems,
    `${String(files.length)} files, ${kB(raw)} uncompressed of ${kB(LIMITS.rawBytes)}, ${kB(brotli)} with Brotli of ${kB(LIMITS.brotliBytes)}`,
  );
}
