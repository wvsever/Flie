/**
 * A stand-in for RSZ's Catena, for tests and local development only (BC33, ADR 0043). It answers
 * the adapter's requests with invented data in the published contract's shape and sends nothing
 * anywhere. The company searched for takes part in two declarations. A subcontractor declared here
 * is remembered until the process ends; the activity chosen can pick another answer (ADR 0187).
 */
import { CatenaSubcontractors } from '../catena/catena-declarer';
import { CatenaProvider } from '../catena/catena-provider';

export const MOCK_REFERENCE = '1Y1SYNTHCAT01';
const OTHER_REFERENCE = '1Y1SYNTHCAT02';

const organization = (name: string, value: string): unknown => ({
  type: 'organization',
  identifier: { type: 'enterpriseNumber', value },
  name,
});
/** Fails its check digits on purpose, so it is no real company's number. */
const CLIENT = organization('Synthetic Client', '0123456700');
const BUILDER = organization('Synthetic Builders', '0123456749');
const ROOFER = organization('Synthetic Roofing', '0876543270');
const UNKNOWN = organization('Synthetic Scaffolding', '0987654300');

const declaration = (id: string, street: string): unknown => ({
  id,
  activitySector: 'real_estate',
  purpose: 'specific',
  status: 'active',
  orderer: CLIENT,
  mainPlaceOfWork: { street, houseNumber: '12', postCode: '9000', municipality: 'Gent' },
  startDate: '2026-11-02',
  endDate: '2027-03-31',
});

const page = (items: readonly unknown[]): unknown => ({
  page: 1,
  pageSize: 50,
  total: items.length,
  totalPages: 1,
  items,
});

/** Activities of the mock, each named after what it does when a subcontractor is declared. */
export const MOCK_ACTIVITY = 'maintenance';
export const MOCK_REFUSED = 'mock_refused';
/** The answer is lost, and Catena has the subcontractor. */
export const MOCK_LOST_ANSWER = 'mock_lost_answer';
/** The request is lost, and Catena does not have it. */
export const MOCK_LOST_REQUEST = 'mock_lost_request';

const code = (value: string, label: string): unknown => ({
  code: value,
  label: { nl: label, fr: label, de: label, en: label },
});
const ACTIVITIES = {
  items: [
    code(MOCK_ACTIVITY, 'Maintenance (test)'),
    code(MOCK_REFUSED, 'Test: RSZ refuses'),
    code(MOCK_LOST_ANSWER, 'Test: the answer is lost'),
    code(MOCK_LOST_REQUEST, 'Test: the request is lost'),
  ],
};
const RISKS = { items: [code('asbestos', 'Asbestos (test)')] };

interface Relationship {
  readonly id: string;
  readonly contractId: string;
  readonly parent?: { readonly id: string };
  readonly subContractor: unknown;
  readonly startDate?: string;
  readonly endDate?: string;
}
const numberOf = (actor: unknown): string | undefined =>
  (actor as { identifier?: { value?: string } } | undefined)?.identifier?.value;

const CONTRACT = `${MOCK_REFERENCE}/1`;
const under = { parent: { id: 'mock1' }, contractId: CONTRACT };
const FIXED: readonly Relationship[] = [
  { id: 'mock1', contractId: CONTRACT, subContractor: BUILDER, startDate: '2026-11-02' },
  { ...under, id: 'mock1.a', subContractor: ROOFER, startDate: '2026-11-16' },
  { ...under, id: 'mock1.b', subContractor: UNKNOWN, startDate: '2026-11-09' },
];
/** Declared since the process started. */
const declared: Relationship[] = [];

interface Criteria {
  readonly id?: string;
  readonly declaration?: { readonly id?: string };
  readonly contract?: { readonly id?: string };
  readonly parent?: { readonly id?: string };
  readonly actor?: readonly unknown[];
}

function answerTo(path: string, body: unknown): unknown {
  const criteria = (body as { criteria?: Criteria }).criteria;
  if (path.endsWith('/declarations/search')) {
    const all = [
      { id: MOCK_REFERENCE, street: 'Harbour Lane' },
      { id: OTHER_REFERENCE, street: 'Mill Street' },
    ].filter((item) => criteria?.id === undefined || criteria.id === item.id);
    return page(all.map((item) => declaration(item.id, item.street)));
  }
  if (path.endsWith('/contracts/search'))
    return page(
      criteria?.id === CONTRACT || criteria?.declaration?.id === MOCK_REFERENCE
        ? [
            {
              id: CONTRACT,
              status: 'active',
              contractor: BUILDER,
              workStartDate: '2026-11-02',
              workEndDate: '2027-03-31',
              amount: 165_000_000,
            },
          ]
        : [],
    );
  const { id, contract, parent, actor } = criteria ?? {};
  const wanted = numberOf(actor?.[0]);
  return page(
    [...FIXED, ...declared].filter((item) =>
      id !== undefined
        ? item.id === id
        : contract !== undefined
          ? item.contractId === contract.id &&
            item.parent?.id === parent?.id &&
            numberOf(item.subContractor) === wanted
          : criteria?.declaration?.id === MOCK_REFERENCE,
    ),
  );
}

function declareIn(contractId: string, body: unknown): Response {
  const sent = body as Omit<Relationship, 'id' | 'contractId'> & {
    subcontractorActivities: readonly string[];
  };
  const chosen = sent.subcontractorActivities;
  if (chosen.includes(MOCK_REFUSED))
    return Response.json({ type: 'urn:problem-type:belgif:badRequest' }, { status: 400 });
  if (chosen.includes(MOCK_LOST_REQUEST)) return new Response(null, { status: 504 });
  const made = { ...sent, id: `${sent.parent?.id ?? ''}.m${String(declared.length)}`, contractId };
  declared.push(made);
  return chosen.includes(MOCK_LOST_ANSWER)
    ? new Response(null, { status: 504 })
    : Response.json(made, { status: 201 });
}

const deps = {
  accessToken: () => Promise.resolve('mock'),
  fetch: (input: RequestInfo | URL, init?: RequestInit) => {
    const { pathname } = new URL(input instanceof Request ? input.url : input);
    if (pathname.endsWith('/refData/subcontractorActivities'))
      return Promise.resolve(Response.json(ACTIVITIES));
    if (pathname.endsWith('/refData/workRisks')) return Promise.resolve(Response.json(RISKS));
    const body = JSON.parse(typeof init?.body === 'string' ? init.body : '{}') as unknown;
    const contract = /\/contracts\/([^/]+)\/subcontractingRelationships$/.exec(pathname)?.[1];
    return Promise.resolve(
      contract === undefined
        ? Response.json(answerTo(pathname, body))
        : declareIn(decodeURIComponent(contract), body),
    );
  },
};

export const mockCatena = (): CatenaProvider =>
  new CatenaProvider({ ...deps, environment: 'simulation', mode: 'mock' });

export const mockCatenaDeclarer = (): CatenaSubcontractors => new CatenaSubcontractors(deps);
