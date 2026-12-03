import type { ChainParty } from '../api/models';
import { formatCompanyNumber, levelsBelowOwn, treeOrder } from './chain';

const party = (over: Partial<ChainParty>): ChainParty => ({
  id: 'x',
  projectId: 'p1',
  parentId: null,
  role: 'client',
  name: 'X',
  companyNumber: null,
  ownCompany: false,
  contractValueExclVatCents: null,
  startsOn: null,
  endsOn: null,
  declarationStatus: null,
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  version: 1,
  ...over,
});

const client = party({ id: 'c', name: 'Owner' });
const main = party({
  id: 'm',
  parentId: 'c',
  role: 'main-contractor',
  name: 'Us',
  ownCompany: true,
});
const roofer = party({ id: 'r', parentId: 'm', role: 'subcontractor', name: 'Roofer' });
const helper = party({ id: 'h', parentId: 'r', role: 'subcontractor', name: 'Helper' });
const electrician = party({ id: 'e', parentId: 'm', role: 'subcontractor', name: 'Electrician' });

describe('a project chain on the page', () => {
  it('lists each company after the one that hired it, with its depth', () => {
    expect(
      treeOrder([helper, electrician, roofer, main, client]).map((line) => [
        line.party.name,
        line.depth,
      ]),
    ).toEqual([
      ['Owner', 0],
      ['Us', 1],
      ['Electrician', 2],
      ['Roofer', 2],
      ['Helper', 3],
    ]);
  });

  it('counts the subcontracting levels below the company, as a declaration does', () => {
    expect(levelsBelowOwn([client, main])).toBe(0);
    expect(levelsBelowOwn([client, main, roofer])).toBe(1);
    expect(levelsBelowOwn([client, main, roofer, helper])).toBe(2);
    expect(levelsBelowOwn([client, { ...main, ownCompany: false }])).toBeNull();
  });

  it('writes a company number as it is read', () => {
    expect(formatCompanyNumber('0123456749')).toBe('0123.456.749');
  });
});
