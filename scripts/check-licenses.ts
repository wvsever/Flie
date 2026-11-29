/**
 * Dependency licence policy (ticket A2), read from package-lock.json.
 * Runtime dependencies, which ship in the application or Worker, must use a
 * permissive licence. Development tools may additionally use the reviewed
 * exceptions below, which are never bundled (see ADR 0003).
 *
 * Usage: node scripts/check-licenses.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoRoot, report } from './lib.ts';

const PERMISSIVE = new Set([
  'MIT',
  'Apache-2.0',
  'ISC',
  'BSD-2-Clause',
  'BSD-3-Clause',
  '0BSD',
  'BlueOak-1.0.0',
  'CC0-1.0',
  'Unlicense',
  'Python-2.0',
]);

/** Reviewed development-only exceptions: licence -> package name patterns. */
const DEV_EXCEPTIONS: readonly (readonly [string, RegExp])[] = [
  ['MPL-2.0', /^lightningcss(-.+)?$/],
  ['LGPL-3.0-or-later', /^@img\/sharp-libvips-.+$/],
  ['Apache-2.0 AND LGPL-3.0-or-later', /^@img\/sharp-.+$/],
  ['Apache-2.0 AND LGPL-3.0-or-later AND MIT', /^@img\/sharp-.+$/],
  ['CC-BY-4.0', /^caniuse-lite$/],
  // Accessibility test engine; runs only in browser tests.
  ['MPL-2.0', /^(axe-core|@axe-core\/playwright)$/],
];

interface LockPackage {
  readonly license?: string;
  readonly dev?: boolean;
  readonly devOptional?: boolean;
  readonly link?: boolean;
}

/** Accept an SPDX expression when every alternative of an OR is checked and one passes. */
function isPermissive(expression: string): boolean {
  const cleaned = expression.replace(/[()]/g, '').trim();
  if (cleaned.includes(' OR ')) return cleaned.split(' OR ').some((part) => isPermissive(part));
  return cleaned.split(' AND ').every((part) => PERMISSIVE.has(part.trim()));
}

const lock = JSON.parse(readFileSync(join(repoRoot, 'package-lock.json'), 'utf8')) as {
  packages: Record<string, LockPackage>;
};
const problems: string[] = [];
let runtime = 0;
let development = 0;

for (const [path, meta] of Object.entries(lock.packages)) {
  if (path === '' || meta.link === true || !path.includes('node_modules/')) continue; // root and workspaces
  const name = path.slice(path.lastIndexOf('node_modules/') + 'node_modules/'.length);
  const license = meta.license ?? 'UNKNOWN';
  const isDev = meta.dev === true || meta.devOptional === true;
  if (isDev) development += 1;
  else runtime += 1;
  if (isPermissive(license)) continue;
  if (
    isDev &&
    DEV_EXCEPTIONS.some(([allowed, pattern]) => allowed === license && pattern.test(name))
  )
    continue;
  problems.push(
    `${name}: ${license} (${isDev ? 'development' : 'runtime'} dependency) is not allowed by the licence policy`,
  );
}

report('check-licenses', problems, `${runtime} runtime and ${development} development packages`);
