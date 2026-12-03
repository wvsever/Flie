/**
 * The ready-to-start check (BC11, ADR 0032), worked out in the browser from what an administrator
 * already reads: the draft plan for one day, the people, the dossier, the sites and the
 * obligations evaluated for that day. A gap comes from the installation's own records; an unknown
 * is where the project could not validate a rule. It never says that a government declaration
 * exists, and adds no rule of its own about what the law requires.
 */
import type {
  ComplianceOverview,
  DossierDocument,
  DossierKind,
  Engagement,
  Worksite,
} from '../api/models';
import { adviserQuestions, currentEngagement, validity } from './dossier-rules';
import { permitGaps, type SitePermit, type SitePermitKind } from './site-permit-rules';

/** A planned shift as `GET /plan` returns it. */
export interface PlannedShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

export type ReadyCode =
  | 'no-engagement'
  | 'posting-unknown'
  | 'posted-without'
  | 'qualification-ended'
  | 'site-closed'
  | 'no-declaration'
  | 'no-ciao-link'
  | 'obligation-unknown'
  // A permit recorded for the site ended before the day, with no later one (BC16, ADR 0036).
  | 'permit-ended';

export interface ReadyItem {
  readonly kind: 'gap' | 'unknown';
  readonly subject: 'worker' | 'site';
  readonly id: string;
  readonly name: string;
  readonly code: ReadyCode;
  /** What the message names: documents, a qualification and its last day, a reason. */
  readonly kinds?: readonly DossierKind[];
  readonly label?: string;
  readonly endedOn?: string;
  readonly reason?: string;
  readonly action?: string | null;
  /** The kind of permit that ended; its name, for another kind, is in `label`. */
  readonly permitKind?: SitePermitKind;
}

export interface ReadyCheck {
  readonly date: string;
  readonly items: readonly ReadyItem[];
  /** Planned people and sites with nothing to report, by name. */
  readonly readyWorkers: readonly string[];
  readonly readySites: readonly string[];
}

/** A planned worker as the check reads them: whether active, and the engagement on the day. */
export interface ReadyWorker {
  readonly id: string;
  readonly active: boolean;
  readonly engagements: readonly Pick<Engagement, 'startsOn' | 'endsOn' | 'postingStatus'>[];
}

/** A dossier entry as the check reads it: never its reference (ADR 0032 amendment). */
export type ReadyDocument = Pick<
  DossierDocument,
  'workerId' | 'kind' | 'label' | 'validFrom' | 'validUntil'
>;

/** What `GET /ready-check` returns for one day: the plan and what it names, in the caller's scope. */
export interface ReadyCheckAnswer {
  readonly date: string;
  /** The draft for administrators; the published plan for a supervisor's own sites. */
  readonly plan: 'draft' | 'published';
  readonly unpublished: boolean;
  readonly shifts: readonly PlannedShift[];
  readonly workers: readonly (ReadyWorker & { readonly displayName: string })[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly Worksite[];
  readonly permits: readonly SitePermit[];
}

export interface ReadyInputs {
  readonly date: string;
  readonly shifts: readonly PlannedShift[];
  readonly workers: readonly ReadyWorker[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly Pick<Worksite, 'id' | 'officialAttendanceUrl'>[];
  readonly compliance: ComplianceOverview;
  /** The permits recorded per site (BC16); absent where they could not be read. */
  readonly permits?: readonly SitePermit[];
}

const current = (document: ReadyDocument, date: string): boolean => {
  const state = validity(document, date);
  return state === 'valid' || state === 'ending';
};

function workerItems(workerId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const { date } = inputs;
  const base = { subject: 'worker', id: workerId, name } as const;
  const worker = inputs.workers.find((candidate) => candidate.id === workerId);
  const engagement = worker?.active === true ? currentEngagement(worker.engagements, date) : null;
  if (engagement === null) return [{ ...base, kind: 'gap', code: 'no-engagement' }];
  const items: ReadyItem[] = [];
  const own = inputs.documents.filter((document) => document.workerId === workerId);
  // A qualification that ended, with no current one of the same name.
  const ended = new Map<string, ReadyDocument>();
  for (const document of own) {
    if (document.kind !== 'qualification' || document.label === null) continue;
    const key = document.label.toLocaleLowerCase();
    if (own.some((other) => other.label?.toLocaleLowerCase() === key && current(other, date)))
      continue;
    if (validity(document, date) === 'ended') ended.set(key, document);
  }
  for (const document of ended.values())
    items.push({
      ...base,
      kind: 'gap',
      code: 'qualification-ended',
      label: document.label ?? '',
      endedOn: document.validUntil ?? '',
    });
  if (engagement.postingStatus === 'unknown')
    items.push({ ...base, kind: 'unknown', code: 'posting-unknown' });
  const questions = adviserQuestions(engagement.postingStatus, own, date);
  if (questions.length > 0)
    items.push({ ...base, kind: 'unknown', code: 'posted-without', kinds: questions });
  return items;
}

function siteItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const base = { subject: 'site', id: worksiteId, name } as const;
  const site = inputs.compliance.sites.find((candidate) => candidate.worksiteId === worksiteId);
  const worksite = inputs.worksites.find((candidate) => candidate.id === worksiteId);
  if (site === undefined || worksite === undefined)
    return [{ ...base, kind: 'gap', code: 'site-closed' }];
  const items: ReadyItem[] = [];
  const company = site.evaluations.filter((evaluation) => evaluation.party === 'company');
  if (site.inputs.declarationId === null)
    items.push({ ...base, kind: 'gap', code: 'no-declaration' });
  const ciao = company.some(
    (evaluation) =>
      evaluation.obligation.startsWith('attendance-ciao') && evaluation.state === 'required',
  );
  if (ciao && worksite.officialAttendanceUrl === null)
    items.push({ ...base, kind: 'gap', code: 'no-ciao-link' });
  const reasons = new Set<string>();
  for (const evaluation of company) {
    if (evaluation.state !== 'unknown') continue;
    // A missing declaration is its own gap; the declaration of works is noted once on the page.
    if (evaluation.reason === 'activity-unknown' || evaluation.reason === 'declaration-unknown')
      continue;
    if (evaluation.obligation === 'declaration-of-works') continue;
    if (reasons.has(evaluation.reason)) continue;
    reasons.add(evaluation.reason);
    items.push({
      ...base,
      kind: 'unknown',
      code: 'obligation-unknown',
      reason: evaluation.reason,
      action: evaluation.nextAction,
    });
  }
  // A site with no permit recorded gives nothing: Flie does not decide whether one is needed.
  for (const gap of permitGaps(inputs.permits ?? [], [
    { worksiteId, worksiteLabel: name, date: inputs.date },
  ]))
    items.push({
      ...base,
      kind: 'gap',
      code: 'permit-ended',
      permitKind: gap.kind,
      label: gap.label ?? '',
      endedOn: gap.endedOn,
    });
  return items;
}

/** Each planned worker and site once, in the order first planned, with what is not ready. */
export function readyCheck(inputs: ReadyInputs): ReadyCheck {
  const shifts = inputs.shifts.filter((shift) => shift.date === inputs.date);
  const workers = new Map<string, string>();
  const sites = new Map<string, string>();
  for (const shift of shifts) {
    if (!workers.has(shift.workerId)) workers.set(shift.workerId, shift.workerName);
    if (!sites.has(shift.worksiteId)) sites.set(shift.worksiteId, shift.worksiteLabel);
  }
  const items: ReadyItem[] = [];
  const readyWorkers: string[] = [];
  const readySites: string[] = [];
  for (const [id, name] of workers) {
    const found = workerItems(id, name, inputs);
    if (found.length === 0) readyWorkers.push(name);
    items.push(...found);
  }
  for (const [id, name] of sites) {
    const found = siteItems(id, name, inputs);
    if (found.length === 0) readySites.push(name);
    items.push(...found);
  }
  // Gaps before unknowns, each in planning order.
  items.sort((a, b) => Number(a.kind === 'unknown') - Number(b.kind === 'unknown'));
  return { date: inputs.date, items, readyWorkers, readySites };
}

/** How many gaps and open questions a check found. */
export function readyCounts(check: ReadyCheck): {
  readonly gaps: number;
  readonly unknowns: number;
} {
  const gaps = check.items.filter((item) => item.kind === 'gap').length;
  return { gaps, unknowns: check.items.length - gaps };
}
