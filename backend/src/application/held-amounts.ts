/**
 * Money held back and guarantees (BC68, ADR 0131), for administrators: what is held, for whom, and
 * each request to release it. Flie pays, claims and sends nothing, and refuses nothing because a
 * release is late.
 */
import type { LocalDate } from '../domain/dates';
import {
  HELD_MAX,
  readHeld,
  readRelease,
  RELEASES_PER_AMOUNT,
  type HeldAmount,
  type HeldFields,
  type HeldRelease,
  type ReleaseFields,
} from '../domain/held-amounts';
import { holds, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { addRecord, administrator, asBody, updateRecord, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** An amount as listed: with its requests, and its project's acceptance days (BC65). */
export interface HeldView extends HeldAmount {
  readonly projectLabel: string;
  readonly provisionalOn: LocalDate | null;
  readonly finalOn: LocalDate | null;
  /** The number of the invoice it was held back from, whichever side it is. */
  readonly invoiceNumber: string | null;
  /** First request first. */
  readonly releases: readonly HeldRelease[];
}

export interface HeldAmountStore extends RecordStore<HeldFields> {
  /** Every amount, by project and party. */
  list(): Promise<HeldView[]>;
  /** Whether it is an issued invoice (no credit note) of that project. */
  hasInvoice(id: string, projectId: string): Promise<boolean>;
  /** Whether it is a supplier's invoice of that project, or of no project yet. */
  hasSupplierInvoice(id: string, projectId: string): Promise<boolean>;
  releases(heldId: string): Promise<HeldRelease[]>;
  getRelease(id: string): Promise<HeldRelease | null>;
  /**
   * Adds, changes or removes a request and moves its amount to the next version; false when the
   * amount is no longer at `heldVersion`, so two requests can never exceed it together.
   */
  saveRelease(value: HeldRelease, heldVersion: number, by: Stamp): Promise<boolean>;
  removeRelease(value: HeldRelease, heldVersion: number, by: Stamp): Promise<boolean>;
}
interface Stamp {
  readonly actorId: string;
  readonly at: string;
}

export interface HeldAmountDeps extends SiteDeps {
  readonly held: HeldAmountStore;
}

const stamp = (deps: HeldAmountDeps, actor: Actor): Stamp => ({
  actorId: actor.userId,
  at: new Date(deps.clock.now()).toISOString(),
});
const stale = fail({ kind: 'conflict', reason: 'stale-version' });
const total = (releases: readonly HeldRelease[]): number =>
  releases.reduce((sum, release) => sum + release.amountCents, 0);

export async function listHeld(
  deps: HeldAmountDeps,
  actor: Actor | null,
): Promise<Result<{ readonly amounts: readonly HeldView[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ amounts: await deps.held.list() }) : allowed;
}

const unknownLink =
  (deps: HeldAmountDeps) =>
  async (fields: HeldFields): Promise<string | null> => {
    const { projectId, invoiceId, supplierInvoiceId } = fields;
    if ((await deps.store.getProject(projectId)) === null) return 'projectId';
    if (invoiceId !== null && !(await deps.held.hasInvoice(invoiceId, projectId)))
      return 'invoiceId';
    return supplierInvoiceId !== null &&
      !(await deps.held.hasSupplierInvoice(supplierInvoiceId, projectId))
      ? 'supplierInvoiceId'
      : null;
  };

export async function addHeld(
  deps: HeldAmountDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly amount: HeldAmount; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const added = await addRecord(
    deps.held,
    raw,
    (body) => readHeld(body, day),
    unknownLink(deps),
    HELD_MAX,
    stamp(deps, allowed.value),
  );
  return added.ok ? ok({ amount: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updateHeld(
  deps: HeldAmountDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly amount: HeldAmount }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const amount = asBody(raw)['amountCents'];
  // A request moves the amount's version, so this holds until the version is checked.
  if (UUID.test(id) && typeof amount === 'number' && total(await deps.held.releases(id)) > amount)
    return fail({ kind: 'invalid', field: 'amountCents', reason: 'below-releases' });
  const day = await today(deps);
  const saved = await updateRecord(
    deps.held,
    id,
    raw,
    (body) => readHeld(body, day),
    unknownLink(deps),
    stamp(deps, allowed.value),
  );
  return saved.ok ? ok({ amount: saved.value.record }) : saved;
}

/** Removes an amount recorded by mistake, with its requests; the audit keeps that it was there. */
export async function removeHeld(
  deps: HeldAmountDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const by = stamp(deps, allowed.value);
  return UUID.test(id) && (await deps.held.remove(id, by.actorId, by.at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Records a request for release, of the whole amount or a part. */
export async function addRelease(
  deps: HeldAmountDeps,
  actor: Actor | null,
  heldId: string,
  raw: unknown,
): Promise<Result<{ readonly release: HeldRelease; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const amount = UUID.test(heldId) ? await deps.held.get(heldId) : null;
  if (amount === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readRelease(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.held.getRelease(id);
  if (existing !== null)
    return existing.heldId === heldId && holds<ReleaseFields>(existing, read.fields)
      ? ok({ release: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const releases = await deps.held.releases(heldId);
  if (releases.length >= RELEASES_PER_AMOUNT)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  if (total(releases) + read.fields.amountCents > amount.amountCents)
    return fail({ kind: 'invalid', field: 'amountCents', reason: 'above-held' });
  const release: HeldRelease = { id, heldId, ...read.fields };
  return (await deps.held.saveRelease(release, amount.version, stamp(deps, allowed.value)))
    ? ok({ release, replayed: false })
    : stale;
}

/** The request with its amount, for an administrator. */
async function managed(
  deps: HeldAmountDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ actor: Actor; release: HeldRelease; amount: HeldAmount }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const release = UUID.test(id) ? await deps.held.getRelease(id) : null;
  const amount = release === null ? null : await deps.held.get(release.heldId);
  return release === null || amount === null
    ? fail({ kind: 'not-found' })
    : ok({ actor: allowed.value, release, amount });
}

/** Corrects a request, or records the day it came free. */
export async function updateRelease(
  deps: HeldAmountDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly release: HeldRelease }>> {
  const found = await managed(deps, actor, id);
  if (!found.ok) return found;
  const { release, amount } = found.value;
  const read = readRelease(asBody(raw), await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (holds<ReleaseFields>(release, read.fields)) return ok({ release });
  const others = total(await deps.held.releases(amount.id)) - release.amountCents;
  if (others + read.fields.amountCents > amount.amountCents)
    return fail({ kind: 'invalid', field: 'amountCents', reason: 'above-held' });
  const next: HeldRelease = { ...release, ...read.fields };
  return (await deps.held.saveRelease(next, amount.version, stamp(deps, found.value.actor)))
    ? ok({ release: next })
    : stale;
}

export async function removeRelease(
  deps: HeldAmountDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const found = await managed(deps, actor, id);
  if (!found.ok) return found;
  const { release, amount } = found.value;
  return (await deps.held.removeRelease(release, amount.version, stamp(deps, found.value.actor)))
    ? ok({ removed: true })
    : stale;
}
