/**
 * "Declare in Catena" on a project's chain (BC33, ADR 0187), for administrators only: adds one
 * subcontractor to a declaration that Catena already has. Flie first reads Catena, so that what it
 * sends fits what is there; it writes the attempt down before it sends, sends once, and never calls
 * something declared before Catena said so. After a lost answer a person looks it up.
 */
import type { ChainParty } from '../domain/chain';
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import { readDeclarationReference } from '../domain/declarations';
import { hasPermission } from '../domain/roles';
import type {
  CatenaAnswer,
  CatenaCodes,
  CatenaDeclarer,
  CatenaFailure,
  CatenaRelationship,
  DeclareAnswer,
  SubcontractorFacts,
} from './catena-ports';
import type { ChainDeps } from './chain';
import type { Actor } from './identity-ports';
import { fail, ok, type Failure, type Result } from './result';

/**
 *   unconfirmed: written before it is sent, and kept while nobody knows what came of it.
 *   declared: Catena gave it an id, or a person found it there.
 *   refused: RSZ refused it, or nothing was sent.
 *   absent: a person looked and Catena does not have it.
 */
export type CatenaDeclarationState = 'unconfirmed' | 'declared' | 'refused' | 'absent';

export interface CatenaSubmission extends SubcontractorFacts {
  readonly id: string;
  readonly projectId: string;
  readonly partyId: string;
  readonly state: CatenaDeclarationState;
  /** The last part of RSZ's problem type, or why there was no answer. */
  readonly failure: string | null;
  readonly relationshipId: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CatenaSubmissionStore {
  /** Newest first. */
  list(projectId: string): Promise<CatenaSubmission[]>;
  get(id: string): Promise<CatenaSubmission | null>;
  /** 'taken' when this company in the chain has one that is declared or may be. */
  add(value: CatenaSubmission, actorId: string): Promise<'added' | 'taken'>;
  /**
   * Writes the answer over an unconfirmed one; false when another answer came first. One that is
   * declared is also recorded on the company in the chain, with the day it was sent.
   */
  answer(value: CatenaSubmission, sentOn: LocalDate, actorId: string): Promise<boolean>;
}

export interface CatenaDeclareDeps extends Pick<ChainDeps, 'store' | 'chain' | 'clock'> {
  readonly submissions: CatenaSubmissionStore;
  /** Null unless this installation can declare. */
  readonly declarer: CatenaDeclarer | null;
}

export type CatenaOutcome =
  | { readonly outcome: 'recorded'; readonly submission: CatenaSubmission }
  /** Catena has these lines for the company; empty when it has none. Nothing was changed. */
  | { readonly outcome: 'found'; readonly found: readonly CatenaRelationship[] }
  /** Catena could not be read, so nothing was sent or changed. */
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure };

/** A lost request can still arrive a little later, so "not there" counts only after this. */
export const SETTLE_AFTER_MS = 10 * 60_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const RELATIONSHIP = /^[a-z0-9]+(\.[a-z0-9]+)*$/;
const CODE = /^[A-Za-z0-9_]{1,50}$/;
const MAX_CODES = 50;

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const conflict = (reason: string): Failure => ({ kind: 'conflict', reason });
const invalid = (field: string, reason: string): Failure => ({ kind: 'invalid', field, reason });
const nowOf = (deps: CatenaDeclareDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const isProject = async (deps: CatenaDeclareDeps, id: string): Promise<boolean> =>
  UUID.test(id) && (await deps.store.getProject(id)) !== null;

export async function listCatenaSubmissions(
  deps: CatenaDeclareDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<{ readonly canDeclare: boolean; readonly submissions: readonly CatenaSubmission[] }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await isProject(deps, projectId))) return fail({ kind: 'not-found' });
  return ok({
    canDeclare: deps.declarer !== null,
    submissions: await deps.submissions.list(projectId),
  });
}

export type CatenaCodesReading =
  | { readonly outcome: 'codes'; readonly codes: CatenaCodes }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure };

/** The activities and risks a person chooses from, as RSZ lists them now. */
export async function readCatenaCodes(
  deps: CatenaDeclareDeps,
  actor: Actor | null,
): Promise<Result<CatenaCodesReading>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (deps.declarer === null) return fail(conflict('catena-off'));
  const codes = await deps.declarer.codes();
  return ok(
    codes.kind === 'read'
      ? { outcome: 'codes', codes: codes.value }
      : { outcome: 'failed', failure: codes },
  );
}

interface Asked {
  readonly id: string;
  readonly partyId: string;
  readonly reference: string;
  readonly parentId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly activities: readonly string[];
  readonly risks: readonly string[];
}

function codesOf(raw: unknown): readonly string[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_CODES) return null;
  const codes = raw.filter((item): item is string => typeof item === 'string' && CODE.test(item));
  return codes.length === raw.length && new Set(codes).size === codes.length ? codes : null;
}

function readAsked(raw: unknown): Result<Asked> {
  const body = asBody(raw);
  const { id, partyId, parentId, startsOn } = body;
  const endsOn = body['endsOn'] ?? null;
  if (typeof id !== 'string' || !UUID.test(id)) return fail(invalid('id', 'uuid'));
  if (typeof partyId !== 'string' || !UUID.test(partyId)) return fail(invalid('partyId', 'uuid'));
  const typed = body['reference'];
  const reference = typeof typed === 'string' ? readDeclarationReference(typed) : null;
  if (reference === null) return fail(invalid('reference', 'format'));
  if (typeof parentId !== 'string' || parentId.length > 200 || !RELATIONSHIP.test(parentId))
    return fail(invalid('parentId', 'format'));
  if (!isLocalDate(startsOn)) return fail(invalid('startsOn', 'required'));
  if (endsOn !== null && !isLocalDate(endsOn)) return fail(invalid('endsOn', 'date'));
  if (endsOn !== null && endsOn < startsOn) return fail(invalid('endsOn', 'before-start'));
  const activities = codesOf(body['activities']);
  // RSZ asks at least one for works on immovable property, the only ones Flie declares.
  if (activities === null || activities.length === 0)
    return fail(invalid('activities', 'required'));
  const risks = codesOf(body['risks'] ?? []);
  if (risks === null) return fail(invalid('risks', 'format'));
  return ok({ id, partyId, reference, parentId, startsOn, endsOn, activities, risks });
}

const sameRequest = (kept: CatenaSubmission, asked: Asked, projectId: string): boolean =>
  kept.projectId === projectId &&
  kept.partyId === asked.partyId &&
  kept.contractReference.startsWith(`${asked.reference}/`) &&
  kept.parentId === asked.parentId &&
  kept.startsOn === asked.startsOn &&
  kept.endsOn === asked.endsOn &&
  kept.activities.join() === asked.activities.join() &&
  kept.risks.join() === asked.risks.join();

interface Numbers {
  readonly company: string;
  readonly hirer: string;
  readonly own: string;
}

/** The company numbers behind a line of the chain, or what Flie lacks to declare it. */
function numbersOf(
  parties: readonly ChainParty[],
  asked: Pick<Asked, 'partyId' | 'reference'>,
): Result<Numbers> {
  const party = parties.find((item) => item.id === asked.partyId);
  if (party === undefined || party.role !== 'subcontractor') return fail({ kind: 'not-found' });
  if (party.companyNumber === null) return fail(conflict('company-number'));
  const hirer = parties.find((item) => item.id === party.parentId)?.companyNumber ?? null;
  if (hirer === null) return fail(conflict('hirer-number'));
  const own = parties.find((item) => item.ownCompany)?.companyNumber ?? null;
  if (own === null) return fail(conflict('own-company-number'));
  // Declared elsewhere: a person sorts that out first, so no reference is lost.
  if (party.declarationStatus === 'declared' && party.declarationReference !== asked.reference)
    return fail(conflict('other-reference'));
  return ok({ company: party.companyNumber, hirer, own });
}

const outside = (day: LocalDate, line: CatenaRelationship): boolean =>
  (line.startsOn !== null && day < line.startsOn) || (line.endsOn !== null && day > line.endsOn);

/** Reads Catena and says why this cannot be declared, or under which contract it can. */
async function fits(
  declarer: CatenaDeclarer,
  asked: Asked,
  numbers: Numbers,
): Promise<CatenaAnswer<Failure | { readonly kind: 'fits'; readonly contract: string }>> {
  const [declaration, parent] = await Promise.all([
    declarer.declaration(asked.reference),
    declarer.relationship(asked.parentId),
  ]);
  if (declaration.kind !== 'read') return declaration;
  if (parent.kind !== 'read') return parent;
  const refused = (value: Failure) => ({ kind: 'read', value }) as const;
  if (declaration.value === null) return refused(conflict('not-in-catena'));
  // Ready-mixed concrete has rules of its own, which Flie does not know.
  if (declaration.value.sector === 'delivery') return refused(conflict('delivery'));
  const line = parent.value;
  const contractReference = line?.contractReference ?? null;
  if (
    line === null ||
    contractReference === null ||
    !contractReference.startsWith(`${asked.reference}/`)
  )
    return refused(conflict('hirer-not-in-catena'));
  if (line.company?.companyNumber !== numbers.hirer) return refused(conflict('hirer-differs'));
  if (outside(asked.startsOn, line)) return refused(invalid('startsOn', 'outside-hirer'));
  if (asked.endsOn === null && declaration.value.purpose === 'specific')
    return refused(invalid('endsOn', 'required'));
  if (asked.endsOn !== null && outside(asked.endsOn, line))
    return refused(invalid('endsOn', 'outside-hirer'));

  const hiring = {
    contractReference,
    parentId: asked.parentId,
    companyNumber: numbers.company,
  };
  const [contract, hired] = await Promise.all([
    declarer.contract(contractReference),
    declarer.hired(hiring),
  ]);
  if (contract.kind !== 'read') return contract;
  if (hired.kind !== 'read') return hired;
  // The contractor that declared the works adds the subcontractors, also those of others.
  if (contract.value?.contractor?.companyNumber !== numbers.own)
    return refused(conflict('not-contractor'));
  if (hired.value.length > 0) return refused(conflict('already-in-catena'));
  return { kind: 'read', value: { kind: 'fits', contract: contractReference } };
}

function after(sent: CatenaSubmission, answer: DeclareAnswer, at: string): CatenaSubmission {
  switch (answer.kind) {
    case 'declared':
      return {
        ...sent,
        state: 'declared',
        failure: null,
        relationshipId: answer.relationshipId,
        updatedAt: at,
      };
    case 'refused':
      return { ...sent, state: 'refused', failure: answer.code, updatedAt: at };
    case 'unknown':
      return { ...sent, failure: answer.note, updatedAt: at };
  }
}

/** Writes an answer down, and gives what is recorded now, also when another one came first. */
async function record(
  deps: CatenaDeclareDeps,
  actor: Actor,
  next: CatenaSubmission,
): Promise<Result<CatenaOutcome>> {
  const sentOn = localDateIn(new Date(next.createdAt), 'Europe/Brussels');
  if (await deps.submissions.answer(next, sentOn, actor.userId))
    return ok({ outcome: 'recorded', submission: next });
  const latest = await deps.submissions.get(next.id);
  return latest === null
    ? fail({ kind: 'not-found' })
    : ok({ outcome: 'recorded', submission: latest });
}

/** Adds one company of the chain to a declaration; the id is the browser's, so a repeat is safe. */
export async function declareInCatena(
  deps: CatenaDeclareDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<CatenaOutcome>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await isProject(deps, projectId))) return fail({ kind: 'not-found' });
  const { declarer } = deps;
  if (declarer === null) return fail(conflict('catena-off'));
  const read = readAsked(raw);
  if (!read.ok) return read;
  const asked = read.value;

  const kept = await deps.submissions.get(asked.id);
  if (kept !== null)
    return sameRequest(kept, asked, projectId)
      ? ok({ outcome: 'recorded', submission: kept })
      : fail(conflict('mutation-reused'));

  const numbers = numbersOf(await deps.chain.list(projectId), asked);
  if (!numbers.ok) return numbers;
  const checked = await fits(declarer, asked, numbers.value);
  if (checked.kind !== 'read') return ok({ outcome: 'failed', failure: checked });
  if (checked.value.kind !== 'fits') return fail(checked.value);

  const at = nowOf(deps);
  const submission: CatenaSubmission = {
    id: asked.id,
    projectId,
    partyId: asked.partyId,
    parentId: asked.parentId,
    startsOn: asked.startsOn,
    endsOn: asked.endsOn,
    activities: asked.activities,
    risks: asked.risks,
    contractReference: checked.value.contract,
    companyNumber: numbers.value.company,
    state: 'unconfirmed',
    failure: null,
    relationshipId: null,
    createdAt: at,
    updatedAt: at,
  };
  if ((await deps.submissions.add(submission, allowed.value.userId)) === 'taken')
    return fail(conflict('already-sent'));
  const answer = await declarer.declare(submission);
  return record(deps, allowed.value, after(submission, answer, nowOf(deps)));
}

/**
 * Looks up in Catena what came of an unconfirmed one. With nothing in the body it only shows what
 * is there. A person then says which line it is (`relationshipId`), or that it is not there
 * (`absent`); Flie reads Catena again and accepts only what that shows.
 */
export async function lookUpInCatena(
  deps: CatenaDeclareDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<CatenaOutcome>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const kept = UUID.test(id) ? await deps.submissions.get(id) : null;
  if (kept === null) return fail({ kind: 'not-found' });
  if (kept.state !== 'unconfirmed') return ok({ outcome: 'recorded', submission: kept });
  if (deps.declarer === null) return fail(conflict('catena-off'));
  const hired = await deps.declarer.hired(kept);
  if (hired.kind !== 'read') return ok({ outcome: 'failed', failure: hired });
  const found = hired.value;

  const body = asBody(raw);
  const chosen = body['relationshipId'] ?? null;
  const at = nowOf(deps);
  if (chosen !== null) {
    const line = found.find((item) => item.id === chosen);
    if (line === undefined) return fail(conflict('not-in-catena'));
    const answer = { kind: 'declared', relationshipId: line.id } as const;
    return record(deps, allowed.value, after(kept, answer, at));
  }
  if (body['absent'] !== true) return ok({ outcome: 'found', found });
  if (found.length > 0) return fail(conflict('already-in-catena'));
  if (Date.parse(at) - Date.parse(kept.createdAt) < SETTLE_AFTER_MS)
    return fail(conflict('too-soon'));
  return record(deps, allowed.value, { ...kept, state: 'absent', updatedAt: at });
}
