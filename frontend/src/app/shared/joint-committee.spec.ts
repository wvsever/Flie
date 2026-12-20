import {
  categoryOn,
  constructionScope,
  inForce,
  pc124Fit,
  pc124FitOn,
  type JointCommittee,
  type WorkerCategories,
} from './joint-committee';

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

// ADR 0050 amendment (owner checklist item 178), its acceptance: worker A manual, worker B office
// staff, the company on 124 from 1 January 2026; a Sunday shift (3 January 2027) for both.
describe('manual or not, per engagement (BC29, item 178)', () => {
  const A = 'worker-a';
  const B = 'worker-b';
  const categories = (manualCommittee: WorkerCategories['manualCommittee']): WorkerCategories => ({
    engagements: [
      { workerId: A, startsOn: '2026-01-05', endsOn: null, workerCategory: 'manual' },
      { workerId: B, startsOn: '2026-01-05', endsOn: null, workerCategory: 'other' },
    ],
    manualCommittee,
  });
  const sunday = '2027-01-03';

  it('fits the PC 124 notes to A only while the company records 124', () => {
    const recorded = categories([{ committee: '124', startsOn: '2026-01-01' }]);
    expect(pc124FitOn(recorded, A, sunday)).toBe('yes');
    expect(pc124FitOn(recorded, B, sunday)).toBe('no');
  });

  it('words A\'s notes "if this worker is under PC 124" once the company value is cleared, and still none for B', () => {
    const cleared = categories([
      { committee: '124', startsOn: '2026-01-01' },
      { committee: null, startsOn: '2027-01-01' },
    ]);
    expect(pc124FitOn(cleared, A, sunday)).toBe('if');
    expect(pc124FitOn(cleared, B, sunday)).toBe('no');
    expect(pc124FitOn(categories([]), A, sunday)).toBe('if');
  });

  it('keeps "if" for an unknown worker and leaves the notes out under another committee', () => {
    expect(pc124Fit('unknown', 'yes')).toBe('if');
    expect(pc124Fit('manual', 'no')).toBe('no');
    expect(pc124Fit('manual', 'unknown')).toBe('if');
    expect(pc124FitOn(null, A, sunday)).toBe('if');
  });

  it('reads the category of the engagement covering the day, and unknown outside one', () => {
    const engagements = [
      {
        workerId: A,
        startsOn: '2026-01-05',
        endsOn: '2026-06-30',
        workerCategory: 'other' as const,
      },
      { workerId: A, startsOn: '2026-07-01', endsOn: null, workerCategory: 'manual' as const },
    ];
    expect(categoryOn(engagements, A, '2026-01-04')).toBe('unknown');
    expect(categoryOn(engagements, A, '2026-03-01')).toBe('other');
    expect(categoryOn(engagements, A, '2026-07-01')).toBe('manual');
  });
});
