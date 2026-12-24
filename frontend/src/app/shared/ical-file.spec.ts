import { readIcal } from './ical';
import { oneDayCalendar } from './ical-file';

describe('oneDayCalendar', () => {
  it('writes one whole day that Flie’s own reader reads back', () => {
    const file = oneDayCalendar({
      id: 'e1',
      date: '2027-03-05',
      summary: 'Send the certificate, today; é'.repeat(2),
      description: 'Line one\nline two',
      now: new Date('2027-03-01T08:30:00.000Z'),
    });
    expect(file).toContain('DTSTAMP:20270301T083000Z\r\n');
    expect(file).toContain('DTEND;VALUE=DATE:20270306\r\n');
    for (const line of file.split('\r\n'))
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    const [event] = readIcal(file, 'Europe/Brussels').events;
    expect(event).toEqual({
      name: 'Send the certificate, today; é'.repeat(2),
      startsOn: '2027-03-05',
      endsOn: '2027-03-05',
    });
  });
});
