import { describe, expect, it } from 'vitest';
import {
  letterDays,
  monthsFrom,
  openDays,
  stopAppealBy,
  type InspectionVisitFields,
  type VisitLetter,
  type VisitLine,
} from '../../src/domain/inspection-visits';

// BC92, ADR 0159: the last days, counted with the day of the letter as the first one.
const LETTER: VisitLetter = {
  id: 'l1',
  kind: 'proposal',
  presentedOn: '2027-02-01',
  remindedOn: null,
  dueOn: null,
  answeredOn: null,
  paidOn: null,
};
const LINE: VisitLine = {
  id: 'r1',
  kind: 'papers',
  ordered: false,
  text: 'Training proofs',
  atOnce: false,
  dueOn: '2027-01-19',
  doneOn: null,
  place: null,
  itemId: null,
};
const VISIT: InspectionVisitFields = {
  worksiteId: 's1',
  visitedOn: '2027-01-12',
  authority: 'labour',
  authorityName: null,
  reference: null,
  lines: [LINE],
  letters: [],
  stop: null,
  closedOn: null,
};

describe('days after an inspection', () => {
  it('gives thirty days for a defence, which a second letter does not extend', () => {
    expect(letterDays('labour', LETTER).defenceBy).toBe('2027-03-02');
    expect(letterDays('labour', { ...LETTER, remindedOn: '2027-02-20' }).defenceBy).toBe(
      '2027-03-02',
    );
  });

  it('gives three months to pay or appeal a decision of the labour authorities only', () => {
    const decision = { ...LETTER, kind: 'decision' as const };
    expect(letterDays('labour', decision)).toEqual({
      defenceBy: null,
      payBy: '2027-04-30',
      appealBy: '2027-04-30',
    });
    for (const authority of ['flanders', 'wallonia', 'brussels', 'other'] as const)
      expect(letterDays(authority, decision)).toEqual({
        defenceBy: null,
        payBy: null,
        appealBy: null,
      });
  });

  // Act of 2 June 2010, art. 3: "Dit beroep schorst de uitvoering van de beslissing."
  it('gives no day to pay once an appeal was sent in time', () => {
    const appealed = (answeredOn: string) =>
      letterDays('labour', { ...LETTER, kind: 'decision', answeredOn });
    expect(appealed('2027-04-30')).toMatchObject({ payBy: null, appealBy: '2027-04-30' });
    expect(appealed('2027-05-01').payBy).toBe('2027-04-30');
  });

  it('ends a period at the end of a shorter month', () => {
    expect(monthsFrom('2026-11-30', 3)).toBe('2027-02-27');
    expect(monthsFrom('2027-11-30', 3)).toBe('2028-02-28');
    expect(monthsFrom('2026-12-15', 3)).toBe('2027-03-14');
  });

  it('gives a day to appeal a stop order in Flanders only, from the written one', () => {
    const stop = {
      orderedOn: '2027-01-12',
      oral: true,
      part: null,
      writtenOn: '2027-01-15',
      liftedOn: null,
    };
    expect(stopAppealBy('flanders', stop)).toBe('2027-02-28');
    expect(stopAppealBy('flanders', { ...stop, writtenOn: null })).toBeNull();
    expect(stopAppealBy('wallonia', stop)).toBeNull();
    expect(stopAppealBy('labour', stop)).toBeNull();
  });

  it('lists the days of what is still open', () => {
    const atOnce = { ...LINE, id: 'r2', atOnce: true, dueOn: null };
    const done = { ...LINE, id: 'r3', dueOn: '2027-01-13', doneOn: '2027-01-13' };
    const answered = { ...LETTER, id: 'l2', answeredOn: '2027-02-03' };
    const visit = { ...VISIT, lines: [LINE, atOnce, done], letters: [LETTER, answered] };
    expect(openDays(visit)).toEqual(['2027-01-12', '2027-01-19', '2027-03-02']);
    expect(openDays({ ...visit, closedOn: '2027-01-20' })).toEqual([]);
  });
});
