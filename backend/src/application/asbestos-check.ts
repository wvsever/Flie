/**
 * The contractor's own asbestos check before a job, and a find during it (BC48, ADR 0096).
 *
 * Scope follows the work order (ADR 0009), as for ground works: an administrator, the site's
 * supervisor today and the order's assignee see the page; anyone else gets not-found. Only an
 * administrator types what is known before the job. Anyone who sees the order records a find, also
 * offline through the outbox. Whom the office told, and a find's photos, use the finding's own
 * routes (ADR 0066); an administrator or the supervisor records the analysis and the restart.
 *
 * Everything is a company choice, off by default: while it is off, a new record is refused and
 * stored ones are not returned.
 */
import {
  readAsbestosAnswer,
  readAsbestosFind,
  readAsbestosOutcome,
  readAsbestosRemoval,
  sameAnswer,
  sameOutcome,
  sameRemoval,
} from '../domain/asbestos-check';
import type {
  AsbestosCheckStore,
  AsbestosOutcome,
  AsbestosRecord,
  AsbestosRemoval,
} from './asbestos-check-ports';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import {
  asBody,
  manages,
  storeFinding,
  visibleFinding,
  type FindingOutcome,
  type GroundWorksDeps,
} from './ground-works';
import type { GroundFinding } from './ground-works-ports';
import { HOME_COUNTRY, type SiteRegion } from '../domain/sites';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { WorkOrder } from './work-order-ports';
import { visibleOrder } from './work-orders';

export interface AsbestosCheckDeps extends GroundWorksDeps, CompanyChoicesDeps {
  readonly asbestos: AsbestosCheckStore;
}

/** A find as the page shows it: the finding with what followed. */
export interface AsbestosFind {
  readonly id: string;
  readonly workOrderId: string;
  readonly damaged: boolean;
  readonly note: string | null;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly toldWhom: string | null;
  readonly toldAt: string | null;
  readonly toldByName: string | null;
  readonly version: number;
  readonly photos: GroundFinding['photos'];
  readonly outcome: AsbestosOutcome | null;
}

export interface AsbestosPage {
  /** The company's choice; while false, the record and the finds are left out. */
  readonly enabled: boolean;
  readonly workOrder: Pick<
    WorkOrder,
    'id' | 'title' | 'description' | 'worksiteId' | 'worksiteLabel' | 'plannedOn' | 'state'
  > & {
    /** To administrators and the site's supervisor only, for the request and the notice. */
    readonly address?: string;
    readonly region?: SiteRegion | null;
  };
  readonly record: AsbestosRecord | null;
  /**
   * The company's own removal work (ADR 0198), to administrators and the site's supervisor, on a site
   * in Belgium while the choice asbestosRemoval is on too; absent otherwise.
   */
  readonly removal?: AsbestosRemoval | null;
  readonly finds: readonly AsbestosFind[];
  readonly canEdit: boolean;
  readonly canReport: boolean;
}

const toFind = (finding: GroundFinding, outcome: AsbestosOutcome | null): AsbestosFind => ({
  id: finding.id,
  workOrderId: finding.workOrderId,
  damaged: finding.damaged,
  note: finding.note,
  recordedByName: finding.recordedByName,
  recordedAt: finding.recordedAt,
  toldWhom: finding.toldWhom,
  toldAt: finding.toldAt,
  toldByName: finding.toldByName,
  version: finding.version,
  photos: finding.photos,
  outcome,
});

const chosen = async (deps: AsbestosCheckDeps): Promise<boolean> =>
  (await currentChoices(deps.choices)).asbestosCheck;

/** Own removal work belongs to the asbestos check, so it needs both choices. */
export const removalChosen = (choices: {
  readonly asbestosCheck: boolean;
  readonly asbestosRemoval: boolean;
}): boolean => choices.asbestosCheck && choices.asbestosRemoval;

export async function readAsbestosPage(
  deps: AsbestosCheckDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<AsbestosPage>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const choices = await currentChoices(deps.choices);
  const enabled = choices.asbestosCheck;
  const [record, findings, outcomes, site] = await Promise.all([
    enabled ? deps.asbestos.get(order.id) : null,
    enabled ? deps.groundWorks.listFindings(order.id, 'asbestos') : [],
    enabled ? deps.asbestos.listOutcomes(order.id) : [],
    manages(relation) ? deps.store.getWorksite(order.worksiteId) : null,
  ]);
  const removes = removalChosen(choices) && site?.country === HOME_COUNTRY;
  return ok({
    enabled,
    workOrder: {
      id: order.id,
      title: order.title,
      description: order.description,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      plannedOn: order.plannedOn,
      state: order.state,
      ...(site === null ? {} : { address: site.address, region: site.region }),
    },
    record,
    ...(removes ? { removal: await deps.asbestos.getRemoval(order.id) } : {}),
    finds: findings.map((finding) =>
      toFind(finding, outcomes.find((each) => each.findingId === finding.id) ?? null),
    ),
    canEdit: relation.admin,
    canReport: manages(relation),
  });
}

const readVersion = (body: Readonly<Record<string, unknown>>): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isInteger(version) && version >= 0 ? version : null;
};

/** Saves what the office knows, from the version it saw (0 when there was none). */
export async function saveAsbestosAnswer(
  deps: AsbestosCheckDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<AsbestosRecord>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.admin) return fail({ kind: 'forbidden' });
  if (!(await chosen(deps))) return fail({ kind: 'conflict', reason: 'choice-off' });
  const body = asBody(input);
  const version = readVersion(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const fields = readAsbestosAnswer(body, await today(deps));
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });

  const current = await deps.asbestos.get(order.id);
  const at = current?.version ?? 0;
  // A resend of a save that already arrived, or the same values again: nothing to change.
  if (
    current !== null &&
    sameAnswer(current, fields.value) &&
    (at === version || at === version + 1)
  )
    return ok(current);
  if (at !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const saved = await deps.asbestos.save(order.id, fields.value, {
    version: version + 1,
    actorUserId: found.value.actor.userId,
    at: new Date(deps.clock.now()).toISOString(),
  });
  if (saved === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.asbestos.get(order.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

/** Saves the company's own removal work on an order and its notice, from the version seen. */
export async function saveAsbestosRemoval(
  deps: AsbestosCheckDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<AsbestosRemoval>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.admin) return fail({ kind: 'forbidden' });
  if (!removalChosen(await currentChoices(deps.choices)))
    return fail({ kind: 'conflict', reason: 'choice-off' });
  if ((await deps.store.getWorksite(order.worksiteId))?.country !== HOME_COUNTRY)
    return fail({ kind: 'conflict', reason: 'site-abroad' });
  const body = asBody(input);
  const version = readVersion(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const fields = readAsbestosRemoval(body, await today(deps));
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });

  const current = await deps.asbestos.getRemoval(order.id);
  const at = current?.version ?? 0;
  if (
    current !== null &&
    sameRemoval(current, fields.value) &&
    (at === version || at === version + 1)
  )
    return ok(current);
  if (at !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const saved = await deps.asbestos.saveRemoval(order.id, fields.value, {
    version: version + 1,
    actorUserId: found.value.actor.userId,
    at: new Date(deps.clock.now()).toISOString(),
  });
  if (saved === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.asbestos.getRemoval(order.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

/** Records suspect material; the id is the phone's, so a repeated send returns the stored find. */
export async function recordAsbestosFind(
  deps: AsbestosCheckDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<{ find: AsbestosFind; replayed: boolean }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  if (!(await chosen(deps))) return fail({ kind: 'conflict', reason: 'choice-off' });
  const body = asBody(input);
  const fields = readAsbestosFind(body);
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });
  const stored: Result<FindingOutcome> = await storeFinding(deps, found.value, body['id'], {
    subject: 'asbestos',
    // The two columns a cable or pipe needs; they say nothing about this find.
    installation: 'unknown',
    situation: 'not-on-plan',
    offsetCm: null,
    ...fields.value,
  });
  return stored.ok
    ? ok({ find: toFind(stored.value.finding, null), replayed: stored.value.replayed })
    : stored;
}

/** Records the analysis and the decision to resume, from the version the person saw. */
export async function saveAsbestosOutcome(
  deps: AsbestosCheckDeps,
  actor: Actor | null,
  findingId: string,
  input: unknown,
): Promise<Result<AsbestosFind>> {
  const found = await visibleFinding(deps, actor, findingId);
  if (!found.ok) return found;
  const { finding, relation } = found.value;
  if (finding.subject !== 'asbestos') return fail({ kind: 'not-found' });
  if (!manages(relation)) return fail({ kind: 'forbidden' });
  if (!(await chosen(deps))) return fail({ kind: 'conflict', reason: 'choice-off' });
  const body = asBody(input);
  const version = readVersion(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const fields = readAsbestosOutcome(body, await today(deps));
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });

  const read = async (): Promise<AsbestosOutcome | null> =>
    (await deps.asbestos.listOutcomes(finding.workOrderId)).find(
      (each) => each.findingId === finding.id,
    ) ?? null;
  const current = await read();
  const at = current?.version ?? 0;
  if (
    current !== null &&
    sameOutcome(current, fields.value) &&
    (at === version || at === version + 1)
  )
    return ok(toFind(finding, current));
  if (at !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const saved = await deps.asbestos.saveOutcome(finding.id, fields.value, {
    version: version + 1,
    actorUserId: found.value.actor.userId,
    at: new Date(deps.clock.now()).toISOString(),
  });
  if (saved === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(toFind(finding, await read()));
}
