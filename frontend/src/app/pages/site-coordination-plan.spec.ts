import type { ChainParty } from '../api/models';
import { chainCompanies, compareFigures, planFigures, planWindows } from './site-coordination-plan';

const party = (overrides: Partial<ChainParty>): ChainParty => ({
  id: crypto.randomUUID(),
  projectId: 'p1',
  parentId: null,
  role: 'subcontractor',
  name: 'Example Roofing (demo)',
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
  ...overrides,
});

describe('figures from the plan and the chain (BC23, ADR 0046 amendment of 7 December 2026)', () => {
  it('reads three windows the plan accepts, one after the other', () => {
    expect(planWindows('2026-12-31')).toEqual([
      { from: '2026-12-31', to: '2027-03-03' },
      { from: '2027-03-04', to: '2027-05-05' },
      { from: '2027-05-06', to: '2027-07-07' },
    ]);
  });

  it('counts days, the peak crew and man-days of one site only', () => {
    const shifts = [
      { workerId: 'a', worksiteId: 's1', date: '2027-01-21' },
      { workerId: 'a', worksiteId: 's1', date: '2027-01-20' },
      // Two shifts of one worker on one day are one man-day.
      { workerId: 'b', worksiteId: 's1', date: '2027-01-20' },
      { workerId: 'b', worksiteId: 's1', date: '2027-01-20' },
      { workerId: 'c', worksiteId: 's1', date: '2027-01-20' },
      { workerId: 'd', worksiteId: 's2', date: '2027-01-20' },
    ];
    expect(planFigures(shifts, 's1')).toEqual({
      workingDays: 2,
      peakWorkers: 3,
      manDays: 4,
      firstDay: '2027-01-20',
    });
    expect(planFigures(shifts, 's3')).toEqual({
      workingDays: 0,
      peakWorkers: 0,
      manDays: 0,
      firstDay: null,
    });
  });

  it('counts each contracting company once, adds the company itself, and never the client', () => {
    expect(chainCompanies([])).toBeNull();
    expect(chainCompanies([party({ role: 'client' })])).toBe(1);
    expect(
      chainCompanies([
        party({ role: 'client', name: 'Client (demo)' }),
        party({ role: 'main-contractor', ownCompany: true, name: 'Us' }),
        party({ companyNumber: '0123456749' }),
        party({ companyNumber: '0123456749', name: 'Same company, second contract' }),
        party({ name: ' example roofing (DEMO) ' }),
        party({ name: 'Example Roofing (demo)' }),
      ]),
    ).toBe(3);
    // Without the company itself in the chain, it still counts.
    expect(chainCompanies([party({ role: 'main-contractor', name: 'Main (demo)' })])).toBe(2);
  });

  it('marks a figure as differing only when both are known', () => {
    const plan = { workingDays: 8, peakWorkers: 3, manDays: 20, firstDay: '2027-01-20' };
    expect(
      compareFigures(
        { workingDays: 8, peakWorkers: 4, manDays: null, contractors: 2 },
        plan,
        null,
      ).map((row) => [row.fact, row.derived, row.differs]),
    ).toEqual([
      ['workingDays', 8, false],
      ['peakWorkers', 3, true],
      ['manDays', 20, false],
      ['contractors', null, false],
    ]);
  });
});
