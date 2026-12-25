import { provideHttpClient } from '@angular/common/http';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { openSiteDays, teamWorkRows, type TeamWorkMonth } from '../shared/team-work';
import { TeamWorkStatement } from './team-work-statement';
import { agencyStatements } from './team-work-statement-rules';

// BC51, ADR 0125 amendment; synthetic people and companies.
const [AN, BO, PAT, KIM] = ['an', 'bo', 'pat', 'kim'] as const;
const own = { employer: 'own' as const, agency: null, startsOn: '2026-01-05', endsOn: null };
const agency = {
  ...own,
  employer: 'agency' as const,
  agency: { id: 'agency-1', name: 'Example Interim' },
};
const session = (workerId: string, date: string, minutes = 480) => ({
  workerId,
  date,
  worksiteId: 'north',
  startedAt: `${date}T07:00:00.000Z`,
  endedAt: new Date(Date.parse(`${date}T07:00:00.000Z`) + minutes * 60_000).toISOString(),
  minutes,
});
const team = (id: string, date: string, members: readonly string[], minutes = 240) => ({
  id,
  worksiteId: 'north',
  date,
  outcome: 'team' as const,
  task: 'Formwork (demo)',
  partner: null,
  members: members.map((workerId) => ({ workerId, minutes, learner: false })),
  confirmedAt: '2027-02-01T08:00:00.000Z',
  confirmedByName: 'Alex Admin (demo)',
});
const month = (overrides: Partial<TeamWorkMonth> = {}): TeamWorkMonth => ({
  month: '2027-01',
  enabled: true,
  timeZone: 'Europe/Brussels',
  sessions: [
    ...[AN, BO, PAT].map((id) => session(id, '2027-01-04')),
    ...[AN, PAT].map((id) => session(id, '2027-01-05')),
    ...[PAT, KIM].map((id) => session(id, '2027-01-06')),
  ],
  people: [
    { workerId: 'an', workerName: 'An Example', ...own },
    { workerId: 'bo', workerName: 'Bo Example', ...own },
    { workerId: 'pat', workerName: 'Pat Example', ...agency },
    { workerId: 'kim', workerName: 'Kim Example', ...agency },
  ],
  days: [
    team('t1', '2027-01-04', ['an', 'bo', 'pat']),
    team('t2', '2027-01-05', ['an', 'pat']),
    { ...team('t3', '2027-01-06', ['pat', 'kim']), outcome: 'separate' as const, task: null },
  ],
  sites: [{ worksiteId: 'north', label: 'North (demo)', declarations: [], notRequired: [] }],
  waiting: [{ workerId: 'kim', minutes: 60 }],
  ...overrides,
});

describe('the statement for a temporary agency', () => {
  it('takes only this agency’s workers in confirmed teams, with all their hours here', () => {
    const [statement, ...others] = agencyStatements(month());
    expect(others).toEqual([]);
    expect(statement).toMatchObject({
      agency: 'Example Interim',
      lines: [
        { workerId: 'pat', date: '2027-01-04', minutes: 240, verdict: 'counts' },
        { workerId: 'pat', date: '2027-01-05', minutes: 240, verdict: 'unclear' },
      ],
      workers: [
        { workerId: 'pat', recorded: 1_440, waiting: 0 },
        { workerId: 'kim', recorded: 480, waiting: 60 },
      ],
    });
  });

  it('leaves out the days after a worker moved from the agency to the company', () => {
    const people = month().people.flatMap((person) =>
      person.workerId === 'pat'
        ? [
            { ...person, endsOn: '2027-01-04' },
            { workerId: 'pat', workerName: 'Pat Example', ...own, startsOn: '2027-01-05' },
          ]
        : [person],
    );
    const [statement] = agencyStatements(month({ people }));
    expect(statement?.lines.map((line) => line.date)).toEqual(['2027-01-04']);
    expect(statement?.workers[0]?.recorded).toBe(480);
  });

  it('asks about agency workers together, not about one alone, and keeps them off the own list', () => {
    const open = openSiteDays(month({ days: [] }));
    expect(open.map((day) => [day.date, day.together])).toEqual([
      ['2027-01-04', true],
      ['2027-01-05', true],
      ['2027-01-06', true],
    ]);
    const alone = month({ days: [], sessions: [session('pat', '2027-01-06')] });
    expect(openSiteDays(alone)).toEqual([]);
    expect(teamWorkRows(month()).map((row) => row.name)).toEqual(['An Example', 'Bo Example']);
  });

  describe('on screen', () => {
    let fixture: ComponentFixture<TeamWorkStatement>;
    let root: HTMLElement;
    async function render(data: TeamWorkMonth): Promise<void> {
      TestBed.configureTestingModule({ providers: [provideHttpClient()] });
      await TestBed.inject(I18n).loadPages();
      fixture = TestBed.createComponent(TeamWorkStatement);
      fixture.componentRef.setInput('data', data);
      fixture.componentRef.setInput('statement', agencyStatements(data)[0]);
      fixture.detectChanges();
      root = fixture.nativeElement as HTMLElement;
    }
    const paper = (): string =>
      root.querySelector('.paper-doc')?.textContent.replace(/\s+/g, ' ') ?? '';

    it('prints what counts, and an unclear day only after somebody ticks it', async () => {
      await render(month());
      expect(paper()).toContain('to Example Interim, for January 2027');
      expect(paper()).toContain('Pat Example: 4.00 hours in a team on site, of 24.00 hours');
      expect(paper()).toContain('is able to provide the proof');
      expect(paper()).not.toContain('Kim Example');
      expect(root.querySelector('[data-no-proof]')?.textContent).toContain('North (demo)');
      const box = root.querySelector<HTMLInputElement>('[data-line="unclear"] input');
      expect(box?.checked).toBe(false);
      box?.click();
      fixture.detectChanges();
      expect(paper()).toContain('Pat Example: 8.00 hours in a team on site');
    });

    it('never prints hours whose approved time changed, and prints nothing when nothing is left', async () => {
      await render(month({ sessions: [session('pat', '2027-01-04', 60)] }));
      const boxes = [...root.querySelectorAll<HTMLInputElement>('[data-line="changed"] input')];
      expect(boxes.map((box) => box.disabled)).toEqual([true, true]);
      expect(root.querySelector('.paper-doc')).toBeNull();
    });
  });
});
