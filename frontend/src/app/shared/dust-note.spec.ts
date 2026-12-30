import { describe, expect, it } from 'vitest';
import {
  DUST_NOTE,
  dustMeasures,
  lastInstruction,
  NOTE_LANGUAGES,
  type DustKind,
} from './dust-note';

// BC94, ADR 0238: the printed note about dust, from the company's own measures.
const quartz: DustKind = {
  id: 'a',
  version: 1,
  kind: 'quartz',
  work: null,
  water: 'yes',
  extraction: 'no',
  vacuum: null,
  mask: 'ffp3',
  analysisOn: null,
};

describe('the note about dust', () => {
  it('names only the measures the company said it takes', () => {
    expect(dustMeasures(quartz, 'en')).toEqual([
      'Work wet: water on the blade, the disc or the drill.',
      'Wear this mask: FFP3',
    ]);
    expect(dustMeasures({ ...quartz, water: null, mask: null }, 'nl')).toEqual([
      DUST_NOTE.nl.blank,
    ]);
  });

  it('covers the topics of the Code in every language', () => {
    for (const language of NOTE_LANGUAGES) {
      const text = DUST_NOTE[language];
      expect(Object.values(text.risk).every((line) => line.length > 20)).toBe(true);
      expect(
        [text.hygieneRules, text.protectionRules, text.incidentRules].map((one) => one.length),
      ).toEqual([3, 2, 2]);
    }
  });

  it('finds the last instruction of a worker, withdrawn ones aside', () => {
    const record = (obtainedOn: string, withdrawnOn: string | null = null) => ({
      workerId: 'ann',
      kind: 'dust-instruction',
      obtainedOn,
      withdrawnOn,
    });
    const records = [
      record('2025-01-10'),
      record('2026-01-12'),
      record('2026-05-01', '2026-05-02'),
    ];
    expect(lastInstruction(records, 'ann')).toBe('2026-01-12');
    expect(lastInstruction(records, 'bo')).toBeNull();
  });
});
