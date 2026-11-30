import { foldForSearch, matchesSearch } from './site-search';

describe('site search', () => {
  it('folds case, accents and spaces', () => {
    expect(foldForSearch('  Chaussée   de MONS ')).toBe('chaussee de mons');
    expect(foldForSearch('Ærø façade Noël')).toBe('ærø facade noel');
  });

  it('finds accented labels from unaccented queries and the other way round', () => {
    expect(matchesSearch('chaussee', ['Chaussée de Mons 12'])).toBe(true);
    expect(matchesSearch('CHAUSSÉE', ['chaussee de mons'])).toBe(true);
    expect(matchesSearch('rénovation', ['Renovation school'])).toBe(true);
  });

  it('needs every word, in any order and in any of the texts', () => {
    expect(matchesSearch('12 mons', ['Chaussée de Mons 12'])).toBe(true);
    expect(matchesSearch('mons depot', ['Chaussée de Mons 12', 'Depot street 3'])).toBe(true);
    expect(matchesSearch('mons 13', ['Chaussée de Mons 12'])).toBe(false);
  });

  it('matches everything for an empty query and ignores missing texts', () => {
    expect(matchesSearch('', ['Anything'])).toBe(true);
    expect(matchesSearch('   ', [])).toBe(true);
    expect(matchesSearch('yard', [null, undefined, 'Harbour yard'])).toBe(true);
    expect(matchesSearch('yard', [null])).toBe(false);
  });
});
