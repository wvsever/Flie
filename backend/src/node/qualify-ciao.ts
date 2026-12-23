/**
 * CIaO qualification in RSZ's simulation (tickets BC33 and BE3, ADR 0018). A registered company
 * runs this with its own credentials; the project holds none. Without them it writes the
 * evidence pack with every case *not run* and makes no request. Registrations can only go to
 * simulation: that address is fixed. (RSZ's token endpoint is production's, for both.)
 *
 * Usage, from the repository root (docs/ciao-qualification.md):
 *   npm run qualify:ciao                                   reads only
 *   npm run qualify:ciao -- --send --input <data.json>     also registers RSZ's test person
 *   npm run qualify:ciao -- --follow-up <follow-up.json>   reads those registrations again later
 * Settings: CIAO_CLIENT_ID, CIAO_KEY_ALGORITHM (RS256 or ES384) and CIAO_PRIVATE_KEY_FILE (a
 * PKCS #8 PEM file). Results go to private-deployments/ciao-qualification/, which Git ignores.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import {
  emptyPack,
  evidencePack,
  followUp,
  parseQualificationInput,
  qualify,
  type CaseOutcome,
} from '../integrations/ciao/ciao-qualification';
import { CIAO_SCOPE } from '../integrations/ciao/ciao-contract';
import { readJson, tokensFromEnvironment, writePack } from './qualification-run';

const { values } = parseArgs({
  options: {
    out: { type: 'string', default: 'private-deployments/ciao-qualification' },
    send: { type: 'boolean', default: false },
    input: { type: 'string' },
    'follow-up': { type: 'string' },
  },
});

async function run(): Promise<{ outcomes: readonly CaseOutcome[]; ids: readonly string[] }> {
  const tokens = tokensFromEnvironment('CIAO', CIAO_SCOPE);
  if (tokens === null) {
    console.log('No credentials configured: nothing was sent.');
    return { outcomes: emptyPack('No credentials configured'), ids: [] };
  }
  const deps = { tokens, fetch };
  const later = values['follow-up'];
  if (later !== undefined) {
    const file = readJson(later);
    const ids = Array.isArray(file)
      ? file.filter((id): id is string => typeof id === 'string')
      : [];
    const result = await followUp(deps, ids);
    return {
      outcomes: emptyPack('Not part of a follow-up').map((item) =>
        item.id === result.id ? result : item,
      ),
      ids: [],
    };
  }
  const input = values.input === undefined ? null : parseQualificationInput(readJson(values.input));
  if (values.send && input === null)
    throw new Error('--send needs --input with the test data RSZ gave you, in the documented form');
  const result = await qualify(deps, input, values.send);
  return { outcomes: result.outcomes, ids: result.registrationIds };
}

try {
  const { outcomes, ids } = await run();
  const { directory, stamp } = writePack(values.out, outcomes, (facts) =>
    evidencePack(outcomes, facts),
  );
  if (ids.length > 0) {
    const file = join(directory, `follow-up-${stamp}.json`);
    writeFileSync(file, JSON.stringify(ids), { mode: 0o600 });
    console.log(`For a later day, keep private: ${file}`);
  }
} catch (error: unknown) {
  // The message only: an error's details could hold what was sent.
  console.error(error instanceof Error ? error.message : 'The run stopped');
  process.exitCode = 1;
}
