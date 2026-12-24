import {
  asksGipod,
  crewSignNotes,
  endingSoon,
  permitGaps,
  permitState,
  signallingNotes,
  type PermitShift,
  type SitePermit,
} from './site-permit-rules';

// BC16, ADR 0036: worked out in the browser from the permits recorded per site.
const permit = (overrides: Partial<SitePermit>): SitePermit => ({
  id: 'p1',
  worksiteId: 's1',
  kind: 'container',
  label: null,
  authority: 'Exampletown (synthetic)',
  reference: null,
  validFrom: '2026-11-23',
  validUntil: '2026-12-04',
  conditions: null,
  noticePostedOn: null,
  startLetterSentOn: null,
  mustStartBy: null,
  gipodReference: null,
  gipodRequestedOn: null,
  gipodEnteredOn: null,
  hasFile: false,
  version: 1,
  ...overrides,
});
const shift = (date: string, worksiteId = 's1'): PermitShift => ({
  worksiteId,
  worksiteLabel: worksiteId === 's1' ? 'Harbour Lane' : 'Mill Road',
  date,
});

describe('site permit rules', () => {
  it('says where a permit stands, with the reminder period', () => {
    const p = permit({});
    expect(permitState(p, '2026-11-20', 14)).toBe('not-yet');
    expect(permitState(p, '2026-11-23', 5)).toBe('valid');
    expect(permitState(p, '2026-11-23', 14)).toBe('ending');
    expect(permitState(p, '2026-12-04', 1)).toBe('ending');
    expect(permitState(p, '2026-12-05', 14)).toBe('ended');
  });

  it('reminds of permits ending within the period, unless a later one continues them', () => {
    const friday = permit({});
    const crane = permit({ id: 'p2', kind: 'crane', validUntil: '2027-01-30' });
    expect(endingSoon([friday, crane], '2026-12-01', 14).map((p) => p.id)).toEqual(['p1']);
    expect(endingSoon([friday, crane], '2026-12-01', 2)).toEqual([]);
    expect(endingSoon([friday], '2026-12-05', 14)).toEqual([]);
    const renewed = permit({ id: 'p3', validFrom: '2026-12-05', validUntil: '2026-12-31' });
    expect(endingSoon([friday, renewed], '2026-12-01', 14)).toEqual([]);
  });

  it('shows a gap for a shift on Monday after a permit that ended on Friday, and none once it is extended', () => {
    const friday = permit({});
    const gaps = permitGaps(
      [friday],
      [shift('2026-12-03'), shift('2026-12-07'), shift('2026-12-08')],
    );
    expect(gaps).toEqual([
      {
        worksiteId: 's1',
        worksiteLabel: 'Harbour Lane',
        kind: 'container',
        label: null,
        endedOn: '2026-12-04',
        dates: ['2026-12-07', '2026-12-08'],
      },
    ]);
    expect(permitGaps([{ ...friday, validUntil: '2026-12-11' }], [shift('2026-12-07')])).toEqual(
      [],
    );
  });

  it('counts a later permit of the same kind as covering, but not one of another kind', () => {
    const friday = permit({});
    const next = permit({ id: 'p2', validFrom: '2026-12-07', validUntil: '2026-12-18' });
    expect(permitGaps([friday, next], [shift('2026-12-07')])).toEqual([]);
    const scaffold = permit({ id: 'p3', kind: 'scaffold', validFrom: '2026-12-07' });
    expect(
      permitGaps([friday, { ...scaffold, validUntil: '2026-12-18' }], [shift('2026-12-07')]),
    ).toHaveLength(1);
    // Another kind is matched by its name.
    const hoist = permit({ id: 'p4', kind: 'other', label: 'Hoist' });
    const hoist2 = permit({
      id: 'p5',
      kind: 'other',
      label: 'hoist ',
      validFrom: '2026-12-05',
      validUntil: '2026-12-31',
    });
    expect(permitGaps([hoist, hoist2], [shift('2026-12-07')])).toEqual([]);
  });

  it('says nothing for a site with no permit, another site, or a day before the first permit', () => {
    const friday = permit({});
    expect(permitGaps([], [shift('2026-12-07')])).toEqual([]);
    expect(permitGaps([friday], [shift('2026-12-07', 's2')])).toEqual([]);
    expect(permitGaps([friday], [shift('2026-11-16')])).toEqual([]);
  });
});

describe('signalling notes (ADR 0036 update of 6 December 2026)', () => {
  const signalling = (validFrom: string, validUntil: string): SitePermit =>
    permit({ kind: 'signalling', validFrom, validUntil });

  it('says nothing for another kind', () => {
    expect(signallingNotes(permit({}), 'flanders')).toEqual([]);
  });

  it('picks the rule for the days of the permit, switching on 1 June 2027', () => {
    expect(signallingNotes(signalling('2027-05-01', '2027-05-31'), 'flanders')).toEqual([
      'flanders-brussels-until',
    ]);
    expect(signallingNotes(signalling('2027-06-01', '2027-06-30'), 'flanders')).toEqual([
      'flanders-from',
    ]);
    expect(signallingNotes(signalling('2027-05-20', '2027-06-10'), 'brussels')).toEqual([
      'flanders-brussels-until',
      'brussels-from',
    ]);
    expect(signallingNotes(signalling('2026-12-01', '2026-12-31'), 'wallonia')).toEqual([
      'wallonia',
    ]);
    expect(signallingNotes(signalling('2027-06-01', '2027-06-30'), 'wallonia')).toEqual([
      'wallonia',
      'wallonia-from',
    ]);
  });

  it("shows every region's line once when the site has no region recorded", () => {
    expect(signallingNotes(signalling('2027-05-20', '2027-06-10'), null)).toEqual([
      'flanders-brussels-until',
      'flanders-from',
      'brussels-from',
      'wallonia',
      'wallonia-from',
    ]);
  });
});

describe('GIPOD and the signs beside a road permit (ADR 0036 amendment of 23 December 2026)', () => {
  it('asks for GIPOD only for a permit on the road in Flanders', () => {
    expect(asksGipod('scaffold', 'flanders')).toBe(true);
    expect(asksGipod('other', 'flanders')).toBe(false);
    expect(asksGipod('scaffold', 'brussels')).toBe(false);
    expect(asksGipod('scaffold', null)).toBe(false);
  });

  it('gives the crew the lines on signs until 31 May 2027, in Flanders and Brussels only', () => {
    const last = '2027-05-31';
    expect(crewSignNotes({ kind: 'container', region: 'flanders' }, last)).toEqual([
      'signs',
      'container',
    ]);
    expect(crewSignNotes({ kind: 'road-closure', region: 'brussels' }, last)).toEqual(['signs']);
    expect(crewSignNotes({ kind: 'parking-ban', region: 'flanders' }, last)).toEqual(['signs']);
    expect(crewSignNotes({ kind: 'parking-ban', region: 'flanders' }, '2027-06-01')).toEqual([]);
    expect(crewSignNotes({ kind: 'container', region: 'wallonia' }, last)).toEqual([]);
    expect(crewSignNotes({ kind: 'container', region: null }, last)).toEqual([]);
    expect(crewSignNotes({ kind: 'container' }, last)).toEqual([]);
    expect(crewSignNotes({ kind: 'crane', region: 'flanders' }, last)).toEqual([]);
  });
});
