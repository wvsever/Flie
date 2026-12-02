import { describe, expect, it } from 'vitest';
import { countSetting } from '../../src/domain/materials';

describe('installation settings for materials', () => {
  it('reads a whole number within bounds, or keeps the default', () => {
    expect(countSetting(undefined, 40)).toBe(40);
    expect(countSetting(' 120 ', 40)).toBe(120);
    for (const bad of ['', '0', '-5', '1.5', 'ten', '1001', '99999'])
      expect(countSetting(bad, 40), bad).toBe(40);
  });
});
