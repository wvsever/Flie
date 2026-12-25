/**
 * The statement a temporary agency needs from the company its workers worked for (BC51, ADR 0125
 * amendment): art. 95 4/2 of the royal decree implementing the Income Tax Code. It holds only team
 * work the office confirmed. Flie says of no hour that the exemption applies. Pure functions.
 */
import { siteProof, verdict, type TeamVerdict, type TeamWorkMonth } from '../shared/team-work';

/** One agency worker's part of one confirmed team. */
export interface StatementLine {
  readonly key: string;
  readonly workerId: string;
  readonly date: string;
  readonly worksiteId: string;
  readonly task: string;
  readonly minutes: number;
  readonly learner: boolean;
  /** Only 'counts' starts on the statement; the office decides on 'unclear'. */
  readonly verdict: Exclude<TeamVerdict, 'none'>;
}

export interface StatementWorker {
  readonly workerId: string;
  readonly name: string;
  /** Every approved minute at the company in the month as this agency's worker. */
  readonly recorded: number;
  /** Minutes in weeks that are not approved, which the statement leaves out. */
  readonly waiting: number;
}

export interface AgencyStatement {
  readonly agencyId: string;
  readonly agency: string;
  readonly lines: readonly StatementLine[];
  readonly workers: readonly StatementWorker[];
}

/** One statement per agency with a worker in the month, by name. */
export function agencyStatements(month: TeamWorkMonth): AgencyStatement[] {
  const agencies = new Map<string, string>();
  for (const { agency } of month.people) if (agency) agencies.set(agency.id, agency.name);
  return [...agencies]
    .map(([agencyId, agency]): AgencyStatement => {
      const placed = month.people.filter((person) => person.agency?.id === agencyId);
      const sent = (workerId: string, date: string): boolean =>
        placed.some(
          (person) =>
            person.workerId === workerId &&
            person.startsOn <= date &&
            (person.endsOn === null || person.endsOn >= date),
        );
      const lines = month.days.flatMap((day) => {
        const outcome = verdict(month, day);
        if (outcome === 'none') return [];
        return day.members
          .filter((member) => sent(member.workerId, day.date))
          .map((member): StatementLine => ({
            key: `${day.id} ${member.workerId}`,
            workerId: member.workerId,
            date: day.date,
            worksiteId: day.worksiteId,
            task: day.task ?? '',
            minutes: member.minutes,
            learner: member.learner,
            verdict: outcome,
          }));
      });
      const names = new Map(placed.map((person) => [person.workerId, person.workerName]));
      const workers = [...names].map(([workerId, name]) => ({
        workerId,
        name,
        recorded: month.sessions
          .filter((session) => session.workerId === workerId && sent(workerId, session.date))
          .reduce((sum, session) => sum + session.minutes, 0),
        waiting: month.waiting.find((row) => row.workerId === workerId)?.minutes ?? 0,
      }));
      return { agencyId, agency, lines, workers };
    })
    .sort((a, b) => a.agency.localeCompare(b.agency) || a.agencyId.localeCompare(b.agencyId));
}

/** Whether a line may stand on the statement at all: not after the approved time changed. */
export const mayStand = (line: StatementLine): boolean =>
  line.verdict === 'counts' || line.verdict === 'unclear';

/** The declaration references recorded for a site, or why there is none. */
export function proofOf(
  month: TeamWorkMonth,
  worksiteId: string,
): { readonly kind: 'declared' | 'not-required' | 'none'; readonly text: string } {
  const site = month.sites.find((one) => one.worksiteId === worksiteId);
  const kind = siteProof(site);
  if (kind === 'declared')
    return { kind, text: (site?.declarations ?? []).map((d) => d.reference).join(', ') };
  return { kind, text: kind === 'not-required' ? (site?.notRequired ?? []).join(' ') : '' };
}
