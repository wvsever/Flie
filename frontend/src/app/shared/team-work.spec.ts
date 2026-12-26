import {
  openSiteDays,
  siteProof,
  teamWorkCsv,
  teamWorkRows,
  verdict,
  type TeamMember,
  type TeamPerson,
  type TeamSession,
  type TeamWorkDay,
  type TeamWorkMonth,
} from './team-work';

// BC51, ADR 0125; synthetic data.
const person = (workerId: string, employer: TeamPerson['employer'] = 'own'): TeamPerson => ({
  workerId,
  workerName: `${workerId} (demo)`,
  employer,
  startsOn: '2026-01-05',
  endsOn: null,
});
const session = (
  workerId: string,
  date: string,
  from: string,
  to: string,
  worksiteId: string | null = 'north',
  minutes?: number,
): TeamSession => {
  const startedAt = `${date}T${from}:00.000Z`;
  const endedAt = `${to.length > 5 ? to : `${date}T${to}`}:00.000Z`;
  return {
    workerId,
    date,
    worksiteId,
    startedAt,
    endedAt,
    minutes: minutes ?? (Date.parse(endedAt) - Date.parse(startedAt)) / 60_000,
  };
};
const member = (workerId: string, minutes: number, learner = false): TeamMember => ({
  workerId,
  minutes,
  learner,
});
const team = (
  date: string,
  members: TeamMember[],
  overrides: Partial<TeamWorkDay> = {},
): TeamWorkDay => ({
  id: `${date}-${members.map((m) => m.workerId).join()}`,
  worksiteId: 'north',
  date,
  outcome: 'team',
  task: 'Formwork (demo)',
  partner: null,
  members,
  confirmedAt: '2027-02-02T08:00:00.000Z',
  confirmedByName: 'Alex Admin (demo)',
  ...overrides,
});
const month = (overrides: Partial<TeamWorkMonth>): TeamWorkMonth => ({
  month: '2027-01',
  enabled: true,
  timeZone: 'Europe/Brussels',
  sessions: [],
  people: [person('An'), person('Bo'), person('Cem'), person('Sub', 'other')],
  days: [],
  sites: [
    { worksiteId: 'north', label: 'North (demo)', declarations: [], notRequired: [] },
    {
      worksiteId: 'south',
      label: 'South (demo)',
      declarations: [{ reference: '1Y1SYNTHETXC0', startsOn: '2026-01-05', endsOn: null }],
      notRequired: [],
    },
  ],
  waiting: [],
  ...overrides,
});

describe('site days that need an answer', () => {
  it('suggests the time together, across a partial overlap and without breaks', () => {
    const [day] = openSiteDays(
      month({
        sessions: [
          session('An', '2027-01-04', '07:00', '15:00', 'north', 450),
          session('Bo', '2027-01-04', '11:00', '16:00'),
        ],
      }),
    );
    expect(day).toMatchObject({
      together: true,
      candidates: [
        { workerId: 'An', open: 450, together: 240 },
        { workerId: 'Bo', open: 300, together: 240 },
      ],
    });
  });

  it('counts a minute with two colleagues once', () => {
    const [day] = openSiteDays(
      month({
        sessions: [
          session('An', '2027-01-04', '07:00', '15:00'),
          session('Bo', '2027-01-04', '07:00', '11:00'),
          session('Cem', '2027-01-04', '09:00', '13:00'),
        ],
      }),
    );
    expect(day?.candidates[0]).toMatchObject({ workerId: 'An', together: 360 });
  });

  it('keeps two sites of one day apart, and someone alone as alone', () => {
    const days = openSiteDays(
      month({
        sessions: [
          session('An', '2027-01-04', '07:00', '11:00'),
          session('An', '2027-01-04', '12:00', '16:00', 'south'),
          session('Bo', '2027-01-04', '12:00', '16:00', 'south'),
          session('Sub', '2027-01-05', '07:00', '11:00'),
        ],
      }),
    );
    expect(days.map((d) => [d.worksiteId, d.together])).toEqual([
      ['north', false],
      ['south', true],
    ]);
  });

  it('closes a day by any answer, and keeps the rest of a partial team open', () => {
    const sessions = [
      session('An', '2027-01-04', '07:00', '15:00'),
      session('Bo', '2027-01-04', '07:00', '15:00'),
    ];
    const answered = (day: TeamWorkDay) => openSiteDays(month({ sessions, days: [day] }));
    const both = (minutes: number) => [member('An', minutes), member('Bo', minutes)];
    expect(answered(team('2027-01-04', both(480)))).toEqual([]);
    expect(answered(team('2027-01-04', both(60), { outcome: 'separate' }))).toEqual([]);
    expect(answered(team('2027-01-04', both(300)))[0]?.candidates).toEqual([
      { workerId: 'An', open: 180, together: 180 },
      { workerId: 'Bo', open: 180, together: 180 },
    ]);
  });
});

describe('what a confirmed team is worth', () => {
  const sessions = ['An', 'Bo', 'Sub'].map((id) => session(id, '2027-01-04', '07:00', '15:00'));
  const of = (members: TeamMember[], overrides: Partial<TeamWorkDay> = {}) => {
    const day = team('2027-01-04', members, overrides);
    return verdict(month({ sessions, days: [day] }), day);
  };

  it('needs two people who are no student or learner', () => {
    expect(of([member('An', 480), member('Bo', 480)])).toBe('counts');
    expect(of([member('An', 480), member('Bo', 480, true)])).toBe('too-small');
    expect(of([member('An', 480)], { partner: 'manager' })).toBe('counts');
    expect(of([member('An', 480, true)], { partner: 'manager' })).toBe('too-small');
  });

  it('leaves another company’s worker as the only partner unclear', () => {
    expect(of([member('An', 480)], { partner: 'subcontractor' })).toBe('unclear');
    expect(of([member('An', 480), member('Sub', 480)])).toBe('unclear');
    expect(of([member('An', 480), member('Bo', 480), member('Sub', 480)])).toBe('counts');
  });

  it('stops counting when the approved time no longer holds the minutes', () => {
    expect(of([member('An', 481), member('Bo', 480)])).toBe('changed');
    // The week was reopened: no approved session is left.
    const day = team('2027-01-04', [member('An', 480), member('Bo', 480)]);
    expect(verdict(month({ days: [day] }), day)).toBe('changed');
  });
});

describe('the month’s list', () => {
  /** An and Bo: 80 of 160 hours together. Cem: 40 of 160. */
  const dates = Array.from({ length: 20 }, (_, i) => `2027-01-${String(i + 1).padStart(2, '0')}`);
  const sessions = dates.flatMap((date, index) => [
    ...(index < 10
      ? [session('An', date, '07:00', '15:00'), session('Bo', date, '07:00', '15:00')]
      : [
          session('An', date, '07:00', '15:00', null),
          session('Bo', date, '07:00', '15:00', 'south'),
        ]),
    session('Cem', date, '07:00', '15:00', index < 5 ? 'north' : null),
  ]);

  it('counts nothing until it is confirmed', () => {
    const rows = teamWorkRows(month({ sessions }));
    expect(rows.map((r) => [r.name, r.team, r.unconfirmed, r.third])).toEqual([
      ['An (demo)', 0, 4800, false],
      ['Bo (demo)', 0, 4800, false],
      ['Cem (demo)', 0, 2400, false],
    ]);
  });

  it('works out the share from confirmed hours only', () => {
    const days = dates
      .slice(0, 10)
      .map((date, index) =>
        team(date, [
          member('An', 480),
          member('Bo', 480),
          ...(index < 5 ? [member('Cem', 480)] : []),
        ]),
      );
    const rows = teamWorkRows(month({ sessions, days }));
    expect(rows.map((r) => [r.team, r.total, r.third, r.siteIds])).toEqual([
      [4800, 9600, true, ['north']],
      [4800, 9600, true, ['north']],
      [2400, 9600, false, ['north']],
    ]);
  });

  it('lets exactly one third pass, and one minute less not', () => {
    const three = [
      session('An', '2027-01-04', '07:00', '15:00'),
      session('Bo', '2027-01-04', '07:00', '15:00'),
      session('An', '2027-01-05', '07:00', '15:00', null),
      session('An', '2027-01-06', '07:00', '15:00', null),
    ];
    const share = (minutes: number) =>
      teamWorkRows(
        month({
          sessions: three,
          days: [team('2027-01-04', [member('An', minutes), member('Bo', 480)])],
        }),
      )[0]?.third;
    expect(share(480)).toBe(true);
    expect(share(479)).toBe(false);
  });

  it('writes a draft with empty pay columns and the proof per site', () => {
    const csv = teamWorkCsv(
      month({
        people: [{ ...person('An'), workerName: '=An' }, person('Bo')],
        sessions: [
          session('An', '2027-01-04', '07:00', '15:00'),
          session('Bo', '2027-01-04', '07:00', '15:00'),
          session('Bo', '2027-01-05', '07:00', '15:00', 'south'),
        ],
        days: [
          team('2027-01-04', [member('An', 480), member('Bo', 480)]),
          team('2027-01-05', [member('Bo', 480)], { worksiteId: 'south', partner: 'manager' }),
        ],
        waiting: [{ workerId: 'An', minutes: 90 }],
      }),
    );
    const [header, an, bo] = csv.split('\r\n');
    // Annex IIIter, V/3 asks for two figures of paid suspended hours.
    expect(header).toContain(
      '"suspended_paid_hours_on_site_planned","suspended_paid_hours_total","taxable_pay"',
    );
    expect(header?.split(',')).toHaveLength(16);
    expect(an).toBe(
      `"draft, not proof","2027-01","An","'=An","8.00","8.00","North (demo) (no proof recorded)","","","","","","0.00","0.00","1.50","yes"`,
    );
    expect(bo).toContain('South (demo) (declaration 1Y1SYNTHETXC0)');
  });

  it('reads the proof of a site', () => {
    const site = { worksiteId: 's', label: 'S', declarations: [], notRequired: ['Under 30,000'] };
    expect(siteProof(site)).toBe('not-required');
    expect(siteProof(undefined)).toBe('none');
  });
});
