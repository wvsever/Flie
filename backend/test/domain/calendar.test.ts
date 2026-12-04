import { describe, expect, it } from 'vitest';
import { entriesOn, readCalendarEntry, type CalendarEntry } from '../../src/domain/calendar';

// BC12, ADR 0033. Invented dates: the project ships no calendar.
const ID = '0b7f6a52-3c1d-4e8f-9a2b-6c5d4e3f2a10';
const base = {
  id: ID,
  kind: 'building-holiday',
  name: '  Building holiday ',
  startsOn: '2031-07-14',
  endsOn: '2031-08-01',
  origin: ' Synthetic sector calendar ',
};

describe('calendar entries', () => {
  it('reads an entry, trimming its text', () => {
    expect(readCalendarEntry(base)).toEqual({
      ok: true,
      entry: { ...base, name: 'Building holiday', origin: 'Synthetic sector calendar' },
    });
  });

  it('treats an entry without an end as one day', () => {
    const read = readCalendarEntry({ ...base, endsOn: undefined });
    expect(read.ok && read.entry.endsOn).toBe('2031-07-14');
  });

  it('names the field that is wrong', () => {
    const problem = (overrides: Record<string, unknown>) => {
      const read = readCalendarEntry({ ...base, ...overrides });
      return read.ok ? null : read.problem;
    };
    expect(problem({ id: 'x' })).toEqual({ field: 'id', reason: 'uuid' });
    expect(problem({ kind: 'strike' })).toEqual({ field: 'kind', reason: 'unknown' });
    expect(problem({ name: '' })).toEqual({ field: 'name', reason: 'required' });
    // Where the dates come from is optional.
    expect(problem({ origin: undefined })).toBeNull();
    expect(problem({ origin: '  ' })).toBeNull();
    expect(problem({ origin: 'x'.repeat(201) })).toEqual({ field: 'origin', reason: 'too-long' });
    expect(problem({ startsOn: '2031-02-29' })).toEqual({ field: 'startsOn', reason: 'date' });
    expect(problem({ endsOn: '2031-07-13' })).toEqual({ field: 'endsOn', reason: 'before-start' });
    // At most 42 days, both ends included.
    expect(problem({ endsOn: '2031-08-24' })).toBeNull();
    expect(problem({ endsOn: '2031-08-25' })).toEqual({ field: 'endsOn', reason: 'too-long' });
  });

  it('finds every entry on a day, including both ends and overlapping entries', () => {
    const closure = { ...base, kind: 'building-holiday' } as CalendarEntry;
    const holiday = {
      ...base,
      id: 'h',
      kind: 'public-holiday',
      startsOn: '2031-07-21',
      endsOn: '2031-07-21',
    } as CalendarEntry;
    const entries = [closure, holiday];
    expect(entriesOn(entries, '2031-07-13')).toEqual([]);
    expect(entriesOn(entries, '2031-07-14')).toEqual([closure]);
    expect(entriesOn(entries, '2031-07-21')).toEqual([closure, holiday]);
    expect(entriesOn(entries, '2031-08-01')).toEqual([closure]);
    expect(entriesOn(entries, '2031-08-02')).toEqual([]);
  });
});
