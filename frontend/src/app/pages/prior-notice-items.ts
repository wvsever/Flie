/**
 * The twelve data items of annex II of the royal decree of 25 January 2001 (saved copy
 * `royal-decree-2001-01-25`), filled in as far as Flie knows them (BC23, ADR 0046 amendment on
 * annex II). Pure functions, no I/O. What Flie does not record is null: the office fills it in,
 * and nothing is guessed. Flie sends no notice.
 */
import type { ChainParty } from '../api/models';
import { formatCompanyNumber } from './chain';
import type { SiteCoordination } from './site-coordination-rules';

export const ANNEX_ITEMS = [
  'sentOn',
  'address',
  'principal',
  'nature',
  'management',
  'designCoordinator',
  'coordinator',
  'startsOn',
  'duration',
  'peakWorkers',
  'companies',
  'selected',
] as const;
export type AnnexItem = (typeof ANNEX_ITEMS)[number];

/** Items the decree asks a name, address and telephone for; Flie knows at most the name. */
export const CONTACT_ITEMS: readonly AnnexItem[] = [
  'principal',
  'management',
  'designCoordinator',
  'coordinator',
];

type Party = Pick<ChainParty, 'role' | 'name' | 'companyNumber'>;

/** Each company once, by its number or else its name, as the count from the chain does. */
function companies(parties: readonly Party[]): string[] {
  const found = new Map<string, string>();
  for (const { companyNumber, name } of parties) {
    const key = companyNumber ?? name.trim().toLowerCase();
    if (!found.has(key))
      found.set(
        key,
        companyNumber === null ? name : `${name} (${formatCompanyNumber(companyNumber)})`,
      );
  }
  return [...found.values()];
}

const names = (parties: readonly Party[]): string | null =>
  parties.length === 0 ? null : companies(parties).join(', ');

/** What Flie knows of each item; dates and the duration as the caller words them. */
export function annexItems(
  facts: SiteCoordination,
  address: string,
  chain: readonly Party[],
  text: { readonly date: (day: string) => string; readonly days: (count: number) => string },
): Readonly<Record<AnnexItem, string | null>> {
  const count = (value: number | null): string | null => (value === null ? null : String(value));
  return {
    sentOn: facts.noticeSentOn === null ? null : text.date(facts.noticeSentOn),
    address: address.trim() === '' ? null : address.trim(),
    principal: names(chain.filter((party) => party.role === 'client')),
    nature: null,
    management: names(chain.filter((party) => party.role === 'main-contractor')),
    designCoordinator: null,
    coordinator: facts.coordinatorCompany,
    startsOn: facts.startsOn === null ? null : text.date(facts.startsOn),
    duration: facts.workingDays === null ? null : text.days(facts.workingDays),
    peakWorkers: count(facts.peakWorkers),
    companies: count(facts.contractors),
    selected: names(chain.filter((party) => party.role !== 'client')),
  };
}
