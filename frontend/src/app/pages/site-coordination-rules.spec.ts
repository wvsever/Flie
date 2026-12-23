import { coordinatorAdvice, noticeAdvice, type SiteCoordination } from './site-coordination-rules';

const UNKNOWN: SiteCoordination = {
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

/** The ticket's example: 180 m², roof work over a 6 m fall for 8 days, one subcontractor. */
const ROOF: SiteCoordination = {
  ...UNKNOWN,
  startsOn: '2027-01-20',
  surface: 'under-500',
  annexV: false,
  riskActivities: ['burial-sinking-falling'],
  workingDays: 8,
  peakWorkers: 4,
  contractors: 2,
  version: 1,
};

describe('noticeAdvice (royal decree of 25 January 2001, arts. 45 and 46)', () => {
  it('advises a notice for a risk activity on a site of more than five working days, with both days', () => {
    expect(noticeAdvice(ROOF)).toEqual({
      state: 'likely',
      grounds: ['risk'],
      activityDays: null,
      readingsDiffer: false,
      sendBy: '2027-01-05',
      postBy: '2027-01-10',
      late: false,
      missing: [],
    });
  });

  it('says not indicated for a risk activity on a site of five working days or fewer', () => {
    expect(noticeAdvice({ ...ROOF, workingDays: 5 }).state).toBe('not-indicated');
  });

  it('advises a notice when the activities alone take more than five days, whatever the site takes', () => {
    const activities = {
      ...ROOF,
      riskActivities: ['burial-sinking-falling', 'diving'],
      riskActivityDays: { 'burial-sinking-falling': 4, diving: 2 },
    } as const;
    for (const workingDays of [null, 5])
      expect(noticeAdvice({ ...activities, workingDays })).toMatchObject({
        state: 'likely',
        grounds: ['risk'],
        activityDays: 6,
        readingsDiffer: false,
        missing: [],
      });
  });

  it('keeps advising a notice when only the site takes more than five days, and says so', () => {
    const short = { ...ROOF, riskActivityDays: { 'burial-sinking-falling': 4 } } as const;
    expect(noticeAdvice(short)).toMatchObject({
      state: 'likely',
      activityDays: 4,
      readingsDiffer: true,
    });
    // Unknown while one activity has no days, and beside the point when the size decides.
    expect(
      noticeAdvice({ ...short, riskActivities: ['burial-sinking-falling', 'diving'] })
        .readingsDiffer,
    ).toBe(false);
    expect(noticeAdvice({ ...short, manDays: 501 }).readingsDiffer).toBe(false);
    // Five days or fewer for the activities do not settle a site whose duration is unknown.
    expect(noticeAdvice({ ...short, workingDays: null })).toMatchObject({
      state: 'unknown',
      missing: ['workingDays', 'manDays'],
    });
  });

  it('shows unknown when the risk activities are not recorded, and names them', () => {
    const advice = noticeAdvice({ ...ROOF, riskActivities: null });
    expect(advice.state).toBe('unknown');
    expect(advice.missing).toEqual(['riskActivities']);
  });

  it('says not indicated when no risk activity is recorded and the size stays small', () => {
    expect(noticeAdvice({ ...ROOF, riskActivities: [] }).state).toBe('not-indicated');
  });

  it('advises a notice for the size of art. 26, § 2, without any risk activity', () => {
    const big = { ...ROOF, riskActivities: [], workingDays: 31, peakWorkers: 21 };
    expect(noticeAdvice(big)).toMatchObject({ state: 'likely', grounds: ['size'] });
    expect(noticeAdvice({ ...big, peakWorkers: 20, manDays: 400 }).state).toBe('not-indicated');
    expect(
      noticeAdvice({ ...ROOF, riskActivities: [], workingDays: 40, peakWorkers: 15, manDays: 501 }),
    ).toMatchObject({ state: 'likely', grounds: ['size'] });
  });

  it('needs the man-days only when the days and crew could exceed 500', () => {
    const noRisk = { ...ROOF, riskActivities: [] };
    expect(noticeAdvice({ ...noRisk, workingDays: 25, peakWorkers: 20 }).state).toBe(
      'not-indicated',
    );
    const advice = noticeAdvice({ ...noRisk, workingDays: 30, peakWorkers: 20 });
    expect(advice.state).toBe('unknown');
    expect(advice.missing).toEqual(['manDays']);
  });

  it('asks for the start before giving the days', () => {
    const advice = noticeAdvice({ ...ROOF, startsOn: null });
    expect(advice).toMatchObject({ state: 'likely', sendBy: null, postBy: null });
    expect(advice.missing).toEqual(['startsOn']);
  });

  it('clears the advice once a notice is recorded, and marks one sent after the 15 days', () => {
    expect(noticeAdvice({ ...ROOF, noticeSentOn: '2027-01-04' })).toMatchObject({
      state: 'recorded',
      late: false,
    });
    expect(noticeAdvice({ ...ROOF, noticeSentOn: '2027-01-06' })).toMatchObject({
      state: 'recorded',
      late: true,
    });
  });
});

describe('coordinatorAdvice (arts. 4, 4decies, 4undecies, 4septiesdecies and 15)', () => {
  it('needs a coordinator before the start with two contractors, appointed by the execution management below 500 m²', () => {
    expect(coordinatorAdvice(ROOF)).toEqual({
      state: 'needed',
      before: '2027-01-20',
      appointer: 'execution-management',
      late: false,
      missing: [],
    });
  });

  it('has the principal appoint from 500 m² or for annex V works, whatever the other fact', () => {
    expect(coordinatorAdvice({ ...ROOF, surface: '500-or-more', annexV: null }).appointer).toBe(
      'principal',
    );
    expect(coordinatorAdvice({ ...ROOF, surface: null, annexV: true }).appointer).toBe('principal');
  });

  it('leaves who appoints unknown when the surface or annex V is missing below the threshold', () => {
    const advice = coordinatorAdvice({ ...ROOF, annexV: null });
    expect(advice.appointer).toBe('unknown');
    expect(advice.missing).toEqual(['annexV']);
  });

  it('says not indicated with one contractor and unknown without the number', () => {
    expect(coordinatorAdvice({ ...ROOF, contractors: 1 }).state).toBe('not-indicated');
    expect(coordinatorAdvice(UNKNOWN)).toMatchObject({
      state: 'unknown',
      missing: ['startsOn', 'contractors', 'surface', 'annexV'],
    });
  });

  it('clears the advice once an appointment is recorded, and marks one after the start', () => {
    expect(coordinatorAdvice({ ...ROOF, coordinatorAppointedOn: '2027-01-12' })).toMatchObject({
      state: 'recorded',
      late: false,
      missing: [],
    });
    expect(coordinatorAdvice({ ...ROOF, coordinatorAppointedOn: '2027-01-21' }).late).toBe(true);
  });
});
