import type { SafetyAnswer, SafetyQualification } from '../api/models';
import {
  addYears,
  anyRequired,
  basicSafetyByDecree,
  exemptionReasonsFor,
  isAdvice,
  firstMonthEnds,
  hasFixedValidity,
  lacking,
  pc124Refresher,
  planWarnings,
  requiredKinds,
  safetyValidity,
  type PlannedVisit,
} from './safety-rules';

// BC8, ADR 0039: how a safety record stands on a day, and the plan's warnings, from synthetic data.

const record = (overrides: Partial<SafetyQualification>): SafetyQualification => ({
  id: crypto.randomUUID(),
  workerId: 'robin',
  kind: 'work-at-height',
  label: null,
  issuer: null,
  reference: null,
  obtainedOn: '2024-01-01',
  validUntil: null,
  exemptionReason: null,
  exemptionGround: null,
  withdrawnOn: null,
  version: 1,
  ...overrides,
});

describe('safety validity', () => {
  it('is valid, ending within 30 days, ended or not yet valid', () => {
    const day = '2026-12-08';
    expect(safetyValidity(record({}), day)).toBe('valid');
    expect(safetyValidity(record({ validUntil: '2027-06-30' }), day)).toBe('valid');
    expect(safetyValidity(record({ validUntil: '2026-12-31' }), day)).toBe('ending');
    expect(safetyValidity(record({ validUntil: '2026-12-08' }), day)).toBe('ending');
    expect(safetyValidity(record({ validUntil: '2026-12-07' }), day)).toBe('ended');
    expect(safetyValidity(record({ obtainedOn: '2026-12-09' }), day)).toBe('future');
  });
});

describe('what a worker lacks', () => {
  const day = '2026-12-08';

  it('names a kind not recorded, ended or not yet valid, in the fixed order', () => {
    expect(
      lacking(
        ['work-at-height', 'basic-safety', 'first-aid'],
        [
          record({ kind: 'work-at-height', validUntil: '2025-06-30' }),
          record({ kind: 'work-at-height', validUntil: '2026-01-31' }),
          record({ kind: 'first-aid', obtainedOn: '2026-12-15' }),
        ],
        day,
      ),
    ).toEqual([
      { kind: 'basic-safety', why: 'none', on: null },
      { kind: 'work-at-height', why: 'ended', on: '2026-01-31' },
      { kind: 'first-aid', why: 'future', on: '2026-12-15' },
    ]);
  });

  it('counts a current record or an exemption as held, and requires nothing by default', () => {
    expect(
      lacking(
        ['work-at-height', 'basic-safety'],
        [
          record({ kind: 'work-at-height', validUntil: '2025-01-01' }),
          record({ kind: 'work-at-height', obtainedOn: '2025-01-02', validUntil: '2028-01-01' }),
          record({ kind: 'basic-safety', exemptionReason: 'Adviser (synthetic)' }),
        ],
        day,
      ),
    ).toEqual([]);
    expect(lacking([], [], day)).toEqual([]);
  });
});

describe('the plan warnings', () => {
  const shift = (workerId: string, worksiteId: string, date: string): PlannedVisit => ({
    workerId,
    workerName: `${workerId} (demo)`,
    worksiteId,
    worksiteLabel: `${worksiteId} (demo)`,
    date,
  });
  const safety: SafetyAnswer = {
    requirements: [{ worksiteId: 'harbour', kinds: ['work-at-height'], version: 1 }],
    temporaryMobile: [],
    firstSiteDays: [],
    profiles: [],
    qualifications: [
      record({ workerId: 'robin', validUntil: '2026-12-08' }),
      record({ workerId: 'sam', validUntil: null }),
    ],
  };

  it('warns where a required kind is missing or expired, never twice for one day', () => {
    const warnings = planWarnings(
      [
        shift('robin', 'harbour', '2026-12-09'),
        shift('robin', 'harbour', '2026-12-09'),
        shift('robin', 'harbour', '2026-12-08'),
        shift('kim', 'harbour', '2026-12-08'),
        shift('sam', 'harbour', '2026-12-08'),
        shift('kim', 'yard', '2026-12-08'),
      ],
      safety,
    );
    expect(warnings.map((w) => `${w.from} ${w.workerId} ${w.lacks[0]?.why ?? ''}`)).toEqual([
      '2026-12-08 kim none',
      '2026-12-09 robin ended',
    ]);
  });

  it('says the same gap once for the days it covers, per worker and site', () => {
    const warnings = planWarnings(
      [
        shift('kim', 'harbour', '2026-12-10'),
        shift('kim', 'harbour', '2026-12-08'),
        shift('kim', 'harbour', '2026-12-09'),
        shift('robin', 'harbour', '2026-12-08'),
        shift('robin', 'harbour', '2026-12-09'),
        shift('robin', 'harbour', '2026-12-10'),
      ],
      safety,
    );
    expect(
      warnings.map((w) => [w.workerId, w.from, w.to, w.days, w.lacks.map((l) => l.why)]),
    ).toEqual([
      ['kim', '2026-12-08', '2026-12-10', 3, ['none']],
      // Robin's record covers the 8th; the 9th and 10th lack it alike.
      ['robin', '2026-12-09', '2026-12-10', 2, ['ended']],
    ]);
  });

  it('gives no warning where the company requires nothing', () => {
    expect(
      planWarnings([shift('kim', 'harbour', '2026-12-08')], {
        requirements: [],
        temporaryMobile: [],
        firstSiteDays: [],
        profiles: [],
        qualifications: [],
      }),
    ).toEqual([]);
  });
});

// ADR 0039, amendment of 5 December 2026: basic safety training, sourced and advice only.
describe('basic safety training in the royal decree', () => {
  const none: SafetyAnswer = {
    requirements: [],
    temporaryMobile: [],
    firstSiteDays: [],
    profiles: [],
    qualifications: [],
  };
  const yes = [{ worksiteId: 'harbour', answer: 'yes' as const }];

  it('is asked for on a yes site only, next to the company’s own choice', () => {
    expect(basicSafetyByDecree('yes')).toBe('asks');
    expect(basicSafetyByDecree('no')).toBe('not-applicable');
    expect(requiredKinds([], yes, 'harbour')).toEqual(['basic-safety']);
    expect(anyRequired({ ...none, temporaryMobile: yes })).toBe(true);
    const own = [{ worksiteId: 'harbour', kinds: ['work-at-height' as const], version: 1 }];
    expect(requiredKinds(own, yes, 'harbour')).toEqual(['basic-safety', 'work-at-height']);
    expect(requiredKinds(own, [{ worksiteId: 'harbour', answer: 'no' }], 'harbour')).toEqual([
      'work-at-height',
    ]);
    // Another site's answer says nothing here.
    expect(requiredKinds([], yes, 'mill')).toEqual([]);
  });

  it('stays unknown on a site whose fact is not recorded, and derives nothing from it', () => {
    expect(basicSafetyByDecree('unknown')).toBe('unknown');
    expect(requiredKinds([], [], 'harbour')).toEqual([]);
    expect(anyRequired(none)).toBe(false);
  });

  it('derives no end date: the decree sets no fixed date', () => {
    expect(hasFixedValidity('basic-safety')).toBe(false);
    expect(hasFixedValidity('first-aid')).toBe(true);
    const held = record({ kind: 'basic-safety', obtainedOn: '2015-03-02', validUntil: null });
    expect(safetyValidity(held, '2036-12-08')).toBe('valid');
    expect(lacking(['basic-safety'], [held], '2036-12-08', '2015-03-02')).toEqual([]);
  });
});

describe('the first month on a construction site', () => {
  it('ends a calendar month after the first day, on the month’s last day when shorter', () => {
    expect(firstMonthEnds('2026-12-07')).toBe('2027-01-07');
    expect(firstMonthEnds('2027-01-31')).toBe('2027-02-28');
    expect(firstMonthEnds('2028-01-31')).toBe('2028-02-29');
  });

  it('is due by that day, and a gap the day after', () => {
    const first = '2026-12-07';
    expect(lacking(['basic-safety'], [], '2026-12-07', first)).toEqual([
      { kind: 'basic-safety', why: 'due', on: '2027-01-07' },
    ]);
    expect(lacking(['basic-safety'], [], '2027-01-07', first)).toEqual([
      { kind: 'basic-safety', why: 'due', on: '2027-01-07' },
    ]);
    expect(lacking(['basic-safety'], [], '2027-01-08', first)).toEqual([
      { kind: 'basic-safety', why: 'none', on: null },
    ]);
    // Without a first day yet, it is due within a month of it, with no day to name.
    expect(lacking(['basic-safety'], [], '2026-12-07', null)).toEqual([
      { kind: 'basic-safety', why: 'due', on: null },
    ]);
    // Other kinds have no first month.
    expect(lacking(['work-at-height'], [], '2026-12-07', first)).toEqual([
      { kind: 'work-at-height', why: 'none', on: null },
    ]);
  });

  it('applies where the company requires basic safety training, and warns as due on the plan', () => {
    const shift = (date: string): PlannedVisit => ({
      workerId: 'kim',
      workerName: 'Kim (demo)',
      worksiteId: 'harbour',
      worksiteLabel: 'Harbour (demo)',
      date,
    });
    const answer = {
      requirements: [{ worksiteId: 'harbour', kinds: ['basic-safety' as const], version: 1 }],
      temporaryMobile: [],
      firstSiteDays: [{ workerId: 'kim', firstDay: '2026-11-09' }],
      profiles: [],
      qualifications: [],
    };
    const warnings = planWarnings(
      [shift('2026-12-08'), shift('2026-12-09'), shift('2026-12-10')],
      answer,
    );
    expect(warnings.map((w) => [w.from, w.to, w.lacks])).toEqual([
      ['2026-12-08', '2026-12-09', [{ kind: 'basic-safety', why: 'due', on: '2026-12-09' }]],
      ['2026-12-10', '2026-12-10', [{ kind: 'basic-safety', why: 'none', on: null }]],
    ]);
    // A planned shift is a first day even before the server counted one.
    const fresh = planWarnings([shift('2026-12-08')], { ...answer, firstSiteDays: [] });
    expect(fresh[0]?.lacks).toEqual([{ kind: 'basic-safety', why: 'due', on: '2027-01-08' }]);
  });
});

describe('exemptions from basic safety training', () => {
  it('offers the decree’s grounds, and the PC 124 agreement’s for a PC 124 blue-collar worker', () => {
    expect(exemptionReasonsFor('basic-safety')).toEqual([
      'other-training',
      'experience',
      'established-abroad',
    ]);
    expect(exemptionReasonsFor('basic-safety', true)).toEqual([
      'other-training',
      'experience',
      'established-abroad',
      'vca-certificate',
      'constructiv',
      'sector-experience',
    ]);
    expect(exemptionReasonsFor('work-at-height', true)).toEqual([]);
  });

  it('counts an exemption with a ground as held, from its day, with no evidence', () => {
    const exempt = record({
      kind: 'basic-safety',
      obtainedOn: '2026-12-01',
      exemptionReason: 'Five years of site experience in the last ten (art. 50bis § 2)',
      exemptionGround: 'experience',
    });
    expect(exempt.issuer).toBeNull();
    expect(exempt.reference).toBeNull();
    expect(lacking(['basic-safety'], [exempt], '2027-03-01', '2026-10-01')).toEqual([]);
    // Before the exemption's day, a worker past the first month still lacks it.
    expect(lacking(['basic-safety'], [exempt], '2026-11-20', '2026-10-01')).toEqual([
      { kind: 'basic-safety', why: 'future', on: '2026-12-01' },
    ]);
  });

  it('still asks for site information before the first day, for every worker covered', () => {
    const abroad = record({
      kind: 'basic-safety',
      obtainedOn: '2026-01-01',
      exemptionReason: 'Established in another member state',
      exemptionGround: 'established-abroad',
    });
    const info = lacking(['basic-safety'], [abroad], '2026-12-07', '2026-12-07');
    expect(info).toEqual([{ kind: 'basic-safety', why: 'info', on: '2026-12-07' }]);
    expect(info.every(isAdvice)).toBe(true);
    expect(lacking(['basic-safety'], [abroad], '2026-12-07', null)).toEqual([
      { kind: 'basic-safety', why: 'info', on: null },
    ]);
    // After the first day, nothing is left to do.
    expect(lacking(['basic-safety'], [abroad], '2026-12-08', '2026-12-07')).toEqual([]);
    // Art. 50bis § 2 presumes the training; § 4 still applies "in elk geval".
    const experienced = { ...abroad, exemptionGround: 'experience' as const };
    expect(lacking(['basic-safety'], [experienced], '2026-12-07', '2026-12-07')).toEqual([
      { kind: 'basic-safety', why: 'info', on: '2026-12-07' },
    ]);
    // Art. 50bis § 4 says "in elk geval ... de werknemers": a trained worker needs it too.
    const trained = record({ kind: 'basic-safety', obtainedOn: '2026-01-01' });
    expect(lacking(['basic-safety'], [trained], '2026-12-07', '2026-12-07')).toEqual([
      { kind: 'basic-safety', why: 'info', on: '2026-12-07' },
    ]);
    expect(lacking(['basic-safety'], [trained], '2026-12-07', null)).toEqual([
      { kind: 'basic-safety', why: 'info', on: null },
    ]);
    expect(lacking(['basic-safety'], [trained], '2026-12-08', '2026-12-07')).toEqual([]);
    // Other kinds ask for no site information.
    const height = record({ kind: 'work-at-height', obtainedOn: '2026-01-01' });
    expect(lacking(['work-at-height'], [height], '2026-12-07', '2026-12-07')).toEqual([]);
  });
});

describe('the PC 124 refresher', () => {
  const pc124 = { pc124BlueCollar: true, sectorEntryOn: null };
  const trained = record({ kind: 'basic-safety', obtainedOn: '2023-03-02' });
  const exempt = record({
    kind: 'basic-safety',
    obtainedOn: '2026-01-05',
    exemptionReason: 'VCA',
    exemptionGround: 'vca-certificate',
  });

  it('is not known to apply to a worker not marked as PC 124 blue-collar', () => {
    expect(pc124Refresher([trained], null, '2026-12-08')).toEqual({ state: 'not-known' });
    expect(
      pc124Refresher([trained], { pc124BlueCollar: false, sectorEntryOn: null }, '2026-12-08'),
    ).toEqual({ state: 'not-known' });
    // Nothing to show without a basic safety record.
    expect(pc124Refresher([], pc124, '2026-12-08')).toBeNull();
  });

  it('is due ten years after the latest training, within 30 days, then since that day', () => {
    expect(pc124Refresher([trained], pc124, '2026-12-08')).toEqual({
      state: 'later',
      on: '2033-03-02',
    });
    expect(pc124Refresher([trained], pc124, '2033-02-01')).toEqual({
      state: 'soon',
      on: '2033-03-02',
    });
    expect(pc124Refresher([trained], pc124, '2033-03-03')).toEqual({
      state: 'past',
      on: '2033-03-02',
    });
    // A later refresher is a new record, counted from its own day.
    const refreshed = record({ kind: 'basic-safety', obtainedOn: '2033-02-20' });
    expect(pc124Refresher([trained, refreshed], pc124, '2033-03-03')).toEqual({
      state: 'later',
      on: '2043-02-20',
    });
    // Chapter II training exists from 1 April 2022 (agreement of 12 May 2022, art. 12).
    const first = record({ kind: 'basic-safety', obtainedOn: '2022-04-01' });
    expect(pc124Refresher([first], pc124, '2026-12-08')).toEqual({
      state: 'later',
      on: '2032-04-01',
    });
  });

  it('counts an exemption from the day of entry into the sector, unknown without it', () => {
    expect(pc124Refresher([exempt], pc124, '2026-12-08')).toEqual({ state: 'unknown-entry' });
    expect(
      pc124Refresher([exempt], { ...pc124, sectorEntryOn: '2010-09-01' }, '2026-12-08'),
    ).toEqual({ state: 'later', on: '2035-12-31' });
    expect(
      pc124Refresher([exempt], { ...pc124, sectorEntryOn: '2026-04-01' }, '2026-12-08'),
    ).toEqual({ state: 'later', on: '2036-04-01' });
  });

  it('counts § 3 only for an art. 6 ground, unknown for any other exemption ground', () => {
    for (const ground of ['vca-certificate', 'constructiv', 'sector-experience'] as const)
      expect(
        pc124Refresher(
          [{ ...exempt, exemptionGround: ground }],
          { ...pc124, sectorEntryOn: '2010-09-01' },
          '2026-12-08',
        ),
      ).toEqual({ state: 'later', on: '2035-12-31' });
    for (const ground of ['other-training', 'experience', 'established-abroad', null] as const) {
      const other = { ...exempt, exemptionGround: ground };
      expect(pc124Refresher([other], pc124, '2026-12-08')).toEqual({ state: 'not-art6' });
      expect(
        pc124Refresher([other], { ...pc124, sectorEntryOn: '2010-09-01' }, '2026-12-08'),
      ).toEqual({ state: 'not-art6' });
    }
    // A chapter II training still sets its own date beside such an exemption.
    const other = { ...exempt, exemptionGround: 'other-training' as const };
    expect(pc124Refresher([other, trained], pc124, '2026-12-08')).toEqual({
      state: 'later',
      on: '2033-03-02',
    });
  });

  it('assumes a training before 1 April 2022 counts under art. 6, and says so', () => {
    // Trained in 2014: not overdue now; by 31 December 2035 for an entry before 1 April 2026.
    const old = record({ kind: 'basic-safety', obtainedOn: '2014-05-02' });
    expect(pc124Refresher([old], pc124, '2026-12-08')).toEqual({
      state: 'unknown-entry',
      assumed: true,
    });
    expect(pc124Refresher([old], { ...pc124, sectorEntryOn: '2014-04-01' }, '2026-12-08')).toEqual({
      state: 'later',
      on: '2035-12-31',
      assumed: true,
    });
    expect(pc124Refresher([old], { ...pc124, sectorEntryOn: '2026-03-31' }, '2026-12-08')).toEqual({
      state: 'later',
      on: '2035-12-31',
      assumed: true,
    });
    expect(pc124Refresher([old], { ...pc124, sectorEntryOn: '2026-04-01' }, '2026-12-08')).toEqual({
      state: 'later',
      on: '2036-04-01',
      assumed: true,
    });
    const lastDayBefore = record({ kind: 'basic-safety', obtainedOn: '2022-03-31' });
    expect(
      pc124Refresher([lastDayBefore], { ...pc124, sectorEntryOn: '2010-01-01' }, '2026-12-08'),
    ).toEqual({ state: 'later', on: '2035-12-31', assumed: true });
    expect(pc124Refresher([old], { ...pc124, sectorEntryOn: '2010-01-01' }, '2036-01-01')).toEqual({
      state: 'past',
      on: '2035-12-31',
      assumed: true,
    });
    // An art. 6 exemption beside it needs no assumption.
    expect(
      pc124Refresher([old, exempt], { ...pc124, sectorEntryOn: '2010-01-01' }, '2026-12-08'),
    ).toEqual({ state: 'later', on: '2035-12-31' });
  });

  it('keeps the day when adding years, and 28 February for 29 February', () => {
    expect(addYears('2016-02-29', 10)).toBe('2026-02-28');
    expect(addYears('2024-12-31', 10)).toBe('2034-12-31');
  });
});
