import { describe, expect, it } from 'vitest';
import { namesIt, queryWords } from '../../src/domain/product-recalls';

// BC106, ADR 0228: what a search for a product means.
describe('the words of a product search', () => {
  it('reads words in any order and case, and refuses a search that says nothing', () => {
    expect(queryWords('  Clip  K7 clip ')).toEqual(['clip', 'k7']);
    for (const raw of [null, '', 'K', '--', 'x'.repeat(81)]) expect(queryWords(raw)).toBeNull();
  });

  it('knows a whole word from the start of a longer one', () => {
    const words = ['clip', 'k7'];
    for (const name of ['Clip K7', 'K7-clip, blue', 'clip (K7)'])
      expect(namesIt(name, words)).toBe(true);
    for (const name of ['Clip K70', 'Clip AK7', 'Clips K7'])
      expect(namesIt(name, words)).toBe(false);
    expect(namesIt('Boiler X K70 and K7', ['k7'])).toBe(true);
    expect(namesIt('Chaudière é1', ['é1'])).toBe(true);
    expect(namesIt('Demo Sun 5 SN-0042', ['sn-0042'])).toBe(true);
  });
});
