import { describe, expect, it } from 'vitest';
import {
  isDiaryDay,
  isEmptyDiary,
  isWritableDay,
  NO_MEASURES,
  readDiaryContent,
  sameDiaryContent,
  sessionsAtSite,
  type WorkerSession,
} from '../../src/domain/site-diary';

// BC7 first slice (ADR 0051): what a diary entry may hold, which days it may be written for,
// and which time sessions belong to a site's day.

describe('diary days', () => {
  it('shows any real day up to today, never a later one', () => {
    expect(isDiaryDay('2026-12-06', '2026-12-06')).toBe(true);
    expect(isDiaryDay('2025-01-31', '2026-12-06')).toBe(true);
    expect(isDiaryDay('2026-12-07', '2026-12-06')).toBe(false);
    expect(isDiaryDay('2026-02-30', '2026-12-06')).toBe(false);
    expect(isDiaryDay(null, '2026-12-06')).toBe(false);
  });

  it('takes a new entry for today and the six days before', () => {
    expect(isWritableDay('2026-12-06', '2026-12-06')).toBe(true);
    expect(isWritableDay('2026-11-30', '2026-12-06')).toBe(true);
    expect(isWritableDay('2026-11-29', '2026-12-06')).toBe(false);
    expect(isWritableDay('2026-12-07', '2026-12-06')).toBe(false);
  });
});

describe('diary content', () => {
  it('trims the note and accepts a missing weather as not recorded', () => {
    expect(readDiaryContent({ note: '  Formwork east wall done.  ' })).toEqual({
      ok: true,
      content: { weather: null, note: 'Formwork east wall done.', ...NO_MEASURES },
    });
    expect(readDiaryContent({ weather: 'frost', note: '' })).toEqual({
      ok: true,
      content: { weather: 'frost', note: '', ...NO_MEASURES },
    });
  });

  it('refuses an unknown weather, a note that is not text and a note that is too long', () => {
    expect(readDiaryContent({ weather: 'sunny', note: '' })).toEqual({
      ok: false,
      refusal: { field: 'weather', reason: 'unknown' },
    });
    expect(readDiaryContent({ note: 12 })).toEqual({
      ok: false,
      refusal: { field: 'note', reason: 'text' },
    });
    expect(readDiaryContent({ note: 'x'.repeat(1001) })).toEqual({
      ok: false,
      refusal: { field: 'note', reason: 'too-long' },
    });
  });

  it('compares and recognises empty content', () => {
    const rain = { weather: 'rain', note: 'a', ...NO_MEASURES } as const;
    expect(sameDiaryContent(rain, { ...rain })).toBe(true);
    expect(sameDiaryContent(rain, { ...rain, weather: null })).toBe(false);
    expect(sameDiaryContent(rain, { ...rain, dayMark: 'cold' })).toBe(false);
    expect(
      sameDiaryContent(
        { ...rain, dayMark: 'cold', measures: ['heating'] },
        { ...rain, dayMark: 'cold', measures: [] },
      ),
    ).toBe(false);
    expect(isEmptyDiary({ weather: null, note: '', ...NO_MEASURES })).toBe(true);
    expect(isEmptyDiary({ weather: 'dry', note: '', ...NO_MEASURES })).toBe(false);
    expect(isEmptyDiary({ weather: null, note: '', dayMark: 'hot', measures: [] })).toBe(false);
  });

  it("takes the measures of the day's own list, in its order, and keeps them when left out", () => {
    const cold = { dayMark: 'cold', measures: ['heating', 'warm-drinks'] } as const;
    expect(
      readDiaryContent({ note: '', dayMark: 'cold', measures: ['warm-drinks', 'heating'] }),
    ).toEqual({ ok: true, content: { weather: null, note: '', ...cold } });
    expect(readDiaryContent({ note: 'x' }, cold)).toEqual({
      ok: true,
      content: { weather: null, note: 'x', ...cold },
    });
    expect(readDiaryContent({ note: 'x', dayMark: null }, cold)).toMatchObject({
      content: NO_MEASURES,
    });
    for (const wrong of [
      { dayMark: 'mild' },
      { dayMark: 'hot', measures: ['heating'] },
      { dayMark: 'cold', measures: 'heating' },
      { dayMark: null, measures: ['heating'] },
    ])
      expect(readDiaryContent({ note: 'x', ...wrong })).toEqual({
        ok: false,
        refusal: { field: 'measures', reason: 'unknown' },
      });
  });
});

describe('sessions at a site on a day', () => {
  const session = (
    workerId: string,
    startedAt: string,
    worksiteId: string | null,
  ): WorkerSession => ({
    workerId,
    startEventId: `${workerId}-${startedAt}`,
    startedAt,
    endedAt: null,
    worksiteId,
    workedMs: 3_600_000,
    breakMs: 0,
  });

  it('keeps the sessions at the site that started in the day, in order', () => {
    const from = '2026-12-05T23:00:00.000Z';
    const to = '2026-12-06T23:00:00.000Z';
    const list = [
      session('b', '2026-12-06T08:00:00.000Z', 'site'),
      session('a', '2026-12-06T07:00:00.000Z', 'site'),
      session('a', '2026-12-05T22:00:00.000Z', 'site'), // the day before, locally
      session('c', '2026-12-06T07:00:00.000Z', 'other'),
      session('d', '2026-12-06T07:00:00.000Z', null), // site still pending
      session('e', '2026-12-06T23:00:00.000Z', 'site'), // the next day
    ];
    expect(sessionsAtSite(list, 'site', from, to).map((s) => s.workerId)).toEqual(['a', 'b']);
  });
});
