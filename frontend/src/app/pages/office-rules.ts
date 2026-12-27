/**
 * What the office's own registers hold and which lines ask for a look (ADRs 0137 to 0140). The
 * server counts the same lines for the Overview and the weekly e-mail. Flie repeats days the
 * office typed; it knows no term of a policy, lease or hire contract.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { mondayOf, shiftDays } from '../shared/today';

interface Stored {
  readonly id: string;
  readonly version: number;
}

export const PAPER_KINDS = [
  'insurance',
  'lease',
  'recognition',
  'contract',
  'permit',
  'other',
] as const;
export interface CompanyPaper extends Stored {
  readonly kind: (typeof PAPER_KINDS)[number];
  readonly name: string;
  readonly otherParty: string | null;
  readonly reference: string | null;
  readonly startsOn: string | null;
  /** Null: a paper without an end. */
  readonly endsOn: string | null;
  readonly noticeBy: string | null;
  readonly keptAt: string | null;
  readonly closedOn: string | null;
  readonly replacesId: string | null;
}

export type Mark =
  'closed' | 'renewed' | 'ended' | 'noticePassed' | 'noticeSoon' | 'endsSoon' | null;
/** Days ahead that a paper, yearly task or inspection asks for a look; a hire and an insurer. */
export const PAPER_DAYS = 30;
export const HIRE_DAYS = 7;
export const DAMAGE_DAYS = 14;

/** What to say about a paper on a day: its notice day comes before its end. */
export function paperMark(
  paper: CompanyPaper,
  papers: readonly Pick<CompanyPaper, 'replacesId'>[],
  today: string,
): Mark {
  if (paper.closedOn !== null) return 'closed';
  if (papers.some((other) => other.replacesId === paper.id)) return 'renewed';
  const soon = shiftDays(today, PAPER_DAYS);
  if (paper.endsOn !== null && paper.endsOn < today) return 'ended';
  if (paper.noticeBy !== null && paper.noticeBy < today) return 'noticePassed';
  if (paper.noticeBy !== null && paper.noticeBy <= soon) return 'noticeSoon';
  return paper.endsOn !== null && paper.endsOn <= soon ? 'endsSoon' : null;
}

export interface PaperCopy extends Stored {
  readonly paperId: string;
  readonly sentTo: string;
  readonly sentOn: string | null;
}
const sameName = (name: string): string => name.trim().toLowerCase();
/**
 * Who was sent the paper this one renews but, as far as Flie knows, not this one. Only the paper
 * right before it counts, so somebody who no longer needs it drops off at the next renewal.
 */
export function stillWithOld(paper: CompanyPaper, copies: readonly PaperCopy[]): string[] {
  if (paper.replacesId === null) return [];
  const sent = new Set(
    copies.filter((copy) => copy.paperId === paper.id).map((copy) => sameName(copy.sentTo)),
  );
  return copies.flatMap((copy) => {
    const name = sameName(copy.sentTo);
    if (copy.paperId !== paper.replacesId || sent.has(name)) return [];
    sent.add(name);
    return [copy.sentTo];
  });
}

export const OFFICE_LINES = [
  'replacement-days',
  'training-plan',
  'action-plan',
  'prevention-report',
] as const;
export type OfficeLine = (typeof OFFICE_LINES)[number];
/** What comes back each year, on a day or without one. */
interface Yearly {
  readonly dueMonth: number | null;
  readonly dueDay: number | null;
  readonly firstYear: number;
  readonly lastYear?: number | null;
}
export interface OfficeTask extends Stored, Yearly {
  readonly name: string;
  readonly lastYear: number | null;
}
/** The day the company chose for one of Flie's own lines. */
export interface OfficeLineDay extends Stored, Yearly {
  readonly line: OfficeLine;
}
export interface OfficeTick extends Stored {
  readonly year: number;
  readonly line: OfficeLine | null;
  readonly taskId: string | null;
  readonly outcome: 'done' | 'not-needed';
  readonly doneOn: string;
  readonly proof: string | null;
}

export const tasksOf = <T extends Yearly>(tasks: readonly T[], year: number): T[] =>
  tasks.filter((task) => task.firstYear <= year && (task.lastYear ?? year) >= year);
/** The day a task is due in a year; 29 February counts as the 28th in other years. */
export function taskDay(task: Yearly, year: number): string | null {
  if (task.dueMonth === null || task.dueDay === null) return null;
  const last = new Date(Date.UTC(year, task.dueMonth, 0)).getUTCDate();
  const two = (value: number): string => String(value).padStart(2, '0');
  return `${String(year)}-${two(task.dueMonth)}-${two(Math.min(task.dueDay, last))}`;
}
/** Next year's lines that are due within the reminder's days and not ticked yet. */
export function tasksDueEarly<T extends Yearly & { id: string; line?: OfficeLine }>(
  tasks: readonly T[],
  ticks: readonly (Pick<OfficeTick, 'year' | 'taskId'> & Partial<Pick<OfficeTick, 'line'>>)[],
  today: string,
): T[] {
  const next = Number(today.slice(0, 4)) + 1;
  const soon = shiftDays(today, PAPER_DAYS);
  return tasksOf(tasks, next).filter((task) => {
    const day = taskDay(task, next);
    const ticked = ticks.some(
      (tick) =>
        tick.year === next &&
        (task.line === undefined ? tick.taskId === task.id : tick.line === task.line),
    );
    return day !== null && day <= soon && !ticked;
  });
}

export const TOOL_KINDS = ['machine', 'tool', 'scaffold', 'container', 'other'] as const;
export const OWNERSHIPS = ['own', 'hired', 'leased'] as const;
export const CONFORMITIES = ['unknown', 'yes', 'no'] as const;
export interface Tool extends Stored {
  readonly kind: (typeof TOOL_KINDS)[number];
  readonly name: string;
  readonly identifier: string | null;
  readonly ownership: (typeof OWNERSHIPS)[number];
  readonly owner: string | null;
  readonly worksiteId: string | null;
  readonly vehicleId: string | null;
  readonly placedOn: string | null;
  readonly hiredOn: string | null;
  readonly hireEndsOn: string | null;
  readonly dayCostCents: number | null;
  readonly goneOn: string | null;
  readonly conformity: (typeof CONFORMITIES)[number];
  readonly conformityPlace: string | null;
  readonly nextInspectionOn: string | null;
}

export const stillOnHire = (tools: readonly Tool[]): Tool[] =>
  tools
    .filter((tool) => tool.ownership !== 'own' && tool.goneOn === null)
    .sort((a, b) => (a.hireEndsOn ?? '9999').localeCompare(b.hireEndsOn ?? '9999'));
/** Calendar days from the first hire day to a day, both counted; null before it or without one. */
export function hireDays(tool: Tool, day: string): number | null {
  if (tool.hiredOn === null || tool.hiredOn > day) return null;
  return Math.round((Date.parse(day) - Date.parse(tool.hiredOn)) / 86_400_000) + 1;
}

export const ITEM_KINDS = [
  'protective',
  'clothing',
  'key',
  'phone',
  'tool',
  'badge',
  'other',
] as const;
export interface WorkerItem extends Stored {
  readonly workerId: string;
  readonly kind: (typeof ITEM_KINDS)[number];
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly givenOn: string;
  readonly returnedOn: string | null;
}

export const DAMAGE_KINDS = ['damage', 'theft', 'vandalism', 'weather', 'other'] as const;
export interface DamageFile extends Stored {
  readonly kind: (typeof DAMAGE_KINDS)[number];
  readonly happenedOn: string;
  readonly happenedAt: string | null;
  readonly place: string;
  readonly description: string;
  readonly worksiteId: string | null;
  readonly vehicleId: string | null;
  readonly toolId: string | null;
  /** The policy; a file may have none. */
  readonly paperId: string | null;
  readonly policeReference: string | null;
  readonly claimNumber: string | null;
  readonly reportBy: string | null;
  readonly reportedOn: string | null;
  readonly answerBy: string | null;
  readonly estimatedCents: number | null;
  readonly ownShareCents: number | null;
  readonly paidCents: number | null;
  readonly closedOn: string | null;
}

/** A Saturday, Sunday or Belgian public holiday: the office checks how its contract counts it. */
export function dayOff(day: string): boolean {
  return (
    day > shiftDays(mondayOf(day), 4) ||
    belgianPublicHolidays(Number(day.slice(0, 4))).some((holiday) => holiday.date === day)
  );
}
/** The first day the insurer waits for on an open file, or null. */
export function insurerDay(file: DamageFile): { kind: 'report' | 'answer'; day: string } | null {
  if (file.closedOn !== null) return null;
  const report = file.reportedOn === null ? file.reportBy : null;
  if (report !== null && (file.answerBy === null || report <= file.answerBy))
    return { kind: 'report', day: report };
  return file.answerBy === null ? null : { kind: 'answer', day: file.answerBy };
}

export interface VehicleLoad extends Stored {
  readonly vehicleId: string;
  readonly productId: string;
  readonly packages: number;
  readonly amountThousandths: number;
  readonly unit: 'l' | 'kg';
  readonly countedOn: string;
}
/** What is on board per unit; litres and kilograms are never added up together. */
export function loadTotals(
  loads: readonly VehicleLoad[],
): { readonly unit: 'l' | 'kg'; readonly thousandths: number }[] {
  return (['l', 'kg'] as const)
    .map((unit) => ({
      unit,
      thousandths: loads
        .filter((load) => load.unit === unit)
        .reduce((sum, load) => sum + load.packages * load.amountThousandths, 0),
    }))
    .filter((total) => total.thousandths > 0);
}
