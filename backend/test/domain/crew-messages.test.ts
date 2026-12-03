import { describe, expect, it } from 'vitest';
import {
  addDays,
  historyStart,
  isMessageDay,
  readMessageContent,
  sameContent,
} from '../../src/domain/crew-messages';

// BC20 (ADR 0034): what a crew message may hold, and which days it may go to.

const BASE = {
  kind: 'instruction',
  originalLanguage: 'nl',
  body: '  Kraan komt om 10:00.  ',
  requiresConfirmation: false,
};

describe('readMessageContent', () => {
  it('trims the text and puts the original first', () => {
    const read = readMessageContent({
      ...BASE,
      translations: [{ language: 'pl', body: 'Dźwig przyjeżdża o 10:00.' }],
    });
    expect(read).toEqual({
      ok: true,
      content: {
        kind: 'instruction',
        originalLanguage: 'nl',
        requiresConfirmation: false,
        versions: [
          { language: 'nl', body: 'Kraan komt om 10:00.', suggested: false },
          { language: 'pl', body: 'Dźwig przyjeżdża o 10:00.', suggested: false },
        ],
      },
    });
  });

  it('keeps a translation marked as suggested by the browser, and refuses a mark that is not a yes or no', () => {
    const read = readMessageContent({
      ...BASE,
      translations: [{ language: 'fr', body: 'La grue arrive à 10 h.', suggested: true }],
    });
    expect(read.ok && read.content.versions.map((version) => version.suggested)).toEqual([
      false,
      true,
    ]);
    expect(
      readMessageContent({
        ...BASE,
        translations: [{ language: 'fr', body: 'La grue arrive à 10 h.', suggested: 'yes' }],
      }),
    ).toMatchObject({ ok: false, refusal: { field: 'translations', reason: 'suggested-boolean' } });
  });

  it('allows no translations', () => {
    const read = readMessageContent(BASE);
    expect(read.ok && read.content.versions).toHaveLength(1);
  });

  it('refuses a language twice, an unknown one, an empty one and more than five', () => {
    const refusal = (translations: unknown) => {
      const read = readMessageContent({ ...BASE, translations });
      return read.ok ? null : read.refusal.reason;
    };
    expect(refusal([{ language: 'nl', body: 'x' }])).toBe('duplicate-language');
    expect(refusal([{ language: 'xx', body: 'x' }])).toBe('unknown-language');
    expect(refusal([{ language: 'fr', body: ' ' }])).toBe('required');
    expect(refusal('fr')).toBe('list');
    expect(
      refusal(['fr', 'de', 'en', 'pl', 'ro', 'pt'].map((language) => ({ language, body: 'x' }))),
    ).toBe('too-many');
  });

  it('refuses a text over 1000 characters', () => {
    const read = readMessageContent({ ...BASE, body: 'x'.repeat(1001) });
    expect(read).toEqual({ ok: false, refusal: { field: 'body', reason: 'too-long' } });
  });
});

describe('sameContent', () => {
  it('ignores the order of translations but not their text', () => {
    const a = readMessageContent({
      ...BASE,
      translations: [
        { language: 'fr', body: 'a' },
        { language: 'de', body: 'b' },
      ],
    });
    const b = readMessageContent({
      ...BASE,
      translations: [
        { language: 'de', body: 'b' },
        { language: 'fr', body: 'a' },
      ],
    });
    const c = readMessageContent({ ...BASE, translations: [{ language: 'fr', body: 'a' }] });
    if (!a.ok || !b.ok || !c.ok) throw new Error('unreadable');
    expect(sameContent(a.content, b.content)).toBe(true);
    expect(sameContent(a.content, c.content)).toBe(false);
  });
});

describe('days', () => {
  it('accepts today and tomorrow only, across a month end', () => {
    expect(isMessageDay('2026-11-30', '2026-11-30')).toBe(true);
    expect(isMessageDay('2026-12-01', '2026-11-30')).toBe(true);
    expect(isMessageDay('2026-12-02', '2026-11-30')).toBe(false);
    expect(isMessageDay('2026-11-29', '2026-11-30')).toBe(false);
    expect(isMessageDay('tomorrow', '2026-11-30')).toBe(false);
  });

  it('lists the last 14 days', () => {
    expect(historyStart('2026-03-10')).toBe('2026-02-24');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });
});
