import { constructionScope, inForce, type JointCommittee } from './joint-committee';

// BC29, ADR 0050: the joint committee per staff group, from a date. Synthetic values.
const value = (
  staffGroup: JointCommittee['staffGroup'],
  committee: string | null,
  startsOn: string,
): JointCommittee => ({ id: `${staffGroup}-${startsOn}`, staffGroup, committee, startsOn });

const pc124 = value('manual', '124', '2026-01-01');
const cleared = value('manual', null, '2027-01-01');
const office = value('other', '200', '2026-01-01');

describe('joint committee in force (BC29)', () => {
  it('takes the latest value of the staff group that started on or before the day', () => {
    const values = [cleared, office, pc124];
    expect(inForce(values, 'manual', '2025-12-31')).toBeNull();
    expect(inForce(values, 'manual', '2026-01-01')).toBe(pc124);
    expect(inForce(values, 'manual', '2026-12-31')).toBe(pc124);
    expect(inForce(values, 'manual', '2027-01-01')).toBe(cleared);
    expect(inForce(values, 'other', '2027-06-01')).toBe(office);
  });

  it('says whether construction advice fits the manual workers, unknown when nothing is stated', () => {
    expect(constructionScope([], '2026-06-01')).toBe('unknown');
    expect(constructionScope([pc124, office], '2026-06-01')).toBe('yes');
    expect(constructionScope([pc124, cleared], '2027-06-01')).toBe('unknown');
    expect(constructionScope([value('manual', '111', '2026-01-01')], '2026-06-01')).toBe('no');
    // Other staff never make the manual workers' scope.
    expect(constructionScope([value('other', '124', '2026-01-01')], '2026-06-01')).toBe('unknown');
  });
});
