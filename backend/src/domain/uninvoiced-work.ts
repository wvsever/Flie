/**
 * Finished work without an invoice (BC96, ADR 0227): what is recorded per project, kind and day,
 * put into one line per project and kind with its oldest day. "Work date", not "taxable event":
 * when work counts as finished for VAT is for the company or its accountant. Pure functions.
 */
import type { LocalDate } from './dates';
import { monthsLater } from './maintenance-dates';
import { addDays } from './timesheets';

/** Hours in which people of a subcontractor started on a site, from what they registered in Flie. */
export interface SubcontractStart {
  readonly employerId: string;
  readonly employerName: string;
  /** Null without a company number on the company's page: no invoice can be found then. */
  readonly companyNumber: string | null;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly worksiteLabel: string;
  /** The hour, as an instant. */
  readonly at: string;
}
export interface LatestInvoice {
  readonly companyNumber: string;
  /** Null for invoices no project was chosen for. */
  readonly projectId: string | null;
  readonly issuedOn: LocalDate;
}
/** Days of one subcontractor on one project after its last invoice for it. */
export interface SubcontractDays {
  readonly employerId: string;
  readonly employerName: string;
  readonly hasNumber: boolean;
  readonly projectLabel: string | null;
  readonly worksiteLabels: readonly string[];
  readonly days: number;
  readonly firstOn: LocalDate;
  readonly lastOn: LocalDate;
}

/**
 * Work received without an invoice, up to the running month. Flie cannot read which days an invoice
 * bills, so one covers the days up to its own date: of the same project, or of any project when
 * nobody chose one.
 */
export function subcontractWithoutInvoice(
  starts: readonly SubcontractStart[],
  invoices: readonly LatestInvoice[],
  from: LocalDate,
  before: LocalDate,
  dayOf: (at: string) => LocalDate,
): SubcontractDays[] {
  const groups = new Map<
    string,
    { readonly first: SubcontractStart; readonly days: Set<LocalDate>; readonly sites: Set<string> }
  >();
  for (const start of starts) {
    const day = dayOf(start.at);
    const billed = invoices.some(
      ({ companyNumber, projectId, issuedOn }) =>
        companyNumber === start.companyNumber &&
        (projectId === null || projectId === start.projectId) &&
        issuedOn >= day,
    );
    if (billed || day < from || day >= before) continue;
    const key = `${start.employerId}/${start.projectId ?? start.worksiteLabel}`;
    const group = groups.get(key) ?? { first: start, days: new Set(), sites: new Set() };
    group.days.add(day);
    group.sites.add(start.worksiteLabel);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map(({ first, days, sites }) => {
      const sorted = [...days].sort();
      return {
        employerId: first.employerId,
        employerName: first.employerName,
        hasNumber: first.companyNumber !== null,
        projectLabel: first.projectLabel,
        worksiteLabels: [...sites].sort(),
        days: days.size,
        firstOn: sorted.at(0) ?? from,
        lastOn: sorted.at(-1) ?? from,
      };
    })
    .sort(
      (a, b) => a.firstOn.localeCompare(b.firstOn) || a.employerName.localeCompare(b.employerName),
    );
}

export const WORK_KINDS = [
  'hours',
  'work-orders',
  'material',
  'maintenance',
  'extras',
  'contract',
] as const;
export type WorkKind = (typeof WORK_KINDS)[number];

/** Something of one project that no issued invoice bills. */
export interface OpenWork {
  readonly projectId: string;
  readonly kind: WorkKind;
  /** Null for what has no day of its own, as the rest of a contract value. */
  readonly day: LocalDate | null;
  readonly count: number;
  /** Of hours. */
  readonly minutes: number;
  /** Of what has a price already: extras, maintenance periods and a contract value. */
  readonly cents: number;
  /** How many are on a draft invoice, which still counts as not invoiced. */
  readonly onDraft: number;
  /** Weeks with time on other projects too, whose hours cannot be told apart. */
  readonly shared: number;
}
export interface Dismissal {
  readonly projectId: string;
  readonly kind: WorkKind;
  readonly through: LocalDate | null;
  readonly reason: string;
}
export interface WorkLine extends Omit<OpenWork, 'projectId' | 'day'> {
  readonly oldest: LocalDate | null;
  readonly latest: LocalDate | null;
  /** The fifteenth of the month after the oldest day; null where the day says nothing of work. */
  readonly invoiceBy: LocalDate | null;
  /** Why it will not be invoiced; null while it asks for an invoice. */
  readonly dismissed: Omit<Dismissal, 'projectId' | 'kind'> | null;
}

/** The 15th of the month after a day (royal decree no. 1 on VAT, art. 4). */
export const fifteenthAfter = (day: LocalDate): LocalDate =>
  `${monthsLater(`${day.slice(0, 7)}-01`, 1).slice(0, 7)}-15`;

const covers = (dismissal: Dismissal | undefined, day: LocalDate | null): boolean =>
  dismissal !== undefined &&
  (dismissal.through === null || day === null || day <= dismissal.through);

/** A project's lines, first what asks for an invoice, then what will not be invoiced. */
export function workLines(
  work: readonly OpenWork[],
  dismissals: readonly Dismissal[],
): Map<string, WorkLine[]> {
  const projects = new Map<string, WorkLine[]>();
  for (const projectId of new Set(work.map((one) => one.projectId)))
    projects.set(
      projectId,
      [false, true].flatMap((away) =>
        WORK_KINDS.flatMap((kind) => {
          const dismissal = dismissals.find(
            (one) => one.projectId === projectId && one.kind === kind,
          );
          const of = work.filter(
            (one) =>
              one.projectId === projectId &&
              one.kind === kind &&
              covers(dismissal, one.day) === away,
          );
          if (of.length === 0) return [];
          const days = of.flatMap(({ day }) => (day === null ? [] : [day])).sort();
          const oldest = days.at(0) ?? null;
          const sum = (field: 'count' | 'minutes' | 'cents' | 'onDraft' | 'shared'): number =>
            of.reduce((total, one) => total + one[field], 0);
          return [
            {
              kind,
              count: sum('count'),
              minutes: sum('minutes'),
              cents: sum('cents'),
              onDraft: sum('onDraft'),
              shared: sum('shared'),
              oldest,
              latest: days.at(-1) ?? null,
              // The day of an approval is not a day of work.
              invoiceBy: oldest === null || kind === 'extras' ? null : fifteenthAfter(oldest),
              dismissed:
                away && dismissal !== undefined
                  ? { through: dismissal.through, reason: dismissal.reason }
                  : null,
            },
          ];
        }),
      ),
    );
  return projects;
}

/** The first day of the month `day` lies in. */
export const monthStart = (day: LocalDate): LocalDate => `${day.slice(0, 7)}-01`;

/**
 * Projects with work of an earlier month that asks for an invoice: what the Overview and the
 * weekly e-mail count. The running month is still being worked in.
 */
export const projectsToInvoice = (
  work: readonly OpenWork[],
  dismissals: readonly Dismissal[],
  today: LocalDate,
): number =>
  [...workLines(work, dismissals).values()].filter((lines) =>
    lines.some(
      ({ dismissed, invoiceBy, oldest }) =>
        dismissed === null && invoiceBy !== null && (oldest ?? today) < monthStart(today),
    ),
  ).length;

export interface BilledContract {
  readonly projectId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly endedOn: LocalDate | null;
  readonly renewalMonths: number | null;
  readonly billingMonths: number;
  readonly priceCents: number | null;
  /** Periods on an invoice that was not credited in full. */
  readonly invoices: readonly {
    readonly from: LocalDate;
    readonly to: LocalDate;
    readonly issued: number;
  }[];
}

/**
 * The periods of a maintenance contract that ended since `from` without an issued invoice, as the
 * contract's own page counts them (`billingPeriods` in the browser; a test compares the two).
 */
export function openPeriods(
  contract: BilledContract,
  from: LocalDate,
  today: LocalDate,
): OpenWork[] {
  const { startsOn, billingMonths, renewalMonths, endsOn, endedOn, invoices } = contract;
  const last = endedOn ?? (renewalMonths === null ? endsOn : null);
  const open: OpenWork[] = [];
  for (let count = 0; ; count += 1) {
    const start = monthsLater(startsOn, count * billingMonths);
    if (start > today || (last !== null && start > last)) break;
    const end = addDays(monthsLater(startsOn, (count + 1) * billingMonths), -1);
    const to = last !== null && last < end ? last : end;
    if (to < from || to >= today) continue;
    const covering = invoices.filter((one) => one.from <= to && one.to >= start);
    if (covering.some(({ issued }) => issued === 1)) continue;
    open.push({
      projectId: contract.projectId,
      kind: 'maintenance',
      day: to,
      count: 1,
      minutes: 0,
      cents: contract.priceCents ?? 0,
      onDraft: covering.length > 0 ? 1 : 0,
      shared: 0,
    });
  }
  return open;
}
