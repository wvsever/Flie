import { describe, expect, it } from 'vitest';
import {
  declarationOn,
  overlaps,
  readDeclaration,
  type SiteDeclaration,
} from '../../src/domain/declarations';

const range = (startsOn: string, endsOn: string | null) => ({ startsOn, endsOn });

describe('declaration ranges', () => {
  it('overlap when they share a day, an open end running on for ever', () => {
    expect(overlaps(range('2026-01-01', '2026-01-31'), range('2026-01-31', null))).toBe(true);
    expect(overlaps(range('2026-01-01', '2026-01-30'), range('2026-01-31', null))).toBe(false);
    expect(overlaps(range('2026-02-01', null), range('2026-01-01', '2026-01-31'))).toBe(false);
    expect(overlaps(range('2026-01-01', null), range('2030-01-01', null))).toBe(true);
  });

  it('find the one in force on a day, inclusive of both ends', () => {
    const d = (id: string, startsOn: string, endsOn: string | null): SiteDeclaration => ({
      id,
      worksiteId: 's',
      startsOn,
      endsOn,
      activity: 'construction',
      declarationReference: '1Y1SYNTHETXC0',
      amountExclVatCents: 0,
      subcontractingLevels: null,
      version: 1,
    });
    const list = [d('a', '2026-01-01', '2026-01-31'), d('b', '2026-03-01', null)];
    expect(declarationOn(list, '2026-01-31')?.id).toBe('a');
    expect(declarationOn(list, '2026-02-15')).toBeNull();
    expect(declarationOn(list, '2099-01-01')?.id).toBe('b');
  });
});

describe('reading a declaration', () => {
  it('keeps amounts exact in cents and the reference in capitals', () => {
    const read = readDeclaration({
      activity: 'construction',
      declarationReference: ' 1y1synthetxc0 ',
      amountExclVatEur: 500_000.1,
      startsOn: '2026-01-01',
    });
    expect(read).toEqual({
      draft: {
        activity: 'construction',
        declarationReference: '1Y1SYNTHETXC0',
        amountExclVatCents: 50_000_010,
        subcontractingLevels: null,
        startsOn: '2026-01-01',
        endsOn: null,
      },
    });
    expect(readDeclaration({ activity: 'construction', declarationReference: 'X' })).toEqual({
      problem: { field: 'declarationReference', reason: 'format' },
    });
    expect(
      readDeclaration({
        activity: 'construction',
        declarationReference: '1Y1SYNTHETXC0',
        amountExclVatEur: 1,
        startsOn: '2026-02-30x',
      }),
    ).toEqual({ problem: { field: 'startsOn', reason: 'date' } });
  });
});
