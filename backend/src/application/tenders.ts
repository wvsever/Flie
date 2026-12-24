/**
 * Public tenders (BC58, ADR 0126): the dates that belong to a quotation priced for a public
 * authority. Administrators only, reads included. The facts are stored with a version and an audit
 * event; no rule on the server reads them, nothing is refused because a day passed, and nothing is
 * filed with or sent to an authority.
 */
import type { Quotation } from '../domain/quotations';
import { hasPermission } from '../domain/roles';
import { readTender, sameTender, type Tender } from '../domain/tenders';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

/** A tender with the project it is for, for the Overview and the project's contract. */
export interface ListedTender extends Tender {
  readonly projectId: string;
}

export interface TenderStore {
  /** The tenders of every quotation, latest last day first; bounded. */
  list(): Promise<ListedTender[]>;
  get(quotationId: string): Promise<Tender | null>;
  /** Writes `value` over the version before it (none for version 1); false when that changed. */
  save(value: Tender, actorId: string, at: string): Promise<boolean>;
  remove(quotationId: string, actorId: string, at: string): Promise<boolean>;
}

export interface TenderDeps {
  readonly tenders: TenderStore;
  readonly quotations: { getQuotation(id: string): Promise<Quotation | null> };
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: TenderDeps): string => new Date(deps.clock.now()).toISOString();

function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'quotations:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** An administrator, and a quotation that exists. */
async function allowedFor(
  deps: TenderDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<Actor>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(quotationId) && (await deps.quotations.getQuotation(quotationId)) !== null
    ? allowed
    : fail({ kind: 'not-found' });
}

export async function listTenders(
  deps: TenderDeps,
  actor: Actor | null,
): Promise<Result<{ readonly tenders: readonly ListedTender[] }>> {
  const allowed = office(actor);
  return allowed.ok ? ok({ tenders: await deps.tenders.list() }) : allowed;
}

export async function getTender(
  deps: TenderDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<{ readonly tender: Tender | null }>> {
  const allowed = await allowedFor(deps, actor, quotationId);
  return allowed.ok ? ok({ tender: await deps.tenders.get(quotationId) }) : allowed;
}

/** Marks a quotation as a public tender (version 0) or changes it; a repeat answers alike. */
export async function saveTender(
  deps: TenderDeps,
  actor: Actor | null,
  quotationId: string,
  raw: unknown,
): Promise<Result<{ readonly tender: Tender }>> {
  const allowed = await allowedFor(deps, actor, quotationId);
  if (!allowed.ok) return allowed;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readTender(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.tenders.get(quotationId);
  if (
    stored !== null &&
    sameTender(stored, read.fields) &&
    (stored.version === version || stored.version === version + 1)
  )
    return ok({ tender: stored });
  const tender: Tender = { quotationId, ...read.fields, version: version + 1 };
  return (stored?.version ?? 0) === version &&
    (await deps.tenders.save(tender, allowed.value.userId, nowOf(deps)))
    ? ok({ tender })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Undoes the marking; the quotation itself stays as it is. */
export async function removeTender(
  deps: TenderDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = await allowedFor(deps, actor, quotationId);
  if (!allowed.ok) return allowed;
  return (await deps.tenders.remove(quotationId, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
