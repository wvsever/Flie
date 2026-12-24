import { readIcal } from './ical';

// BC12, ADR 0033 amendment of 23 December 2026. Invented events.
const ZONE = 'Europe/Brussels';
const file = (...events: string[][]): string =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'X-WR-CALNAME:Synthetic calendar',
    ...events.flatMap((lines) => ['BEGIN:VEVENT', ...lines, 'END:VEVENT']),
    'END:VCALENDAR',
    '',
  ].join('\r\n');
const only = (...lines: string[]) => readIcal(file(lines), ZONE);

describe('readIcal', () => {
  it('reads all-day events by date, the end of the file being exclusive', () => {
    const reading = readIcal(
      file(
        ['DTSTART;VALUE=DATE:20310714', 'DTEND;VALUE=DATE:20310802', 'SUMMARY:Summer closure'],
        ['DTSTART;VALUE=DATE:20310502', 'SUMMARY:Rest day'],
      ),
      ZONE,
    );
    expect(reading.calendar).toBe(true);
    expect(reading.calendarName).toBe('Synthetic calendar');
    expect(reading.events).toEqual([
      { name: 'Rest day', startsOn: '2031-05-02', endsOn: '2031-05-02' },
      { name: 'Summer closure', startsOn: '2031-07-14', endsOn: '2031-08-01' },
    ]);
    expect(reading.skipped).toEqual([]);
  });

  it('joins folded lines and reads escaped characters', () => {
    const { events } = only(
      'DTSTART;VALUE=DATE:20310502',
      'SUMMARY:Rest day\\, agreed',
      '  with the\\ncrew\\; all sites',
    );
    expect(events[0]?.name).toBe('Rest day, agreed with the crew; all sites');
  });

  it('reads a moment in UTC on the company clock, in winter and in summer', () => {
    expect(
      only('DTSTART:20301231T230000Z', 'DTEND:20310101T230000Z', 'SUMMARY:Winter').events,
    ).toEqual([{ name: 'Winter', startsOn: '2031-01-01', endsOn: '2031-01-01' }]);
    expect(
      only('DTSTART:20310630T220000Z', 'DTEND:20310702T220000Z', 'SUMMARY:Summer').events,
    ).toEqual([{ name: 'Summer', startsOn: '2031-07-01', endsOn: '2031-07-02' }]);
  });

  it('keeps the last day of an event that ends during it', () => {
    expect(
      only(
        'DTSTART;TZID="Europe/Brussels":20310502T080000',
        'DTEND;TZID="Europe/Brussels":20310503T120000',
        'SUMMARY:Two days',
      ).events[0]?.endsOn,
    ).toBe('2031-05-03');
  });

  it('reads a length in days or weeks instead of an end', () => {
    const end = (duration: string) =>
      only('DTSTART;VALUE=DATE:20310502', `DURATION:${duration}`, 'SUMMARY:Closed').events[0]
        ?.endsOn;
    expect(end('P1D')).toBe('2031-05-02');
    expect(end('P2W')).toBe('2031-05-15');
    expect(end('PT8H')).toBeUndefined();
  });

  it('names what it cannot read and leaves out a cancelled event and the lines of an alarm', () => {
    const reading = readIcal(
      file(
        ['DTSTART;VALUE=DATE:20310101', 'RRULE:FREQ=YEARLY', 'SUMMARY:Every year'],
        ['DTSTART;VALUE=DATE:20310230', 'SUMMARY:No such day'],
        ['DTSTART;VALUE=DATE:20310601', 'DTEND;VALUE=DATE:20310801', 'SUMMARY:Too long'],
        ['DTSTART;VALUE=DATE:20310601', 'DTEND;VALUE=DATE:20310501', 'SUMMARY:Backwards'],
        ['DTSTART;VALUE=DATE:20310601'],
        ['DTSTART;VALUE=DATE:20310601', 'STATUS:CANCELLED', 'SUMMARY:Cancelled'],
        [
          'DTSTART;VALUE=DATE:20310603',
          'BEGIN:VALARM',
          'SUMMARY:Alarm',
          'END:VALARM',
          'SUMMARY:With an alarm',
        ],
      ),
      ZONE,
    );
    expect(reading.events.map((event) => event.name)).toEqual(['With an alarm']);
    expect(reading.skipped).toEqual([
      { name: 'Every year', problem: 'recurring' },
      { name: 'No such day', problem: 'date' },
      { name: 'Too long', problem: 'too-long' },
      { name: 'Backwards', problem: 'end-before-start' },
      { name: '', problem: 'name' },
    ]);
  });

  it('says when a file is not a calendar', () => {
    expect(readIcal('start;end;kind;name\n2031-05-02;;rest-day;Rest day', ZONE).calendar).toBe(
      false,
    );
  });
});
