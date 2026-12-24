/**
 * Catena qualification in RSZ's simulation (BC33, ADR 0187). A company runs this with its own
 * access; the project holds none. Without settings it writes the evidence pack with every case
 * *not run* and makes no request. It can only declare in simulation: that address is fixed.
 * (RSZ's token endpoint is production's, for both.)
 *
 * Usage, from the repository root (docs/catena-qualification.md):
 *   npm run qualify:catena                                  reads RSZ's lists only
 *   npm run qualify:catena -- --input <data.json>           also reads the company's declarations
 *   npm run qualify:catena -- --send --input <data.json>    also declares, looks up and deletes
 * Settings: CATENA_CLIENT_ID, CATENA_KEY_ALGORITHM (RS256 or ES384) and CATENA_PRIVATE_KEY_FILE
 * (a PKCS #8 PEM file). Results go to private-deployments/catena-qualification/, which Git ignores.
 */
import { parseArgs } from 'node:util';
import { CATENA_SCOPE } from '../integrations/catena/catena-contract';
import {
  catenaEvidencePack,
  emptyCatenaPack,
  parseCatenaTestData,
  qualifyCatena,
} from '../integrations/catena/catena-qualification';
import type { PackRow } from '../integrations/rsz/qualification-pack';
import { readJson, tokensFromEnvironment, writePack } from './qualification-run';

const { values } = parseArgs({
  options: {
    out: { type: 'string', default: 'private-deployments/catena-qualification' },
    send: { type: 'boolean', default: false },
    input: { type: 'string' },
  },
});

async function run(): Promise<readonly PackRow[]> {
  const data = values.input === undefined ? null : parseCatenaTestData(readJson(values.input));
  if (data === null && (values.send || values.input !== undefined))
    throw new Error('Give --input with test data in the documented form');
  const tokens = tokensFromEnvironment('CATENA', CATENA_SCOPE);
  if (tokens === null) {
    console.log('No credentials configured: nothing was sent.');
    return emptyCatenaPack('No credentials configured');
  }
  return qualifyCatena({ tokens, fetch }, data, values.send);
}

try {
  const rows = await run();
  writePack(values.out, rows, (facts) => catenaEvidencePack(rows, facts));
} catch (error: unknown) {
  // The message only: an error's details could hold what was sent.
  console.error(error instanceof Error ? error.message : 'The run stopped');
  process.exitCode = 1;
}
