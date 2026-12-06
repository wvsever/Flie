import {
  endingSoon,
  permitGaps,
  permitState,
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
