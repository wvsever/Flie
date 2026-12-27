import { describe, expect, it } from 'vitest';
import { snagsForEmployer, type SnagForLink } from '../../src/domain/snag-links';

// BC19 second slice (ADR 0040 amendment): what a subcontractor's read-only link may show.

const base = {
  location: 'Roof, north side',
  description: 'Flashing loose.',
  state: 'open',
  recordedAt: '2026-12-01T09:00:00.000Z',
  stateSince: '2026-12-01T09:00:00.000Z',
  fixBy: '2026-12-20',
  photos: [],
} as const;

describe('snags for one employer', () => {
  it('keeps only that employer’s snags, in the order given', () => {
    const snags: SnagForLink[] = [
      { ...base, id: 'a', responsibleEmployerId: 'roof' },
      { ...base, id: 'b', responsibleEmployerId: 'tile' },
      { ...base, id: 'c', responsibleEmployerId: null },
      { ...base, id: 'd', responsibleEmployerId: 'roof' },
    ];
    expect(snagsForEmployer(snags, 'roof').map((snag) => snag.id)).toEqual(['a', 'd']);
    expect(snagsForEmployer(snags, 'nobody')).toEqual([]);
  });

  it('copies only the fields a link may show, never who recorded it or the work order', () => {
    const stored = {
      ...base,
      id: 'a',
      responsibleEmployerId: 'roof',
      responsibleName: 'Roofing (demo)',
      recordedBy: 'user-1',
      recordedByName: 'Sam Supervisor (demo)',
      workOrderTitle: 'Replace roof',
      photos: [{ id: 'p1', createdAt: '2026-12-02T10:00:00.000Z', objectKey: 'photos/x' }],
    };
    const [shown] = snagsForEmployer([stored], 'roof');
    expect(shown).toEqual({
      id: 'a',
      location: 'Roof, north side',
      description: 'Flashing loose.',
      state: 'open',
      recordedAt: '2026-12-01T09:00:00.000Z',
      stateSince: '2026-12-01T09:00:00.000Z',
      fixBy: '2026-12-20',
      photos: [{ id: 'p1', createdAt: '2026-12-02T10:00:00.000Z' }],
    });
  });
});
