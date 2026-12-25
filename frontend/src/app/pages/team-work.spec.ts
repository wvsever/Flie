import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { TeamWorkMonth } from '../shared/team-work';
import { settle } from '../testing/settle';
import { TeamWork } from './team-work';

// BC51, ADR 0125; synthetic data.
const AN = '11111111-1111-4111-8111-111111111111';
const BO = '22222222-2222-4222-8222-222222222222';
const NORTH = '33333333-3333-4333-8333-333333333333';
const person = (workerId: string, workerName: string) => ({
  workerId,
  workerName,
  employer: 'own' as const,
  startsOn: '2026-01-05',
  endsOn: null,
});
const session = (workerId: string, from: string, to: string) => ({
  workerId,
  date: '2027-01-04',
  worksiteId: NORTH,
  startedAt: `2027-01-04T${from}:00.000Z`,
  endedAt: `2027-01-04T${to}:00.000Z`,
  minutes: (Date.parse(`2027-01-04T${to}Z`) - Date.parse(`2027-01-04T${from}Z`)) / 60_000,
});
const data = (overrides: Partial<TeamWorkMonth> = {}): TeamWorkMonth => ({
  month: '2027-01',
  enabled: true,
  timeZone: 'Europe/Brussels',
  sessions: [session(AN, '07:00', '15:00'), session(BO, '07:00', '11:00')],
  people: [person(AN, 'An Example (demo)'), person(BO, 'Bo Example (demo)')],
  days: [],
  sites: [{ worksiteId: NORTH, label: 'North (demo)', declarations: [], notRequired: [] }],
  waiting: [{ workerId: BO, minutes: 120 }],
  ...overrides,
});

describe('TeamWork', () => {
  let fixture: ComponentFixture<TeamWork>;
  let http: HttpTestingController;
  let root: HTMLElement;
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  async function flush(value: TeamWorkMonth): Promise<void> {
    http.expectOne((r) => r.url.startsWith('/api/v1/payroll/team-work?month=')).flush(value);
    await settle(fixture);
  }
  /** The lists the ticks come from (ADR 0180); null for one that cannot be read. */
  async function lists(students: object | null, apprentices: object[] | null): Promise<void> {
    for (const [path, body] of [
      ['/student-contracts', students],
      ['/apprentices', apprentices && { records: apprentices }],
    ] as const) {
      const request = http.expectOne(`/api/v1${path}`);
      if (body === null) request.flush(null, { status: 503, statusText: 'x' });
      else request.flush(body);
    }
    await settle(fixture);
  }
  async function render(
    value: TeamWorkMonth,
    students: object | null = { records: [], engagements: [] },
    apprentices: object[] | null = [],
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(TeamWork);
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
    await flush(value);
    if (value.enabled) await lists(students, apprentices);
  }
  const text = (selector: string): string => root.querySelector(selector)?.textContent.trim() ?? '';
  const button = (label: string): HTMLButtonElement => {
    const found = [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
    if (found === undefined) throw new Error(`no ${label}`);
    return found;
  };

  it('points to Company choices while the choice is off', async () => {
    await render(data({ enabled: false, sessions: [], people: [], sites: [], waiting: [] }));
    expect(root.querySelector('[data-off] a')?.getAttribute('href')).toBe('/settings/choices');
    expect(root.querySelector('#team-month')).toBeNull();
  });

  it('suggests who overlapped, asks for the task and sends one answer', async () => {
    await render(data());
    expect(text('[data-draft]')).toContain('Draft, not proof');
    // Nothing counts before the office confirms it.
    expect(text(`[data-worker="${AN}"]`)).toContain('Team on site: 0.00 hours of 8.00');
    expect(text(`[data-worker="${AN}"] [data-unconfirmed]`)).toContain('4.00 hours');
    expect(text(`[data-worker="${BO}"] [data-waiting]`)).toContain('2.00 hours');
    expect(button('They worked as a team').disabled).toBe(true);
    const task = root.querySelector<HTMLInputElement>('[id^="task-"]');
    if (task === null) throw new Error('no task');
    task.value = ' Formwork (demo) ';
    task.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    button('They worked as a team').click();
    await settle(fixture);
    const post = http.expectOne('/api/v1/payroll/team-work');
    expect(post.request.body).toEqual({
      id: expect.any(String) as unknown,
      worksiteId: NORTH,
      date: '2027-01-04',
      outcome: 'team',
      task: 'Formwork (demo)',
      partner: null,
      members: [
        { workerId: AN, minutes: 240, learner: false },
        { workerId: BO, minutes: 240, learner: false },
      ],
    });
    post.flush({});
    await settle(fixture);
    await flush(
      data({
        days: [
          {
            ...(post.request.body as TeamWorkMonth['days'][number]),
            confirmedAt: '2027-02-02T08:00:00.000Z',
            confirmedByName: 'Alex Admin (demo)',
          },
        ],
      }),
    );
    expect(text('#team-work-notice')).toContain('Team recorded');
    expect(text(`[data-worker="${AN}"]`)).toContain('Team on site: 4.00 hours of 8.00');
    expect(root.querySelector(`[data-worker="${AN}"] [data-third="true"]`)).not.toBeNull();
    expect(text('[data-answer]')).toContain('Answered by Alex Admin (demo)');
    expect(text('[data-proof="none"]')).toContain('No proof recorded');
  });

  it('ticks who the lists name that day, and names one an answer left out', async () => {
    const student = {
      records: [{ engagementId: 'g1' }],
      engagements: [{ id: 'g1', workerId: BO, startsOn: '2027-01-01', endsOn: '2027-01-31' }],
    };
    await render(data(), student);
    const ticks = [...root.querySelectorAll('[data-listed]')];
    expect(ticks).toHaveLength(1);
    fixture.destroy();
    TestBed.resetTestingModule();

    const answer = {
      id: 'd1',
      worksiteId: NORTH,
      date: '2027-01-04',
      outcome: 'team',
      task: 'Formwork (demo)',
      partner: null,
      members: [
        { workerId: AN, minutes: 240, learner: false },
        { workerId: BO, minutes: 240, learner: false },
      ],
      confirmedAt: '2027-02-02T08:00:00.000Z',
      confirmedByName: 'Alex Admin (demo)',
    } as TeamWorkMonth['days'][number];
    await render(data({ days: [answer] }), student);
    expect(text('[data-not-ticked]')).toContain('Bo Example (demo)');
    expect(text('[data-not-ticked]')).not.toContain('An Example (demo)');
  });

  it('says so when a list could not be read, and ticks nobody', async () => {
    await render(data(), null, null);
    expect(text('[data-unread]')).toContain('could not be read');
    expect(root.querySelector('[data-listed]')).toBeNull();
  });

  it('refuses minutes above the approved time before sending', async () => {
    await render(data());
    const minutes = root.querySelector<HTMLInputElement>('input[type="number"]');
    if (minutes === null) throw new Error('no minutes');
    minutes.value = '481';
    minutes.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(button('Separate tasks').disabled).toBe(true);
  });

  it('keeps a day alone apart, for a partner without hours in Flie', async () => {
    await render(data({ sessions: [session(AN, '07:00', '15:00')], waiting: [] }));
    expect(root.querySelector('details summary')?.textContent).toContain('1');
    expect(text('.card p.muted')).toContain('Nothing left to answer');
  });
});
