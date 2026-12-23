/**
 * Obligation inventory checks (ticket BC32, ADR 0072):
 * - every obligation of the compliance engine (BC1) has exactly one row, and no row names a rule
 *   the engine does not have;
 * - every register entry, ticket and ADR a row names exists, and every register entry has a row
 *   or a reason to stay outside the inventory;
 * - a row's coverage agrees with what it names: without a ticket and an ADR it is not covered,
 *   and a row with a rule is at least advice;
 * - IDs are unique and well formed, days are real days in order, every text has three languages.
 *
 * Usage: node scripts/check-obligations.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  INVENTORY,
  INVENTORY_VERSION,
  OUTSIDE_INVENTORY,
} from '../frontend/src/app/pages/obligation-inventory-data.ts';
import { repoFiles, repoRoot, report } from './lib.ts';
import { inventoryProblems, readReferences } from './obligation-checks.ts';

const read = (path: string): string => readFileSync(join(repoRoot, path), 'utf8');

const references = readReferences({
  engine: read('backend/src/domain/compliance.ts'),
  register: read('docs/regulations.md'),
  tickets: [
    read('docs/belgian-construction-plan.md'),
    read('docs/implementation-plan.md'),
    read('docs/commercial-and-hosting-options.md'),
  ],
  adrFiles: repoFiles('docs/adr/*.md'),
});

report(
  'Obligation inventory',
  inventoryProblems(INVENTORY, INVENTORY_VERSION, OUTSIDE_INVENTORY, references),
  `${INVENTORY.length} obligations, ${references.rules.size} engine rules, ${references.registers.size} register entries`,
);
