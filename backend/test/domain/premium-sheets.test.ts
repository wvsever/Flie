import { describe, expect, it } from 'vitest';
import {
  readPremiumContent,
  readPremiumFacts,
  samePremiumFacts,
} from '../../src/domain/premium-sheets';

const line = (kind: unknown, values: unknown) => ({ lines: { l1: { kind, values } } });
const read = (raw: Record<string, unknown>) => readPremiumFacts(raw, ['l1', 'l2']);

describe('premium facts (BC17, ADR 0088)', () => {
  it('reads each kind of value and treats an empty one as not recorded', () => {
    expect(
      read({
        applied: 'from-march-2026',
        applicantNamed: 'yes',
        worksDoneOn: '2026-11-20',
        ...line('roof-insulation', { brand: '  Example  wool ', rd: '4.55', area: '', ug: null }),
      }),
    ).toEqual({
      worksiteId: null,
      applied: 'from-march-2026',
      applicantNamed: 'yes',
      worksDoneOn: '2026-11-20',
      lines: { l1: { kind: 'roof-insulation', values: { brand: 'Example wool', rd: '4.55' } } },
    });
  });

  it.each([
    [line('solar', {}), 'lines'],
    [line('roof-insulation', { colour: 'red' }), 'lines'],
    [line('roof-insulation', { constructor: 'x' }), 'lines'],
    [line('roof-insulation', { rd: '4,5' }), 'rd'],
    [line('roof-insulation', { rd: '-1' }), 'rd'],
    [line('roof-insulation', { placement: 'floating' }), 'placement'],
    [line('electrical', { inspectedOn: '2026-02-30' }), 'inspectedOn'],
    [line('glazing', { photo: '../secret' }), 'photo'],
    [{ lines: { other: { kind: 'pipes', values: {} } } }, 'lines'],
    [{ applied: '2024' }, 'applied'],
    [{ applicantNamed: 'maybe' }, 'applicantNamed'],
    [{ worksDoneOn: '20 November' }, 'worksDoneOn'],
    [{ worksiteId: 'x' }, 'worksiteId'],
  ])('refuses %j', (raw, field) => {
    expect(read(raw)).toMatchObject({ field });
  });

  it('compares facts whatever the order they were typed in', () => {
    const facts = (raw: Record<string, unknown>) => {
      const result = read(raw);
      if ('field' in result) throw new Error(result.field);
      return result;
    };
    const a = facts(line('glazing', { brand: 'A', type: 'B' }));
    const b = facts(line('glazing', { type: 'B', brand: 'A' }));
    expect(samePremiumFacts(a, b)).toBe(true);
    expect(samePremiumFacts(a, facts(line('glazing', { type: 'B' })))).toBe(false);
  });
});

describe('premium content', () => {
  const section = { heading: 'Roof', rows: [{ label: 'Rd', value: '4.5' }], texts: ['x'] };

  it('keeps only the parts of a printed sheet', () => {
    expect(
      readPremiumContent({ title: 'T', extra: 1, sections: [{ ...section, photo: null }] }),
    ).toEqual({ title: 'T', sections: [{ ...section, photo: null }] });
  });

  it.each([
    [null],
    [{ title: 'T', sections: [] }],
    [{ title: 'T', sections: [section] }],
    [{ title: 'T', sections: [{ ...section, photo: 'https://example.invalid/x' }] }],
    [{ title: 'T', sections: [{ ...section, rows: [{ label: 'Rd' }], photo: null }] }],
    [{ title: 'T', sections: [{ ...section, texts: ['x'.repeat(1501)], photo: null }] }],
  ])('refuses %j', (raw) => {
    expect(readPremiumContent(raw)).toBeNull();
  });
});
