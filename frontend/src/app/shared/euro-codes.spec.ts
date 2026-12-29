import { standardOfCode } from './euro-codes';

describe('the Euro code on a vehicle’s papers (BC21, ADR 0035)', () => {
  it('reads the light and the heavy table', () => {
    for (const [code, heavy, standard] of [
      ['AD', false, 'euro-6'],
      ['dg', false, 'euro-6d-temp'],
      [' A P ', false, 'euro-6d'],
      ['EA', false, 'euro-6e'],
      ['ED', false, 'euro-6e-bis'],
      ['C', true, 'euro-6'],
      ['D', true, 'euro-vi-d'],
      ['e+', true, 'euro-vi-e'],
    ] as const)
      expect(standardOfCode(code, heavy), code).toBe(standard);
  });

  it('gives no standard for a code of the other table, without one, or unknown', () => {
    // AX is a battery vehicle, which the table gives no standard; ZA is in neither table.
    for (const code of ['', ' ', 'AX', 'ZA', 'A', 'D', 'E+', 'AA BA'])
      expect(standardOfCode(code, false), code).toBeNull();
    for (const code of ['', 'AP', 'EA', 'F', '+']) expect(standardOfCode(code, true)).toBeNull();
  });
});
