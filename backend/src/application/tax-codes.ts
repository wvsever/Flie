/**
 * The company's own tax codes, for quotation and invoice lines alike (ADR 0067 and ADR 0068,
 * amendments of 23 December 2026). Administrators only; anyone else gets 403, reads included. A
 * code's label and rate never change once made, so a line that names a code keeps meaning what it
 * meant; the printed statement and whether the code is active may change.
 */
import { hasPermission } from '../domain/roles';
import { readInvoiceNote, readTaxCode, type TaxCode } from '../domain/tax-codes';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface TaxCodeStore {
  /** Every code, active ones first. */
  list(): Promise<TaxCode[]>;
  get(id: string): Promise<TaxCode | null>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, code: TaxCode, now: string): Promise<'created' | 'duplicate'>;
  /** Stores the statement and state; false when the stored version no longer matches. */
  update(actorId: string, code: TaxCode, expectedVersion: number, now: string): Promise<boolean>;
}

export interface TaxCodeDeps {
  readonly taxCodes: TaxCodeStore;
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** Whoever prepares quotations or invoices keeps the list: administrators, for both. */
function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'quotations:manage') ||
    hasPermission(actor.role, 'invoices:manage')
    ? ok(actor)
    : fail({ kind: 'forbidden' });
}

export async function listTaxCodes(
  deps: TaxCodeDeps,
  actor: Actor | null,
): Promise<Result<{ readonly taxCodes: TaxCode[] }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  return ok({ taxCodes: await deps.taxCodes.list() });
}

/** Records a code; the same request again returns it. */
export async function addTaxCode(
  deps: TaxCodeDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly taxCode: TaxCode; readonly replayed: boolean }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readTaxCode(body);
  if ('field' in read) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const taxCode: TaxCode = { id, ...read, active: true, version: 1 };
  const replay = async (): Promise<Result<{ taxCode: TaxCode; replayed: boolean }> | null> => {
    const existing = await deps.taxCodes.get(id);
    if (existing === null) return null;
    return existing.label === taxCode.label &&
      existing.rateBasisPoints === taxCode.rateBasisPoints &&
      existing.invoiceNote === taxCode.invoiceNote
      ? ok({ taxCode: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;
  if ((await deps.taxCodes.create(allowed.value.userId, taxCode, deps.clock.now())) === 'duplicate')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ taxCode, replayed: false });
}

/**
 * Switches a code off or on, or changes its printed statement, against the version read. The same
 * request again returns the code. Lines already added keep the statement they were added with.
 */
export async function updateTaxCode(
  deps: TaxCodeDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<TaxCode>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.taxCodes.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  for (const field of ['label', 'rateBasisPoints'] as const)
    if (body[field] !== undefined && body[field] !== current[field])
      return fail({ kind: 'invalid', field, reason: 'not-allowed' });
  const active = body['active'] === undefined ? current.active : body['active'];
  if (typeof active !== 'boolean')
    return fail({ kind: 'invalid', field: 'active', reason: 'boolean' });
  const invoiceNote =
    body['invoiceNote'] === undefined ? current.invoiceNote : readInvoiceNote(body['invoiceNote']);
  if (invoiceNote !== null && typeof invoiceNote !== 'string')
    return fail({ kind: 'invalid', ...invoiceNote });
  const same = active === current.active && invoiceNote === current.invoiceNote;
  if (same && current.version === version + 1) return ok(current);
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  if (same) return fail({ kind: 'conflict', reason: 'no-change' });
  const next: TaxCode = { ...current, active, invoiceNote, version: version + 1 };
  return (await deps.taxCodes.update(allowed.value.userId, next, version, deps.clock.now()))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
