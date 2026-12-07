/**
 * Itemised quotations (B1, ADR 0058). Administrators prepare a quotation for a project as
 * numbered versions of lines, send a version for review, and record the customer's acceptance or
 * refusal. Supervisors and workers read nothing (403): a quotation holds the company's cost rates
 * and margins. The browser works out totals for display; the server recomputes every line and
 * total by the same rule, keeps only drafts changeable, freezes an accepted version as the
 * project budget, and audits each change without amounts or text.
 */
import {
  budgetRevision,
  canMove,
  LINES_PER_REVISION,
  QUOTATIONS_PER_PROJECT,
  quotationTotals,
  readLines,
  readTaxCode,
  readTitle,
  REVISIONS_PER_QUOTATION,
  toLine,
  type Quotation,
  type QuotationLine,
  type QuotationRevision,
  type QuotationTotals,
  type RevisionState,
  type Problem,
  type TaxCode,
} from '../domain/quotations';
import { hasPermission } from '../domain/roles';
import type { Project } from '../domain/sites';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

/** Totals stored when a version is sent; null on a draft. */
export interface StoredTotals {
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
  readonly costCents: number | null;
}

export interface StoredRevision extends QuotationRevision {
  readonly totals: StoredTotals | null;
}

export interface QuotationStore {
  listTaxCodes(): Promise<TaxCode[]>;
  getTaxCode(id: string): Promise<TaxCode | null>;
  /** 'duplicate' when the id exists. */
  createTaxCode(actorId: string, code: TaxCode, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  updateTaxCode(
    actorId: string,
    code: TaxCode,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  listQuotations(): Promise<Quotation[]>;
  getQuotation(id: string): Promise<Quotation | null>;
  countForProject(projectId: string): Promise<number>;
  /** Every version, or one quotation's, by number. */
  listRevisions(quotationId?: string): Promise<StoredRevision[]>;
  getRevision(id: string): Promise<StoredRevision | null>;
  listLines(revisionId: string): Promise<QuotationLine[]>;
  /** The versions the given line ids belong to, for ids that exist. */
  lineOwners(ids: readonly string[]): Promise<ReadonlyMap<string, string>>;
  /** The quotation and its first draft together; 'duplicate' when either id exists. */
  createQuotation(
    actorId: string,
    quotation: Quotation,
    revision: QuotationRevision,
    now: string,
  ): Promise<'created' | 'duplicate'>;
  /** A new draft with its copied lines; 'duplicate' when the id or number exists or one is open. */
  createRevision(
    actorId: string,
    revision: QuotationRevision,
    lines: readonly QuotationLine[],
    now: string,
  ): Promise<'created' | 'duplicate'>;
  /** Replaces a draft's title and lines; false when it is no longer that version of a draft. */
  saveDraft(
    actorId: string,
    revision: QuotationRevision,
    lines: readonly QuotationLine[],
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Moves a version to its next state; false when the stored version no longer matches. */
  move(
    actorId: string,
    revision: StoredRevision,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

export interface QuotationDeps {
  readonly quotations: QuotationStore;
  readonly sites: { getProject(id: string): Promise<Project | null> };
  readonly clock: Clock;
  /** Ids for lines copied into an amendment. */
  readonly newId: () => string;
}

/** A version with its lines and totals recomputed from them. */
export interface RevisionView extends StoredRevision {
  readonly lines: readonly QuotationLine[];
  readonly computed: QuotationTotals;
}

export interface QuotationSummary extends Quotation {
  readonly revisions: readonly StoredRevision[];
  /** The accepted version with the highest number, or null. */
  readonly budgetRevisionId: string | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const versionOf = (body: Body): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) ? version : null;
};

function office(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'quotations:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

const isProblem = (value: unknown): value is Problem =>
  typeof value === 'object' && value !== null && 'field' in value && 'reason' in value;

// --- Tax codes --------------------------------------------------------------------------------

export async function listTaxCodes(
  deps: QuotationDeps,
  actor: Actor | null,
): Promise<Result<{ readonly taxCodes: TaxCode[] }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  return ok({ taxCodes: await deps.quotations.listTaxCodes() });
}

/** Records the company's own tax code; the same request again returns it. */
export async function addTaxCode(
  deps: QuotationDeps,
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
  if (isProblem(read)) return fail({ kind: 'invalid', ...read });
  const existing = await deps.quotations.getTaxCode(id);
  if (existing !== null)
    return existing.label === read.label && existing.rateBasisPoints === read.rateBasisPoints
      ? ok({ taxCode: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const taxCode: TaxCode = { id, ...read, archived: false, version: 1 };
  if (
    (await deps.quotations.createTaxCode(allowed.value.userId, taxCode, deps.clock.now())) ===
    'duplicate'
  )
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ taxCode, replayed: false });
}

/** Archives or restores a code. Its label and rate never change: another rate is another code. */
export async function updateTaxCode(
  deps: QuotationDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<TaxCode>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.quotations.getTaxCode(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  for (const field of ['label', 'rateBasisPoints'] as const)
    if (body[field] !== undefined && body[field] !== current[field])
      return fail({ kind: 'invalid', field, reason: 'not-allowed' });
  const archived = body['archived'];
  if (typeof archived !== 'boolean')
    return fail({ kind: 'invalid', field: 'archived', reason: 'required' });
  const taxCode: TaxCode = { ...current, archived, version: current.version + 1 };
  if (
    !(await deps.quotations.updateTaxCode(allowed.value.userId, taxCode, version, deps.clock.now()))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(taxCode);
}

// --- Quotations -------------------------------------------------------------------------------

function summarise(
  quotations: readonly Quotation[],
  revisions: readonly StoredRevision[],
): QuotationSummary[] {
  return quotations.map((quotation) => {
    const own = revisions.filter((each) => each.quotationId === quotation.id);
    return { ...quotation, revisions: own, budgetRevisionId: budgetRevision(own)?.id ?? null };
  });
}

/** Every quotation with its versions and stored totals, without lines. */
export async function listQuotations(
  deps: QuotationDeps,
  actor: Actor | null,
): Promise<Result<{ readonly quotations: QuotationSummary[] }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const [quotations, revisions] = await Promise.all([
    deps.quotations.listQuotations(),
    deps.quotations.listRevisions(),
  ]);
  return ok({ quotations: summarise(quotations, revisions) });
}

async function view(deps: QuotationDeps, revision: StoredRevision): Promise<RevisionView> {
  const lines = await deps.quotations.listLines(revision.id);
  return { ...revision, lines, computed: quotationTotals(lines) };
}

/** One quotation with every version, its lines and totals. */
export async function getQuotation(
  deps: QuotationDeps,
  actor: Actor | null,
  id: string,
): Promise<
  Result<{
    readonly quotation: Quotation;
    readonly budgetRevisionId: string | null;
    readonly revisions: RevisionView[];
  }>
> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const quotation = UUID.test(id) ? await deps.quotations.getQuotation(id) : null;
  if (quotation === null) return fail({ kind: 'not-found' });
  const revisions = await deps.quotations.listRevisions(id);
  return ok({
    quotation,
    budgetRevisionId: budgetRevision(revisions)?.id ?? null,
    revisions: await Promise.all(revisions.map((each) => view(deps, each))),
  });
}

/** Starts a quotation for a project with an empty first draft; the browser chooses both ids. */
export async function addQuotation(
  deps: QuotationDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly quotation: QuotationSummary; readonly replayed: boolean }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const revisionId = body['revisionId'];
  if (typeof revisionId !== 'string' || !UUID.test(revisionId) || revisionId === id)
    return fail({ kind: 'invalid', field: 'revisionId', reason: 'uuid' });
  const projectId = body['projectId'];
  if (typeof projectId !== 'string')
    return fail({ kind: 'invalid', field: 'projectId', reason: 'required' });
  const title = readTitle(body['title']);
  if (isProblem(title)) return fail({ kind: 'invalid', ...title });

  const existing = await deps.quotations.getQuotation(id);
  if (existing !== null) {
    const revisions = await deps.quotations.listRevisions(id);
    return existing.projectId === projectId && revisions[0]?.id === revisionId
      ? ok({ quotation: summarise([existing], revisions)[0] as QuotationSummary, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const project = UUID.test(projectId) ? await deps.sites.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  if ((await deps.quotations.countForProject(projectId)) >= QUOTATIONS_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-quotations' });

  const now = deps.clock.now();
  const quotation: Quotation = { id, projectId, createdAt: now };
  const revision: QuotationRevision = {
    id: revisionId,
    quotationId: id,
    number: 1,
    basedOnId: null,
    title,
    state: 'draft',
    version: 1,
    createdBy: allowed.value.userId,
    createdAt: now,
    sentAt: null,
    decidedAt: null,
    decidedBy: null,
  };
  if (
    (await deps.quotations.createQuotation(allowed.value.userId, quotation, revision, now)) ===
    'duplicate'
  )
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({
    quotation: summarise([quotation], [{ ...revision, totals: null }])[0] as QuotationSummary,
    replayed: false,
  });
}

/**
 * An amendment: a new draft with the next number that copies the lines of the version it is
 * based on, each new line naming the line it came from. The version it is based on is never
 * changed. Refused while another version is open.
 */
export async function amendQuotation(
  deps: QuotationDeps,
  actor: Actor | null,
  quotationId: string,
  raw: unknown,
): Promise<Result<{ readonly revision: RevisionView; readonly replayed: boolean }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const quotation = UUID.test(quotationId) ? await deps.quotations.getQuotation(quotationId) : null;
  if (quotation === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const basedOnId = body['basedOnId'];
  if (typeof basedOnId !== 'string')
    return fail({ kind: 'invalid', field: 'basedOnId', reason: 'required' });

  const existing = await deps.quotations.getRevision(id);
  if (existing !== null)
    return existing.quotationId === quotationId && existing.basedOnId === basedOnId
      ? ok({ revision: await view(deps, existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const revisions = await deps.quotations.listRevisions(quotationId);
  const base = revisions.find((each) => each.id === basedOnId);
  if (base === undefined) return fail({ kind: 'invalid', field: 'basedOnId', reason: 'unknown' });
  if (revisions.some((each) => each.state === 'draft' || each.state === 'in-review'))
    return fail({ kind: 'conflict', reason: 'version-open' });
  if (revisions.length >= REVISIONS_PER_QUOTATION)
    return fail({ kind: 'conflict', reason: 'too-many-versions' });

  const now = deps.clock.now();
  const revision: QuotationRevision = {
    id,
    quotationId,
    number: Math.max(...revisions.map((each) => each.number)) + 1,
    basedOnId,
    title: base.title,
    state: 'draft',
    version: 1,
    createdBy: allowed.value.userId,
    createdAt: now,
    sentAt: null,
    decidedAt: null,
    decidedBy: null,
  };
  const lines = (await deps.quotations.listLines(basedOnId)).map((line) => ({
    ...line,
    id: deps.newId(),
    revisionId: id,
    sourceLineId: line.id,
  }));
  if (
    (await deps.quotations.createRevision(allowed.value.userId, revision, lines, now)) ===
    'duplicate'
  )
    return fail({ kind: 'conflict', reason: 'version-open' });
  return ok({ revision: await view(deps, { ...revision, totals: null }), replayed: false });
}

/**
 * Saves a draft's title and all its lines against the version read. The server copies each tax
 * code and recomputes every amount; a line keeps the line it was copied from when its id stays.
 */
export async function saveDraft(
  deps: QuotationDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<RevisionView>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.quotations.getRevision(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (current.state !== 'draft') return fail({ kind: 'conflict', reason: 'not-a-draft' });
  const title = body['title'] === undefined ? current.title : readTitle(body['title']);
  if (isProblem(title)) return fail({ kind: 'invalid', ...title });
  const inputs = readLines(body['lines']);
  if (isProblem(inputs)) return fail({ kind: 'invalid', ...inputs });

  const codes = new Map((await deps.quotations.listTaxCodes()).map((code) => [code.id, code]));
  const owners = await deps.quotations.lineOwners(inputs.map((line) => line.id));
  const previous = new Map((await deps.quotations.listLines(id)).map((line) => [line.id, line]));
  const lines: QuotationLine[] = [];
  for (const [index, input] of inputs.entries()) {
    const owner = owners.get(input.id);
    if (owner !== undefined && owner !== id)
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    const code = codes.get(input.taxCodeId);
    const kept = previous.get(input.id);
    // A line already on the draft may keep an archived code; a new or changed one may not.
    if (code === undefined || (code.archived && kept?.taxCodeId !== code.id))
      return fail({ kind: 'invalid', field: `lines[${index}].taxCodeId`, reason: 'unknown' });
    lines.push(toLine(input, id, index + 1, kept?.sourceLineId ?? null, code));
  }
  if (lines.length > LINES_PER_REVISION)
    return fail({ kind: 'invalid', field: 'lines', reason: 'too-many-lines' });
  const revision: QuotationRevision = { ...current, title, version: current.version + 1 };
  if (
    !(await deps.quotations.saveDraft(
      allowed.value.userId,
      revision,
      lines,
      version,
      deps.clock.now(),
    ))
  )
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ ...revision, totals: null, lines, computed: quotationTotals(lines) });
}

const MOVES: ReadonlySet<string> = new Set(['in-review', 'accepted', 'rejected']);

/**
 * Sends a draft for review, or records the customer's acceptance or refusal of a sent version.
 * Sending stores the recomputed totals; an accepted version is frozen and becomes the project
 * budget. Repeating the same move against the same version answers the stored version.
 */
export async function moveRevision(
  deps: QuotationDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<RevisionView & { readonly replayed: boolean }>> {
  const allowed = office(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.quotations.getRevision(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const target = body['state'];
  if (typeof target !== 'string' || !MOVES.has(target))
    return fail({ kind: 'invalid', field: 'state', reason: 'unknown-state' });
  const to = target as RevisionState;
  // The same move again, answered by the version it made.
  if (current.state === to && current.version === version + 1)
    return ok({ ...(await view(deps, current)), replayed: true });
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  if (!canMove(current.state, to)) return fail({ kind: 'conflict', reason: 'invalid-transition' });

  const lines = await deps.quotations.listLines(id);
  if (to === 'in-review' && lines.length === 0)
    return fail({ kind: 'conflict', reason: 'no-lines' });
  const now = deps.clock.now();
  const computed = quotationTotals(lines);
  const moved: StoredRevision = {
    ...current,
    state: to,
    version: current.version + 1,
    ...(to === 'in-review'
      ? {
          sentAt: now,
          totals: {
            netCents: computed.netCents,
            taxCents: computed.taxCents,
            grossCents: computed.grossCents,
            costCents: computed.costCents,
          },
        }
      : { decidedAt: now, decidedBy: allowed.value.userId }),
  };
  if (!(await deps.quotations.move(allowed.value.userId, moved, version, now)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ ...moved, lines, computed, replayed: false });
}
