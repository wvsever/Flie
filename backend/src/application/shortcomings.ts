/**
 * Files about a subcontractor or supplier who does not deliver (BC86, ADR 0146). An administrator
 * manages every file. A supervisor records what is missing at the sites they supervise today, until
 * the notice was sent, and is never sent an amount: `costs` and `owedCents` leave the server for
 * administrators only. Workers get nothing. Flie sends no letter and decides nothing.
 */
import type { LocalDate } from '../domain/dates';
import type { Body } from '../domain/record-fields';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import {
  NO_OFFICE,
  NO_PROOF,
  pickProof,
  readFacts,
  readOffice,
  SHORTCOMINGS_MAX,
  type CostLine,
  type Proof,
  type ShortcomingFields,
  type ShortcomingOffice,
} from '../domain/shortcomings';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { addRecord, administrator, asBody, updateRecord } from './records';
import type { Recorded, RecordStore } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** How far back planned days can be picked. */
export const PLANNED_DAYS = 180;

/** Whom a file can be about at one site, with what Flie holds to show it. */
export interface ShortcomingParty extends Proof {
  readonly kind: 'employer' | 'order';
  readonly id: string;
  readonly name: string;
}

type Stored = Recorded<ShortcomingFields>;

export interface ShortcomingStore extends RecordStore<ShortcomingFields> {
  /** Every file with its site's name, open ones first; of these sites only when given. */
  list(worksiteIds: readonly string[] | null): Promise<(Stored & { siteLabel: string })[]>;
  /** Subcontractors and open orders of a site; planned days from `since` up to `until`. */
  parties(worksiteId: string, since: LocalDate, until: LocalDate): Promise<ShortcomingParty[]>;
}

export interface ShortcomingDeps extends SiteDeps {
  readonly shortcomings: ShortcomingStore;
}

/** A file as sent; the amounts are absent for a supervisor. */
export interface ShortcomingView extends Omit<ShortcomingFields, 'proof' | 'costs' | 'owedCents'> {
  readonly id: string;
  readonly version: number;
  readonly proof: Proof;
  readonly costs?: readonly CostLine[];
  readonly owedCents?: number | null;
}

interface Scope {
  readonly actor: Actor;
  /** Null for an administrator: every site. */
  readonly sites: readonly string[] | null;
}

async function scopeOf(deps: ShortcomingDeps, actor: Actor | null): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, sites: null });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const day = await today(deps);
  return ok({
    actor,
    sites: await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor'),
  });
}
const covers = (scope: Scope, worksiteId: string): boolean =>
  scope.sites === null || scope.sites.includes(worksiteId);

function view(scope: Scope, file: Stored): ShortcomingView {
  const { costs, owedCents, proof, ...rest } = file;
  const seen = { ...rest, proof: JSON.parse(proof) as Proof };
  return scope.sites === null
    ? { ...seen, costs: JSON.parse(costs) as CostLine[], owedCents }
    : seen;
}

export async function listShortcomings(
  deps: ShortcomingDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly canManage: boolean;
    readonly files: readonly (ShortcomingView & { readonly siteLabel: string })[];
  }>
> {
  const scope = await scopeOf(deps, actor);
  if (!scope.ok) return scope;
  const files = await deps.shortcomings.list(scope.value.sites);
  return ok({
    canManage: scope.value.sites === null,
    files: files.map((file) => ({ ...view(scope.value, file), siteLabel: file.siteLabel })),
  });
}

const partiesAt = async (
  deps: ShortcomingDeps,
  worksiteId: string,
): Promise<ShortcomingParty[]> => {
  const day = await today(deps);
  return deps.shortcomings.parties(worksiteId, addDays(day, -PLANNED_DAYS), day);
};

/** Whom a file can be about at a site, and what can be picked as proof. */
export async function shortcomingParties(
  deps: ShortcomingDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly parties: readonly ShortcomingParty[] }>> {
  const scope = await scopeOf(deps, actor);
  if (!scope.ok) return scope;
  if (!UUID.test(worksiteId) || !covers(scope.value, worksiteId))
    return fail({ kind: 'not-found' });
  if ((await deps.store.getWorksite(worksiteId)) === null) return fail({ kind: 'not-found' });
  return ok({ parties: await partiesAt(deps, worksiteId) });
}

/** The fields to store: the facts anyone in scope types, and the office's own. */
async function fieldsOf(
  deps: ShortcomingDeps,
  scope: Scope,
  body: Body,
  existing: Stored | null,
): Promise<Result<ShortcomingFields>> {
  const day = await today(deps);
  const facts = readFacts(body, day);
  if (!facts.ok) return fail({ kind: 'invalid', field: facts.field, reason: facts.reason });
  const { picked, ...typed } = facts.fields;
  const unknown = (field: string): Result<never> =>
    fail({ kind: 'invalid', field, reason: 'unknown' });
  if (existing !== null && existing.worksiteId !== typed.worksiteId) return unknown('worksiteId');
  if (!covers(scope, typed.worksiteId)) return unknown('worksiteId');
  if ((await deps.store.getWorksite(typed.worksiteId)) === null) return unknown('worksiteId');

  const same =
    existing !== null &&
    existing.employerId === typed.employerId &&
    existing.orderId === typed.orderId;
  const wanted = typed.employerId ?? typed.orderId;
  const party = (await partiesAt(deps, typed.worksiteId)).find((one) => one.id === wanted);
  // A file whose employer or order was deleted keeps the name it was saved with.
  if (party === undefined && !same)
    return unknown(typed.orderId === null ? 'employerId' : 'orderId');
  const proof = pickProof(
    picked,
    party ?? NO_PROOF,
    same ? (JSON.parse(existing.proof) as Proof) : NO_PROOF,
  );
  if ('unknown' in proof) return unknown(proof.unknown);

  let office: ShortcomingOffice = existing ?? NO_OFFICE;
  if (scope.sites === null) {
    const read = readOffice(body, typed.since, day);
    if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
    office = read.fields;
  }
  return ok({
    ...typed,
    partyName: same ? existing.partyName : (party?.name ?? ''),
    proof: JSON.stringify(proof.proof),
    termOn: office.termOn,
    sentOn: office.sentOn,
    sentHow: office.sentHow,
    answer: office.answer,
    owedCents: office.owedCents,
    costs: office.costs,
    closedOn: office.closedOn,
  });
}

const by = (deps: ShortcomingDeps, scope: Scope): { actorId: string; at: string } => ({
  actorId: scope.actor.userId,
  at: new Date(deps.clock.now()).toISOString(),
});
const known = (): Promise<null> => Promise.resolve(null);

export async function addShortcoming(
  deps: ShortcomingDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly file: ShortcomingView; readonly replayed: boolean }>> {
  const scope = await scopeOf(deps, actor);
  if (!scope.ok) return scope;
  const body = asBody(raw);
  const id = body['id'];
  const existing = typeof id === 'string' && UUID.test(id) ? await deps.shortcomings.get(id) : null;
  if (existing !== null && !covers(scope.value, existing.worksiteId))
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const fields = await fieldsOf(deps, scope.value, body, existing);
  if (!fields.ok) return fields;
  const added = await addRecord(
    deps.shortcomings,
    raw,
    () => ({ ok: true, fields: fields.value }),
    known,
    SHORTCOMINGS_MAX,
    by(deps, scope.value),
  );
  return added.ok
    ? ok({ file: view(scope.value, added.value.record), replayed: added.value.replayed })
    : added;
}

export async function updateShortcoming(
  deps: ShortcomingDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly file: ShortcomingView }>> {
  const scope = await scopeOf(deps, actor);
  if (!scope.ok) return scope;
  const existing = UUID.test(id) ? await deps.shortcomings.get(id) : null;
  if (existing === null || !covers(scope.value, existing.worksiteId))
    return fail({ kind: 'not-found' });
  // What a sent letter says stays as it was, except for the office.
  if (scope.value.sites !== null && (existing.sentOn !== null || existing.closedOn !== null))
    return fail({ kind: 'conflict', reason: 'already-sent' });
  const fields = await fieldsOf(deps, scope.value, asBody(raw), existing);
  if (!fields.ok) return fields;
  const saved = await updateRecord(
    deps.shortcomings,
    id,
    raw,
    () => ({ ok: true, fields: fields.value }),
    known,
    by(deps, scope.value),
  );
  return saved.ok ? ok({ file: view(scope.value, saved.value.record) }) : saved;
}

/** Removes a file recorded by mistake; administrators only. */
export async function removeShortcoming(
  deps: ShortcomingDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) &&
    (await deps.shortcomings.remove(
      id,
      allowed.value.userId,
      new Date(deps.clock.now()).toISOString(),
    ))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
