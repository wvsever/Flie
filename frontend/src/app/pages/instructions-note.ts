/**
 * The art. 31 note on a crew message (BC26, ADR 0047 amendment of 7 December 2026), worked out in
 * the browser from what the sender's read returns: the crew a message would reach, each with
 * their employer that day, and whether the site's chain records the instructions clause on a
 * contract the company itself is party to. Workers of the company itself and of a temporary work
 * agency (placed under chapters I and II of the Act of 24 July 1987) raise nothing. Advice only:
 * Flie decides no lawfulness and never blocks a message. Pure functions, no I/O.
 */
import type { ChainParty, CrewEmployers, Employer, Worker, Worksite } from '../api/models';
import { employerOn, type LendingShift } from './lending-rules';

export interface InstructionsNote {
  /** How many recipients work for another company that day. */
  readonly workers: number;
  /** Their employers' names, each once, in the order first met. */
  readonly employers: readonly string[];
}

/** The note to show once before sending, or null when there is nothing to say. */
export function instructionsNote(read: CrewEmployers | null): InstructionsNote | null {
  if (read === null || read.instructionsClauseRecorded) return null;
  const others = read.crew.filter((member) => !member.ownCompany && !member.temporaryAgency);
  if (others.length === 0) return null;
  return {
    workers: others.length,
    employers: [...new Set(others.map((member) => member.employerName))],
  };
}

/** Another company's workers planned at a site in the week, where no clause is recorded. */
export interface PlannedInstructions {
  readonly key: string;
  readonly worksiteLabel: string;
  readonly employerName: string;
  readonly workers: number;
  readonly from: string;
  readonly to: string;
}

type Party = Pick<ChainParty, 'id' | 'parentId' | 'ownCompany' | 'instructionsClause'>;

/** As the server's `instructionsClauseRecorded`: a clause on a contract the company is party to. */
export function clauseRecorded(chain: readonly Party[]): boolean {
  const own = chain.find((party) => party.ownCompany);
  return (
    own !== undefined &&
    chain.some(
      (party) => party.instructionsClause && (party.id === own.id || party.parentId === own.id),
    )
  );
}

/**
 * The plan's shifts of workers whose employer that day is neither the company itself nor a
 * temporary work agency (BC26, ADR 0047 amendment of 23 December 2026), with the site's project.
 */
function othersShifts(
  shifts: readonly LendingShift[],
  workers: readonly Pick<Worker, 'id' | 'engagements'>[],
  employers: readonly Employer[],
  sites: readonly Pick<Worksite, 'id' | 'projectId'>[],
): { shift: LendingShift; employer: Employer; projectId: string | null }[] {
  const byEmployer = new Map(employers.map((employer) => [employer.id, employer]));
  const byWorker = new Map(workers.map((worker) => [worker.id, worker]));
  const projectOf = new Map(sites.map((site) => [site.id, site.projectId]));
  return shifts.flatMap((shift) => {
    const worker = byWorker.get(shift.workerId);
    const projectId = projectOf.get(shift.worksiteId);
    if (worker === undefined || projectId === undefined) return [];
    const employer = employerOn(worker, shift.date, byEmployer);
    if (employer === null || employer.ownCompany || employer.temporaryAgency) return [];
    return [{ shift, employer, projectId }];
  });
}

/** The projects whose chain the note needs. */
export function instructionProjects(...args: Parameters<typeof othersShifts>): string[] {
  const projects = othersShifts(...args).map(({ projectId }) => projectId);
  return [...new Set(projects.filter((id): id is string => id !== null))].sort();
}

/**
 * One line per site and employer. A site without a project, or whose chain records no clause,
 * shows; a chain not read yet, or refused, says nothing.
 */
export function plannedInstructions(
  shifts: readonly LendingShift[],
  workers: readonly Pick<Worker, 'id' | 'engagements'>[],
  employers: readonly Employer[],
  sites: readonly Pick<Worksite, 'id' | 'projectId'>[],
  chains: ReadonlyMap<string, readonly Party[]>,
): PlannedInstructions[] {
  const groups = new Map<string, { shift: LendingShift; employer: Employer }[]>();
  for (const { shift, employer, projectId } of othersShifts(shifts, workers, employers, sites)) {
    const chain = projectId === null ? [] : chains.get(projectId);
    if (chain === undefined || clauseRecorded(chain)) continue;
    const key = `${shift.worksiteId}|${employer.id}`;
    groups.set(key, [...(groups.get(key) ?? []), { shift, employer }]);
  }
  return [...groups]
    .flatMap(([key, entries]) => {
      const [first] = entries;
      if (first === undefined) return [];
      const dates = entries.map(({ shift }) => shift.date).sort();
      return [
        {
          key,
          worksiteLabel: first.shift.worksiteLabel,
          employerName: first.employer.displayName,
          workers: new Set(entries.map(({ shift }) => shift.workerId)).size,
          from: dates[0] ?? first.shift.date,
          to: dates[dates.length - 1] ?? first.shift.date,
        },
      ];
    })
    .sort(
      (a, b) =>
        a.worksiteLabel.localeCompare(b.worksiteLabel) ||
        a.employerName.localeCompare(b.employerName),
    );
}
