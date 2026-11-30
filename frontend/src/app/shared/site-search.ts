/** Folds text for searching: lower case, without accents, with runs of spaces made single. */
export function foldForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLocaleLowerCase('en')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * True when every word of the query appears in one of the texts, ignoring case
 * and accents, so "chaussee 12" finds "Chaussée de Mons 12". An empty query matches.
 */
export function matchesSearch(
  query: string,
  texts: readonly (string | null | undefined)[],
): boolean {
  const words = foldForSearch(query)
    .split(' ')
    .filter((word) => word !== '');
  if (words.length === 0) return true;
  const haystack = texts
    .filter((text): text is string => typeof text === 'string')
    .map(foldForSearch)
    .join(' ');
  return words.every((word) => haystack.includes(word));
}
