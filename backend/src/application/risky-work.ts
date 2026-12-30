/**
 * Work that asks for a competent person (BC102, ADR 0237), a company choice that is off by default:
 * the ticks on a work order, the scaffold inspections of a site, and what the ready-to-start check
 * asks. The dust tick (BC94, ADR 0238) uses the same marks, once the office ticked a kind of dust.
 *
 * Administrators tick; a site's supervisor reads the ticks and records inspections there, also
 * later from the phone's outbox. The check gives a question about an order, never a name: whom the
 * company considers competent stays with administrators. Nothing here holds a shift.
 */
import type { CompanyChoiceValues } from '../domain/company-choices';
import { isActiveOn, type LocalDate } from '../domain/dates';
import type { PlannedShift } from '../domain/planning';
import {
  readOrderRisk,
  readScaffoldInspection,
  RISK_KINDS,
  scaffoldReason,
  type CompetentKind,
  type OrderRisk,
  type RiskKind,
  type ScaffoldFacts,
  type ScaffoldInspection,
  type ScaffoldReason,
} from '../domain/risky-work';
import { addDays } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import { manages } from './ground-works';
import type { Actor } from './identity-ports';
import { asBody } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY } from './sealed-records';
import {
  logPage,
  type LogPage,
  type LogStore,
  type ShownRecord,
  type SiteLog,
  type SiteLogDeps,
} from './site-logs';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface PlannedRisk extends Pick<OrderRisk, 'kind' | 'repeatDays'> {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly plannedOn: LocalDate;
}

export interface RiskyWorkStore {
  /** False without the installation's key: then nobody could record a person or an inspection. */
  canRecord(): Promise<boolean>;
  /** Whether the office ticked a kind of dust the company's work makes (BC94, ADR 0238). */
  makesDust(): Promise<boolean>;
  ofOrder(workOrderId: string): Promise<OrderRisk[]>;
  /** Writes one tick, or takes it back; the audit names the kind only. */
  save(
    workOrderId: string,
    risk: OrderRisk & { readonly marked: boolean },
    actorId: string,
    at: string,
  ): Promise<void>;
  /** Ticks of orders in Belgium not accepted yet whose work covers the day, the company's own only. */
  on(day: LocalDate, kinds: readonly RiskKind[]): Promise<PlannedRisk[]>;
  /** Whom the company named, by engagement. */
  competent(
    engagementIds: readonly string[],
  ): Promise<{ readonly workerId: string; readonly kinds: readonly CompetentKind[] }[]>;
  /** Per site the last inspection and weather stop up to the day. */
  scaffoldFacts(
    worksiteIds: readonly string[],
    day: LocalDate,
  ): Promise<ReadonlyMap<string, Omit<ScaffoldFacts, 'repeatDays'>>>;
}

/** The kinds of work the company follows now. */
export async function riskKinds(
  store: Pick<RiskyWorkStore, 'makesDust'>,
  choices: CompanyChoiceValues,
): Promise<RiskKind[]> {
  const dust = await store.makesDust();
  return RISK_KINDS.filter((kind) => (kind === 'dust' ? dust : choices.competentPersons));
}

export interface RiskyWorkDeps extends WorkOrderDeps, CompanyChoicesDeps {
  readonly risks: RiskyWorkStore;
}

export interface OrderRisksPage {
  readonly workOrder: {
    readonly id: string;
    readonly title: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly plannedOn: LocalDate;
  };
  /** Empty while the company follows none of them. */
  readonly kinds: readonly RiskKind[];
  readonly risks: readonly OrderRisk[];
  readonly canEdit: boolean;
}
export async function readOrderRisks(
  deps: RiskyWorkDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<OrderRisksPage>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!manages(relation)) return fail({ kind: 'forbidden' });
  const kinds = await riskKinds(deps.risks, await currentChoices(deps.choices));
  const risks = kinds.length === 0 ? [] : await deps.risks.ofOrder(order.id);
  return ok({
    workOrder: {
      id: order.id,
      title: order.title,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      plannedOn: order.plannedOn,
    },
    kinds,
    risks: risks.filter(({ kind }) => kinds.includes(kind)),
    canEdit: relation.admin,
  });
}

/** One tick at a time, so that a tick the company does not follow now is never lost by a save. */
export async function saveOrderRisk(
  deps: RiskyWorkDeps,
  actor: Actor | null,
  workOrderId: string,
  raw: unknown,
): Promise<Result<OrderRisksPage>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.admin) return fail({ kind: 'forbidden' });
  const risk = readOrderRisk(asBody(raw), order.plannedOn);
  if (!risk.ok) return fail({ kind: 'invalid', field: risk.field, reason: risk.reason });
  const kinds = await riskKinds(deps.risks, await currentChoices(deps.choices));
  if (!kinds.includes(risk.fields.kind)) return fail({ kind: 'conflict', reason: 'choice-off' });
  await deps.risks.save(
    order.id,
    risk.fields,
    found.value.actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return readOrderRisks(deps, actor, workOrderId);
}

// ---- Scaffold inspections -----------------------------------------------------

export interface ScaffoldStore extends LogStore<ScaffoldInspection> {
  /** Null without the installation's key. */
  readonly locked: boolean;
}
export const scaffoldLog = (store: ScaffoldStore): SiteLog<ScaffoldInspection> => ({
  choice: 'competentPersons',
  store,
  locked: store.locked,
  read: readScaffoldInspection,
});

export interface ScaffoldPage extends LogPage {
  readonly inspections: readonly ShownRecord<ScaffoldInspection>[];
  /** The last weather stop on this site; an inspection follows it. */
  readonly stoppedOn: LocalDate | null;
}
export async function readScaffoldLog(
  deps: SiteLogDeps & { readonly risks: Pick<RiskyWorkStore, 'scaffoldFacts'> },
  store: ScaffoldStore,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<ScaffoldPage>> {
  const found = await logPage(deps, 'competentPersons', actor, worksiteId);
  if (!found.ok) return found;
  const { page } = found.value;
  if (!page.enabled) return ok({ ...page, inspections: [], stoppedOn: null });
  if (store.locked) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const [inspections, facts] = await Promise.all([
    store.list(worksiteId),
    deps.risks.scaffoldFacts([worksiteId], page.today),
  ]);
  return ok({ ...page, inspections, stoppedOn: facts.get(worksiteId)?.stop?.date ?? null });
}

// ---- The ready-to-start check -------------------------------------------------

/** One question about an order planned that day. It names no person. */
export interface ReadyRisk {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly kind: RiskKind;
  /** Whether nobody named for this kind of work is planned there; absent for dust. */
  readonly nobodyPlanned?: boolean;
  /** Scaffolds only: why an inspection is asked for. */
  readonly inspection?: { readonly reason: ScaffoldReason; readonly day: LocalDate | null };
}

export async function readyRisks(
  store: RiskyWorkStore,
  choices: CompanyChoiceValues,
  date: LocalDate,
  shifts: readonly PlannedShift[],
  engagements: readonly {
    readonly id: string;
    readonly workerId: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[],
  scope: ReadonlySet<string> | null,
): Promise<ReadyRisk[]> {
  const kinds = await riskKinds(store, choices);
  if (kinds.length === 0) return [];
  // Work of several days asks only on a day when somebody is planned there.
  const planned = new Set(shifts.map(({ worksiteId }) => worksiteId));
  const risks = (await store.on(date, kinds)).filter(
    ({ worksiteId, plannedOn }) =>
      (scope === null || scope.has(worksiteId)) && (plannedOn === date || planned.has(worksiteId)),
  );
  const people = risks.filter(({ kind }) => kind !== 'dust');
  // Without the key nobody can be named or inspect, so a question would never go away.
  const open = people.length === 0 || (await store.canRecord());
  const crew = new Set(shifts.map(({ workerId }) => workerId));
  const covering = engagements.filter((one) => crew.has(one.workerId) && isActiveOn(one, date));
  const scaffolds = people.filter(({ kind }) => kind === 'scaffold');
  const [competent, facts] = open
    ? await Promise.all([
        people.length === 0 ? [] : store.competent(covering.map(({ id }) => id)),
        scaffolds.length === 0
          ? new Map<string, Omit<ScaffoldFacts, 'repeatDays'>>()
          : store.scaffoldFacts([...new Set(scaffolds.map((one) => one.worksiteId))], date),
      ])
    : [[], new Map<string, Omit<ScaffoldFacts, 'repeatDays'>>()];
  return risks.flatMap((risk): ReadyRisk[] => {
    const { workOrderId, title, worksiteId, worksiteLabel, kind, repeatDays } = risk;
    const order = { workOrderId, title, worksiteId, worksiteLabel, kind };
    if (kind === 'dust') return [order];
    if (!open) return [];
    const nobodyPlanned = !shifts.some(
      (shift) =>
        shift.worksiteId === worksiteId &&
        competent.some((one) => one.workerId === shift.workerId && one.kinds.includes(kind)),
    );
    if (kind !== 'scaffold') return nobodyPlanned ? [{ ...order, nobodyPlanned }] : [];
    const known = facts.get(worksiteId) ?? { last: null, stop: null };
    const inspection = scaffoldReason({ ...known, repeatDays }, date, addDays);
    return inspection === null ? [] : [{ ...order, nobodyPlanned, inspection }];
  });
}
