import { entriesOn, readCalendarFile } from './calendar';

// BC12, ADR 0031: files a company saves from a spreadsheet. Invented dates.
describe('readCalendarFile', () => {
  it('reads semicolon files with day-first dates, and an empty end as one day', () => {
    const reading = readCalendarFile(
      '\uFEFFstart;end;kind;name\r\n02/05/2031;;rest-day;Rest day\r\n14.07.2031;01.08.2031;building-holiday;Summer closure\r\n',
    );
    expect(reading).toEqual({
      header: true,
      entries: [
        { kind: 'rest-day', name: 'Rest day', startsOn: '2031-05-02', endsOn: '2031-05-02' },
        {
          kind: 'building-holiday',
          name: 'Summer closure',
          startsOn: '2031-07-14',
          endsOn: '2031-08-01',
        },
      ],
      problems: [],
    });
  });

  it('reads commas, columns in any order, quoted names and an absent end column', () => {
    const reading = readCalendarFile(
      'Name,Kind,Start\n"Closure, winter ""short""",building-holiday,2031-12-22\n',
    );
    expect(reading.entries).toEqual([
      {
        kind: 'building-holiday',
        name: 'Closure, winter "short"',
        startsOn: '2031-12-22',
        endsOn: '2031-12-22',
      },
    ]);
  });

  it('names each line it cannot use, counting the header as line 1', () => {
    const reading = readCalendarFile(
      [
        'start;end;kind;name',
        '2031-02-30;;rest-day;Impossible date',
        '2031-05-03;2031-05-01;rest-day;Backwards',
        '',
        '2031-07-01;2031-08-11;building-holiday;Forty-two days',
        '2031-07-01;2031-08-12;building-holiday;Forty-three days',
        '2031-05-04;;strike;Unknown kind',
        '2031-05-05;;public-holiday;',
      ].join('\n'),
    );
    expect(reading.entries.map((entry) => entry.name)).toEqual(['Forty-two days']);
    expect(reading.problems).toEqual([
      { line: 2, problem: 'date' },
      { line: 3, problem: 'end-before-start' },
      { line: 6, problem: 'too-long' },
      { line: 7, problem: 'kind' },
      { line: 8, problem: 'name' },
    ]);
  });

  it('says when the first line does not name the columns', () => {
    expect(readCalendarFile('2031-05-02;rest-day;Rest day').header).toBe(false);
  });
});

describe('entriesOn', () => {
  it('finds a holiday inside a closure on the same day', () => {
    const closure = {
      id: 'a',
      kind: 'building-holiday',
      name: 'Closure',
      startsOn: '2031-07-14',
      endsOn: '2031-08-01',
    } as const;
    const holiday = {
      id: 'b',
      kind: 'public-holiday',
      name: 'Holiday',
      startsOn: '2031-07-21',
      endsOn: '2031-07-21',
    } as const;
    expect(entriesOn([closure, holiday], '2031-07-21')).toEqual([closure, holiday]);
    expect(entriesOn([closure, holiday], '2031-08-02')).toEqual([]);
  });
});
