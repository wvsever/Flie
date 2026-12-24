import {
  commissionUntil,
  notTheQuestion,
  plannedDays,
  planPeriods,
  readings,
  yearBack,
  type Answer,
  type Answers,
  type FirstAnswers,
  type PlannedShift,
} from './nine-points-rules';

// BC85, ADR 0160; a synthetic tiler.
const both = (a: Answer, b: Answer, c: Answer): Answers => ({
  aCompany: a,
  aPerson: a,
  bCompany: b,
  bPerson: b,
  cCompany: c,
  cPerson: c,
});
const first: FirstAnswers = { through: 'self', ownEmployee: 'no', family: 'no', sector: 'yes' };

describe('the nine points', () => {
  it('needs five on one side, also when others are not known', () => {
    expect(
      readings({ ...both('yes', 'yes', 'yes'), h: 'yes', i: 'yes', d: 'no', e: 'no' }),
    ).toEqual([{ business: null, clients: null, yes: 5, no: 2, presumption: 'employment' }]);
    expect(readings({ ...both('no', 'no', 'no'), d: 'no', e: 'no' })[0]?.presumption).toBe(
      'selfEmployed',
    );
    // Four yes, three no, two not known.
    expect(readings({ ...both('yes', 'yes', 'yes'), d: 'yes', e: 'no', f: 'no', h: 'no' })).toEqual(
      [{ business: null, clients: null, yes: 4, no: 3, presumption: 'neither' }],
    );
    expect(readings({})[0]).toMatchObject({ yes: 0, no: 0, presumption: 'neither' });
  });

  it('counts each way of reading a to c, and g, when the answers differ', () => {
    const answers: Answers = {
      aCompany: 'yes',
      bCompany: 'yes',
      cCompany: 'yes',
      aPerson: 'no',
      bPerson: 'no',
      cPerson: 'no',
      d: 'no',
      e: 'no',
      h: 'yes',
      i: 'yes',
    };
    expect(readings(answers).map((one) => [one.business, one.clients, one.presumption])).toEqual([
      ['Company', null, 'employment'],
      ['Person', null, 'selfEmployed'],
    ]);
    expect(readings({ ...answers, gFact: 'yes', gFreedom: 'no' })).toHaveLength(4);
    expect(
      readings({ gFact: 'yes', gFreedom: 'no' }).map((one) => [one.clients, one.yes, one.no]),
    ).toEqual([
      ['gFact', 1, 0],
      ['gFreedom', 0, 1],
    ]);
  });

  it('says when the nine points are not the question', () => {
    expect(notTheQuestion(first)).toBeNull();
    expect(notTheQuestion({ ...first, family: 'unknown', sector: 'unknown' })).toBeNull();
    expect(notTheQuestion({ ...first, family: 'yes' })).toBe('family');
    expect(notTheQuestion({ ...first, sector: 'no' })).toBe('sector');
    expect(notTheQuestion({ ...first, family: 'yes', ownEmployee: 'yes' })).toBe('ownEmployee');
    expect(notTheQuestion({ ...first, through: 'employee', ownEmployee: 'yes' })).toBe('employee');
    expect(notTheQuestion({ ...first, through: 'company' })).toBeNull();
  });

  it('gives the earlier last day for asking the commission', () => {
    expect(commissionUntil('2026-03-01')).toBe('2027-02-28');
    expect(commissionUntil('2026-06-15')).toBe('2027-06-14');
    expect(commissionUntil('2028-02-29')).toBe('2029-02-28');
  });

  it('reads twelve months of the plan in periods of at most 62 days', () => {
    expect(yearBack('2026-12-24')).toBe('2026-01-01');
    expect(yearBack('2026-05-31')).toBe('2025-06-01');
    expect(planPeriods('2026-03-01', '2026-05-31')).toEqual([
      { from: '2026-03-01', to: '2026-05-01' },
      { from: '2026-05-02', to: '2026-05-31' },
    ]);
    expect(planPeriods('2026-06-01', '2026-05-31')).toEqual([]);
  });

  it('counts each day once, and the days beside own workers at the same site', () => {
    const shift = (workerId: string, date: string, worksiteId = 's1'): PlannedShift => ({
      workerId,
      worksiteId,
      date,
    });
    expect(
      plannedDays(
        [
          shift('tiler', '2026-04-01'),
          shift('tiler', '2026-03-02'),
          shift('tiler', '2026-03-02', 's2'),
          shift('tiler', '2026-03-03'),
          shift('own', '2026-03-02', 's2'),
          shift('own', '2026-03-03', 's2'),
          shift('other', '2026-04-01'),
        ],
        'tiler',
        (id) => id === 'own',
      ),
    ).toEqual({
      days: 3,
      withOwn: 1,
      months: [
        { month: '2026-03', days: 2 },
        { month: '2026-04', days: 1 },
      ],
    });
  });
});
