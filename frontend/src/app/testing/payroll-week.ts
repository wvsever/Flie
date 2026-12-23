import type { PayrollMapping, PayrollWeek } from '../shared/payroll';

/**
 * An invented crew week for the payroll reconciliation (E2, ADR 0023). Its expected totals are in
 * payroll-reference.csv beside it. Names, ids and codes are made up; the codes belong to no real
 * payroll provider.
 */
export const REFERENCE_MAPPING: PayrollMapping = {
  version: 3,
  effectiveFrom: '2026-05-25',
  formatName: 'Example payroll CSV',
  codes: {
    worked: 'EX-100',
    holiday: 'EX-200',
    'compensatory-rest': 'EX-300',
    'family-event': 'EX-400',
    training: 'EX-500',
    'unpaid-leave': 'EX-600',
    'other-leave': null,
    'public-holiday': null,
    'rest-day': null,
    'construction-catch-up-rest': null,
    'weather-stop': null,
  },
  createdAt: '2026-05-20T09:00:00.000Z',
};

const minutes = (n: number, seconds = 0): number => n * 60_000 + seconds * 1000;

export const REFERENCE_WEEK: PayrollWeek = {
  week: '2026-06-01',
  timeZone: 'Europe/Brussels',
  mapping: REFERENCE_MAPPING,
  agencyWorkers: 'leave-out',
  workers: [
    {
      // Seconds on the clock: rounding each day alone would give 1701 minutes, not the approved 1700.
      workerId: '00000000-0000-4000-8000-00000000000a',
      workerName: 'Ana Example',
      timesheet: 'approved',
      revision: '12.4.0',
      approvedAt: '2026-06-08T07:30:00.000Z',
      dailyMs: [minutes(480, 30), minutes(479, 45), minutes(480), 0, minutes(260, 10), 0, 0],
      totalMs: minutes(480, 30) + minutes(479, 45) + minutes(480) + minutes(260, 10),
      absences: [
        {
          requestId: '00000000-0000-4000-8000-0000000000a1',
          date: '2026-06-04',
          category: 'holiday',
          startsAt: '00:00',
          endsAt: '24:00',
          minutes: 1440,
        },
      ],
      engagements: [],
    },
    {
      workerId: '00000000-0000-4000-8000-00000000000b',
      workerName: 'Bo Example',
      timesheet: 'approved',
      revision: '20.5.1',
      approvedAt: '2026-06-08T07:31:00.000Z',
      dailyMs: [minutes(456), minutes(456), minutes(456), minutes(456), minutes(456), 0, 0],
      totalMs: minutes(456 * 5),
      absences: [
        {
          requestId: '00000000-0000-4000-8000-0000000000b1',
          date: '2026-06-05',
          category: 'training',
          startsAt: '13:00',
          endsAt: '17:00',
          minutes: 240,
        },
      ],
      engagements: [],
    },
    {
      // No time recorded this week, only approved leave.
      workerId: '00000000-0000-4000-8000-00000000000c',
      workerName: 'Cas Example',
      timesheet: 'no-time',
      revision: null,
      approvedAt: null,
      dailyMs: null,
      totalMs: null,
      absences: [
        {
          requestId: '00000000-0000-4000-8000-0000000000c1',
          date: '2026-06-01',
          category: 'compensatory-rest',
          startsAt: '00:00',
          endsAt: '24:00',
          minutes: 1440,
        },
        {
          requestId: '00000000-0000-4000-8000-0000000000c2',
          date: '2026-06-02',
          category: 'family-event',
          startsAt: '08:00',
          endsAt: '12:00',
          minutes: 240,
        },
      ],
      engagements: [],
    },
    {
      // Time that waits for approval: held back whole, so not in the reference file.
      workerId: '00000000-0000-4000-8000-00000000000d',
      workerName: 'Dee Example',
      timesheet: 'not-approved',
      revision: null,
      approvedAt: null,
      dailyMs: null,
      totalMs: null,
      absences: [
        {
          requestId: '00000000-0000-4000-8000-0000000000d1',
          date: '2026-06-03',
          category: 'holiday',
          startsAt: '00:00',
          endsAt: '24:00',
          minutes: 1440,
        },
      ],
      engagements: [],
    },
  ],
};
