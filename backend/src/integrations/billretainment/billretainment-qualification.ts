/**
 * The BillRetainment qualification run (BC34, ADR 0081): one search per test company against
 * RSZ's simulation, compared with what RSZ's list of test scenarios says. A company with its own
 * access runs it through `npm run qualify:billretainment`; nothing in Flie calls it. It can only
 * reach simulation, and it only searches: no payment is prepared.
 *
 * Results hold situations, percentages and codes. They never hold a company number, a reference,
 * a token or the provider's own sentences.
 */
import type { RetainmentPart, RetainmentStatus } from '../../application/bill-retainment-ports';
import type { RszAnswer } from '../../application/rsz-ports';
import {
  caseTable,
  resultCounts,
  safeCode,
  type CaseResult,
  type PackRow,
} from '../rsz/qualification-pack';
import type { RszTokens } from '../rsz/rsz-tokens';
import { BillRetainmentProvider } from './billretainment-provider';

/** The contract the run is written for; a pack for another version proves nothing about this one. */
export const BILLRETAINMENT_CONTRACT = {
  openApi: '2.0, published as 2.1',
  sha256: '18210e15…e4bf',
} as const;

/** One row of RSZ's own list of test scenarios. */
export interface TestCompany {
  /** The row's number in RSZ's list, which the pack shows instead of the company. */
  readonly scenario: number;
  readonly companyNumber: string;
  readonly socialPercentage: 0 | 15 | 35 | 50;
  readonly tax: RetainmentPart['situation'];
}

const MAX_COMPANIES = 50;
const SOCIAL = [0, 15, 35, 50] as const;
const TAX = ['obligation', 'no-obligation', 'not-in-domain'] as const;

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function parseCompany(value: unknown): TestCompany | null {
  if (!isRecord(value)) return null;
  const { scenario, companyNumber } = value;
  const socialPercentage = SOCIAL.find((item) => item === value['socialPercentage']);
  const tax = TAX.find((item) => item === value['tax']);
  if (
    typeof scenario !== 'number' ||
    !Number.isInteger(scenario) ||
    scenario < 1 ||
    scenario > 999 ||
    typeof companyNumber !== 'string' ||
    !/^[01]\d{9}$/.test(companyNumber) ||
    socialPercentage === undefined ||
    tax === undefined
  )
    return null;
  return { scenario, companyNumber, socialPercentage, tax };
}

/**
 * The operator's test data file, or null when any part is not in the documented form. The
 * company must state in it that the numbers come from RSZ's test scenarios.
 */
export function parseTestCompanies(value: unknown): readonly TestCompany[] | null {
  if (!isRecord(value) || value['testDataFromRsz'] !== true) return null;
  const raw = value['companies'];
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_COMPANIES) return null;
  const companies = raw.map(parseCompany).filter((item) => item !== null);
  if (companies.length !== raw.length) return null;
  if (new Set(companies.map((item) => item.scenario)).size !== companies.length) return null;
  return companies;
}

const SEARCH = 'POST /retainmentObligations/search';

interface Verdict {
  readonly result: CaseResult;
  readonly detail: string;
}
const passed = (detail: string): Verdict => ({ result: 'passed', detail });
const failed = (detail: string): Verdict => ({ result: 'failed', detail });
const notRun = (detail: string): Verdict => ({ result: 'not-run', detail });

const invalidToken = (verdict: Verdict): PackRow => ({
  id: 'refused-invalid-token',
  operation: SEARCH,
  expected: 'Refused, with the problem code recorded',
  ...verdict,
});
const accessToken = (verdict: Verdict): PackRow => ({
  id: 'access-token',
  operation: 'POST /REST/oauth/v5/token',
  expected: 'An access token for the search scope',
  ...verdict,
});
const scenarioRow = (company: TestCompany, verdict: Verdict): PackRow => ({
  id: `scenario-${String(company.scenario)}`,
  operation: SEARCH,
  expected: `Social ${String(company.socialPercentage)}%; tax ${company.tax}`,
  ...verdict,
});
const scenarios = (verdict: Verdict): PackRow => ({
  id: 'scenarios',
  operation: SEARCH,
  expected: "Each company in RSZ's list has the listed status",
  ...verdict,
});
const withoutZero = (verdict: Verdict): PackRow => ({
  id: 'without-leading-zero',
  operation: SEARCH,
  expected: "A clear answer to a number written as in RSZ's list, without its leading zero",
  ...verdict,
});
const paymentPreparations: PackRow = {
  id: 'payment-preparations',
  operation: 'POST /paymentPreparations',
  expected: 'A structured payment reference',
  ...notRun('Flie does not use this operation'),
};

/** The pack before anything has run. */
export function emptyRetainmentPack(reason: string): PackRow[] {
  const verdict = notRun(reason);
  return [
    invalidToken(verdict),
    accessToken(verdict),
    scenarios(verdict),
    withoutZero(verdict),
    paymentPreparations,
  ];
}

function describe(answer: Exclude<RszAnswer<RetainmentStatus>, { kind: 'read' }>): string {
  if (answer.kind === 'refused') return `Refused: ${safeCode(answer.code)}`;
  if (answer.kind === 'unavailable') return `No answer: ${answer.note}`;
  return 'The answer is not in the published form';
}

const describeStatus = ({ social, tax }: RetainmentStatus): string =>
  `Social ${social.situation} ${String(social.percentage)}%; tax ${tax.situation} ${String(tax.percentage)}%`;

function compare(company: TestCompany, answer: RszAnswer<RetainmentStatus>): Verdict {
  if (answer.kind !== 'read') return failed(describe(answer));
  const { social, tax } = answer.value;
  const same = social.percentage === company.socialPercentage && tax.situation === company.tax;
  return (same ? passed : failed)(describeStatus(answer.value));
}

export interface RetainmentQualificationDeps {
  readonly tokens: Pick<RszTokens, 'accessToken'>;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
}

/** Runs the cases one after another, each once. Without companies nothing is searched for. */
export async function qualifyRetainment(
  deps: RetainmentQualificationDeps,
  companies: readonly TestCompany[] | null,
): Promise<readonly PackRow[]> {
  const provider = (token: () => Promise<string>): BillRetainmentProvider =>
    new BillRetainmentProvider({ ...deps, environment: 'simulation', accessToken: token });
  try {
    await deps.tokens.accessToken();
  } catch {
    const [first, , ...rest] = emptyRetainmentPack('No access token');
    const token = accessToken(failed('No token: check the client id, key, algorithm and scope'));
    return first === undefined ? [token] : [first, token, ...rest];
  }
  const token = accessToken(passed('Token received'));
  const [example] = companies ?? [];
  if (companies === null || example === undefined) {
    const reason = "No companies from RSZ's list of test scenarios";
    return emptyRetainmentPack(reason).map((row) => (row.id === token.id ? token : row));
  }

  const denied = await provider(() => Promise.resolve('not-a-token')).statusOf(
    example.companyNumber,
  );
  const rows: PackRow[] = [
    invalidToken(
      denied.kind === 'refused'
        ? passed(describe(denied))
        : failed(denied.kind === 'read' ? 'Not refused' : describe(denied)),
    ),
    token,
  ];
  const service = provider(() => deps.tokens.accessToken());
  for (const company of companies)
    rows.push(
      scenarioRow(company, compare(company, await service.statusOf(company.companyNumber))),
    );

  const zero = companies.find((item) => item.companyNumber.startsWith('0'));
  if (zero === undefined) rows.push(withoutZero(notRun('No number with a leading zero')));
  else {
    // The answer may name the company with its zero, which the reader calls another company.
    const answer = await service.statusOf(zero.companyNumber.slice(1));
    rows.push(
      withoutZero(
        answer.kind === 'refused'
          ? passed(describe(answer))
          : answer.kind === 'read'
            ? passed('Accepted, and answered without the zero')
            : answer.kind === 'unreadable'
              ? passed('Accepted, but answered in another form or with the zero added')
              : failed(describe(answer)),
      ),
    );
  }
  rows.push(paymentPreparations);
  return rows;
}

/** The evidence as Markdown. A person fills in who ran it and what RSZ said. */
export function retainmentEvidencePack(
  rows: readonly PackRow[],
  facts: { readonly day: string; readonly release: string },
): string {
  return [
    '# BillRetainment simulation evidence',
    '',
    `- **Day:** ${facts.day}`,
    `- **Flie revision:** ${facts.release}`,
    `- **Contract:** billRetainment OpenAPI ${BILLRETAINMENT_CONTRACT.openApi}, SHA-256 ${BILLRETAINMENT_CONTRACT.sha256}`,
    '- **Environment:** RSZ simulation',
    `- **Results:** ${resultCounts(rows)}`,
    '',
    "Redacted: no company number, reference or token; a scenario is its row in RSZ's list. This is a record of what ran. It is not RSZ's validation of the tests, which production needs.",
    '',
    ...caseTable(rows),
    '',
    '## Filled in by a person',
    '',
    '- **Who ran it and for which company** (keep outside a public repository):',
    "- **RSZ's validation of these tests, and on which day:** not received",
    '- **Reviewed by, and on which day:**',
    '',
  ].join('\n');
}
