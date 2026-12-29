import type { AgencyInvoiceLine, Employer, Worker } from '../api/models';
import type { PayrollWeek } from '../shared/payroll';
import { agencyNotes, agencySections, openDifferences, parseHours } from './agency-invoice-rules';

const WEEK = '2026-06-08';
const HOUR = 3_600_000;
const employer = (id: string, over: Partial<Employer> = {}): Employer => ({
  id,
  displayName: `Employer ${id} (synthetic)`,
  ownCompany: false,
  temporaryAgency: false,
  state: 'active',
  version: 1,
  ...over,
});
const AGENCY = employer('a', { displayName: 'Example Temp (synthetic)', temporaryAgency: true });

const worker = (
  id: string,
  employerId: string,
  startsOn: string,
  endsOn: string | null,
): Worker => ({
  id,
  displayName: `Worker ${id} (synthetic)`,
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [
    {
      id: `g-${id}`,
      workerId: id,
      employerId,
      startsOn,
      endsOn,
      postingStatus: 'unknown',
      postingNote: null,
      version: 1,
    },
  ],
});

const line = (over: Partial<AgencyInvoiceLine>): AgencyInvoiceLine => ({
  id: crypto.randomUUID(),
  employerId: 'a',
  weekStart: WEEK,
  workerId: 'w1',
  invoiceReference: 'SYNTH-INV-1',
  invoicedMinutes: 40 * 60,
  decision: 'open',
  decisionNote: null,
  decidedApprovedMinutes: null,
  decidedAt: null,
  decidedByName: null,
  version: 1,
  ...over,
});

const payroll = (workers: PayrollWeek['workers']): PayrollWeek => ({
  week: WEEK,
  timeZone: 'Europe/Brussels',
  mapping: null,
  agencyWorkers: 'leave-out',
  workers,
});
const approved = (workerId: string, hours: number): PayrollWeek['workers'][number] => ({
  workerId,
  workerName: workerId,
  timesheet: 'approved',
  revision: 'r1',
  approvedAt: `${WEEK}T17:00:00Z`,
  dailyMs: [hours * HOUR, 0, 0, 0, 0, 0, 0],
  totalMs: hours * HOUR,
  absences: [],
  engagements: [],
});

describe('agency invoice rules (BC15)', () => {
  it('shows a two-hour difference for 38 approved and 40 invoiced', () => {
    const [section] = agencySections(
      WEEK,
      [AGENCY, employer('own', { ownCompany: true })],
      [worker('w1', 'a', '2026-01-01', null), worker('w2', 'own', '2026-01-01', null)],
      [line({})],
      payroll([approved('w1', 38)]),
    );
    expect(section?.rows).toHaveLength(1);
    expect(section?.rows[0]).toMatchObject({
      approval: 'approved',
      approvedMinutes: 2280,
      weekMinutes: null,
      difference: 120,
      decidedOnOther: false,
    });
    expect(openDifferences(section === undefined ? [] : [section])).toBe(1);
  });

  it('keeps an ended engagement in the weeks it covered, and only those', () => {
    const ended = worker('w1', 'a', '2026-01-01', '2026-06-09');
    expect(agencySections(WEEK, [AGENCY], [ended], [], null)[0]?.rows).toHaveLength(1);
    expect(agencySections('2026-06-15', [AGENCY], [ended], [], null)[0]?.rows).toHaveLength(0);
  });

  it('compares only the agency’s own days in a mixed week', () => {
    const engaged = (employerId: string, startsOn: string, endsOn: string | null) =>
      worker('w1', employerId, startsOn, endsOn).engagements;
    const [section] = agencySections(
      WEEK,
      [AGENCY],
      [
        {
          ...worker('w1', 'a', '2026-06-01', '2026-06-09'),
          engagements: [
            ...engaged('a', '2026-06-01', '2026-06-09'),
            // From Wednesday with the company itself, and on Friday with the agency again.
            ...engaged('own', '2026-06-10', '2026-06-11'),
            ...engaged('a', '2026-06-12', null),
          ],
        },
      ],
      [line({ invoicedMinutes: 24 * 60 })],
      payroll([
        {
          ...approved('w1', 0),
          dailyMs: [8, 8, 8, 8, 7, 0, 0].map((hours) => hours * HOUR),
          totalMs: 39 * HOUR,
        },
      ]),
    );
    expect(section?.rows).toHaveLength(1);
    expect(section?.rows[0]).toMatchObject({
      approvedMinutes: 23 * 60,
      weekMinutes: 39 * 60,
      difference: 60,
    });
    expect(section?.rows[0]?.engagement.endsOn).toBeNull();
  });

  it('counts a whole invoice against a week with nothing approved, and flags a stale decision', () => {
    const [section] = agencySections(
      WEEK,
      [AGENCY],
      [worker('w1', 'a', '2026-01-01', null)],
      [line({ decision: 'accepted', decidedApprovedMinutes: 2400, invoicedMinutes: 2400 })],
      payroll([{ ...approved('w1', 0), timesheet: 'not-approved', totalMs: null, dailyMs: null }]),
    );
    expect(section?.rows[0]).toMatchObject({
      approval: 'not-approved',
      approvedMinutes: null,
      difference: 2400,
      decidedOnOther: true,
    });
    // A decided line is not counted as open.
    expect(openDifferences(section === undefined ? [] : [section])).toBe(0);
  });

  it('reads hours as invoices print them', () => {
    expect(parseHours('40')).toBe(2400);
    expect(parseHours('38,5')).toBe(2310);
    expect(parseHours('38.25')).toBe(2295);
    expect(parseHours(' 37:30 ')).toBe(2250);
    for (const wrong of ['', 'forty', '-2', '38,555', '169', '1:75'])
      expect(parseHours(wrong)).toBeNull();
  });
});

describe('agencyNotes', () => {
  const OWN = employer('own', { ownCompany: true });
  const OTHER = employer('b', { temporaryAgency: true });
  const notes = (...stays: [string, string, string | null][]) =>
    agencyNotes(
      { engagements: stays.flatMap(([id, from, to]) => worker('w', id, from, to).engagements) },
      [OWN, AGENCY, OTHER, employer('c')],
      WEEK,
    );

  it('names a stay of one day, and not two days in a row', () => {
    expect(notes(['a', '2026-06-09', '2026-06-09'])).toEqual([
      { kind: 'one-day', date: '2026-06-09' },
    ]);
    expect(notes(['a', '2026-06-09', '2026-06-09'], ['b', '2026-06-10', '2026-06-10'])).toEqual([]);
    // Another week's day is not this week's question.
    expect(notes(['a', '2026-06-02', '2026-06-02'], ['a', '2026-06-09', null])).toEqual([]);
  });

  it('names a stay of more than six months without a break, whatever the agency', () => {
    expect(notes(['a', '2025-12-15', null])).toEqual([]);
    expect(notes(['a', '2025-12-14', null])).toEqual([
      { kind: 'six-months', since: '2025-12-14', date: '2026-06-13' },
    ]);
    expect(notes(['a', '2025-12-14', '2026-06-13'])).toEqual([]);
    expect(notes(['b', '2025-11-01', '2026-01-31'], ['a', '2026-02-01', null])).toHaveLength(1);
    expect(notes(['b', '2025-11-01', '2026-01-30'], ['a', '2026-02-01', null])).toEqual([]);
  });

  it('names somebody who left the company in the twelve months before', () => {
    expect(notes(['own', '2020-01-01', '2025-06-01'], ['a', '2026-06-01', null])).toEqual([
      { kind: 'former', date: '2025-06-01' },
    ]);
    expect(notes(['own', '2020-01-01', '2025-05-31'], ['a', '2026-06-01', null])).toEqual([]);
    expect(notes(['c', '2020-01-01', '2026-05-31'], ['a', '2026-06-01', null])).toEqual([]);
  });
});
