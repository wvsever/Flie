/**
 * Reading a project's chain of companies (BC2, ADR 0030) on the page: the parties in tree order
 * with their depth, and how many subcontracting levels sit below the company itself. The server
 * keeps the chain and checks it; this only arranges it.
 */
import type { ChainParty, ChainRole, Project } from '../api/models';

/**
 * RSZ's Checkinatwork page "for whom", which says a temporary work agency is a subcontractor of
 * the user company for the declaration of works. Shown as guidance only (ADR 0038).
 */
export const AGENCY_SUBCONTRACTOR_SOURCE =
  'https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm';

export interface ChainLine {
  readonly party: ChainParty;
  readonly depth: number;
}

/** The parties from the client down, each after the party that hired it. */
export function treeOrder(parties: readonly ChainParty[]): ChainLine[] {
  const children = new Map<string | null, ChainParty[]>();
  for (const party of parties) {
    const list = children.get(party.parentId) ?? [];
    list.push(party);
    children.set(party.parentId, list);
  }
  const lines: ChainLine[] = [];
  const seen = new Set<string>();
  const walk = (parentId: string | null, depth: number): void => {
    for (const party of children.get(parentId) ?? []) {
      if (seen.has(party.id)) continue;
      seen.add(party.id);
      lines.push({ party, depth });
      walk(party.id, depth + 1);
    }
  };
  walk(null, 0);
  // A party whose parent is missing still shows, at the end.
  for (const party of parties) if (!seen.has(party.id)) lines.push({ party, depth: 0 });
  return lines;
}

/**
 * Subcontracting levels below the company itself, as a declaration counts them: 0, 1, or 2 for
 * two or more. Null when the company is not in the chain.
 */
export function levelsBelowOwn(parties: readonly ChainParty[]): number | null {
  const own = parties.find((party) => party.ownCompany);
  if (own === undefined) return null;
  const deepest = (id: string, depth: number): number =>
    Math.max(
      depth,
      ...parties
        .filter((party) => party.parentId === id)
        .map((party) => deepest(party.id, depth + 1)),
    );
  return Math.min(deepest(own.id, 0), 2);
}

/** A Belgian company number for reading: 0123.456.749. */
export function formatCompanyNumber(digits: string): string {
  return `${digits.slice(0, 4)}.${digits.slice(4, 7)}.${digits.slice(7)}`;
}

/** RSZ's 13 characters without I or O, the rule the server applies to every reference. */
const DECLARATION_REFERENCE = /^[A-HJ-NP-Z0-9]{13}$/;

/**
 * A declaration-of-works reference as typed, in capitals without spaces, or null. The same one
 * rule for a site's declaration and a chain party's (ADR 0030 amendment of 4 December 2026);
 * the server's check is the one that counts.
 */
export function readDeclarationReference(raw: string): string | null {
  const reference = raw.replace(/\s+/g, '').toUpperCase();
  return DECLARATION_REFERENCE.test(reference) ? reference : null;
}

/**
 * What the chain says about the company, so the project need not ask it again: null without a
 * chain; otherwise the company's role (null when the chain does not mark the company) and the
 * subcontracting levels below it (null likewise). The server reads the same (ADR 0042).
 */
export function chainFacts(
  parties: readonly ChainParty[],
): { readonly role: ChainRole | null; readonly levels: number | null } | null {
  if (parties.length === 0) return null;
  return {
    role: parties.find((party) => party.ownCompany)?.role ?? null,
    levels: levelsBelowOwn(parties),
  };
}

/** A site's declaration of works as far as the project and its chain already hold it. */
export interface DeclarationPrefill {
  readonly amountText: string;
  readonly reference: string;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly levels: number | null;
}

/**
 * The fields of a new site declaration that Flie already holds (ADR 0030 amendment of
 * 4 December 2026): the project's contract value, only where the company is the main contractor,
 * since the threshold looks at the total of the works on the site (Welfare Act art. 31bis § 2;
 * Fable review of 6 December 2026) and a subcontractor's own contract is not that; and from the company's own line in the chain
 * its declaration reference when recorded as declared, its contract's dates and the levels
 * below it. Empty where nothing is recorded; a person checks before saving.
 */
export function declarationPrefill(
  project: Pick<
    Project,
    'contractValueExclVatCents' | 'subcontractingLevels' | 'contractRole'
  > | null,
  parties: readonly ChainParty[],
): DeclarationPrefill {
  const own = parties.find((party) => party.ownCompany);
  const role = own?.role ?? project?.contractRole ?? null;
  const cents =
    role === 'main-contractor'
      ? (project?.contractValueExclVatCents ?? own?.contractValueExclVatCents ?? null)
      : null;
  const reference =
    own?.declarationStatus === 'declared' && own.declarationReference !== null
      ? (readDeclarationReference(own.declarationReference) ?? '')
      : '';
  return {
    amountText: cents === null ? '' : (cents / 100).toFixed(2),
    reference,
    startsOn: own?.startsOn ?? '',
    endsOn: own?.endsOn ?? '',
    levels: parties.length > 0 ? levelsBelowOwn(parties) : (project?.subcontractingLevels ?? null),
  };
}

/** A company the own company could have to answer for, and who is called on before it. */
export interface LiabilityLine {
  readonly party: ChainParty;
  /** Who is called on first, from the company that hired it up to the one the own company hired. */
  readonly before: readonly ChainParty[];
}

/**
 * The companies below the own company whose social debts it could be called on for: at once for one
 * it hired itself (Act of 27 June 1969, art. 30bis, § 3), and after the companies in between for
 * one further down (§ 3/2). Whether any of them has debts is not known here.
 */
export function liabilityLines(parties: readonly ChainParty[]): LiabilityLine[] {
  const own = parties.find((party) => party.ownCompany);
  if (own === undefined) return [];
  const byId = new Map(parties.map((party) => [party.id, party]));
  return treeOrder(parties).flatMap(({ party }) => {
    const before: ChainParty[] = [];
    let parent = party.parentId === null ? undefined : byId.get(party.parentId);
    while (parent !== undefined && parent.id !== own.id && !before.includes(parent)) {
      before.push(parent);
      parent = parent.parentId === null ? undefined : byId.get(parent.parentId);
    }
    return parent?.id === own.id ? [{ party, before }] : [];
  });
}
