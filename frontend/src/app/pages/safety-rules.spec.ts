import type { SafetyAnswer, SafetyQualification } from '../api/models';
import {
  BASIC_SAFETY_LAW,
  anyRequired,
  basicSafetyByLaw,
  exemptionReasonsFor,
  firstMonthEnds,
  hasFixedValidity,
  lacking,
  planWarnings,
  requiredKinds,
  safetyValidity,
  type PlannedVisit,
  type SafetyLaw,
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
        qualifications: [],
      }),
    ).toEqual([]);
  });
});

// ADR 0039, amendment of 5 December 2026: basic safety training, sourced and advice only.
describe('basic safety training by law', () => {
  const validated: SafetyLaw = { ...BASIC_SAFETY_LAW, validated: true };
  const none = { requirements: [], temporaryMobile: [], firstSiteDays: [], qualifications: [] };

  it('is not validated yet, so it adds no requirement on a temporary or mobile site', () => {
    expect(BASIC_SAFETY_LAW.validated).toBe(false);
    expect(basicSafetyByLaw('yes')).toBe('not-validated');
    expect(requiredKinds([], [{ worksiteId: 'harbour', answer: 'yes' }], 'harbour')).toEqual([]);
    expect(
      anyRequired({ ...none, temporaryMobile: [{ worksiteId: 'harbour', answer: 'yes' }] }),
    ).toBe(false);
  });

  it('applies once validated, on a yes site only, next to the company’s own choice', () => {
    const yes = [{ worksiteId: 'harbour', answer: 'yes' as const }];
    expect(basicSafetyByLaw('yes', validated)).toBe('applies');
    expect(basicSafetyByLaw('no', validated)).toBe('not-applicable');
    const own = [{ worksiteId: 'harbour', kinds: ['work-at-height' as const], version: 1 }];
    expect(requiredKinds(own, yes, 'harbour', validated)).toEqual([
      'basic-safety',
      'work-at-height',
    ]);
    expect(
      requiredKinds(own, [{ worksiteId: 'harbour', answer: 'no' }], 'harbour', validated),
    ).toEqual(['work-at-height']);
  });

  it('stays unknown on a site whose fact is not recorded, and derives nothing from it', () => {
    expect(basicSafetyByLaw('unknown', validated)).toBe('unknown');
    expect(requiredKinds([], [], 'harbour', validated)).toEqual([]);
    expect(anyRequired(none, validated)).toBe(false);
  });

  it('derives no end date: the decree sets no fixed validity', () => {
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
  it('offers the decree’s three reasons for basic safety training only', () => {
    expect(exemptionReasonsFor('basic-safety')).toEqual([
      'other-training',
      'experience',
      'established-abroad',
    ]);
    expect(exemptionReasonsFor('work-at-height')).toEqual([]);
  });

  it('counts an exemption with a decree reason as held, from its day, with no evidence', () => {
    const exempt = record({
      kind: 'basic-safety',
      obtainedOn: '2026-12-01',
      exemptionReason: 'Five years of site experience in the last ten (art. 50bis § 2)',
    });
    expect(exempt.issuer).toBeNull();
    expect(exempt.reference).toBeNull();
    expect(lacking(['basic-safety'], [exempt], '2027-03-01', '2026-10-01')).toEqual([]);
    // Before the exemption's day, a worker past the first month still lacks it.
    expect(lacking(['basic-safety'], [exempt], '2026-11-20', '2026-10-01')).toEqual([
      { kind: 'basic-safety', why: 'future', on: '2026-12-01' },
    ]);
  });
});
