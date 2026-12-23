import type { Coverage, InventoryRegion, Obligation } from './obligation-inventory-data';

export interface InventoryFilter {
  readonly search: string;
  readonly coverage: Coverage | '';
  readonly region: InventoryRegion | '';
}

/** Lower case without accents, so "declaration" finds "déclaration". */
function plain(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/**
 * The rows that match every filter, in the list's order. A search finds all its words in the
 * reader's own language, the legal instruments or the ticket. A region shows only its own rows:
 * the rules for all of Belgium have their own choice.
 */
export function filterInventory(
  rows: readonly Obligation[],
  filter: InventoryFilter,
  language: 'en' | 'nl' | 'fr',
): Obligation[] {
  const words = plain(filter.search).split(/\s+/).filter(Boolean);
  return rows.filter((row) => {
    if (filter.coverage !== '' && row.coverage !== filter.coverage) return false;
    if (filter.region !== '' && row.region !== filter.region) return false;
    const content = plain(
      [
        row.title[language],
        ...[row.trigger, row.deadline, row.evidence, row.note].map((text) => text?.[language]),
        ...row.instruments,
        ...row.tickets,
      ].join(' '),
    );
    return words.every((word) => content.includes(word));
  });
}

/** How many rows have each coverage. */
export function coverageCounts(rows: readonly Obligation[]): Map<Coverage, number> {
  const counts = new Map<Coverage, number>();
  for (const row of rows) counts.set(row.coverage, (counts.get(row.coverage) ?? 0) + 1);
  return counts;
}
