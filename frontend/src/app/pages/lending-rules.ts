/**
 * Is an own employee lent to another company? (BC26, ADR 0047). Worked out in the browser from
 * the week's plan, each worker's engagements, the employers and each project's chain as the
 * company recorded them. An own employee planned on a site whose project has a recorded chain
 * without the own company in it raises one question per worker and site for the week. A lending
 * note an administrator recorded for that worker answers the question for the days it covers
 * (ADR 0047 amendment of 6 December 2026). Flie decides no lawfulness: subcontracting is not
 * lending, and only the office knows which it is. Nothing is blocked or filed. Pure functions,
 * no I/O.
 */
import type { ChainParty, Employer, LendingNote, Worker, Worksite } from '../api/models';
import { shiftDays } from '../shared/today';
import { addMonths } from './economic-unemployment-rules';

/** A planned shift, as the Plan page holds it. */
export interface LendingShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

export interface LendingQuestion {
  readonly key: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string;
  readonly from: string;
  readonly to: string;
  readonly days: number;
  /** Planned days no lending note for this worker covers; 0 when the question is answered. */
  readonly openDays: number;
}

/** True when a lending note for the worker covers the day. */
export function lentOn(
  notes: readonly Pick<LendingNote, 'workerId' | 'startsOn' | 'endsOn'>[],
  workerId: string,
  date: string,
): boolean {
  return notes.some(
    (note) => note.workerId === workerId && note.startsOn <= date && note.endsOn >= date,
  );
}

/** The worker's notes that overlap the days from `from` to `to`, by first day. */
export function notesFor<T extends Pick<LendingNote, 'workerId' | 'startsOn' | 'endsOn'>>(
  notes: readonly T[],
  workerId: string,
  from: string,
  to: string,
): T[] {
  return notes
    .filter((note) => note.workerId === workerId && note.startsOn <= to && note.endsOn >= from)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn));
}

/**
 * More than three months, the most PC 124 allows: agreement of 12 June 2014, art. 6
 * (legal-sources/pc124-staffing-cao-2014-06-12-binding-2015-04-10). A note only, never a block.
 */
export function longerThanAllowed(note: Pick<LendingNote, 'startsOn' | 'endsOn'>): boolean {
  return note.endsOn > shiftDays(addMonths(note.startsOn, 3), -1);
}

/** The employer of the worker's engagement in force on the day; null when there is none. */
export function employerOn<T>(
  worker: Pick<Worker, 'engagements'>,
  date: string,
  employers: ReadonlyMap<string, T>,
): T | null {
  const engagement = worker.engagements.find(
    (each) => each.startsOn <= date && (each.endsOn === null || each.endsOn >= date),
  );
  return engagement === undefined ? null : (employers.get(engagement.employerId) ?? null);
}

/**
 * The projects whose chain the questions need: those of the sites where an own employee is
 * planned. A site without a project gives nothing, so its chain is never read.
 */
export function projectsToRead(
  shifts: readonly LendingShift[],
  workers: readonly Pick<Worker, 'id' | 'engagements'>[],
  employers: readonly Pick<Employer, 'id' | 'ownCompany'>[],
  sites: readonly Pick<Worksite, 'id' | 'projectId'>[],
): string[] {
  const byEmployer = new Map(employers.map((employer) => [employer.id, employer]));
  const byWorker = new Map(workers.map((worker) => [worker.id, worker]));
  const projectOf = new Map(sites.map((site) => [site.id, site.projectId]));
  const projects = new Set<string>();
  for (const shift of shifts) {
    const project = projectOf.get(shift.worksiteId) ?? null;
    const worker = byWorker.get(shift.workerId);
    if (project === null || worker === undefined) continue;
    if (employerOn(worker, shift.date, byEmployer)?.ownCompany === true) projects.add(project);
  }
  return [...projects].sort();
}

/**
 * One question per own employee and site whose project has a recorded chain without the own
 * company, with the first and last planned day and the number of days. A chain not recorded,
 * or not read, says nothing: Flie does not guess who works on a project.
 */
export function lendingQuestions(
  shifts: readonly LendingShift[],
  workers: readonly Pick<Worker, 'id' | 'engagements'>[],
  employers: readonly Pick<Employer, 'id' | 'ownCompany'>[],
  sites: readonly Pick<Worksite, 'id' | 'projectId'>[],
  chains: ReadonlyMap<string, readonly Pick<ChainParty, 'ownCompany'>[]>,
  notes: readonly Pick<LendingNote, 'workerId' | 'startsOn' | 'endsOn'>[] = [],
): LendingQuestion[] {
  const byEmployer = new Map(employers.map((employer) => [employer.id, employer]));
  const byWorker = new Map(workers.map((worker) => [worker.id, worker]));
  const projectOf = new Map(sites.map((site) => [site.id, site.projectId]));
  const found = new Map<string, { question: LendingQuestion; dates: Set<string> }>();
  for (const shift of shifts) {
    const projectId = projectOf.get(shift.worksiteId) ?? null;
    const worker = byWorker.get(shift.workerId);
    if (projectId === null || worker === undefined) continue;
    const chain = chains.get(projectId);
    if (chain === undefined || chain.length === 0) continue;
    if (chain.some((party) => party.ownCompany)) continue;
    if (employerOn(worker, shift.date, byEmployer)?.ownCompany !== true) continue;
    const key = `${shift.workerId}|${shift.worksiteId}`;
    const entry = found.get(key) ?? {
      question: {
        key,
        workerId: shift.workerId,
        workerName: shift.workerName,
        worksiteId: shift.worksiteId,
        worksiteLabel: shift.worksiteLabel,
        projectId,
        from: shift.date,
        to: shift.date,
        days: 0,
        openDays: 0,
      },
      dates: new Set<string>(),
    };
    entry.dates.add(shift.date);
    found.set(key, entry);
  }
  return [...found.values()]
    .map(({ question, dates }) => {
      const sorted = [...dates].sort();
      return {
        ...question,
        from: sorted[0] ?? question.from,
        to: sorted[sorted.length - 1] ?? question.to,
        days: sorted.length,
        openDays: sorted.filter((date) => !lentOn(notes, question.workerId, date)).length,
      };
    })
    .sort(
      (a, b) =>
        a.from.localeCompare(b.from) ||
        a.workerName.localeCompare(b.workerName) ||
        a.worksiteLabel.localeCompare(b.worksiteLabel),
    );
}
