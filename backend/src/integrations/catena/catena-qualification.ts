/**
 * The Catena qualification run (BC33, ADR 0187): the operations Flie uses, one after another,
 * against RSZ's simulation. A company with its own access runs it through `npm run
 * qualify:catena`; nothing in Flie calls it. It can only reach simulation.
 *
 * Catena needs a declaration before a subcontractor can be added. The company writes that
 * declaration itself, in RSZ's own form; the run passes it on as it is and deletes it at the end.
 *
 * Results hold codes, counts and yes or no. They never hold a company, a name, an address, a
 * reference, a token or RSZ's own sentences.
 */
import type {
  CatenaAnswer,
  CatenaRelationship,
  DeclareAnswer,
  SubcontractorFacts,
} from '../../application/catena-ports';
import { isLocalDate } from '../../domain/dates';
import {
  caseTable,
  resultCounts,
  safeCode,
  type CaseResult,
  type PackRow,
} from '../rsz/qualification-pack';
import { requestRsz, type RszPostDeps } from '../rsz/rsz-post';
import { problemCode } from '../rsz/rsz-problem';
import type { RszTokens } from '../rsz/rsz-tokens';
import {
  CATENA_BASE_URL,
  CODE,
  CONTRACT_REFERENCE,
  DECLARATION_REFERENCE,
  RELATIONSHIP_REFERENCE,
} from './catena-contract';
import { CatenaSubcontractors } from './catena-declarer';
import { CatenaProvider } from './catena-provider';

/** The contract the run is written for; a pack for another version proves nothing about this one. */
export const CATENA_CONTRACT = { openApi: '1.2.0', sha256: 'c9ca5891…5e33' } as const;

export interface CatenaTestData {
  /** The company whose access is used, which declares. */
  readonly companyNumber: string;
  /** `DeclarationCreation` as the company wrote it from RSZ's contract. */
  readonly declaration: Readonly<Record<string, unknown>>;
  readonly subcontractor: Pick<
    SubcontractorFacts,
    'companyNumber' | 'startsOn' | 'endsOn' | 'activities' | 'risks'
  >;
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isNumber = (value: unknown): value is string =>
  typeof value === 'string' && /^[01]\d{9}$/.test(value);
const codes = (value: unknown): readonly string[] | null =>
  Array.isArray(value) && value.every((item) => typeof item === 'string' && CODE.test(item))
    ? (value as string[])
    : null;

/**
 * The operator's test data file, or null when it is not in the documented form. The company must
 * state in it that RSZ allows these data for testing.
 */
export function parseCatenaTestData(value: unknown): CatenaTestData | null {
  if (!isRecord(value) || value['testDataFromRsz'] !== true) return null;
  const { companyNumber, declaration, subcontractor } = value;
  if (
    !isNumber(companyNumber) ||
    !isRecord(declaration) ||
    !isRecord(declaration['declaration']) ||
    !isRecord(declaration['contract']) ||
    !isRecord(subcontractor)
  )
    return null;
  const number = subcontractor['companyNumber'];
  const startsOn = subcontractor['startsOn'];
  const endsOn = subcontractor['endsOn'] ?? null;
  const activities = codes(subcontractor['activities']);
  const risks = codes(subcontractor['risks'] ?? []);
  if (
    !isNumber(number) ||
    !isLocalDate(startsOn) ||
    (endsOn !== null && !isLocalDate(endsOn)) ||
    activities === null ||
    activities.length === 0 ||
    risks === null
  )
    return null;
  return {
    companyNumber,
    declaration,
    subcontractor: { companyNumber: number, startsOn, endsOn, activities, risks },
  };
}

const DECLARE = 'POST /contracts/{id}/subcontractingRelationships';
const SEARCH = 'POST /subcontractingRelationships/search';

/** Every case, in the order it runs. */
export const CATENA_CASES = [
  ['refused-invalid-token', 'GET /refData/workRisks', 'Refused, with the problem code recorded'],
  ['access-token', 'POST /REST/oauth/v5/token', 'An access token for the Catena scope'],
  [
    'reference-lists',
    'GET /refData/subcontractorActivities and /refData/workRisks',
    'Both lists are read, and hold the codes in the test data',
  ],
  ['own-declarations', 'POST /declarations/search', "The company's declarations are read"],
  ['create-declaration', 'POST /declarations', 'A declaration with a contract, and their ids'],
  ['declare-subcontractor', DECLARE, 'The subcontractor is declared and has an id'],
  ['read-back', SEARCH, 'It is found once, by contract, hirer and company'],
  [
    'remarks',
    'GET /subcontractingRelationships/{id}/remarks',
    'The remarks are read; how many is recorded',
  ],
  ['delete-subcontractor', 'DELETE /subcontractingRelationships/{id}', 'Deleted, then not found'],
  [
    'lost-answer',
    `${DECLARE}, then /search`,
    'One whose answer is thrown away is found, not sent again',
  ],
  ['refused-dates', DECLARE, 'An end before the start is refused'],
  ['delete-declaration', 'DELETE /declarations/{id}', 'The test declaration is gone again'],
  ['update', 'PUT operations', 'Changes are accepted'],
] as const;
export type CatenaCaseId = (typeof CATENA_CASES)[number][0];

interface Verdict {
  readonly result: CaseResult;
  readonly detail: string;
}
const passed = (detail: string): Verdict => ({ result: 'passed', detail });
const failed = (detail: string): Verdict => ({ result: 'failed', detail });

/** The cases that ran, and every other one as not run, for the reason given. */
function pack(done: ReadonlyMap<CatenaCaseId, Verdict>, reason: string): PackRow[] {
  return CATENA_CASES.map(([id, operation, expected]) => ({
    id,
    operation,
    expected,
    ...(done.get(id) ?? {
      result: 'not-run',
      detail: id === 'update' ? 'Flie does not use these operations' : reason,
    }),
  }));
}

/** The pack before anything has run. */
export const emptyCatenaPack = (reason: string): PackRow[] => pack(new Map(), reason);

function describe(
  answer: Exclude<CatenaAnswer<unknown> | DeclareAnswer, { kind: 'read' | 'declared' }>,
): string {
  if (answer.kind === 'refused') return `Refused: ${safeCode(answer.code)}`;
  if (answer.kind === 'unreadable') return 'The answer is not in the published form';
  return `No answer: ${answer.note}`;
}

export interface CatenaQualificationDeps {
  readonly tokens: Pick<RszTokens, 'accessToken'>;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
}

/** What creating the test declaration gave, when all three ids are in the published form. */
function readCreated(
  body: unknown,
): { readonly declaration: string; readonly contract: string; readonly parent: string } | null {
  if (!isRecord(body) || !isRecord(body['declaration']) || !isRecord(body['contract'])) return null;
  const declaration = body['declaration']['id'];
  const contract = body['contract']['id'];
  const parent = body['contract']['subcontractingRelationshipId'];
  return typeof declaration === 'string' &&
    DECLARATION_REFERENCE.test(declaration) &&
    typeof contract === 'string' &&
    CONTRACT_REFERENCE.test(contract) &&
    typeof parent === 'string' &&
    RELATIONSHIP_REFERENCE.test(parent)
    ? { declaration, contract, parent }
    : null;
}

/**
 * Runs the cases one after another, each once. Only with `send` is anything created. The test
 * declaration is deleted at the end, whatever failed before.
 */
export async function qualifyCatena(
  deps: CatenaQualificationDeps,
  data: CatenaTestData | null,
  send: boolean,
): Promise<readonly PackRow[]> {
  const done = new Map<CatenaCaseId, Verdict>();
  const limits = deps.timeoutMs === undefined ? {} : { timeoutMs: deps.timeoutMs };
  const rsz: RszPostDeps = {
    ...limits,
    accessToken: () => deps.tokens.accessToken(),
    fetch: deps.fetch,
  };
  const base = CATENA_BASE_URL.simulation;
  try {
    await deps.tokens.accessToken();
  } catch {
    done.set('access-token', failed('No token: check the client id, key, algorithm and scope'));
    return pack(done, 'No access token');
  }
  done.set('access-token', passed('Token received'));

  const denied = await requestRsz(
    { ...rsz, accessToken: () => Promise.resolve('not-a-token') },
    'GET',
    `${base}/refData/workRisks`,
  );
  done.set(
    'refused-invalid-token',
    denied.kind === 'unavailable'
      ? failed(`No answer: ${denied.note}`)
      : denied.status >= 400 && denied.status < 500
        ? passed(`Refused: ${safeCode(problemCode(denied.body, denied.status))}`)
        : failed(`Not refused: status ${String(denied.status)}`),
  );

  const catena = new CatenaSubcontractors(rsz);
  const lists = await catena.codes();
  if (lists.kind !== 'read') done.set('reference-lists', failed(describe(lists)));
  else {
    const { activities, risks } = lists.value;
    const has = (list: typeof activities, wanted: readonly string[]): boolean =>
      wanted.every((code) => list.some((item) => item.code === code));
    const known =
      data === null ||
      (has(activities, data.subcontractor.activities) && has(risks, data.subcontractor.risks));
    done.set(
      'reference-lists',
      (known ? passed : failed)(
        `${String(activities.length)} activities, ${String(risks.length)} risks${known ? '' : '; a code in the test data is not in them'}`,
      ),
    );
  }
  if (data === null) return pack(done, 'No test data');

  const own = await new CatenaProvider({ ...rsz, environment: 'simulation' }).declarationsOf(
    data.companyNumber,
  );
  done.set(
    'own-declarations',
    own.kind === 'read' ? passed(`${String(own.value.items.length)} read`) : failed(describe(own)),
  );
  if (!send) return pack(done, 'Not asked to send');

  const created = await requestRsz(rsz, 'POST', `${base}/declarations`, data.declaration);
  const ids =
    created.kind === 'answered' && created.status === 201 ? readCreated(created.body) : null;
  if (ids === null) {
    const refused =
      created.kind === 'answered' && created.status >= 400 && created.status < 500
        ? `Refused: ${safeCode(problemCode(created.body, created.status))}`
        : null;
    done.set(
      'create-declaration',
      failed(
        refused ??
          'No readable answer: it may exist. Look for it in simulation and delete it there',
      ),
    );
    return pack(done, 'No test declaration');
  }
  done.set('create-declaration', passed('Created, with all three ids'));

  try {
    await declareAndDelete(rsz, catena, done, {
      ...data.subcontractor,
      contractReference: ids.contract,
      parentId: ids.parent,
    });
  } finally {
    const gone = await requestRsz(rsz, 'DELETE', `${base}/declarations/${ids.declaration}`);
    done.set(
      'delete-declaration',
      gone.kind === 'answered' && gone.status === 204
        ? passed('Deleted')
        : failed(
            `${gone.kind === 'answered' ? `Status ${String(gone.status)}` : `No answer: ${gone.note}`}. Delete it in simulation yourself`,
          ),
    );
  }
  return pack(done, 'An earlier case failed');
}

async function declareAndDelete(
  rsz: RszPostDeps,
  catena: CatenaSubcontractors,
  done: Map<CatenaCaseId, Verdict>,
  facts: SubcontractorFacts,
): Promise<void> {
  const base = `${CATENA_BASE_URL.simulation}/subcontractingRelationships`;
  const lines = (found: CatenaAnswer<readonly CatenaRelationship[]>): number | null =>
    found.kind === 'read' ? found.value.length : null;
  const count = (found: CatenaAnswer<readonly CatenaRelationship[]>, wanted: number): Verdict =>
    found.kind !== 'read'
      ? failed(describe(found))
      : (found.value.length === wanted ? passed : failed)(`${String(found.value.length)} found`);

  const first = await catena.declare(facts);
  if (first.kind !== 'declared') {
    done.set('declare-subcontractor', failed(describe(first)));
    return;
  }
  done.set('declare-subcontractor', passed('Declared, with an id'));
  done.set('read-back', count(await catena.hired(facts), 1));

  const remarks = await requestRsz(rsz, 'GET', `${base}/${first.relationshipId}/remarks`);
  const list = remarks.kind === 'answered' && isRecord(remarks.body) ? remarks.body['remarks'] : [];
  done.set(
    'remarks',
    remarks.kind === 'answered' && remarks.status === 200 && Array.isArray(list)
      ? passed(`${String(list.length)} remarks`)
      : failed(
          remarks.kind === 'answered'
            ? `Status ${String(remarks.status)}`
            : `No answer: ${remarks.note}`,
        ),
  );

  const removed = await requestRsz(rsz, 'DELETE', `${base}/${first.relationshipId}`);
  const left = await catena.hired(facts);
  const gone = removed.kind === 'answered' && removed.status === 204 && lines(left) === 0;
  done.set(
    'delete-subcontractor',
    gone
      ? passed('Deleted, and not found any more')
      : failed(
          removed.kind === 'answered'
            ? `Status ${String(removed.status)}; ${String(lines(left) ?? 'unknown')} found after it`
            : `No answer: ${removed.note}`,
        ),
  );
  // With the first one still there, a second would prove nothing.
  if (gone) {
    const deaf = new CatenaSubcontractors({
      ...rsz,
      fetch: async (input, init) => {
        await rsz.fetch(input, init);
        throw new TypeError('answer thrown away');
      },
    });
    const lost = await deaf.declare(facts);
    done.set(
      'lost-answer',
      lost.kind === 'unknown'
        ? count(await catena.hired(facts), 1)
        : failed('The answer was not lost'),
    );
  }
  const answer = await catena.declare({ ...facts, startsOn: '2000-01-02', endsOn: '2000-01-01' });
  done.set(
    'refused-dates',
    answer.kind === 'refused'
      ? passed(describe(answer))
      : failed(answer.kind === 'declared' ? 'Accepted' : describe(answer)),
  );
}

/** The evidence as Markdown. A person fills in who ran it and what RSZ said. */
export function catenaEvidencePack(
  rows: readonly PackRow[],
  facts: { readonly day: string; readonly release: string },
): string {
  return [
    '# Catena simulation evidence',
    '',
    `- **Day:** ${facts.day}`,
    `- **Flie revision:** ${facts.release}`,
    `- **Contract:** enterpriseWorkContractChain OpenAPI ${CATENA_CONTRACT.openApi}, SHA-256 ${CATENA_CONTRACT.sha256}`,
    '- **Environment:** RSZ simulation',
    `- **Results:** ${resultCounts(rows)}`,
    '',
    "Redacted: no company, reference, address or token. This is a record of what ran. It is not RSZ's approval, and it does not switch declaring on in Flie.",
    '',
    ...caseTable(rows),
    '',
    '## Filled in by a person',
    '',
    '- **Who ran it and for which company** (keep outside a public repository):',
    '- **What RSZ said about these tests, and on which day:** nothing received',
    '- **Reviewed by, and on which day:**',
    '',
  ].join('\n');
}
