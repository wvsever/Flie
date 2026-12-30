/**
 * Files for the claim when a customer or subcontractor goes bankrupt (BC77, ADR 0136), for
 * administrators only, while the company choice `bankruptcyFiles` is on. Each reading that returns
 * a file is audited, as it may be about a sole trader. While the choice is off nothing is listed,
 * added or changed; a file can still be removed and the period keeps running.
 */
import {
  FILES_MAX,
  readBankruptcyFile,
  sameBankruptcy,
  type BankruptcyFields,
  type BankruptcyFile,
} from '../domain/bankruptcy-files';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface BankruptcyStore {
  /** Open files first, then by the day of the judgment, latest first. */
  list(): Promise<BankruptcyFile[]>;
  get(id: string): Promise<BankruptcyFile | null>;
  count(): Promise<number>;
  /** Whether each of these is an issued invoice of the company. */
  areIssuedInvoices(ids: readonly string[]): Promise<boolean>;
  add(value: BankruptcyFile, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `value.version` is no longer the stored one. */
  update(value: BankruptcyFile, actorId: string, at: string): Promise<boolean>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Records that somebody read the files; written before they are returned. */
  viewed(actorId: string, at: string, files: number): Promise<void>;
}

export interface BankruptcyDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly bankruptcies: BankruptcyStore;
}

export interface BankruptcyFiles {
  readonly enabled: boolean;
  /** Years after it was closed a file is kept. */
  readonly years: number;
  readonly files: readonly BankruptcyFile[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const nowOf = (deps: SiteDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** An administrator while the choice is on, for adding and changing. */
async function writer(deps: BankruptcyDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return (await currentChoices(deps.choices)).bankruptcyFiles
    ? allowed
    : fail({ kind: 'conflict', reason: 'switched-off' });
}

export async function listBankruptcyFiles(
  deps: BankruptcyDeps,
  actor: Actor | null,
): Promise<Result<BankruptcyFiles>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { bankruptcyFiles: enabled, paymentYears: years } = await currentChoices(deps.choices);
  const files = enabled ? await deps.bankruptcies.list() : [];
  if (files.length > 0)
    await deps.bankruptcies.viewed(allowed.value.userId, nowOf(deps), files.length);
  return ok({ enabled, years, files });
}

/** What the warning beside a payment or a reminder needs of an open file, and nothing else. */
export interface BankruptParty {
  readonly companyNumber: string | null;
  readonly partyName: string;
  readonly judgmentOn: string;
}

/**
 * The parties with an open file. Audited as any reading of the files, because a name can be a
 * sole trader's. Empty while the choice is off.
 */
export async function bankruptParties(
  deps: BankruptcyDeps,
  actor: Actor | null,
): Promise<Result<{ readonly parties: readonly BankruptParty[] }>> {
  const listed = await listBankruptcyFiles(deps, actor);
  if (!listed.ok) return listed;
  return ok({
    parties: listed.value.files
      .filter(({ closedOn }) => closedOn === null)
      .map(({ companyNumber, partyName, judgmentOn }) => ({
        companyNumber,
        partyName,
        judgmentOn,
      })),
  });
}

async function readFields(deps: BankruptcyDeps, body: Body): Promise<Result<BankruptcyFields>> {
  const read = readBankruptcyFile(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const invoices = read.fields.lines.flatMap(({ invoiceId }) => invoiceId ?? []);
  return invoices.length === 0 || (await deps.bankruptcies.areIssuedInvoices(invoices))
    ? ok(read.fields)
    : fail({ kind: 'invalid', field: 'lines', reason: 'invoice' });
}

/** Starts a file. The browser chooses the id, so a repeated request returns the same one. */
export async function addBankruptcyFile(
  deps: BankruptcyDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly file: BankruptcyFile; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = await readFields(deps, body);
  if (!read.ok) return read;
  const existing = await deps.bankruptcies.get(id);
  if (existing !== null)
    return sameBankruptcy(existing, read.value)
      ? ok({ file: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.bankruptcies.count()) >= FILES_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const file: BankruptcyFile = { id, ...read.value, version: 1 };
  return (await deps.bankruptcies.add(file, allowed.value.userId, nowOf(deps))) === 'added'
    ? ok({ file, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces a file's fields and lines against the version read; the same again changes nothing. */
export async function updateBankruptcyFile(
  deps: BankruptcyDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly file: BankruptcyFile }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const existing = UUID.test(id) ? await deps.bankruptcies.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = await readFields(deps, body);
  if (!read.ok) return read;
  if (sameBankruptcy(existing, read.value)) return ok({ file: existing });
  const next: BankruptcyFile = { id, ...read.value, version };
  return (await deps.bankruptcies.update(next, allowed.value.userId, nowOf(deps)))
    ? ok({ file: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a file, also while the choice is off; the audit keeps that it was there. */
export async function removeBankruptcyFile(
  deps: BankruptcyDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.bankruptcies.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
