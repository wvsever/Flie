/**
 * Checks the collective agreements Flie lists (ticket BC30, ADR 0074) against the texts saved in
 * legal-sources/: the number, the dates, the notice and the royal decree of every entry, and the
 * percentage of every wage supplement (BC35).
 *
 * Usage: node scripts/check-agreements.ts
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AGREEMENTS } from '../frontend/src/app/pages/agreement-sources-data.ts';
import {
  SUPPLEMENTS,
  SUPPLEMENTS_SOURCE,
} from '../frontend/src/app/pages/sector-allowances-data.ts';
import { agreementProblems, pageText } from './agreement-checks.ts';
import { repoRoot, report } from './lib.ts';
import { SEEN, supplementProblems } from './supplement-checks.ts';

function read(source: string): string | null {
  const path = join(repoRoot, 'legal-sources', `${source}.html`);
  return existsSync(path) ? pageText(readFileSync(path, 'utf8')) : null;
}

report(
  'Collective agreements',
  [
    ...agreementProblems(AGREEMENTS, read),
    ...supplementProblems(SUPPLEMENTS, SEEN, read(SUPPLEMENTS_SOURCE)),
  ],
  `${AGREEMENTS.length} agreements and ${SUPPLEMENTS.length} wage supplements checked against their saved texts`,
);
