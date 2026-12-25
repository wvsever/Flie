/**
 * The chain of companies on a project, recorded by hand (BC2, ADR 0030): the client, the main
 * contractor and the subcontractors, who hired whom, and what a person recorded about each
 * contract's declaration of works. The declaration-of-works rule counts its subcontractors
 * (ADR 0042). Pure functions, no I/O.
 */
import type { Subcontractors } from './compliance';
import { isLocalDate, type LocalDate } from './dates';
import { readDeclarationReference } from './declarations';

export const CHAIN_ROLES = ['client', 'main-contractor', 'subcontractor'] as const;
export type ChainRole = (typeof CHAIN_ROLES)[number];
export const DECLARATION_STATUSES = ['not-declared', 'declared', 'not-required'] as const;
export type DeclarationStatus = (typeof DECLARATION_STATUSES)[number];
/**
 * The clauses the law asks for in a contract with a subcontractor (BC4, ADR 0030 amendment of
 * 24 December 2026): it keeps its safety duties on the site, and the other party may take the
 * measures at its cost when it does not (Welfare Act of 4 August 1996, art. 29, 2°, a and b); it
 * registers attendance and sends it on (royal decree of 11 February 2014, art. 12), and which
 * means of registration the site takes (art. 16).
 */
export const CONTRACT_CLAUSES = [
  'safety-duties',
  'safety-own-measures',
  'attendance-duty',
  'attendance-means',
] as const;
export type ContractClause = (typeof CONTRACT_CLAUSES)[number];
/** Parties per project; a chain longer than this is not a construction site's. */
export const PARTIES_PER_PROJECT = 100;
const CENTS_MAX = 1_000_000_000_000;

export interface ChainParty {
  readonly id: string;
  readonly projectId: string;
  readonly parentId: string | null;
  readonly role: ChainRole;
  readonly name: string;
  readonly companyNumber: string | null;
  readonly ownCompany: boolean;
  readonly contractValueExclVatCents: number | null;
  readonly startsOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
  /** Null for the client, which has no contract above it. */
  readonly declarationStatus: DeclarationStatus | null;
  readonly declarationReference: string | null;
  readonly declaredOn: LocalDate | null;
  readonly declarationNote: string | null;
  /**
   * What an administrator recorded: the written contract with the party that hired this one lists
   * the instructions the user company may give the other's workers (Act of 24 July 1987, art. 31;
   * ADR 0047 amendment of 7 December 2026). False for the client, which has no contract above it.
   */
  readonly instructionsClause: boolean;
  readonly instructionsClauseOn: LocalDate | null;
  readonly instructionsClauseReference: string | null;
  /** The clauses an administrator ticked; one left out is not recorded. Subcontractors only. */
  readonly contractClauses: readonly ContractClause[];
  /**
   * What the company received from a company it hired directly on a Flemish project (ADR 0031
   * amendment of 23 December 2026): the written statement, and the documents asked for, complete
   * or reported missing. Days only; null for the client.
   */
  readonly statementReceivedOn: LocalDate | null;
  readonly evidenceAskedOn: LocalDate | null;
  readonly evidenceCompleteOn: LocalDate | null;
  readonly evidenceReportedOn: LocalDate | null;
  /** Day both signed the statement on wages due (art. 35/6/3), and where it is kept. */
  readonly wageStatementSignedOn: LocalDate | null;
  readonly wageStatementReference: string | null;
  readonly version: number;
}

/**
 * A Belgian company number as typed ("0123.456.749", "BE 0123456749"), as its 10 digits; null
 * when it is not one. The last two digits are 97 minus the first eight modulo 97.
 */
export function readCompanyNumber(raw: string): string | null {
  const digits = raw.replace(/^\s*BE/i, '').replace(/[\s.]/g, '');
  if (!/^[01]\d{9}$/.test(digits)) return null;
  const check = 97 - (Number(digits.slice(0, 8)) % 97);
  return check === Number(digits.slice(8)) ? digits : null;
}

export type Problem = { readonly field: string; readonly reason: string };
type Fields = Omit<ChainParty, 'id' | 'projectId' | 'version'>;

const text = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined) return undefined;
  if (raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/**
 * Reads a party's fields over what is stored (`current`, absent for a new party). A field left
 * out keeps its value; null clears an optional one. The server checks the chain separately.
 * `today` is the latest day a statement or its documents can have been received.
 */
export function readParty(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
  current?: Fields,
): { readonly ok: true; readonly fields: Fields } | ({ readonly ok: false } & Problem) {
  const bad = (field: string, reason: string): { ok: false } & Problem => ({
    ok: false,
    field,
    reason,
  });
  const role = body['role'] ?? current?.role;
  if (typeof role !== 'string' || !(CHAIN_ROLES as readonly string[]).includes(role))
    return bad('role', 'unknown-role');
  const name = body['name'] === undefined ? current?.name : text(body['name'], 120);
  if (typeof name !== 'string') return bad('name', 'required');

  let companyNumber = current?.companyNumber ?? null;
  if (body['companyNumber'] !== undefined) {
    if (body['companyNumber'] === null || body['companyNumber'] === '') companyNumber = null;
    else if (typeof body['companyNumber'] !== 'string')
      return bad('companyNumber', 'company-number');
    else {
      companyNumber = readCompanyNumber(body['companyNumber']);
      if (companyNumber === null) return bad('companyNumber', 'company-number');
    }
  }
  const ownCompany = body['ownCompany'] ?? current?.ownCompany ?? false;
  if (typeof ownCompany !== 'boolean') return bad('ownCompany', 'boolean');

  let contractValueExclVatCents = current?.contractValueExclVatCents ?? null;
  if (body['contractValueExclVatCents'] !== undefined) {
    const cents = body['contractValueExclVatCents'];
    if (cents === null) contractValueExclVatCents = null;
    else if (
      typeof cents === 'number' &&
      Number.isSafeInteger(cents) &&
      cents >= 0 &&
      cents <= CENTS_MAX
    )
      contractValueExclVatCents = cents;
    else return bad('contractValueExclVatCents', 'range');
  }
  const date = (
    key: string,
    fallback: LocalDate | null,
  ): { readonly valid: true; readonly value: LocalDate | null } | { readonly valid: false } => {
    const raw = body[key];
    if (raw === undefined) return { valid: true, value: fallback };
    if (raw === null || raw === '') return { valid: true, value: null };
    return isLocalDate(raw) ? { valid: true, value: raw } : { valid: false };
  };
  const starts = date('startsOn', current?.startsOn ?? null);
  if (!starts.valid) return bad('startsOn', 'date');
  const ends = date('endsOn', current?.endsOn ?? null);
  if (!ends.valid) return bad('endsOn', 'date');
  const startsOn = starts.value;
  const endsOn = ends.value;
  if (startsOn !== null && endsOn !== null && endsOn < startsOn)
    return bad('endsOn', 'before-start');

  // The declaration and the instructions clause belong to a contract, so the client has neither.
  if (role === 'client')
    return {
      ok: true,
      fields: {
        parentId: null,
        role,
        name,
        companyNumber,
        ownCompany,
        contractValueExclVatCents,
        startsOn,
        endsOn,
        declarationStatus: null,
        declarationReference: null,
        declaredOn: null,
        declarationNote: null,
        instructionsClause: false,
        instructionsClauseOn: null,
        instructionsClauseReference: null,
        contractClauses: [],
        ...NO_STATEMENT,
        ...NO_WAGE_STATEMENT,
      },
    };
  const statement = readStatement(body, today, current);
  if (!statement.ok) return statement;
  const wages = readWageStatement(body, today, current);
  if (!wages.ok) return wages;
  const clause = readClause(body, current);
  if (!clause.ok) return clause;
  const contractClauses = readContractClauses(body['contractClauses'], current?.contractClauses);
  if (contractClauses === null) return bad('contractClauses', 'unknown-clause');
  const status = body['declarationStatus'] ?? current?.declarationStatus ?? 'not-declared';
  if (typeof status !== 'string' || !(DECLARATION_STATUSES as readonly string[]).includes(status))
    return bad('declarationStatus', 'unknown-status');
  const declarationStatus = status as DeclarationStatus;
  // The same 13-character rule as a site's declaration (ADR 0030 amendment of 4 December
  // 2026), checked only when the contract is recorded as declared; a reference stored before
  // the rule is kept until it is typed again.
  let reference = current?.declarationReference ?? null;
  const typed = body['declarationReference'];
  if (typed !== undefined) {
    if (typed !== null && typeof typed !== 'string') return bad('declarationReference', 'format');
    const read = typed === null || typed.trim() === '' ? null : readDeclarationReference(typed);
    if (read === null && typed !== null && typed.trim() !== '' && declarationStatus === 'declared')
      return bad('declarationReference', 'format');
    reference = read;
  }
  const declared = date('declaredOn', current?.declaredOn ?? null);
  if (!declared.valid) return bad('declaredOn', 'date');
  const declaredOn = declared.value;
  const note =
    body['declarationNote'] === undefined
      ? (current?.declarationNote ?? null)
      : text(body['declarationNote'], 160);
  if (note === undefined) return bad('declarationNote', 'length');
  // What each status needs, and nothing it does not.
  if (declarationStatus === 'declared' && (reference === null || declaredOn === null))
    return bad(reference === null ? 'declarationReference' : 'declaredOn', 'required');
  // Why a declaration is not required is the office's own note, optional: no duty asks for it.
  const parentId = body['parentId'] ?? current?.parentId;
  if (typeof parentId !== 'string') return bad('parentId', 'required');
  return {
    ok: true,
    fields: {
      parentId,
      role: role as ChainRole,
      name,
      companyNumber,
      ownCompany,
      contractValueExclVatCents,
      startsOn,
      endsOn,
      declarationStatus,
      declarationReference: declarationStatus === 'declared' ? reference : null,
      declaredOn: declarationStatus === 'declared' ? declaredOn : null,
      declarationNote: declarationStatus === 'not-required' ? note : null,
      // The main contractor's own contract is with the client, whom these articles do not name.
      contractClauses: role === 'subcontractor' ? contractClauses : [],
      ...clause.fields,
      ...statement.fields,
      ...wages.fields,
    },
  };
}

type StatementFields = Pick<
  ChainParty,
  'statementReceivedOn' | 'evidenceAskedOn' | 'evidenceCompleteOn' | 'evidenceReportedOn'
>;
const NO_STATEMENT: StatementFields = {
  statementReceivedOn: null,
  evidenceAskedOn: null,
  evidenceCompleteOn: null,
  evidenceReportedOn: null,
};

/**
 * Reads the days of the statement and the documents over what is stored. None lies in the future,
 * and documents are not reported missing before the day they were asked for. Every day is
 * optional: documents can arrive without a recorded request.
 */
function readStatement(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
  current?: StatementFields,
): { readonly ok: true; readonly fields: StatementFields } | ({ readonly ok: false } & Problem) {
  const fields: { -readonly [K in keyof StatementFields]: StatementFields[K] } = {
    ...NO_STATEMENT,
  };
  for (const field of Object.keys(NO_STATEMENT) as (keyof StatementFields)[]) {
    const raw = body[field];
    if (raw === undefined) fields[field] = current?.[field] ?? null;
    else if (raw === null || raw === '') fields[field] = null;
    else if (!isLocalDate(raw)) return { ok: false, field, reason: 'date' };
    else if (raw > today) return { ok: false, field, reason: 'future' };
    else fields[field] = raw;
  }
  if (
    fields.evidenceAskedOn !== null &&
    fields.evidenceReportedOn !== null &&
    fields.evidenceReportedOn < fields.evidenceAskedOn
  )
    return { ok: false, field: 'evidenceReportedOn', reason: 'before-asked' };
  return { ok: true, fields };
}

type WageStatementFields = Pick<ChainParty, 'wageStatementSignedOn' | 'wageStatementReference'>;
const NO_WAGE_STATEMENT: WageStatementFields = {
  wageStatementSignedOn: null,
  wageStatementReference: null,
};

/**
 * Reads the statement on wages due over what is stored. A signature never lies in the future, and
 * where the statement is kept is remembered only with the day it was signed.
 */
function readWageStatement(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
  current?: WageStatementFields,
):
  { readonly ok: true; readonly fields: WageStatementFields } | ({ readonly ok: false } & Problem) {
  const day =
    body['wageStatementSignedOn'] === undefined
      ? (current?.wageStatementSignedOn ?? null)
      : body['wageStatementSignedOn'];
  if (day === null || day === '') return { ok: true, fields: NO_WAGE_STATEMENT };
  if (!isLocalDate(day)) return { ok: false, field: 'wageStatementSignedOn', reason: 'date' };
  if (day > today) return { ok: false, field: 'wageStatementSignedOn', reason: 'future' };
  const reference =
    body['wageStatementReference'] === undefined
      ? (current?.wageStatementReference ?? null)
      : text(body['wageStatementReference'], 40);
  if (reference === undefined)
    return { ok: false, field: 'wageStatementReference', reason: 'length' };
  return { ok: true, fields: { wageStatementSignedOn: day, wageStatementReference: reference } };
}

/** The ticked clauses in their fixed order, each once; null for anything else. */
function readContractClauses(
  raw: unknown,
  current: readonly ContractClause[] = [],
): readonly ContractClause[] | null {
  if (raw === undefined) return current;
  if (!Array.isArray(raw)) return null;
  if (!raw.every((code) => (CONTRACT_CLAUSES as readonly unknown[]).includes(code))) return null;
  return CONTRACT_CLAUSES.filter((code) => raw.includes(code));
}

type ClauseFields = Pick<
  ChainParty,
  'instructionsClause' | 'instructionsClauseOn' | 'instructionsClauseReference'
>;

/**
 * Reads the instructions clause of a contractor's contract over what is stored. The day and the
 * reference are optional and kept only while the clause is ticked.
 */
function readClause(
  body: Readonly<Record<string, unknown>>,
  current?: Partial<ClauseFields>,
): { readonly ok: true; readonly fields: ClauseFields } | ({ readonly ok: false } & Problem) {
  const ticked = body['instructionsClause'] ?? current?.instructionsClause ?? false;
  if (typeof ticked !== 'boolean')
    return { ok: false, field: 'instructionsClause', reason: 'boolean' };
  let on = current?.instructionsClauseOn ?? null;
  const rawOn = body['instructionsClauseOn'];
  if (rawOn !== undefined) {
    if (rawOn === null || rawOn === '') on = null;
    else if (isLocalDate(rawOn)) on = rawOn;
    else return { ok: false, field: 'instructionsClauseOn', reason: 'date' };
  }
  let reference = current?.instructionsClauseReference ?? null;
  if (body['instructionsClauseReference'] !== undefined) {
    const read = text(body['instructionsClauseReference'], 40);
    if (read === undefined)
      return { ok: false, field: 'instructionsClauseReference', reason: 'length' };
    reference = read;
  }
  return {
    ok: true,
    fields: {
      instructionsClause: ticked,
      instructionsClauseOn: ticked ? on : null,
      instructionsClauseReference: ticked ? reference : null,
    },
  };
}

/**
 * Whether a contract the company itself is party to records the instructions clause: the
 * company's own contract with the party that hired it, or the contract of a party it hired. A
 * chain without the company records none. Flie cannot tell which other employer a clause
 * covers, so any such contract counts (ADR 0047 amendment of 7 December 2026).
 */
export function instructionsClauseRecorded(
  parties: readonly Pick<ChainParty, 'id' | 'parentId' | 'ownCompany' | 'instructionsClause'>[],
): boolean {
  const own = parties.find((party) => party.ownCompany);
  if (own === undefined) return false;
  return parties.some(
    (party) => party.instructionsClause && (party.id === own.id || party.parentId === own.id),
  );
}

/**
 * Why a party cannot sit where it is placed in the project's chain, or null. The client heads
 * the chain, once; a contractor's parent is another party of the same project; no party is its
 * own ancestor; only one party is the company itself.
 */
export function chainProblem(
  party: Pick<ChainParty, 'id' | 'parentId' | 'role' | 'ownCompany'>,
  others: readonly Pick<ChainParty, 'id' | 'parentId' | 'role' | 'ownCompany'>[],
): string | null {
  const rest = others.filter((other) => other.id !== party.id);
  if (party.role === 'client') {
    if (rest.some((other) => other.role === 'client')) return 'client-exists';
  } else {
    // The party at its new place, so walking up from its parent finds it again in a cycle.
    const byId = new Map([...rest, party].map((other) => [other.id, other]));
    let cursor = party.parentId === null ? undefined : byId.get(party.parentId);
    if (cursor === undefined || cursor.id === party.id)
      return cursor === undefined ? 'unknown-parent' : 'cycle';
    if (party.role === 'main-contractor' && cursor.role !== 'client') return 'main-under-client';
    if (party.role === 'subcontractor' && cursor.role === 'client') return 'sub-under-contractor';
    for (let steps = 0; cursor !== undefined; steps += 1) {
      if (cursor.id === party.id || steps > PARTIES_PER_PROJECT) return 'cycle';
      cursor = cursor.parentId === null ? undefined : byId.get(cursor.parentId);
    }
  }
  if (party.ownCompany && rest.some((other) => other.ownCompany)) return 'own-company-exists';
  return null;
}

/**
 * The subcontractors the company engaged on a project, from its chain (ADR 0042), or null when
 * the chain does not record the company itself. Every subcontractor below the company's party
 * counts, whether its contract has started, is running or has ended: art. 30bis, § 9, speaks of
 * works for which a subcontractor "is gedaan"; RSZ's page asks a contractor to declare after all
 * once an exemption condition no longer holds (guidance, not verified in a saved text). Several direct subcontractors are several; one
 * direct subcontractor with subcontractors of its own is unclear, because art. 31 of the royal
 * decree of 27 December 2007 does not say whether that is one or two (Q-411eada9).
 */
export function subcontractorsIn(parties: readonly ChainParty[]): Subcontractors | null {
  const own = parties.find((party) => party.ownCompany);
  if (own === undefined) return null;
  const children = (id: string): ChainParty[] => parties.filter((party) => party.parentId === id);
  let direct = 0;
  let total = 0;
  const seen = new Set<string>([own.id]);
  const queue: { readonly party: ChainParty; readonly depth: number }[] = children(own.id).map(
    (party) => ({ party, depth: 1 }),
  );
  while (queue.length > 0) {
    const next = queue.shift();
    if (next === undefined || seen.has(next.party.id)) continue;
    seen.add(next.party.id);
    if (next.party.role === 'subcontractor') {
      total += 1;
      if (next.depth === 1) direct += 1;
    }
    for (const child of children(next.party.id))
      queue.push({ party: child, depth: next.depth + 1 });
  }
  if (total === 0) return 'none';
  if (direct >= 2) return 'several';
  return total === 1 ? 'one' : 'unclear';
}

/** The company's own role in the chain; null when the chain does not record the company. */
export function ownRoleIn(parties: readonly ChainParty[]): ChainRole | null {
  return parties.find((party) => party.ownCompany)?.role ?? null;
}

/** The same from a project's recorded levels when no chain is recorded: 0 none, 1 or more unclear. */
export function subcontractorsFromLevels(levels: number | null): Subcontractors | null {
  if (levels === null) return null;
  return levels === 0 ? 'none' : 'unclear';
}
