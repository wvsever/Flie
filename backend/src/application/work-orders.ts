import { isActiveOn, isLocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  isEditable,
  isOnToday,
  isWorkOrderAction,
  nextState,
  partyFor,
  TEXT_MAX,
  TITLE_MAX,
  type WorkOrderAction,
} from '../domain/work-orders';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import type { WorkOrder, WorkOrderChange, WorkOrderStore } from './work-order-ports';

export interface WorkOrderDeps extends SiteDeps {
  readonly workOrders: WorkOrderStore;
}

export interface WorkOrderOutcome {
  readonly workOrder: WorkOrder;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

/** How the actor relates to one order. Visibility is derived from role and assignments only. */
export interface Relation {
  readonly admin: boolean;
  readonly supervises: boolean;
  readonly assignee: boolean;
  readonly workerActive: boolean;
}

async function relationTo(deps: WorkOrderDeps, actor: Actor, order: WorkOrder): Promise<Relation> {
  const admin = hasPermission(actor.role, 'sites:manage');
  const supervises =
    !admin &&
    hasPermission(actor.role, 'sites:read-supervised') &&
    (await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor')).includes(
      order.worksiteId,
    );
  const worker = await deps.store.findWorkerByUser(actor.userId);
  const assignee = worker !== null && order.assigneeWorkerId === worker.id;
  return { admin, supervises, assignee, workerActive: worker?.active ?? false };
}

const visible = (r: Relation): boolean => r.admin || r.supervises || r.assignee;

/** The order if the actor may see it; otherwise not-found, so other people's ids reveal nothing. */
export async function visibleOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ order: WorkOrder; relation: Relation; actor: Actor }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const order = UUID.test(id) ? await deps.workOrders.get(id) : null;
  if (order === null) return fail({ kind: 'not-found' });
  const relation = await relationTo(deps, actor, order);
  if (!visible(relation)) return fail({ kind: 'not-found' });
  return ok({ order, relation, actor });
}

/** Administrators see every site; supervisors the sites they supervise today. */
async function siteScope(
  deps: WorkOrderDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<Actor>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(
      actor.userId,
      await today(deps),
      'supervisor',
    );
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  return ok(actor);
}

export async function listSiteWorkOrders(
  deps: WorkOrderDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<WorkOrder[]>> {
  const scope = await siteScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  return ok(await deps.workOrders.listForWorksite(worksiteId));
}

export async function getWorkOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<WorkOrder>> {
  const found = await visibleOrder(deps, actor, id);
  return found.ok ? ok(found.value.order) : found;
}

/** The signed-in worker's orders for Today. A member without a worker record has none. */
export async function myWorkOrders(
  deps: WorkOrderDeps,
  actor: Actor | null,
): Promise<Result<WorkOrder[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return ok([]);
  const date = await today(deps);
  const orders = await deps.workOrders.listForAssignee(worker.id, date);
  return ok(orders.filter((order) => isOnToday(order, date)));
}

interface Texts {
  readonly title: string;
  readonly description: string;
  readonly plannedOn: string;
}

function readTexts(body: Body, current?: Texts): Result<Texts> {
  const title = body['title'] ?? current?.title;
  if (typeof title !== 'string' || title.trim() === '' || title.trim().length > TITLE_MAX)
    return fail({ kind: 'invalid', field: 'title', reason: 'required' });
  const description = body['description'] ?? current?.description ?? '';
  if (typeof description !== 'string' || description.length > TEXT_MAX)
    return fail({ kind: 'invalid', field: 'description', reason: 'too-long' });
  const plannedOn = body['plannedOn'] ?? current?.plannedOn;
  if (!isLocalDate(plannedOn)) return fail({ kind: 'invalid', field: 'plannedOn', reason: 'date' });
  return ok({ title: title.trim(), description: description.trim(), plannedOn });
}

function readNote(body: Body, required: boolean): Result<string | null> {
  const note = body['note'];
  if (note === undefined || note === null || (typeof note === 'string' && note.trim() === '')) {
    return required ? fail({ kind: 'invalid', field: 'note', reason: 'required' }) : ok(null);
  }
  if (typeof note !== 'string' || note.length > TEXT_MAX)
    return fail({ kind: 'invalid', field: 'note', reason: 'too-long' });
  return ok(note.trim());
}

/** A worker may take an order only while assigned to its site on the planned date. */
async function assignableWorker(
  deps: WorkOrderDeps,
  workerId: unknown,
  worksiteId: string,
  plannedOn: string,
): Promise<Result<{ id: string; displayName: string }>> {
  const invalid = fail<{ id: string; displayName: string }>({
    kind: 'invalid',
    field: 'workerId',
    reason: 'not-assigned-to-site',
  });
  if (typeof workerId !== 'string' || !UUID.test(workerId)) return invalid;
  const worker = await deps.store.getWorker(workerId);
  if (worker === null || !worker.active) return invalid;
  const assignments = await deps.store.listAssignmentsForWorker(worker.id);
  const onSite = assignments.some(
    (a) => a.worksiteId === worksiteId && isLocalDate(plannedOn) && isActiveOn(a, plannedOn),
  );
  return onSite ? ok(worker) : invalid;
}

export async function createWorkOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<WorkOrderOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const texts = readTexts(body);
  if (!texts.ok) return texts;

  const existing = await deps.workOrders.get(id);
  if (existing !== null) {
    const same =
      existing.worksiteId === worksiteId &&
      existing.title === texts.value.title &&
      existing.description === texts.value.description &&
      existing.plannedOn === texts.value.plannedOn;
    return same
      ? ok({ workOrder: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });

  const now = new Date(deps.clock.now()).toISOString();
  const created = await deps.workOrders.create(
    {
      id,
      worksiteId,
      ...texts.value,
      assigneeWorkerId: null,
      state: 'draft',
      completionNote: null,
      version: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id,
      workOrderId: id,
      action: 'create',
      actorUserId: actor.userId,
      versionAfter: 1,
      note: null,
      occurredAt: now,
    },
  );
  if (created === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.workOrders.get(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ workOrder: stored, replayed: false });
}

interface Mutation {
  readonly mutationId: string;
  readonly version: number;
}

function readMutation(body: Body): Result<Mutation> {
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  return ok({ mutationId, version });
}

/** A change already stored under this mutation id: the same request again, or a reused id. */
async function replayOf(
  deps: WorkOrderDeps,
  mutationId: string,
  order: WorkOrder,
  action: WorkOrderChange['action'],
  actor: Actor,
): Promise<Result<WorkOrderOutcome> | null> {
  const change = await deps.workOrders.getChange(mutationId);
  if (change === null) return null;
  const same =
    change.workOrderId === order.id &&
    change.action === action &&
    change.actorUserId === actor.userId;
  return same
    ? ok({ workOrder: order, replayed: true })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

async function save(
  deps: WorkOrderDeps,
  actor: Actor,
  order: WorkOrder,
  fields: Partial<
    Pick<
      WorkOrder,
      'title' | 'description' | 'plannedOn' | 'assigneeWorkerId' | 'state' | 'completionNote'
    >
  >,
  mutation: Mutation,
  action: WorkOrderChange['action'],
  note: string | null,
): Promise<Result<WorkOrderOutcome>> {
  const now = new Date(deps.clock.now()).toISOString();
  const result = await deps.workOrders.update(
    {
      id: order.id,
      worksiteId: order.worksiteId,
      title: fields.title ?? order.title,
      description: fields.description ?? order.description,
      plannedOn: fields.plannedOn ?? order.plannedOn,
      assigneeWorkerId:
        fields.assigneeWorkerId === undefined ? order.assigneeWorkerId : fields.assigneeWorkerId,
      state: fields.state ?? order.state,
      completionNote:
        fields.completionNote === undefined ? order.completionNote : fields.completionNote,
      version: order.version + 1,
      createdAt: order.createdAt,
      updatedAt: now,
    },
    mutation.version,
    {
      id: mutation.mutationId,
      workOrderId: order.id,
      action,
      actorUserId: actor.userId,
      versionAfter: order.version + 1,
      note,
      occurredAt: now,
    },
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.workOrders.get(order.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ workOrder: stored, replayed: false });
}

/** Administrators change the title, description or date until someone starts the work. */
export async function editWorkOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  id: string,
  input: unknown,
): Promise<Result<WorkOrderOutcome>> {
  const found = await visibleOrder(deps, actor, id);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.admin) return fail({ kind: 'forbidden' });
  const body = asBody(input);
  const mutation = readMutation(body);
  if (!mutation.ok) return mutation;
  const replay = await replayOf(deps, mutation.value.mutationId, order, 'edit', found.value.actor);
  if (replay !== null) return replay;
  const texts = readTexts(body, order);
  if (!texts.ok) return texts;
  if (mutation.value.version !== order.version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (!isEditable(order.state)) return fail({ kind: 'conflict', reason: 'not-editable' });
  if (order.assigneeWorkerId !== null && texts.value.plannedOn !== order.plannedOn) {
    const still = await assignableWorker(
      deps,
      order.assigneeWorkerId,
      order.worksiteId,
      texts.value.plannedOn,
    );
    if (!still.ok) return still;
  }
  return save(deps, found.value.actor, order, texts.value, mutation.value, 'edit', null);
}

/** Assign, start, complete, accept or return an order, from the version the person saw. */
export async function actOnWorkOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  id: string,
  input: unknown,
): Promise<Result<WorkOrderOutcome>> {
  const found = await visibleOrder(deps, actor, id);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const body = asBody(input);
  const action = body['action'];
  if (!isWorkOrderAction(action))
    return fail({ kind: 'invalid', field: 'action', reason: 'unknown' });
  const mutation = readMutation(body);
  if (!mutation.ok) return mutation;
  const replay = await replayOf(deps, mutation.value.mutationId, order, action, found.value.actor);
  if (replay !== null) return replay;

  const allowed = mayAct(action, relation);
  if (allowed !== null) return allowed;
  if (mutation.value.version !== order.version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  const next = nextState(order.state, action);
  if (next === null) return fail({ kind: 'conflict', reason: 'invalid-transition' });

  switch (action) {
    case 'assign': {
      const worker = await assignableWorker(
        deps,
        body['workerId'],
        order.worksiteId,
        order.plannedOn,
      );
      if (!worker.ok) return worker;
      return save(
        deps,
        found.value.actor,
        order,
        { state: next, assigneeWorkerId: worker.value.id },
        mutation.value,
        action,
        null,
      );
    }
    case 'complete': {
      const note = readNote(body, false);
      if (!note.ok) return note;
      return save(
        deps,
        found.value.actor,
        order,
        { state: next, completionNote: note.value },
        mutation.value,
        action,
        note.value,
      );
    }
    case 'return': {
      const note = readNote(body, true);
      if (!note.ok) return note;
      return save(
        deps,
        found.value.actor,
        order,
        { state: next, completionNote: null },
        mutation.value,
        action,
        note.value,
      );
    }
    case 'start':
    case 'accept':
      return save(deps, found.value.actor, order, { state: next }, mutation.value, action, null);
  }
}

function mayAct(action: WorkOrderAction, relation: Relation): Result<never> | null {
  switch (partyFor(action)) {
    case 'admin':
      return relation.admin ? null : fail({ kind: 'forbidden' });
    case 'assignee':
      if (!relation.assignee) return fail({ kind: 'forbidden' });
      return relation.workerActive ? null : fail({ kind: 'conflict', reason: 'worker-inactive' });
    case 'reviewer':
      if (!relation.admin && !relation.supervises) return fail({ kind: 'forbidden' });
      // Nobody accepts or returns their own work.
      return relation.assignee ? fail({ kind: 'conflict', reason: 'self-acceptance' }) : null;
  }
}
