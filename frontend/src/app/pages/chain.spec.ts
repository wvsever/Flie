import type { ChainParty } from '../api/models';
import {
  chainFacts,
  declarationPrefill,
  formatCompanyNumber,
  levelsBelowOwn,
  liabilityLines,
  readDeclarationReference,
  treeOrder,
} from './chain';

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
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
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

  it('reads a declaration reference by the one rule the server applies', () => {
    expect(readDeclarationReference(' synth30b 0000a ')).toBe('SYNTH30B0000A');
    for (const bad of ['SYNTH-30BIS-1', 'SYNTHI0000001', 'SYNTH000001', ''])
      expect(readDeclarationReference(bad), bad).toBeNull();
  });

  it('says what the chain gives about the company, or nothing without a chain', () => {
    expect(chainFacts([])).toBeNull();
    expect(chainFacts([party({ id: 'c' })])).toEqual({ role: null, levels: null });
    expect(
      chainFacts([
        party({ id: 'c' }),
        party({ id: 'm', parentId: 'c', role: 'main-contractor', ownCompany: true }),
        party({ id: 's', parentId: 'm', role: 'subcontractor' }),
      ]),
    ).toEqual({ role: 'main-contractor', levels: 1 });
  });

  it('prefills a site declaration from the project and the company’s own chain line', () => {
    const own = party({
      id: 'm',
      parentId: 'c',
      role: 'main-contractor',
      ownCompany: true,
      contractValueExclVatCents: 99,
      startsOn: '2026-12-14',
      endsOn: null,
      declarationStatus: 'declared',
      declarationReference: 'SYNTH30B0000A',
      declaredOn: '2026-11-20',
    });
    expect(
      declarationPrefill(
        { contractValueExclVatCents: 18_000_000, subcontractingLevels: 2, contractRole: null },
        [party({ id: 'c' }), own],
      ),
    ).toEqual({
      amountText: '180000.00',
      reference: 'SYNTH30B0000A',
      startsOn: '2026-12-14',
      endsOn: '',
      levels: 0,
    });
    // A reference stored before the rule, or one not declared, is not offered.
    expect(
      declarationPrefill(null, [{ ...own, declarationReference: 'SYNTH-30BIS-1' }]).reference,
    ).toBe('');
    expect(
      declarationPrefill(null, [{ ...own, declarationStatus: 'not-declared' }]).reference,
    ).toBe('');
    // Without a chain, the project's own levels.
    expect(
      declarationPrefill(
        { contractValueExclVatCents: null, subcontractingLevels: 1, contractRole: null },
        [],
      ),
    ).toEqual({ amountText: '', reference: '', startsOn: '', endsOn: '', levels: 1 });
    // A subcontractor's own contract is not the total of the works on the site.
    const sub = { ...own, role: 'subcontractor' as const };
    expect(
      declarationPrefill(
        { contractValueExclVatCents: 8_000_000, subcontractingLevels: 0, contractRole: null },
        [party({ id: 'c' }), sub],
      ).amountText,
    ).toBe('');
    expect(
      declarationPrefill(
        {
          contractValueExclVatCents: 8_000_000,
          subcontractingLevels: 0,
          contractRole: 'subcontractor',
        },
        [],
      ).amountText,
    ).toBe('');
    expect(
      declarationPrefill(
        {
          contractValueExclVatCents: 8_000_000,
          subcontractingLevels: 0,
          contractRole: 'main-contractor',
        },
        [],
      ).amountText,
    ).toBe('80000.00');
  });
});

describe('whose social debts the own company could be called on for (art. 30bis)', () => {
  const names = (parties: readonly ChainParty[]) =>
    liabilityLines(parties).map(({ party: one, before }) => [
      one.name,
      ...before.map(({ name }) => name),
    ]);

  it('calls on it at once for a company it hired, and after the ones in between further down', () => {
    const deeper = party({ id: 'd', parentId: 'h', role: 'subcontractor', name: 'Deeper' });
    expect(names([deeper, helper, electrician, roofer, main, client])).toEqual([
      ['Electrician'],
      ['Roofer'],
      ['Helper', 'Roofer'],
      ['Deeper', 'Helper', 'Roofer'],
    ]);
  });

  it('leaves out companies above or beside the own company, and a chain that does not mark it', () => {
    const ownRoofer = { ...roofer, ownCompany: true };
    expect(names([client, { ...main, ownCompany: false }, ownRoofer, helper, electrician])).toEqual(
      [['Helper']],
    );
    expect(names([client, { ...main, ownCompany: false }, roofer])).toEqual([]);
  });
});
