import { describe, expect, it } from 'vitest';
import {
  crewOf,
  MAX_BODY,
  readCrewMessage,
  sameMessage,
  type CrewMessageDraft,
} from '../../src/domain/crew-messages';

// BC20, ADR 0034. Invented notes; nothing here is translated by a machine.
const ID = '3d6c2b1a-7e8f-4a9b-8c7d-6e5f4a3b2c10';
const TODAY = '2031-03-10';
const base = {
  id: ID,
  date: TODAY,
  kind: 'safety',
  originalLanguage: 'nl',
  askConfirmation: true,
  texts: [
    { language: 'fr', body: ' Casque obligatoire sur la dalle. ' },
    { language: 'nl', body: ' Helm verplicht op de vloerplaat. ' },
  ],
};

function read(overrides: Record<string, unknown> = {}) {
  return readCrewMessage({ ...base, ...overrides }, TODAY);
}

describe('reading a crew message', () => {
  it('trims the texts and puts the original first', () => {
    const result = read();
    expect(result).toEqual({
      ok: true,
      draft: {
        id: ID,
        date: TODAY,
        kind: 'safety',
        originalLanguage: 'nl',
        askConfirmation: true,
        texts: [
          { language: 'nl', body: 'Helm verplicht op de vloerplaat.', suggested: false },
          { language: 'fr', body: 'Casque obligatoire sur la dalle.', suggested: false },
        ],
      },
    });
  });

  it('accepts a message in its original language only', () => {
    const result = read({ texts: [{ language: 'nl', body: 'Helm op.' }] });
    expect(result.ok && result.draft.texts).toEqual([
      { language: 'nl', body: 'Helm op.', suggested: false },
    ]);
  });

  it('keeps a version marked as suggested by the browser, never the original', () => {
    const suggested = read({
      texts: [
        { language: 'nl', body: 'Helm op.' },
        { language: 'fr', body: 'Casque.', suggested: true },
      ],
    });
    expect(suggested.ok && suggested.draft.texts).toEqual([
      { language: 'nl', body: 'Helm op.', suggested: false },
      { language: 'fr', body: 'Casque.', suggested: true },
    ]);
    expect(read({ texts: [{ language: 'nl', body: 'Helm op.', suggested: true }] })).toMatchObject({
      ok: false,
      problem: { field: 'texts.nl', reason: 'original-suggested' },
    });
    expect(
      read({
        texts: [
          { language: 'nl', body: 'Helm op.' },
          { language: 'fr', body: 'Casque.', suggested: 'yes' },
        ],
      }),
    ).toMatchObject({ ok: false, problem: { field: 'texts.fr', reason: 'boolean' } });
  });

  it('refuses a day that has passed and one more than two weeks ahead', () => {
    expect(read({ date: '2031-03-09' })).toMatchObject({
      ok: false,
      problem: { field: 'date', reason: 'in-the-past' },
    });
    expect(read({ date: '2031-03-24' }).ok).toBe(true);
    expect(read({ date: '2031-03-25' })).toMatchObject({
      ok: false,
      problem: { field: 'date', reason: 'too-far-ahead' },
    });
    expect(read({ date: '2031-02-30' })).toMatchObject({ problem: { reason: 'date' } });
  });

  it('refuses a missing original, a repeated language, an unknown one and an empty version', () => {
    expect(read({ originalLanguage: 'en' })).toMatchObject({
      problem: { field: 'texts', reason: 'missing-original' },
    });
    expect(
      read({
        texts: [
          { language: 'nl', body: 'a' },
          { language: 'nl', body: 'b' },
        ],
      }),
    ).toMatchObject({ problem: { field: 'texts', reason: 'duplicate-language' } });
    expect(read({ texts: [{ language: 'pl', body: 'Kask' }] })).toMatchObject({
      problem: { field: 'texts', reason: 'unsupported' },
    });
    expect(
      read({
        texts: [
          { language: 'nl', body: 'Helm op.' },
          { language: 'fr', body: '   ' },
        ],
      }),
    ).toMatchObject({ problem: { field: 'texts.fr', reason: 'required' } });
    expect(read({ texts: [{ language: 'nl', body: 'x'.repeat(MAX_BODY + 1) }] })).toMatchObject({
      problem: { field: 'texts.nl', reason: 'too-long' },
    });
    expect(read({ texts: [] })).toMatchObject({ problem: { field: 'texts', reason: 'list' } });
  });

  it('refuses an unknown kind, a missing confirmation choice and an id that is not a UUID', () => {
    expect(read({ kind: 'order' })).toMatchObject({ problem: { field: 'kind' } });
    expect(read({ askConfirmation: 'yes' })).toMatchObject({
      problem: { field: 'askConfirmation' },
    });
    expect(read({ id: 'message-1' })).toMatchObject({ problem: { field: 'id' } });
    expect(read({ originalLanguage: 'de' })).toMatchObject({
      problem: { field: 'originalLanguage' },
    });
  });
});

describe('a repeated message', () => {
  const draft = (read() as { ok: true; draft: CrewMessageDraft }).draft;
  const stored = { ...draft, worksiteId: 'site-a' };

  it('is the same whatever order the versions came in', () => {
    expect(sameMessage(stored, { ...stored, texts: [...stored.texts].reverse() })).toBe(true);
  });

  it('differs when a text, the site, the day or the confirmation choice changed', () => {
    const [first, second] = stored.texts;
    if (first === undefined || second === undefined) throw new Error('two texts expected');
    expect(sameMessage(stored, { ...stored, texts: [first, { ...second, body: 'x' }] })).toBe(
      false,
    );
    expect(sameMessage(stored, { ...stored, worksiteId: 'site-b' })).toBe(false);
    expect(sameMessage(stored, { ...stored, date: '2031-03-11' })).toBe(false);
    expect(sameMessage(stored, { ...stored, askConfirmation: false })).toBe(false);
    expect(sameMessage(stored, { ...stored, texts: [first, { ...second, suggested: true }] })).toBe(
      false,
    );
  });
});

describe('the crew of a site on a day', () => {
  it('lists each assigned worker once, without the sender and other sites', () => {
    expect(
      crewOf(
        [
          { worksiteId: 'a', workerId: 'w2' },
          { worksiteId: 'a', workerId: 'w1' },
          { worksiteId: 'a', workerId: 'w1' },
          { worksiteId: 'a', workerId: 'sender' },
          { worksiteId: 'b', workerId: 'w3' },
        ],
        'a',
        'sender',
      ),
    ).toEqual(['w1', 'w2']);
    expect(crewOf([], 'a', null)).toEqual([]);
  });
});
