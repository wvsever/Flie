import type { SafetyAnswer, SafetyQualification } from '../api/models';
import { lacking, planWarnings, safetyValidity, type PlannedVisit } from './safety-rules';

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
        qualifications: [],
      }),
    ).toEqual([]);
  });
});
