/**
 * Customer signatures on completed work orders (E1, ADR 0027). The server stores a signature
 * only for the order version and summary the customer was shown, with a snapshot of the order
 * and its digest. A signature never changes; a later completion needs a new one.
 */
import {
  canonicalSummary,
  readSignerName,
  readStrokes,
  summaryMaterials,
  type ShownSummary,
} from '../domain/signatures';
import type { Actor } from './identity-ports';
import type { MaterialStore } from './materials';
import { fail, ok, type Result } from './result';
import { visibleOrder, type WorkOrderDeps } from './work-orders';
import type { WorkOrder } from './work-order-ports';

export interface Signature {
  readonly id: string;
  readonly workOrderId: string;
  readonly orderVersion: number;
  readonly signerName: string;
  readonly strokes: string;
  readonly snapshot: string;
  readonly digest: string;
  readonly capturedBy: string;
  readonly signedAt: string;
}

export interface SignatureStore {
  get(id: string): Promise<Signature | null>;
  /** The order's signatures, oldest first, with the name of who handed over the phone. */
  listForOrder(workOrderId: string): Promise<(Signature & { capturedByName: string })[]>;
  /** The version the order had when it was last completed; null if it never was. */
  lastCompletedVersion(workOrderId: string): Promise<number | null>;
  /** Stored photo checksums of the order, oldest first. */
  photoChecksums(workOrderId: string): Promise<string[]>;
  /** Inserts the signature and its audit event; 'duplicate' when the id or version is taken. */
  create(signature: Signature): Promise<'created' | 'duplicate'>;
}

export interface SignatureDeps extends WorkOrderDeps {
  readonly signatures: SignatureStore;
  readonly materials: MaterialStore;
}

export interface SignatureView {
  readonly id: string;
  readonly orderVersion: number;
  readonly signerName: string;
  readonly strokes: string;
  readonly digest: string;
  readonly signedAt: string;
  readonly capturedByName: string;
  /** True while the order's last completion is the version that was signed. */
  readonly current: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const DIGEST = /^[0-9a-f]{64}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

async function sha256Hex(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function views(
  rows: readonly (Signature & { capturedByName: string })[],
  lastCompleted: number | null,
): SignatureView[] {
  return rows.map((row) => ({
    id: row.id,
    orderVersion: row.orderVersion,
    signerName: row.signerName,
    strokes: row.strokes,
    digest: row.digest,
    signedAt: row.signedAt,
    capturedByName: row.capturedByName,
    current: row.orderVersion === lastCompleted,
  }));
}

export async function listSignatures(
  deps: SignatureDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<SignatureView[]>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const id = found.value.order.id;
  const [rows, last] = await Promise.all([
    deps.signatures.listForOrder(id),
    deps.signatures.lastCompletedVersion(id),
  ]);
  return ok(views(rows, last));
}

/** What the customer was shown, as the server stores it. */
async function summaryOf(deps: SignatureDeps, order: WorkOrder): Promise<ShownSummary> {
  const rows = await deps.materials.listForOrder(order.id);
  return {
    title: order.title,
    description: order.description,
    completionNote: order.completionNote,
    materials: summaryMaterials(rows),
  };
}

/**
 * Stores a customer's signature for the version and summary they were shown. The id is chosen
 * by the browser: the same request again returns the stored signature.
 */
export async function signWorkOrder(
  deps: SignatureDeps,
  actor: Actor | null,
  workOrderId: string,
  raw: unknown,
): Promise<Result<{ readonly signature: SignatureView; readonly replayed: boolean }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const me = found.value.actor;
  if (!relation.admin && !relation.supervises && !relation.workerActive)
    return fail({ kind: 'conflict', reason: 'worker-inactive' });

  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const signerName = readSignerName(body['signerName']);
  if (signerName === null)
    return fail({ kind: 'invalid', field: 'signerName', reason: 'required' });
  const strokes = readStrokes(body['strokes']);
  if (strokes === null) return fail({ kind: 'invalid', field: 'strokes', reason: 'drawing' });
  const shownDigest = body['shownDigest'];
  if (typeof shownDigest !== 'string' || !DIGEST.test(shownDigest))
    return fail({ kind: 'invalid', field: 'shownDigest', reason: 'digest' });

  const respond = async (
    stored: Signature,
    replayed: boolean,
  ): Promise<Result<{ readonly signature: SignatureView; readonly replayed: boolean }>> => {
    const [rows, last] = await Promise.all([
      deps.signatures.listForOrder(order.id),
      deps.signatures.lastCompletedVersion(order.id),
    ]);
    const view = views(rows, last).find((row) => row.id === stored.id);
    return view === undefined
      ? fail({ kind: 'conflict', reason: 'mutation-reused' })
      : ok({ signature: view, replayed });
  };

  const existing = await deps.signatures.get(id);
  if (existing !== null) {
    const same =
      existing.workOrderId === order.id &&
      existing.orderVersion === version &&
      existing.signerName === signerName &&
      existing.strokes === strokes &&
      existing.capturedBy === me.userId;
    return same ? respond(existing, true) : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }

  if (order.state !== 'completed') return fail({ kind: 'conflict', reason: 'not-signable' });
  if (order.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const summary = await summaryOf(deps, order);
  const canonical = canonicalSummary(summary);
  if ((await sha256Hex(canonical)) !== shownDigest)
    return fail({ kind: 'conflict', reason: 'changed-since-shown' });

  const [rows, photos] = await Promise.all([
    deps.materials.listForOrder(order.id),
    deps.signatures.photoChecksums(order.id),
  ]);
  const snapshot = JSON.stringify({
    workOrderId: order.id,
    version: order.version,
    worksite: order.worksiteLabel,
    summary: JSON.parse(canonical) as unknown,
    materialRowIds: rows.map((row) => row.id),
    photoChecksums: photos,
  });
  const signature: Signature = {
    id,
    workOrderId: order.id,
    orderVersion: version,
    signerName,
    strokes,
    snapshot,
    digest: await sha256Hex(snapshot),
    capturedBy: me.userId,
    signedAt: new Date(deps.clock.now()).toISOString(),
  };
  if ((await deps.signatures.create(signature)) === 'duplicate') {
    const again = await deps.signatures.get(id);
    return again === null
      ? fail({ kind: 'conflict', reason: 'already-signed' })
      : respond(again, true);
  }
  return respond(signature, false);
}
