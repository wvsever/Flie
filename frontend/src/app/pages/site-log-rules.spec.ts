import {
  firstReadingDays,
  lowerReadings,
  capacityUnknown,
  mayNeedReturn,
  needsConsent,
  outsideRhythm,
  readingAsked,
  regionsOf,
  sheetDays,
  shortProcedure,
  signLaws,
  yearVolume,
  type PumpingReading,
} from './site-log-rules';

// BC84, BC87 and BC88 (ADRs 0150 to 0152); invented facts.
describe('shortProcedure', () => {
  const caused = { cause: 'caused', happenedOn: '2027-03-04', decisionOn: null } as const;

  it('is day 30 after the pollution and day 180 after the decision', () => {
    expect(shortProcedure(caused, 'flanders')).toEqual({ reportBy: '2027-04-03', cleanBy: null });
    expect(shortProcedure({ ...caused, decisionOn: '2027-03-20' }, 'flanders')).toMatchObject({
      cleanBy: '2027-09-16',
    });
  });

  it('holds only for caused pollution in Flanders, or where the region is not recorded', () => {
    expect(shortProcedure({ ...caused, cause: 'found' }, 'flanders')).toBeNull();
    expect(shortProcedure(caused, 'wallonia')).toBeNull();
    expect(shortProcedure(caused, 'brussels')).toBeNull();
    expect(shortProcedure(caused, null)).not.toBeNull();
    expect(regionsOf(null)).toHaveLength(3);
  });
});

describe('the signs', () => {
  const permits = [
    {
      kind: 'scaffold',
      label: null,
      reference: null,
      validFrom: '2027-03-01',
      validUntil: '2027-03-03',
    },
    {
      kind: 'container',
      label: null,
      reference: null,
      validFrom: '2027-03-08',
      validUntil: '2027-03-09',
    },
  ];

  it('list only days with a permit, up to today', () => {
    expect(sheetDays(permits, '2027-02-25', '2027-03-31', '2027-03-08')).toEqual([
      '2027-03-01',
      '2027-03-02',
      '2027-03-03',
      '2027-03-08',
    ]);
  });

  it('are checked every day by law only in Wallonia, and the road code ends on 1 June 2027', () => {
    expect(signLaws('wallonia', '2027-03-01')).toEqual(['daily']);
    expect(signLaws('brussels', '2027-05-31')).toEqual(['decree']);
    expect(signLaws('flanders', '2027-06-01')).toEqual(['after-code', 'ghent']);
    expect(signLaws(null, '2027-03-01')).toEqual(['daily', 'decree', 'ghent']);
  });
});

describe('pumping', () => {
  const job = { startedOn: '2027-02-01', stoppedOn: null, acknowledgedOn: null };
  const reading = (readOn: string, litres: number, meter = 'A'): PumpingReading => ({
    id: `${meter}-${readOn}`,
    recordedBy: 'u1',
    recordedByName: 'Sam (synthetic)',
    version: 1,
    jobId: 'j1',
    meter,
    readOn,
    litres,
  });

  it('asks a reading on the first five working days, then one a week', () => {
    const first = ['2027-02-02', '2027-02-03', '2027-02-04', '2027-02-05', '2027-02-08'];
    expect(firstReadingDays('2027-02-01')).toEqual(first);
    expect(readingAsked(job, [], '2027-02-01')).toBeNull();
    expect(readingAsked(job, [], '2027-02-02')).toBe('today');
    expect(readingAsked(job, [reading('2027-02-02', 1)], '2027-02-02')).toBeNull();
    expect(readingAsked(job, [], '2027-02-06')).toBeNull();
    expect(readingAsked(job, [reading('2027-02-08', 1)], '2027-02-10')).toBeNull();
    expect(readingAsked(job, [reading('2027-02-08', 1)], '2027-02-15')).toBe('week');
    expect(readingAsked({ ...job, stoppedOn: '2027-02-10' }, [], '2027-02-15')).toBeNull();
  });

  it('asks nothing of an act from before 1 July 2025 that started by the end of 2026', () => {
    const old = { acknowledgedOn: '2025-06-30', startedOn: '2026-12-31' };
    expect(outsideRhythm(old)).toBe(true);
    expect(outsideRhythm({ ...old, startedOn: '2027-01-01' })).toBe(false);
    expect(outsideRhythm({ ...old, acknowledgedOn: '2025-07-01' })).toBe(false);
  });

  it('speaks of consent and a return only above 10 m³ per hour', () => {
    const large = { litresPerHour: 12_000, route: 'sewer-plant' } as const;
    expect(needsConsent(large)).toBe(true);
    expect(needsConsent({ ...large, litresPerHour: 10_000 })).toBe(false);
    expect(needsConsent({ ...large, route: 'sewer' })).toBe(false);
    expect(mayNeedReturn({ ...large, route: 'sewer' })).toBe(true);
    expect(mayNeedReturn({ ...large, litresPerHour: 10_000 })).toBe(false);
    expect(mayNeedReturn({ ...large, route: 'surface' })).toBe(false);
    expect(mayNeedReturn({ ...large, region: 'brussels' })).toBe(false);
  });

  it('says when the flow into a sewer is not recorded', () => {
    const job = { litresPerHour: null, route: 'sewer' } as const;
    expect(capacityUnknown(job)).toBe(true);
    expect(capacityUnknown({ ...job, route: 'sewer-plant', region: 'flanders' })).toBe(true);
    expect(capacityUnknown({ ...job, route: null })).toBe(true);
    expect(capacityUnknown({ ...job, route: 'surface' })).toBe(false);
    expect(capacityUnknown({ ...job, region: 'brussels' })).toBe(false);
    expect(capacityUnknown({ ...job, litresPerHour: 9_000 })).toBe(false);
  });

  it('adds up the readings of a year, a changed meter as a second series', () => {
    const readings = [
      reading('2027-02-01', 5_000),
      reading('2027-02-08', 105_000),
      reading('2027-02-09', 0, 'B'),
      reading('2027-02-15', 40_000, 'B'),
    ];
    expect(yearVolume(readings, 2027)).toEqual({
      litres: 140_000,
      yearEndMissing: false,
      lower: false,
      single: false,
    });
    expect(yearVolume(readings, 2028).litres).toBe(0);
    expect(yearVolume([reading('2027-02-01', 5)], 2027).single).toBe(true);
  });

  it('splits at New Year only with a reading there', () => {
    const over = [reading('2026-12-20', 0), reading('2027-01-10', 50)];
    expect(yearVolume(over, 2026)).toMatchObject({ litres: 0, yearEndMissing: true });
    expect(yearVolume(over, 2027)).toMatchObject({ litres: 0, yearEndMissing: true });
    for (const turn of ['2026-12-31', '2027-01-01']) {
      const split = [...over, reading(turn, 30)];
      expect(yearVolume(split, 2026)).toMatchObject({ litres: 30, yearEndMissing: false });
      expect(yearVolume(split, 2027)).toMatchObject({ litres: 20, yearEndMissing: false });
    }
  });

  it('asks about a reading below the one before it and leaves that stretch out', () => {
    const readings = [reading('2027-02-01', 100), reading('2027-02-02', 90)];
    expect([...lowerReadings(readings)]).toEqual(['A-2027-02-02']);
    expect(yearVolume(readings, 2027)).toMatchObject({ litres: 0, lower: true });
  });
});
