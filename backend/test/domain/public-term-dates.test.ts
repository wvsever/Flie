import { describe, expect, it } from 'vitest';
import {
  authorityLines,
  type WaitingContract,
} from '../../../frontend/src/app/pages/public-rights-rules';
import { endingTerms, type TermDays } from '../../../frontend/src/app/pages/public-term-rules';
import { authorityLinesDue, termEndsSoon } from '../../src/domain/public-term-dates';
import { addDays } from '../../src/domain/timesheets';

// The weekly e-mail counts on the server what the Overview lists from the browser's rules (BC97,
// BC117): this compares the two, so a rule changed on one side only fails here.
const TODAY = '2026-12-14';
const TERM: TermDays = {
  termCount: 40,
  termUnit: 'working',
  saturdays: false,
  startOn: '2026-10-05',
  extraDays: 0,
  acceptedDays: [],
  stoppages: [],
};
const CONTRACT: WaitingContract = {
  projectId: 'p',
  projectLabel: 'Synthetic school',
  valueCents: null,
  processingDays: 30,
  verificationDays: null,
  concludedOn: null,
  term: null,
  claims: [],
};
const range = (from: number, to: number, step = 1): number[] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => from + index * step);

describe('public terms in the weekly office e-mail', () => {
  it('names a term exactly when the Overview does', () => {
    const holidays = [{ from: '2026-12-21', to: '2027-01-03' }];
    let [due, all] = [0, 0];
    for (const termUnit of ['working', 'calendar', null] as const)
      for (const saturdays of [true, false])
        for (const daysOff of [[], holidays])
          for (const acceptedDays of [[], ['2026-11-11', '2026-11-12', '2026-11-14']])
            for (const extraDays of [0, 5])
              for (const termCount of [1, ...range(30, 110, 3)]) {
                const term = { ...TERM, termUnit, saturdays, acceptedDays, extraDays, termCount };
                const running = { projectId: 'p', projectLabel: 'p', term, daysOff };
                const soon = termEndsSoon({ term, daysOff }, TODAY);
                expect(soon, JSON.stringify(running)).toBe(
                  endingTerms([running], TODAY).length === 1,
                );
                all += 1;
                if (soon) due += 1;
              }
    // Both answers occur often, so the comparison says something.
    expect(due).toBeGreaterThan(all / 5);
    expect(due).toBeLessThan((all * 4) / 5);
  });

  it('names no term without a start day or a length, and one that has yet to start', () => {
    const daysOff: never[] = [];
    expect(termEndsSoon({ term: { ...TERM, startOn: null }, daysOff }, TODAY)).toBe(false);
    expect(termEndsSoon({ term: { ...TERM, termCount: null }, daysOff }, TODAY)).toBe(false);
    const later = { ...TERM, startOn: '2027-03-01', termCount: 1 };
    expect(termEndsSoon({ term: later, daysOff }, TODAY)).toBe(false);
  });

  const same = (contract: WaitingContract): number => {
    const lines = authorityLinesDue(contract, TODAY);
    expect(lines, JSON.stringify(contract)).toBe(authorityLines([contract], TODAY).length);
    return lines;
  };

  it('counts a claim paid late exactly when the Overview does', () => {
    const found = new Set<number>();
    for (const verificationDays of [null, 30])
      for (const received of range(20, 90))
        for (const record of [null, 0, 10, 40])
          for (const invoice of [null, 2, 25])
            for (const suspendedDays of [0, 4]) {
              const receivedOn = addDays(TODAY, -received);
              const recordOn = record === null ? null : addDays(receivedOn, record);
              const invoiceOn =
                recordOn === null || invoice === null ? null : addDays(recordOn, invoice);
              const claim = {
                label: 'Claim',
                receivedOn,
                recordOn,
                invoiceOn,
                suspendedDays,
                paidOn: null,
                slowNoticeOn: null,
              };
              found.add(same({ ...CONTRACT, verificationDays, claims: [claim, claim] }));
            }
    // Two late claims are one line.
    expect([...found].sort()).toEqual([0, 1]);
  });

  it('counts a stop to report and a start not ordered exactly when the Overview does', () => {
    const found = new Set<number>();
    for (const since of range(0, 40))
      found.add(
        same({
          ...CONTRACT,
          term: {
            startLetterOn: null,
            startOn: '2026-09-01',
            largeWorks: null,
            stoppages: [{ from: addDays(TODAY, -since), restartedOn: null }],
          },
        }),
      );
    for (const since of range(110, 165))
      for (const valueCents of [null, 217_200_000, 217_200_001])
        for (const largeWorks of [undefined, null, false, true])
          for (const startLetterOn of [null, '2026-12-01'])
            for (const startOn of [null, '2027-01-04'])
              found.add(
                same({
                  ...CONTRACT,
                  valueCents,
                  concludedOn: addDays(TODAY, -since),
                  term:
                    largeWorks === undefined
                      ? null
                      : { startLetterOn, startOn, largeWorks, stoppages: [] },
                }),
              );
    expect([...found].sort()).toEqual([0, 1]);
  });
});
