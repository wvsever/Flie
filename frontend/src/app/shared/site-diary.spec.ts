import type { Assignment, WorkOrder } from '../api/models';
import {
  byEmployer,
  crewLines,
  formatWorked,
  localDateOf,
  summarize,
  type DiarySession,
  type SiteDiaryDay,
} from './site-diary';
import type { Snag } from './snags';

const HOUR = 3_600_000;
const TZ = 'Europe/Brussels';

const session = (
  workerId: string,
  employerName: string | null,
  startedAt: string,
  endedAt: string | null,
  workedMs: number,
): DiarySession => ({
  workerId,
  workerName: `Name ${workerId}`,
  employerName,
  startedAt,
  endedAt,
  workedMs,
  breakMs: 0,
});

const DAY: SiteDiaryDay = {
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  date: '2026-06-01',
  entry: null,
  sessions: [
    session('w2', 'Roofing Ltd', '2026-06-01T07:00:00.000Z', '2026-06-01T11:00:00.000Z', 4 * HOUR),
    session('w1', 'Flie Demo', '2026-06-01T06:00:00.000Z', '2026-06-01T10:00:00.000Z', 4 * HOUR),
    session('w1', 'Flie Demo', '2026-06-01T11:00:00.000Z', null, 2 * HOUR),
  ],
  canWrite: true,
};

const assignment = (workerId: string, startsOn: string, endsOn: string | null): Assignment => ({
  id: `a-${workerId}`,
  workerId,
  worksiteId: 's1',
  siteRole: 'crew',
  startsOn,
  endsOn,
  version: 1,
  workerName: `Name ${workerId}`,
});

const order = (id: string, plannedOn: string): WorkOrder => ({
  id,
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  title: `Order ${id}`,
  description: '',
  plannedOn,
  assigneeWorkerId: null,
  assigneeName: null,
  state: 'in-progress',
  completionNote: null,
  version: 1,
  createdAt: '2026-05-01T08:00:00.000Z',
  updatedAt: '2026-05-01T08:00:00.000Z',
});

describe('site diary summary (BC7)', () => {
  it('adds up each person and keeps an open session visible', () => {
    const lines = crewLines(DAY.sessions);
    expect(lines.map((line) => [line.workerId, line.workedMs, line.open, line.lastEnd])).toEqual([
      ['w1', 6 * HOUR, true, null],
      ['w2', 4 * HOUR, false, '2026-06-01T11:00:00.000Z'],
    ]);
    expect(byEmployer(lines)).toEqual([
      { employerName: 'Flie Demo', people: 1, workedMs: 6 * HOUR },
      { employerName: 'Roofing Ltd', people: 1, workedMs: 4 * HOUR },
    ]);
  });

  it('lists who was assigned without time, the day’s orders, photos and snags', () => {
    const snag = (recordedAt: string): Snag => ({ recordedAt }) as Snag;
    const summary = summarize({
      day: DAY,
      assignments: [
        assignment('w1', '2026-01-05', null),
        assignment('w3', '2026-01-05', null),
        assignment('w4', '2026-01-05', '2026-05-31'), // ended the day before
      ],
      workOrders: [order('o1', '2026-06-01'), order('o2', '2026-06-02')],
      photos: new Map([
        // 23:30 UTC on 31 May is 1 June in Brussels; the other is the day after.
        [
          'o1',
          ['2026-05-31T23:30:00.000Z', '2026-06-01T09:00:00.000Z', '2026-06-02T09:00:00.000Z'],
        ],
      ]),
      snags: [snag('2026-06-01T08:00:00.000Z'), snag('2026-05-30T08:00:00.000Z')],
      timeZone: TZ,
    });
    expect(summary.totalMs).toBe(10 * HOUR);
    expect(summary.assignedWithoutTime).toEqual(['Name w3']);
    expect(summary.workOrders).toEqual([{ title: 'Order o1', state: 'in-progress' }]);
    expect(summary.photos).toBe(2);
    expect(summary.snagsRecorded).toBe(1);
  });

  it('says what could not be read instead of counting zero', () => {
    const summary = summarize({
      day: { ...DAY, sessions: [] },
      assignments: [],
      workOrders: null,
      photos: new Map(),
      snags: null,
      timeZone: TZ,
    });
    expect(summary.crew).toEqual([]);
    expect(summary.workOrders).toBeNull();
    expect(summary.photos).toBeNull();
    expect(summary.snagsRecorded).toBeNull();
  });

  it('formats hours and local days', () => {
    expect(formatWorked(7.5 * HOUR)).toBe('7:30');
    expect(formatWorked(0)).toBe('0:00');
    expect(localDateOf('2026-05-31T22:30:00.000Z', TZ)).toBe('2026-06-01');
  });
});
