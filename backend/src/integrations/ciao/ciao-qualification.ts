/**
 * The CIaO qualification run (BC33 for BE3, ADR 0018): the operations of the published contract
 * one after another against RSZ's simulation service, with a redacted result for each. A
 * registered company runs it with its own credentials through `npm run qualify:ciao`; nothing
 * in Flie calls it. It can only reach simulation: the address is fixed here, not configured.
 *
 * Results hold codes, counts and yes or no. They never hold a national number, a company, a
 * name, an address, a declaration, a registration id, a token or the provider's own sentences.
 */
import type {
  DispatchOutcome,
  LookupOutcome,
  OfficialRegistrationContext,
  Submission,
} from '../../application/official-attendance-ports';
import {
  CIAO_BASE_URL,
  readCreation,
  readSearch,
  registrationBody,
  searchBody,
} from './ciao-contract';
import { problemCode } from '../rsz/rsz-problem';
import type { RszTokens } from '../rsz/rsz-tokens';

/** The contract the run is written for; a pack for another version proves nothing about this one. */
export const CIAO_CONTRACT = {
  openApi: '1.4.1',
  sha256: '513f2227…9d13',
} as const;

/** What RSZ gave the company to test with in simulation. Never a real worker. */
export interface QualificationInput {
  readonly context: OfficialRegistrationContext;
  /** The same site by address, to compare with coordinates; null skips that case. */
  readonly address: Extract<OfficialRegistrationContext['placeOfWork'], { kind: 'address' }> | null;
  readonly declarationReference: string;
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const text = (value: unknown): string | null =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : null;

/**
 * The operator's test data file, or null when it is not in the documented form. The company
 * must state in it that RSZ gave the data for testing.
 */
export function parseQualificationInput(value: unknown): QualificationInput | null {
  if (!isRecord(value) || value['testDataFromRsz'] !== true) return null;
  const nationalNumber = text(value['nationalNumber']);
  const enterpriseNumber = text(value['enterpriseNumber']);
  const declarationReference = text(value['declarationReference']);
  const latitude = value['latitude'];
  const longitude = value['longitude'];
  if (
    nationalNumber === null ||
    enterpriseNumber === null ||
    declarationReference === null ||
    typeof latitude !== 'number' ||
    typeof longitude !== 'number'
  )
    return null;
  const raw = value['address'];
  let address: QualificationInput['address'] = null;
  if (raw !== undefined && raw !== null) {
    if (!isRecord(raw)) return null;
    const postCode = text(raw['postCode']);
    const municipalityName = text(raw['municipalityName']);
    const streetName = text(raw['streetName']);
    if (postCode === null || municipalityName === null || streetName === null) return null;
    address = {
      kind: 'address',
      postCode,
      municipalityName,
      streetName,
      houseNumber: text(raw['houseNumber']),
      boxNumber: text(raw['boxNumber']),
    };
  }
  return {
    context: {
      nationalNumber,
      employer: { kind: 'enterprise', number: enterpriseNumber },
      placeOfWork: { kind: 'coordinates', latitude, longitude },
    },
    address,
    declarationReference,
  };
}

export type CaseId = (typeof CASES)[number]['id'];
export type CaseResult = 'passed' | 'failed' | 'not-run';

export interface CaseOutcome {
  readonly id: CaseId;
  readonly operation: string;
  readonly expected: string;
  readonly result: CaseResult;
  /** Codes and counts, or why the case was not run. */
  readonly detail: string;
}

/** Every case, in the order it runs. `sends` marks those that create registrations. */
export const CASES = [
  {
    id: 'refused-without-token',
    operation: 'GET /refData/channels',
    expected: 'Refused with noAccessToken',
    sends: false,
  },
  {
    id: 'refused-invalid-token',
    operation: 'GET /refData/channels',
    expected: 'Refused with invalidAccessToken',
    sends: false,
  },
  {
    id: 'access-token',
    operation: 'POST /REST/oauth/v5/token',
    expected: 'An access token for the registration scope',
    sends: false,
  },
  {
    id: 'reference-remarks',
    operation: 'GET /refData/remarks and /refData/remarks/{code}',
    expected: 'The live list of remark codes, and one of them by its code',
    sends: false,
  },
  {
    id: 'reference-activities',
    operation: 'GET /refData/activities and /refData/activities/{code}',
    expected: 'The live list of activity codes, and one of them by its code',
    sends: false,
  },
  {
    id: 'reference-channels',
    operation: 'GET /refData/channels and /refData/channels/{code}',
    expected: 'The live list of channel codes, and one of them by its code',
    sends: false,
  },
  {
    id: 'rejected-too-old',
    operation: 'POST /presenceRegistrations/registerInBulk',
    expected: 'A registration 11 minutes old is refused, and nothing is created',
    sends: true,
  },
  {
    id: 'arrival',
    operation: 'POST /presenceRegistrations/registerInBulk',
    expected: 'An arrival is created and has an id',
    sends: true,
  },
  {
    id: 'read-by-id',
    operation: 'GET /presenceRegistrations/{id}',
    expected: 'The arrival is read back, with its validity and remark codes',
    sends: true,
  },
  {
    id: 'lost-answer',
    operation: 'POST /presenceRegistrations/registerInBulk, then /search',
    expected: 'A departure whose answer is thrown away is found by its reference, not sent again',
    sends: true,
  },
  {
    id: 'search-nothing',
    operation: 'POST /presenceRegistrations/search',
    expected: 'A reference that was never sent is not found',
    sends: true,
  },
  {
    id: 'place-by-address',
    operation: 'POST /presenceRegistrations/registerInBulk',
    expected: 'An arrival and a departure with an address are created; remark codes are recorded',
    sends: true,
  },
  {
    id: 'later-remarks',
    operation: 'GET /presenceRegistrations/{id}',
    expected: 'Remarks are read again on a later day',
    sends: true,
  },
  {
    id: 'cancel-or-correct',
    operation: 'None in the contract',
    expected: 'The contract has no operation to cancel or correct a registration',
    sends: false,
  },
] as const satisfies readonly {
  id: string;
  operation: string;
  expected: string;
  sends: boolean;
}[];

export const LATER_REMARKS_REASON =
  'Needs a later day: run again with the follow-up file on day 1, 7, 30 or 90';
const NO_OPERATION = 'The contract has no such operation';

interface Verdict {
  readonly result: CaseResult;
  readonly detail: string;
}
const passed = (detail: string): Verdict => ({ result: 'passed', detail });
const failed = (detail: string): Verdict => ({ result: 'failed', detail });
const notRun = (detail: string): Verdict => ({ result: 'not-run', detail });

function outcome(id: CaseId, verdict: Verdict): CaseOutcome {
  const found = CASES.find((item) => item.id === id);
  if (found === undefined) throw new Error(`Unknown case ${id}`);
  return { id, operation: found.operation, expected: found.expected, ...verdict };
}

/** The pack before anything has run: every case *not run*, with the reason. */
export function emptyPack(reason: string): CaseOutcome[] {
  return CASES.map(({ id }) =>
    outcome(
      id,
      notRun(
        id === 'cancel-or-correct'
          ? NO_OPERATION
          : id === 'later-remarks'
            ? LATER_REMARKS_REASON
            : reason,
      ),
    ),
  );
}

/** The provider's codes only, in a form that cannot carry a sentence or an identifier. */
function codesOf(items: unknown): string[] {
  if (!Array.isArray(items)) return [];
  return items
    .map((item: unknown) => (isRecord(item) ? item['code'] : null))
    .filter((code): code is string => typeof code === 'string' && /^[A-Za-z0-9_]{1,50}$/.test(code))
    .filter((code) => !/^\d{10,}$/.test(code));
}

const listed = (codes: readonly string[]): string =>
  codes.length === 0 ? 'none' : codes.join(', ');

/** The service's problem codes, without anything shaped like an identifier. */
const safeProblems = (problems: readonly string[]): string =>
  listed(
    problems.map((code) =>
      /^[A-Za-z0-9._-]{1,120}$/.test(code) && !/\d{6,}/.test(code) ? code : 'unreadable-code',
    ),
  );

export interface QualificationDeps {
  readonly tokens: Pick<RszTokens, 'accessToken'>;
  readonly fetch: typeof fetch;
  readonly now?: () => number;
  readonly newId?: () => string;
  readonly timeoutMs?: number;
}

export interface QualificationRun {
  readonly outcomes: readonly CaseOutcome[];
  /** Registration ids to read again later. For the operator's private file, never the pack. */
  readonly registrationIds: readonly string[];
}

interface Answer {
  readonly status: number;
  readonly body: unknown;
}

class Simulation {
  constructor(private readonly deps: QualificationDeps) {}

  /** One request; null when no answer came. Nothing is ever repeated. */
  async call(
    method: 'GET' | 'POST',
    path: string,
    token: string | null,
    body?: unknown,
  ): Promise<Answer | null> {
    try {
      const response = await this.deps.fetch(`${CIAO_BASE_URL.simulation}${path}`, {
        method,
        headers: {
          accept: 'application/json, application/problem+json',
          ...(token === null ? {} : { authorization: `Bearer ${token}` }),
          ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        signal: AbortSignal.timeout(this.deps.timeoutMs ?? 15_000),
      });
      const answer: Answer = {
        status: response.status,
        body: await response.json().catch(() => null),
      };
      return answer;
    } catch {
      return null;
    }
  }

  async authorized(method: 'GET' | 'POST', path: string, body?: unknown): Promise<Answer | null> {
    let token: string;
    try {
      token = await this.deps.tokens.accessToken();
    } catch {
      return null;
    }
    return this.call(method, path, token, body);
  }
}

const NO_ANSWER = 'No answer';
const refused = (answer: Answer): string =>
  `HTTP ${String(answer.status)}, ${safeProblems([problemCode(answer.body, answer.status)])}`;

async function refusal(service: Simulation, token: string | null, code: string): Promise<Verdict> {
  const answer = await service.call('GET', '/refData/channels', token);
  if (answer === null) return failed(NO_ANSWER);
  return answer.status === 401 && problemCode(answer.body, answer.status) === code
    ? passed(refused(answer))
    : failed(refused(answer));
}

async function referenceList(service: Simulation, name: string): Promise<Verdict> {
  const answer = await service.authorized('GET', `/refData/${name}`);
  if (answer === null) return failed(NO_ANSWER);
  if (answer.status !== 200) return failed(refused(answer));
  const codes = codesOf(isRecord(answer.body) ? answer.body['items'] : null);
  const [first] = codes;
  if (first === undefined) return failed('No codes in the answer');
  const one = await service.authorized('GET', `/refData/${name}/${encodeURIComponent(first)}`);
  if (one === null) return failed(`${listed(codes)}; by code: no answer`);
  return one.status === 200
    ? passed(`${String(codes.length)} codes: ${listed(codes)}`)
    : failed(`${listed(codes)}; by code: ${refused(one)}`);
}

async function readBack(service: Simulation, id: string): Promise<Verdict> {
  const answer = await service.authorized('GET', `/presenceRegistrations/${id}`);
  if (answer === null) return failed(NO_ANSWER);
  if (answer.status !== 200 || !isRecord(answer.body)) return failed(refused(answer));
  const validity = answer.body['validity'];
  if (validity !== 'pending' && validity !== 'validated' && validity !== 'failed')
    return failed('No validity in the answer');
  return passed(`Validity ${validity}; remarks: ${listed(codesOf(answer.body['remarks']))}`);
}

/** Reads earlier registrations again, for remarks the service adds on later days. */
export async function followUp(
  deps: QualificationDeps,
  registrationIds: readonly string[],
): Promise<CaseOutcome> {
  const service = new Simulation(deps);
  const verdicts: Verdict[] = [];
  for (const id of registrationIds)
    if (/^\d{1,19}$/.test(id)) verdicts.push(await readBack(service, id));
  if (verdicts.length === 0) return outcome('later-remarks', notRun('No registration to read'));
  const detail = verdicts.map((v, i) => `${String(i + 1)}: ${v.detail}`).join('; ');
  return outcome(
    'later-remarks',
    verdicts.every((v) => v.result === 'passed') ? passed(detail) : failed(detail),
  );
}

/**
 * Runs the cases in order. Without an input, or without `send`, everything that would create a
 * registration stays *not run*. Nothing is ever sent twice: when the first arrival's outcome is
 * unknown the run stops, and the cases that build on it are not run.
 */
export async function qualify(
  deps: QualificationDeps,
  input: QualificationInput | null,
  send: boolean,
): Promise<QualificationRun> {
  const now = deps.now ?? Date.now;
  const newId = deps.newId ?? (() => crypto.randomUUID());
  const service = new Simulation(deps);
  const done = new Map<CaseId, Verdict>();
  const registrationIds: string[] = [];
  const finish = (reason: string): QualificationRun => ({
    outcomes: emptyPack(reason).map((item) => {
      const verdict = done.get(item.id);
      return verdict === undefined ? item : outcome(item.id, verdict);
    }),
    registrationIds,
  });

  done.set('refused-without-token', await refusal(service, null, 'noAccessToken'));
  done.set('refused-invalid-token', await refusal(service, 'not-a-token', 'invalidAccessToken'));
  try {
    await deps.tokens.accessToken();
    done.set('access-token', passed('Token received'));
  } catch {
    done.set('access-token', failed('No token: check the client id, key, algorithm and scope'));
    return finish('No access token');
  }
  for (const name of ['remarks', 'activities', 'channels'] as const)
    done.set(`reference-${name}`, await referenceList(service, name));

  if (!send) return finish('Sending was not asked for');
  if (input === null) return finish('No test person and test declaration from RSZ');

  const submission = (action: 'in' | 'out', ageMs = 0): Submission => {
    const at = new Date(now() - ageMs).toISOString();
    return {
      id: newId(),
      provider: 'ciao',
      workerId: 'qualification',
      worksiteId: 'qualification',
      declarationReference: input.declarationReference,
      action,
      occurredAt: at,
      registrationDate: at.slice(0, 10),
      state: 'dispatching',
      leaseUntil: null,
      attempts: 1,
      receiptReference: null,
      problems: [],
      createdBy: 'qualification',
      createdAt: at,
      updatedAt: at,
    };
  };
  const register = async (
    item: Submission,
    context: OfficialRegistrationContext,
  ): Promise<DispatchOutcome> => {
    const body = registrationBody(item, context);
    if ('problem' in body) return { kind: 'rejected' as const, problems: [body.problem] };
    const answer = await service.authorized('POST', '/presenceRegistrations/registerInBulk', body);
    const read =
      answer === null
        ? { kind: 'unknown' as const, note: 'no-answer' }
        : readCreation(answer.status, answer.body);
    if (read.kind === 'received') registrationIds.push(read.receiptReference);
    return read;
  };
  const find = async (item: Submission): Promise<LookupOutcome> => {
    const answer = await service.authorized(
      'POST',
      '/presenceRegistrations/search?page=1&pageSize=50',
      searchBody(item, input.context),
    );
    return answer === null
      ? { kind: 'unavailable' as const }
      : readSearch(answer.status, answer.body, item.id);
  };
  const describe = (read: DispatchOutcome): string =>
    read.kind === 'received'
      ? 'Created, with an id'
      : read.kind === 'rejected'
        ? `Refused: ${safeProblems(read.problems)}`
        : `Outcome unknown (${read.note}); not sent again`;

  const invalid = registrationBody(submission('in'), input.context);
  if ('problem' in invalid) return finish(`The test data has the wrong form: ${invalid.problem}`);

  const old = await register(submission('in', 11 * 60_000), input.context);
  done.set('rejected-too-old', (old.kind === 'rejected' ? passed : failed)(describe(old)));

  const arrival = await register(submission('in'), input.context);
  if (arrival.kind !== 'received') {
    done.set('arrival', failed(describe(arrival)));
    return finish('The arrival was not received');
  }
  done.set('arrival', passed(describe(arrival)));
  done.set('read-by-id', await readBack(service, arrival.receiptReference));

  // The answer is dropped here on purpose: only the search may tell what became of it.
  const departure = submission('out');
  const dropped = await register(departure, input.context);
  const lookup = await find(departure);
  done.set(
    'lost-answer',
    lookup.kind === 'found'
      ? passed('Found by its reference; sent once')
      : failed(`Search: ${lookup.kind}. The answer said: ${describe(dropped)}`),
  );
  const nothing = await find(submission('in'));
  done.set(
    'search-nothing',
    (nothing.kind === 'not-found' ? passed : failed)(`Search: ${nothing.kind}`),
  );

  if (input.address === null) {
    done.set('place-by-address', notRun('No address in the test data'));
  } else {
    const context = { ...input.context, placeOfWork: input.address };
    const details: string[] = [];
    let ok = true;
    for (const action of ['in', 'out'] as const) {
      const sent = await register(submission(action), context);
      if (sent.kind !== 'received') {
        ok = false;
        details.push(`${action}: ${describe(sent)}`);
        break;
      }
      const read = await readBack(service, sent.receiptReference);
      ok &&= read.result === 'passed';
      details.push(`${action}: ${read.detail}`);
    }
    done.set('place-by-address', (ok ? passed : failed)(details.join('; ')));
  }
  return finish('Not reached');
}

/** The evidence pack a company can keep or share: redacted, and never a claim of qualification. */
export function evidencePack(
  outcomes: readonly CaseOutcome[],
  facts: { readonly day: string; readonly release: string },
): string {
  const count = (result: CaseResult): string =>
    String(outcomes.filter((item) => item.result === result).length);
  const cell = (text: string): string => text.replace(/[\\|]/g, '\\$&').replace(/\s+/g, ' ');
  return [
    '# CIaO simulation evidence',
    '',
    `- **Day:** ${facts.day}`,
    `- **Flie revision:** ${facts.release}`,
    `- **Contract:** presenceRegistration OpenAPI ${CIAO_CONTRACT.openApi}, SHA-256 ${CIAO_CONTRACT.sha256}`,
    '- **Environment:** RSZ simulation',
    `- **Results:** ${count('passed')} passed, ${count('failed')} failed, ${count('not-run')} not run`,
    '',
    'Redacted: no person, company, declaration, registration id or token. This is a record of what ran. It is not an approval by RSZ and it does not authorise production.',
    '',
    '| Case | Operation | Expected | Result | Detail |',
    '|---|---|---|---|---|',
    ...outcomes.map(
      (item) =>
        `| ${item.id} | ${cell(item.operation)} | ${cell(item.expected)} | ${item.result === 'not-run' ? 'not run' : item.result} | ${cell(item.detail)} |`,
    ),
    '',
    '## Filled in by a person',
    '',
    '- **Who ran it and for which company** (keep outside a public repository):',
    '- **The badge reader and the worker’s own action:** not run',
    '- **The official fallback was shown to the crew in their language:** not run',
    '- **Reviewed by, and on which day:**',
    '',
  ].join('\n');
}
