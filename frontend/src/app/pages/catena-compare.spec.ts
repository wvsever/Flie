import type { CatenaChain, ChainParty } from '../api/models';
import { compareWithCatena } from './catena-compare';

const party = (over: Partial<ChainParty>): ChainParty => ({
  id: 'm',
  projectId: 'p1',
  parentId: 'c',
  role: 'subcontractor',
  name: 'Synthetic',
  companyNumber: null,
  ownCompany: false,
  contractValueExclVatCents: null,
  startsOn: null,
  endsOn: null,
  declarationStatus: 'not-declared',
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
  version: 1,
  ...over,
});
const company = (companyNumber: string | null, name = 'Synthetic') => ({
  name,
  companyNumber,
  foreignNumber: null,
});
const related = (id: string, parentId: string | null, number: string | null, startsOn: string) => ({
  id,
  parentId,
  contractReference: 'R/1',
  company: company(number),
  startsOn,
  endsOn: null,
});
const chain = (relationships: ReturnType<typeof related>[]): CatenaChain => ({
  declaration: {
    reference: 'R',
    status: null,
    sector: null,
    purpose: null,
    place: null,
    client: null,
    startsOn: null,
    endsOn: null,
  },
  contracts: {
    total: 1,
    items: [
      {
        reference: 'R/1',
        status: null,
        contractor: company('1'),
        startsOn: '2026-11-02',
        endsOn: '2027-03-31',
        amountCents: 100,
      },
    ],
  },
  relationships: { total: relationships.length, items: relationships },
});

describe('comparing with Catena (BC33, ADR 0043)', () => {
  const client = party({ id: 'c', parentId: null, role: 'client', companyNumber: '9' });
  const main = party({ id: 'm', role: 'main-contractor', companyNumber: '1' });

  it('matches by number only and lists what is on one side', () => {
    const result = compareWithCatena(
      [
        client,
        main,
        party({ id: 'a', parentId: 'm', companyNumber: '2' }),
        party({ id: 'b', parentId: 'm', name: 'Synthetic' }),
      ],
      chain([related('r1', null, '1', '2026-11-02'), related('r2', 'r1', '3', '2026-11-09')]),
    );
    expect(result.both.map((row) => row.party.id)).toEqual(['m']);
    expect(result.onlyCatena.map((line) => line.company?.companyNumber)).toEqual(['3']);
    expect(result.onlyFlie.map((item) => item.id)).toEqual(['a']);
    expect(result.withoutNumber.map((item) => item.id)).toEqual(['b']);
  });

  it('names a difference only where both sides hold a value', () => {
    const [row] = compareWithCatena(
      [client, { ...main, startsOn: '2026-11-03', contractValueExclVatCents: 90 }],
      chain([related('r1', null, '1', '2026-11-02')]),
    ).both;
    // The end day is only in Catena, so it is no difference.
    expect(row?.differences).toEqual(['starts', 'amount']);
  });

  it('pairs a company that works for two others with the line of the same hirer', () => {
    const parties = [
      client,
      main,
      party({ id: 'a', parentId: 'm', companyNumber: '2' }),
      party({ id: 'x1', parentId: 'm', companyNumber: '5' }),
      party({ id: 'x2', parentId: 'a', companyNumber: '5' }),
    ];
    const result = compareWithCatena(
      parties,
      chain([
        related('r1', null, '1', '2026-11-02'),
        related('r2', 'r1', '2', '2026-11-02'),
        related('r3', 'r2', '5', '2026-11-02'),
        related('r4', 'r1', '5', '2026-11-02'),
      ]),
    );
    expect(result.both.map((row) => row.party.id)).toEqual(['m', 'a', 'x2', 'x1']);
    expect(result.both.every((row) => row.differences.length === 0)).toBe(true);
  });

  it('names another hirer as a difference', () => {
    const result = compareWithCatena(
      [
        client,
        main,
        party({ id: 'a', parentId: 'm', companyNumber: '2' }),
        party({ id: 'x', parentId: 'a', companyNumber: '5' }),
      ],
      chain([related('r1', null, '1', '2026-11-02'), related('r4', 'r1', '5', '2026-11-02')]),
    );
    expect(result.both.at(-1)?.differences).toEqual(['hired-by']);
  });

  it('takes the contractor from the contract when its relationship is missing', () => {
    const result = compareWithCatena([client, main], chain([]));
    expect(result.both.map((row) => row.party.id)).toEqual(['m']);
  });
});
