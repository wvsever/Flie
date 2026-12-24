/**
 * A stand-in for RSZ's Catena, for tests and local development only (BC33, ADR 0043). It answers
 * the adapter's searches with invented data in the published contract's shape and sends nothing
 * anywhere. The company searched for takes part in two declarations.
 */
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

function answerTo(path: string, body: unknown): unknown {
  const criteria = (body as { criteria?: { id?: string; declaration?: { id?: string } } }).criteria;
  if (path.endsWith('/declarations/search')) {
    const all = [
      { id: MOCK_REFERENCE, street: 'Harbour Lane' },
      { id: OTHER_REFERENCE, street: 'Mill Street' },
    ].filter((item) => criteria?.id === undefined || criteria.id === item.id);
    return page(all.map((item) => declaration(item.id, item.street)));
  }
  if (criteria?.declaration?.id !== MOCK_REFERENCE) return page([]);
  if (path.endsWith('/contracts/search'))
    return page([
      {
        id: `${MOCK_REFERENCE}/1`,
        status: 'active',
        contractor: BUILDER,
        workStartDate: '2026-11-02',
        workEndDate: '2027-03-31',
        amount: 165_000_000,
      },
    ]);
  const under = { parent: { id: 'mock1' }, contractId: `${MOCK_REFERENCE}/1` };
  return page([
    { id: 'mock1', contractId: under.contractId, subContractor: BUILDER, startDate: '2026-11-02' },
    { ...under, id: 'mock1.a', subContractor: ROOFER, startDate: '2026-11-16' },
    { ...under, id: 'mock1.b', subContractor: UNKNOWN, startDate: '2026-11-09' },
  ]);
}

export function mockCatena(): CatenaProvider {
  return new CatenaProvider({
    environment: 'simulation',
    mode: 'mock',
    accessToken: () => Promise.resolve('mock'),
    fetch: (input, init) => {
      const url = new URL(input instanceof Request ? input.url : input);
      const body = JSON.parse(typeof init?.body === 'string' ? init.body : '{}') as unknown;
      return Promise.resolve(Response.json(answerTo(url.pathname, body)));
    },
  });
}
