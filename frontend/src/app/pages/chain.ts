/**
 * Reading a project's chain of companies (BC2, ADR 0030) on the page: the parties in tree order
 * with their depth, and how many subcontracting levels sit below the company itself. The server
 * keeps the chain and checks it; this only arranges it.
 */
import type { ChainParty } from '../api/models';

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
