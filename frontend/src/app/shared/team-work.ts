/**
 * Team work on site (BC51, ADR 0125): who overlapped on a site, what the office confirmed, and the
 * month's list per worker for the payroll office. Only confirmed hours count: being on a site at
 * the same time does not show team work (Antwerp Court of Appeal, 6 May 2025, 2023/AR/1570).
 * Flie works out no exemption and no amount. Pure functions.
 */
import { csvField } from './trip-csv';

export interface TeamSession {
  readonly workerId: string;
  readonly date: string;
  readonly worksiteId: string | null;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly minutes: number;
}

export interface TeamPerson {
  readonly workerId: string;
  readonly workerName: string;
  readonly employer: 'own' | 'agency' | 'other' | null;
  /** The temporary agency; absent from an older server's answer. */
  readonly agency?: { readonly id: string; readonly name: string } | null;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

export type TeamOutcome = 'team' | 'separate' | 'unsure';
export type TeamPartner = 'manager' | 'subcontractor';

export interface TeamMember {
  readonly workerId: string;
  readonly minutes: number;
  readonly learner: boolean;
}

export interface TeamWorkDay {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: string;
  readonly outcome: TeamOutcome;
  readonly task: string | null;
  readonly partner: TeamPartner | null;
  readonly members: readonly TeamMember[];
  readonly confirmedAt: string;
  readonly confirmedByName: string;
}

export interface TeamSite {
  readonly worksiteId: string;
  readonly label: string;
  readonly declarations: readonly {
    readonly reference: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
  readonly notRequired: readonly string[];
}

export interface TeamWorkMonth {
  readonly month: string;
  readonly enabled: boolean;
  readonly timeZone: string;
  readonly sessions: readonly TeamSession[];
  readonly people: readonly TeamPerson[];
  readonly days: readonly TeamWorkDay[];
  readonly sites: readonly TeamSite[];
  readonly waiting: readonly { readonly workerId: string; readonly minutes: number }[];
}

/** Who employed the worker on a day; null when no engagement says. */
export function employerOn(
  people: readonly TeamPerson[],
  workerId: string,
  date: string,
): TeamPerson['employer'] {
  return (
    people.find(
      (person) =>
        person.workerId === workerId &&
        person.startsOn <= date &&
        (person.endsOn === null || person.endsOn >= date),
    )?.employer ?? null
  );
}

const sum = (values: readonly number[]): number => values.reduce((a, b) => a + b, 0);

/** Approved minutes of one worker at one site on one day. */
const workedAt = (month: TeamWorkMonth, workerId: string, siteId: string, date: string): number =>
  sum(
    month.sessions
      .filter((s) => s.workerId === workerId && s.worksiteId === siteId && s.date === date)
      .map((s) => s.minutes),
  );

/** Minutes of a session during which at least one of the others was there too. */
function overlapMinutes(session: TeamSession, others: readonly TeamSession[]): number {
  const [start, end] = [Date.parse(session.startedAt), Date.parse(session.endedAt)];
  const parts = others
    .map((other) => [
      Math.max(start, Date.parse(other.startedAt)),
      Math.min(end, Date.parse(other.endedAt)),
    ])
    .filter(([from = 0, to = 0]) => to > from)
    .sort(([a = 0], [b = 0]) => a - b);
  let total = 0;
  let until = start;
  for (const [from = 0, to = 0] of parts) {
    total += Math.max(0, to - Math.max(from, until));
    until = Math.max(until, to);
  }
  // Breaks are inside the span but are no working time.
  return Math.min(session.minutes, Math.floor(total / 60_000));
}

export interface TeamCandidate {
  readonly workerId: string;
  /** Approved minutes at the site that day that no answer covers yet. */
  readonly open: number;
  /** Of those, at most the minutes someone else was there too. */
  readonly together: number;
}

/** One site on one day that still needs an answer. */
export interface OpenSiteDay {
  readonly worksiteId: string;
  readonly date: string;
  readonly candidates: readonly TeamCandidate[];
  /** False when nobody else with hours in Flie was there: only an outside partner can make a team. */
  readonly together: boolean;
}

/**
 * Every site and day with time of the company's own workers that nobody answered for yet, by date,
 * and those where an agency worker was there with somebody: the agency needs a statement.
 * A 'separate' or 'unsure' answer covers all of a member's time there; a team covers its minutes.
 */
export function openSiteDays(month: TeamWorkMonth): OpenSiteDay[] {
  const groups = new Map<string, TeamSession[]>();
  for (const session of month.sessions) {
    if (session.worksiteId === null) continue;
    const key = `${session.date} ${session.worksiteId}`;
    groups.set(key, [...(groups.get(key) ?? []), session]);
  }
  const open: OpenSiteDay[] = [];
  for (const sessions of groups.values()) {
    const [first] = sessions;
    if (first?.worksiteId == null) continue;
    const { worksiteId, date } = first;
    const answers = month.days.filter((d) => d.worksiteId === worksiteId && d.date === date);
    const candidates = [...new Set(sessions.map((s) => s.workerId))].flatMap(
      (workerId): TeamCandidate[] => {
        const parts = answers.flatMap((day) =>
          day.members
            .filter((member) => member.workerId === workerId)
            .map((member) => ({ outcome: day.outcome, minutes: member.minutes })),
        );
        if (parts.some((part) => part.outcome !== 'team')) return [];
        const left =
          workedAt(month, workerId, worksiteId, date) - sum(parts.map((part) => part.minutes));
        if (left <= 0) return [];
        const others = sessions.filter((s) => s.workerId !== workerId);
        const beside = sum(
          sessions
            .filter((s) => s.workerId === workerId)
            .map((session) => overlapMinutes(session, others)),
        );
        return [{ workerId, open: left, together: Math.min(left, beside) }];
      },
    );
    const employers = candidates.map((c) => employerOn(month.people, c.workerId, date));
    const together =
      candidates.length > 1 &&
      candidates.some((c, i) => c.together > 0 && ['own', 'agency'].includes(employers[i] ?? ''));
    if (!employers.includes('own') && !together) continue;
    open.push({ worksiteId, date, candidates, together });
  }
  return open.sort(
    (a, b) => a.date.localeCompare(b.date) || a.worksiteId.localeCompare(b.worksiteId),
  );
}

/**
 * What a confirmed team is worth for the list. 'counts': two of the company's own workers, or one
 * with the manager. 'unclear': the second person is a subcontractor's or an agency worker, on which
 * no guidance was found. 'too-small': without students and learners fewer than two are left.
 * 'changed': more minutes are confirmed than the approved time now holds, or the week is no longer
 * approved.
 */
export type TeamVerdict = 'counts' | 'unclear' | 'too-small' | 'changed' | 'none';

export function verdict(month: TeamWorkMonth, day: TeamWorkDay): TeamVerdict {
  if (day.outcome !== 'team') return 'none';
  const teams = month.days.filter(
    (other) =>
      other.outcome === 'team' && other.worksiteId === day.worksiteId && other.date === day.date,
  );
  const changed = day.members.some((member) => {
    const confirmed = sum(
      teams.flatMap((team) =>
        team.members.filter((m) => m.workerId === member.workerId).map((m) => m.minutes),
      ),
    );
    return confirmed > workedAt(month, member.workerId, day.worksiteId, day.date);
  });
  if (changed) return 'changed';
  const full = day.members.filter((member) => !member.learner);
  const own = full.filter(
    (member) => employerOn(month.people, member.workerId, day.date) === 'own',
  ).length;
  if (own + (day.partner === 'manager' ? 1 : 0) >= 2) return 'counts';
  const all = full.length + (day.partner === null ? 0 : 1);
  return all >= 2 ? 'unclear' : 'too-small';
}

export type SiteProof = 'declared' | 'not-required' | 'none';

export function siteProof(site: TeamSite | undefined): SiteProof {
  if (site !== undefined && site.declarations.length > 0) return 'declared';
  return site !== undefined && site.notRequired.length > 0 ? 'not-required' : 'none';
}

export interface TeamWorkRow {
  readonly workerId: string;
  readonly name: string;
  /** Confirmed team minutes on site. */
  readonly team: number;
  /** Every approved minute of the month as the company's own worker. */
  readonly total: number;
  /** Together on a site with someone, not answered or answered "not sure": never counted. */
  readonly unconfirmed: number;
  /** Confirmed with a second person on whom no guidance was found: never counted. */
  readonly unclear: number;
  /** Time in weeks that are not approved, left out of every other figure. */
  readonly waiting: number;
  readonly siteIds: readonly string[];
  /** Null without any time; exactly one third passes. */
  readonly third: boolean | null;
}

/** The month's list: the company's own workers, by name. */
export function teamWorkRows(month: TeamWorkMonth): TeamWorkRow[] {
  const open = openSiteDays(month);
  const own = [
    ...new Map(
      month.people
        .filter((person) => person.employer === 'own')
        .map((person) => [person.workerId, person.workerName]),
    ),
  ];
  return own
    .map(([workerId, name]): TeamWorkRow => {
      const mine = (date: string): boolean => employerOn(month.people, workerId, date) === 'own';
      const part = (
        wanted: (day: TeamWorkDay) => boolean,
      ): { minutes: number; sites: string[] } => {
        const days = month.days.filter(
          (day) =>
            mine(day.date) && day.members.some((m) => m.workerId === workerId) && wanted(day),
        );
        return {
          minutes: sum(
            days.flatMap((day) =>
              day.members.filter((m) => m.workerId === workerId).map((m) => m.minutes),
            ),
          ),
          sites: days.map((day) => day.worksiteId),
        };
      };
      const counted = part((day) => verdict(month, day) === 'counts');
      const total = sum(
        month.sessions.filter((s) => s.workerId === workerId && mine(s.date)).map((s) => s.minutes),
      );
      const unanswered = sum(
        open
          .filter((day) => mine(day.date))
          .flatMap((day) =>
            day.candidates.filter((c) => c.workerId === workerId).map((c) => c.together),
          ),
      );
      return {
        workerId,
        name,
        team: counted.minutes,
        total,
        unconfirmed: unanswered + part((day) => day.outcome === 'unsure').minutes,
        unclear: part((day) => verdict(month, day) === 'unclear').minutes,
        waiting: month.waiting.find((row) => row.workerId === workerId)?.minutes ?? 0,
        siteIds: [...new Set(counted.sites)],
        third: total === 0 ? null : counted.minutes * 3 >= total,
      };
    })
    .filter((row) => row.total > 0 || row.waiting > 0)
    .sort((a, b) => a.name.localeCompare(b.name) || a.workerId.localeCompare(b.workerId));
}

/** Hours with two decimals and a point, as payroll programs read them. */
const hours = (minutes: number): string => (minutes / 60).toFixed(2);

/**
 * The annex's list (royal decree implementing the Income Tax Code, annex IIIter, V/3) as far as
 * Flie knows it. The empty columns are the payroll office's: the annex asks both for the paid
 * suspended hours the worker would have worked on site and for all of them. The last columns are not
 * in the annex.
 */
export const TEAM_CSV_HEADER = [
  'status',
  'month',
  'worker_id',
  'worker_name',
  'team_hours_on_site',
  'total_hours_recorded',
  'sites',
  'suspended_paid_hours_on_site_planned',
  'suspended_paid_hours_total',
  'taxable_pay',
  'wage_tax',
  'gross_hourly_wage',
  'together_not_confirmed_hours',
  'unclear_team_hours',
  'hours_waiting_for_approval',
  'one_third_of_recorded_hours',
] as const;

export function teamWorkCsv(month: TeamWorkMonth): string {
  const siteOf = new Map(month.sites.map((site) => [site.worksiteId, site]));
  const siteText = (id: string): string => {
    const site = siteOf.get(id);
    const proof = siteProof(site);
    const detail =
      proof === 'declared'
        ? `declaration ${(site?.declarations ?? []).map((d) => d.reference).join(' + ')}`
        : proof === 'not-required'
          ? 'no declaration required, as recorded'
          : 'no proof recorded';
    return `${site?.label ?? id} (${detail})`;
  };
  const lines = [TEAM_CSV_HEADER.map(csvField).join(',')];
  for (const row of teamWorkRows(month))
    lines.push(
      [
        'draft, not proof',
        month.month,
        row.workerId,
        row.name,
        hours(row.team),
        hours(row.total),
        row.siteIds.map(siteText).join('; '),
        '',
        '',
        '',
        '',
        '',
        hours(row.unconfirmed),
        hours(row.unclear),
        hours(row.waiting),
        row.third === null ? '' : row.third ? 'yes' : 'no',
      ]
        .map(csvField)
        .join(','),
    );
  return `${lines.join('\r\n')}\r\n`;
}
