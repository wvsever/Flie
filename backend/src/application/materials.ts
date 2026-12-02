/**
 * Materials booked on work orders (E1, ADR 0026). The ledger is append-only: a booking is never
 * edited, and a mistake is undone by a reversal row. Booking does not change the work order's
 * version or state. Who may book follows who may see and work on the order; everyone else gets
 * the same 404 as for the order itself.
 */
import {
  acceptsMaterial,
  MATERIAL_ROWS_PER_ORDER,
  readBooking,
  reversalProblem,
  sameBooking,
  type MaterialRow,
} from '../domain/materials';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface MaterialStore {
  get(id: string): Promise<MaterialRow | null>;
  /** Every row of one order, oldest first, with the booking member's current name. */
  listForOrder(workOrderId: string): Promise<(MaterialRow & { bookedByName: string })[]>;
  /**
   * Inserts the row and its audit event in one batch. 'duplicate-id' when the id exists,
   * 'already-reversed' when another reversal of the same row won the race.
   */
  create(row: MaterialRow): Promise<'created' | 'duplicate-id' | 'already-reversed'>;
}

export interface MaterialDeps extends WorkOrderDeps {
  readonly materials: MaterialStore;
  /** Rows per order, from the installation's settings (MATERIAL_ROWS_PER_ORDER). */
  readonly materialRowsPerOrder?: number;
}

/** A row as the page reads it. */
export interface MaterialView extends Omit<MaterialRow, 'bookedBy'> {
  readonly bookedByName: string;
  /** Booked by the reader, who may then reverse it as the assigned worker. */
  readonly mine: boolean;
  /** The reversal of this row, if any. */
  readonly reversedById: string | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function views(
  rows: readonly (MaterialRow & { bookedByName: string })[],
  actor: Actor,
): MaterialView[] {
  const reversedBy = new Map(
    rows.flatMap((row) => (row.reversesId === null ? [] : [[row.reversesId, row.id] as const])),
  );
  return rows.map((row) => ({
    id: row.id,
    workOrderId: row.workOrderId,
    item: row.item,
    quantityThousandths: row.quantityThousandths,
    unit: row.unit,
    reversesId: row.reversesId,
    bookedAt: row.bookedAt,
    bookedByName: row.bookedByName,
    mine: row.bookedBy === actor.userId,
    reversedById: reversedBy.get(row.id) ?? null,
  }));
}

export async function listMaterials(
  deps: MaterialDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<MaterialView[]>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  return ok(views(await deps.materials.listForOrder(found.value.order.id), found.value.actor));
}

/**
 * Books material, or reverses a row, on one order. The id is chosen by the browser: the same
 * request again returns the stored row, another request under the same id is refused.
 */
export async function bookMaterial(
  deps: MaterialDeps,
  actor: Actor | null,
  workOrderId: string,
  raw: unknown,
): Promise<Result<{ readonly material: MaterialView; readonly replayed: boolean }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const me = found.value.actor;
  const reviewer = relation.admin || relation.supervises;
  if (!reviewer && !relation.workerActive)
    return fail({ kind: 'conflict', reason: 'worker-inactive' });

  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const booking = readBooking(body);
  if (!('kind' in booking)) return fail({ kind: 'invalid', ...booking });

  const rows = await deps.materials.listForOrder(order.id);
  let wanted: MaterialRow;
  if (booking.kind === 'reversal') {
    const target = rows.find((row) => row.id === booking.reverses);
    if (target === undefined)
      return fail({ kind: 'invalid', field: 'reverses', reason: 'unknown-row' });
    wanted = {
      id,
      workOrderId: order.id,
      item: target.item,
      quantityThousandths: -target.quantityThousandths,
      unit: target.unit,
      reversesId: target.id,
      bookedBy: me.userId,
      bookedAt: new Date(deps.clock.now()).toISOString(),
    };
  } else {
    wanted = {
      id,
      workOrderId: order.id,
      item: booking.item,
      quantityThousandths: booking.quantityThousandths,
      unit: booking.unit,
      reversesId: null,
      bookedBy: me.userId,
      bookedAt: new Date(deps.clock.now()).toISOString(),
    };
  }

  const replay = async (): Promise<Result<{
    readonly material: MaterialView;
    readonly replayed: boolean;
  }> | null> => {
    const existing = await deps.materials.get(id);
    if (existing === null) return null;
    if (!sameBooking(existing, wanted))
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    const current = await deps.materials.listForOrder(order.id);
    const view = views(current, me).find((row) => row.id === id);
    return view === undefined
      ? fail({ kind: 'conflict', reason: 'mutation-reused' })
      : ok({ material: view, replayed: true });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;

  if (!acceptsMaterial(order.state)) return fail({ kind: 'conflict', reason: 'not-bookable' });
  if (rows.length >= (deps.materialRowsPerOrder ?? MATERIAL_ROWS_PER_ORDER))
    return fail({ kind: 'conflict', reason: 'too-many-materials' });
  if (booking.kind === 'reversal') {
    const target = rows.find((row) => row.id === wanted.reversesId);
    if (target === undefined)
      return fail({ kind: 'invalid', field: 'reverses', reason: 'unknown-row' });
    const problem = reversalProblem(target, rows);
    if (problem !== null) return fail({ kind: 'conflict', reason: problem });
    // The assigned worker undoes only their own bookings; a reviewer may undo any.
    if (!reviewer && target.bookedBy !== me.userId) return fail({ kind: 'forbidden' });
  }

  const created = await deps.materials.create(wanted);
  if (created === 'already-reversed') return fail({ kind: 'conflict', reason: 'already-reversed' });
  if (created === 'duplicate-id')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  const view = views([{ ...wanted, bookedByName: me.displayName }], me)[0];
  if (view === undefined) throw new Error('unreachable');
  return ok({ material: { ...view, reversedById: null }, replayed: false });
}
