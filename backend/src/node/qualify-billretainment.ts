/**
 * BillRetainment qualification in RSZ's simulation (BC34, ADR 0081). A company runs this with its
 * own access; the project holds none. Without settings it writes the evidence pack with every
 * case *not run* and makes no request. It only searches, and only in simulation: that address is
 * fixed. (RSZ's token endpoint is production's, for both.)
 *
 * Usage, from the repository root (docs/billretainment-qualification.md):
 *   npm run qualify:billretainment                          asks for a token only
 *   npm run qualify:billretainment -- --input <data.json>   also searches RSZ's test companies
 * Settings: BILLRETAINMENT_CLIENT_ID, BILLRETAINMENT_KEY_ALGORITHM (RS256 or ES384) and
 * BILLRETAINMENT_PRIVATE_KEY_FILE (a PKCS #8 PEM file). Results go to
 * private-deployments/billretainment-qualification/, which Git ignores.
 */
import { parseArgs } from 'node:util';
import { BILLRETAINMENT_SCOPE } from '../integrations/billretainment/billretainment-contract';
import {
  emptyRetainmentPack,
  parseTestCompanies,
  qualifyRetainment,
  retainmentEvidencePack,
} from '../integrations/billretainment/billretainment-qualification';
import type { PackRow } from '../integrations/rsz/qualification-pack';
import { readJson, tokensFromEnvironment, writePack } from './qualification-run';

const { values } = parseArgs({
  options: {
    out: { type: 'string', default: 'private-deployments/billretainment-qualification' },
    input: { type: 'string' },
  },
});

async function run(): Promise<readonly PackRow[]> {
  const companies = values.input === undefined ? null : parseTestCompanies(readJson(values.input));
  if (values.input !== undefined && companies === null)
    throw new Error("--input needs companies from RSZ's test scenarios, in the documented form");
  const tokens = tokensFromEnvironment('BILLRETAINMENT', BILLRETAINMENT_SCOPE);
  if (tokens === null) {
    console.log('No credentials configured: nothing was sent.');
    return emptyRetainmentPack('No credentials configured');
  }
  return qualifyRetainment({ tokens, fetch }, companies);
}

try {
  const rows = await run();
  writePack(values.out, rows, (facts) => retainmentEvidencePack(rows, facts));
} catch (error: unknown) {
  // The message only: an error's details could hold what was sent.
  console.error(error instanceof Error ? error.message : 'The run stopped');
  process.exitCode = 1;
}
