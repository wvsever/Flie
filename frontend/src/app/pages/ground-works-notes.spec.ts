import {
  answersEndOn,
  confirmStartBy,
  isKlipWorkingDay,
  KLIP_EARLIEST_WORKING_DAYS,
  requestedTooEarly,
  walloonNotice,
  workingDaysAhead,
} from './ground-works-notes';
import { shiftDays } from '../shared/today';

// BC27, ADR 0069: the office's notes on the ground-works page. Synthetic dates only.
describe('walloonNotice', () => {
  it('applies to a site recorded as in Wallonia only', () => {
    expect(walloonNotice('wallonia')).toBe(true);
    for (const region of ['flanders', 'brussels', null, undefined] as const)
      expect(walloonNotice(region)).toBe(false);
  });
});

describe('isKlipWorkingDay', () => {
  it('leaves out weekends, the statutory public holidays and the company calendar', () => {
    expect(isKlipWorkingDay('2027-03-01', new Set())).toBe(true); // Monday
    expect(isKlipWorkingDay('2027-03-06', new Set())).toBe(false); // Saturday
    expect(isKlipWorkingDay('2027-03-07', new Set())).toBe(false); // Sunday
    expect(isKlipWorkingDay('2027-03-29', new Set())).toBe(false); // Easter Monday 2027
    expect(isKlipWorkingDay('2027-07-21', new Set())).toBe(false); // National day
    expect(isKlipWorkingDay('2027-07-12', new Set(['2027-07-12']))).toBe(false);
  });
});

/** The day `count` working days after `from`, with no extra holidays. */
function workingDaysAfter(from: string, count: number): string {
  let day = from;
  for (let n = 0; n < count;) {
    day = shiftDays(day, 1);
    if (isKlipWorkingDay(day, new Set())) n++;
  }
  return day;
}

describe('workingDaysAhead', () => {
  it('counts the working days after the request up to the planned day', () => {
    expect(workingDaysAhead('2027-03-01', '2027-03-02')).toBe(1); // Monday for Tuesday
    expect(workingDaysAhead('2027-03-05', '2027-03-08')).toBe(1); // Friday for Monday
    expect(workingDaysAhead('2027-03-02', '2027-03-02')).toBe(0);
    expect(workingDaysAhead('2027-03-03', '2027-03-02')).toBe(0);
    expect(workingDaysAhead('2027-03-01', workingDaysAfter('2027-03-01', 30))).toBe(30);
  });

  it('stops just past forty', () => {
    expect(workingDaysAhead('2027-01-04', '2027-12-31')).toBe(KLIP_EARLIEST_WORKING_DAYS + 1);
  });
});

describe('requestedTooEarly', () => {
  const planned = '2027-06-15';
  const before = (count: number): string => {
    let day = planned;
    for (let n = 0; n < count;) {
      day = shiftDays(day, -1);
      if (isKlipWorkingDay(day, new Set())) n++;
    }
    return day;
  };

  it('shows the note 45 working days ahead, not 30 or exactly 40', () => {
    expect(requestedTooEarly('flanders', before(45), planned)).toBe(true);
    expect(requestedTooEarly('flanders', before(40), planned)).toBe(false);
    expect(requestedTooEarly('flanders', before(30), planned)).toBe(false);
  });

  it("counts the company's own holidays as no working day", () => {
    const day = before(41);
    expect(requestedTooEarly('flanders', day, planned)).toBe(true);
    expect(requestedTooEarly('flanders', day, planned, new Set([shiftDays(planned, -1)]))).toBe(
      false,
    );
  });

  it('needs both days and a Flemish site', () => {
    expect(requestedTooEarly('flanders', null, planned)).toBe(false);
    expect(requestedTooEarly('flanders', '', planned)).toBe(false);
    expect(requestedTooEarly('flanders', before(45), null)).toBe(false);
    for (const region of ['wallonia', 'brussels', null, undefined] as const)
      expect(requestedTooEarly(region, before(45), planned)).toBe(false);
  });
});

// ADR 0090: royal decree of 21 September 1988, art. 4.
describe('the dates near a transport pipeline', () => {
  it('ends the operators’ answer period fifteen working days after the notice', () => {
    expect(answersEndOn('2027-03-01')).toBe('2027-03-22'); // three weeks, Monday to Monday
    expect(answersEndOn('2027-03-22')).toBe('2027-04-13'); // Easter Monday, 29 March, left out
  });

  it('asks for the confirmation at least three working days before the planned day', () => {
    expect(confirmStartBy('2026-12-10')).toBe('2026-12-07'); // Thursday: Monday
    expect(confirmStartBy('2026-12-14')).toBe('2026-12-09'); // Monday: Wednesday
    expect(confirmStartBy('2027-01-04')).toBe('2026-12-29'); // New Year's Day left out
  });
});
