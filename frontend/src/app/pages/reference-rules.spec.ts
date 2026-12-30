import {
  certificateState,
  classReferences,
  lastFiveYears,
  ownCents,
  type ProjectReference,
} from './reference-rules';

// The acceptance evidence of BC114: three synthetic works of €60,000, €92,000 and €180,000.
const work = (over: Partial<ProjectReference>): ProjectReference => ({
  id: 'r1',
  version: 1,
  projectId: null,
  title: 'Roof (demo)',
  client: 'Town (demo)',
  category: 'D',
  amountCents: 6_000_000,
  shareBasisPoints: null,
  startedOn: null,
  endedOn: '2025-06-30',
  certificateAskedOn: null,
  certificateReceivedOn: null,
  ...over,
});
const WORKS = [
  work({}),
  work({ id: 'r2', amountCents: 9_200_000 }),
  work({ id: 'r3', amountCents: 18_000_000 }),
];

describe('finished works as references (BC114)', () => {
  it('keeps a work on the five-year list until five years after its end', () => {
    const old = [work({ endedOn: '2022-01-20' })];
    expect(lastFiveYears(old, '2027-01-15')).toHaveLength(1);
    expect(lastFiveYears(old, '2027-01-20')).toHaveLength(1);
    expect(lastFiveYears(old, '2027-01-22')).toHaveLength(0);
  });

  it('counts the company’s share of a partnership’s work', () => {
    expect(ownCents(work({ shareBasisPoints: 4000 }))).toBe(2_400_000);
    expect(ownCents(work({}))).toBe(6_000_000);
  });

  it('says how many works it found for each way to show a class', () => {
    // Class 2 of a category: 2 × €89,000, 3 × €55,000, 4 × €37,500 or 5 × €27,500.
    expect(classReferences(WORKS, 'D', 2, '2027-01-15')).toEqual({
      works: 3,
      ways: [
        { needed: 2, minCents: 8_900_000, found: 2 },
        { needed: 3, minCents: 5_500_000, found: 3 },
        { needed: 4, minCents: 3_750_000, found: 3 },
        { needed: 5, minCents: 2_750_000, found: 3 },
      ],
    });
    const shared = WORKS.map((one) => ({ ...one, shareBasisPoints: 4000 }));
    const first = classReferences(shared, 'D', 2, '2027-01-15')?.ways[0];
    expect(first?.found).toBe(0);
    expect(classReferences(WORKS, 'D1', 2, '2027-01-15')?.works).toBe(0);
    // Eight years back, and class 1 asks for none.
    expect(classReferences(WORKS, 'D', 2, '2033-07-01')?.works).toBe(0);
    expect(classReferences(WORKS, 'D', 1, '2027-01-15')).toBeNull();
  });

  it('asks 30% less of the works in U and V', () => {
    const least = (category: string) =>
      classReferences(WORKS, category, 3, '2027-01-15')?.ways[0]?.minCents;
    expect(least('D')).toBe(17_800_000);
    expect(least('U')).toBe(12_460_000);
    expect(least('D23')).toBe(12_460_000);
  });

  it('tells which certificates are still open', () => {
    expect(certificateState(work({}))).toBe('not-asked');
    const asked = { certificateAskedOn: '2026-01-05' };
    expect(certificateState(work(asked))).toBe('asked');
    expect(certificateState(work({ ...asked, certificateReceivedOn: '2026-02-05' }))).toBe(
      'received',
    );
  });
});
