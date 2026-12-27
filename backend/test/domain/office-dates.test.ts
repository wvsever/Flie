import { describe, expect, it } from 'vitest';
import { moreToilets } from '../../../frontend/src/app/pages/facility-rules';
import {
  tenderReminders,
  type Tender as BrowserTender,
} from '../../../frontend/src/app/pages/tender-rules';
import {
  letterReminder,
  type DueLetter,
} from '../../../frontend/src/app/pages/vehicle-letter-rules';
import { lastDayAfter as browserLastDay } from '../../../frontend/src/app/shared/last-day';
import {
  starterDates,
  WAGE_CATEGORIES,
  type DatedWageCategory,
} from '../../../frontend/src/app/shared/wage-categories';
import { lastDayAfter } from '../../src/domain/last-day';
import {
  letterWaits,
  moreToiletsNeeded,
  starterDatesDue,
  tenderDatesDue,
} from '../../src/domain/office-dates';
import { TENDER_PROCEDURES } from '../../src/domain/tenders';
import { addDays } from '../../src/domain/timesheets';
import { HOLDERS, SENDERS } from '../../src/domain/vehicle-letters';

// The weekly e-mail counts on the server what the Overview lists from the browser's rules (BC58,
// BC60, ADR 0171): these compare the two, so a rule changed on one side only fails here.
const TODAY = '2026-12-14';
const EMPTY: BrowserTender = {
  quotationId: 'q',
  authority: 'Synthetic town',
  reference: null,
  procedure: 'open',
  specialSectors: 'no',
  closesOn: null,
  estimateCents: null,
  bindingDays: 90,
  priceCheck: 'unknown',
  priceQuestionOn: null,
  priceAnswerDays: 12,
  priceAnsweredOn: null,
  refusedOn: null,
  awardCents: null,
  reasonsAskedOn: null,
  reasonsSentOn: null,
  version: 1,
};

describe('dates the weekly office e-mail counts', () => {
  it('ends a period on the same working day as the browser, for ten years', () => {
    for (let day = '2025-01-01'; day < '2035-01-01'; day = addDays(day, 1))
      expect(lastDayAfter(day, 0), day).toBe(browserLastDay(day, 0));
  });

  it('counts a tender’s dates as the Overview lists them', () => {
    const counted = new Set<string>();
    const compare = (change: Partial<BrowserTender>): void => {
      const tender = { ...EMPTY, ...change };
      const listed = tenderReminders(tender, TODAY);
      for (const { id } of listed) counted.add(id);
      expect(tenderDatesDue(tender, TODAY), JSON.stringify(change)).toBe(listed.length);
    };
    const amounts = [
      null,
      2_999_999,
      3_000_000,
      14_000_000,
      14_000_001,
      43_200_000,
      43_200_001,
      49_999_999,
      50_000_000,
      99_999_999,
      100_000_000,
    ];
    const sectors = ['no', 'yes', 'unknown'] as const;
    for (let shift = -60; shift <= 30; shift += 1) {
      const on = addDays(TODAY, shift);
      for (const procedure of TENDER_PROCEDURES) {
        compare({ procedure, closesOn: on });
        for (const estimateCents of amounts)
          for (const priceCheck of ['yes', 'no', 'unknown'] as const)
            for (const specialSectors of sectors)
              compare({
                procedure,
                specialSectors,
                estimateCents,
                priceCheck,
                priceQuestionOn: on,
              });
      }
      compare({ priceQuestionOn: on, priceAnsweredOn: on });
      for (const estimateCents of amounts)
        for (const awardCents of amounts)
          for (const specialSectors of sectors)
            compare({ specialSectors, estimateCents, awardCents, refusedOn: on });
      const refused = { estimateCents: 5_000_000, awardCents: 5_000_000, refusedOn: on };
      compare({ ...refused, reasonsAskedOn: on });
      for (const days of [-3, 0, 5]) compare({ ...refused, reasonsSentOn: addDays(on, days) });
    }
    expect([...counted].sort()).toEqual(['closes', 'errors', 'price', 'reasons', 'suspension']);
  });

  it('asks for the reasons only in the years whose amount was read', () => {
    for (const refusedOn of ['2025-12-31', '2026-01-01', '2027-12-31', '2028-01-01']) {
      const tender = { ...EMPTY, estimateCents: 5_000_000, awardCents: 5_000_000, refusedOn };
      const today = addDays(refusedOn, 25);
      expect(tenderDatesDue(tender, today), refusedOn).toBe(tenderReminders(tender, today).length);
    }
  });

  it('counts a letter about a fine as the Overview lists it', () => {
    let waiting = 0;
    for (const sender of SENDERS)
      for (const holder of HOLDERS)
        for (const outcome of ['open', 'contested'] as const)
          for (const sentOn of [
            null,
            ...Array.from({ length: 90 }, (_, i) => addDays(TODAY, -i)),
          ]) {
            const letter: DueLetter = {
              id: 'l',
              vehicleId: 'v',
              factsOn: '2026-01-01',
              sender,
              holder,
              sentOn,
              receivedOn: sentOn,
              notifiedOn: sentOn,
              outcome,
            };
            const waits = letterWaits({ ...letter, closedOn: null }, TODAY);
            expect(waits, JSON.stringify(letter)).toBe(letterReminder(letter, TODAY) !== null);
            if (outcome === 'contested' && waits) waiting += 1;
          }
    expect(waiting).toBeGreaterThan(0);
    const closed = { sender: 'brussels-zone', sentOn: TODAY, outcome: 'contested' } as const;
    expect(letterWaits({ ...closed, closedOn: TODAY }, TODAY)).toBe(false);
  });

  it('counts a starter’s category dates as the Overview lists them (BC35)', () => {
    const counted = new Set<number>();
    const compare = (values: readonly DatedWageCategory[]): void => {
      const listed = starterDates(values, TODAY).filter(
        (day) => day >= addDays(TODAY, -90) && day <= addDays(TODAY, 30),
      );
      counted.add(listed.length);
      expect(starterDatesDue(values, TODAY), JSON.stringify(values)).toBe(listed.length);
    };
    const value = (category: DatedWageCategory['category'], startsOn: string) => ({
      category,
      crewLeader: false,
      startsOn,
    });
    compare([]);
    // Every day of the past 28 months, so month ends and leap days are in it.
    for (let back = -5; back < 860; back += 1) {
      const first = addDays(TODAY, -back);
      for (const category of [...WAGE_CATEGORIES, null]) compare([value(category, first)]);
      for (const from of ['I', 'I-A'] as const)
        for (const next of [...WAGE_CATEGORIES, null])
          for (const later of [40, 400])
            compare([value(next, addDays(first, later)), value(from, first)]);
    }
    expect([...counted].sort()).toEqual([0, 1]);
  });

  it('counts a site that needs more toilets as the Overview names it (BC80)', () => {
    const counted = new Set<boolean>();
    const compare = (workers: readonly number[], others: number): void => {
      const planned = workers.map((count, at) => ({ date: addDays(TODAY, at), workers: count }));
      const named = moreToilets(planned, others) !== null;
      counted.add(named);
      expect(moreToiletsNeeded(planned, others), `${workers.join()}+${String(others)}`).toBe(named);
    };
    compare([], 4);
    for (const others of [0, 6, 14])
      for (let first = 1; first < 34; first += 1)
        for (let next = 1; next < 34; next += 1) {
          compare([first, next], others);
          compare([first, 1, next, 2], others);
        }
    expect(counted.size).toBe(2);
  });
});
