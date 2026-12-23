import { ANNEX_ITEMS, annexItems } from './prior-notice-items';
import type { SiteCoordination } from './site-coordination-rules';

// BC23, ADR 0046 amendment on annex II of the royal decree of 25 January 2001.
const NOTHING: SiteCoordination = {
  worksiteId: 's1',
  startsOn: null,
  surface: null,
  annexV: null,
  riskActivities: null,
  workingDays: null,
  peakWorkers: null,
  manDays: null,
  contractors: null,
  noticeSentOn: null,
  noticeReference: null,
  coordinatorAppointedOn: null,
  coordinatorCompany: null,
  coordinatorWorkerId: null,
  coordinatorMemberId: null,
  coordinatorName: null,
  version: 0,
};
const TEXT = {
  date: (day: string) => `on ${day}`,
  days: (count: number) => `${String(count)} days`,
};

describe('the items of the prior notice', () => {
  it('guesses nothing: with nothing recorded all twelve are missing', () => {
    const items = annexItems(NOTHING, ' ', [], TEXT);
    expect(Object.keys(items)).toEqual([...ANNEX_ITEMS]);
    expect(Object.values(items).every((value) => value === null)).toBe(true);
    expect(ANNEX_ITEMS).toHaveLength(12);
  });

  it('fills in the facts, the address and the chain, each company once and no person', () => {
    const items = annexItems(
      {
        ...NOTHING,
        startsOn: '2027-01-20',
        workingDays: 8,
        peakWorkers: 4,
        contractors: 2,
        coordinatorCompany: 'Example Safety (demo)',
        coordinatorName: 'Kim (demo)',
      },
      'Example Street 1',
      [
        { role: 'client', name: 'Owner (synthetic)', companyNumber: null },
        { role: 'main-contractor', name: 'Builders', companyNumber: '0123456749' },
        { role: 'subcontractor', name: 'Roofers', companyNumber: null },
        { role: 'subcontractor', name: 'roofers ', companyNumber: null },
      ],
      TEXT,
    );
    expect(items).toEqual({
      sentOn: null,
      address: 'Example Street 1',
      principal: 'Owner (synthetic)',
      nature: null,
      management: 'Builders (0123.456.749)',
      designCoordinator: null,
      coordinator: 'Example Safety (demo)',
      startsOn: 'on 2027-01-20',
      duration: '8 days',
      peakWorkers: '4',
      companies: '2',
      selected: 'Builders (0123.456.749), Roofers',
    });
    expect(JSON.stringify(items)).not.toContain('Kim');
  });
});
