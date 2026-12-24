/**
 * Comparing the chain typed in Flie with what RSZ's Catena holds for one declaration (BC33, ADR
 * 0043). Companies are matched by their Belgian company number only; a name is never enough. The
 * browser shows differences and decides nothing: either side can be the one that is out of date.
 */
import type { CatenaChain, CatenaCompany, ChainParty } from '../api/models';

/** One company under the declaration, as Catena holds it. */
export interface CatenaLine {
  readonly company: CatenaCompany | null;
  /** Who hired it: a number, or null for the contractor of the contract or when not known. */
  readonly hiredByNumber: string | null;
  readonly isContractor: boolean;
  readonly startsOn: string | null;
  readonly endsOn: string | null;
  readonly amountCents: number | null;
}

export type Difference = 'starts' | 'ends' | 'amount' | 'hired-by';

export interface Comparison {
  readonly both: readonly {
    readonly party: ChainParty;
    readonly line: CatenaLine;
    readonly differences: readonly Difference[];
  }[];
  readonly onlyCatena: readonly CatenaLine[];
  readonly onlyFlie: readonly ChainParty[];
  /** In Flie without a company number, so they cannot be matched. */
  readonly withoutNumber: readonly ChainParty[];
}

export function catenaLines(chain: CatenaChain): CatenaLine[] {
  const contracts = new Map(chain.contracts.items.map((item) => [item.reference, item]));
  const relationships = new Map(chain.relationships.items.map((item) => [item.id, item]));
  const covered = new Set<string>();
  const lines = chain.relationships.items.map((item): CatenaLine => {
    const isContractor = item.parentId === null;
    const contract =
      isContractor && item.contractReference !== null
        ? contracts.get(item.contractReference)
        : undefined;
    if (contract !== undefined) covered.add(contract.reference);
    const parent = item.parentId === null ? undefined : relationships.get(item.parentId);
    return {
      company: item.company,
      hiredByNumber: parent?.company?.companyNumber ?? null,
      isContractor,
      startsOn: item.startsOn ?? contract?.startsOn ?? null,
      endsOn: item.endsOn ?? contract?.endsOn ?? null,
      amountCents: contract?.amountCents ?? null,
    };
  });
  // A contract whose own relationship was not in the answer still names its contractor.
  for (const contract of chain.contracts.items)
    if (!covered.has(contract.reference))
      lines.unshift({
        company: contract.contractor,
        hiredByNumber: null,
        isContractor: true,
        startsOn: contract.startsOn,
        endsOn: contract.endsOn,
        amountCents: contract.amountCents,
      });
  return lines;
}

const differ = <T>(flie: T | null, catena: T | null): boolean =>
  flie !== null && catena !== null && flie !== catena;

export function compareWithCatena(parties: readonly ChainParty[], chain: CatenaChain): Comparison {
  const byId = new Map(parties.map((party) => [party.id, party]));
  const hirer = (party: ChainParty): string | null =>
    (party.parentId === null ? undefined : byId.get(party.parentId))?.companyNumber ?? null;
  // The client is on the declaration itself, not among its companies.
  const contractors = parties.filter((party) => party.role !== 'client');
  const open = contractors.filter((party) => party.companyNumber !== null);
  const both: { party: ChainParty; line: CatenaLine; differences: Difference[] }[] = [];
  const onlyCatena: CatenaLine[] = [];
  for (const line of catenaLines(chain)) {
    const number = line.company?.companyNumber ?? null;
    const same = number === null ? [] : open.filter((party) => party.companyNumber === number);
    // One company can work for two others: take the one with the same hirer first.
    const party = same.find((item) => hirer(item) === line.hiredByNumber) ?? same[0];
    if (party === undefined) {
      onlyCatena.push(line);
      continue;
    }
    open.splice(open.indexOf(party), 1);
    const differences: Difference[] = [];
    if (!line.isContractor && differ(hirer(party), line.hiredByNumber))
      differences.push('hired-by');
    if (differ(party.startsOn, line.startsOn)) differences.push('starts');
    if (differ(party.endsOn, line.endsOn)) differences.push('ends');
    if (differ(party.contractValueExclVatCents, line.amountCents)) differences.push('amount');
    both.push({ party, line, differences });
  }
  return {
    both,
    onlyCatena,
    onlyFlie: open,
    withoutNumber: contractors.filter((party) => party.companyNumber === null),
  };
}
