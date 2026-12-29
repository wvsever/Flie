import type { EuroStandard } from '../api/models';

/**
 * The code beside the Euro number in field 47 of the certificate of conformity (Regulation (EU)
 * 2020/683, annex VIII, note 116), which also ends the third part of the type-approval number
 * (BC21, ADR 0035). An AI reading of the saved Dutch consolidations; no lawyer checked it:
 * - two letters: Regulation (EU) 2017/1151, annex I, appendix 6, table 1, text of 13 August 2026
 *   (eu-regulation-2017-1151);
 * - one letter, with or without "+", for a heavy lorry: Regulation (EU) 582/2011, annex I,
 *   appendix 9, table 1, text of 12 March 2026 (eu-regulation-582-2011).
 * Codes of older regulations (Euro 5 and before) are not in these tables.
 */
const LIGHT: readonly (readonly [EuroStandard, string])[] = [
  ['euro-6', 'AA BA AB BB AC BC AD AE AF'],
  ['euro-6d-temp', 'AG BG CG DG AH BH CH AI BI CI'],
  ['euro-6d', 'AJ AK AL AM AN AO AP AQ AR'],
  ['euro-6e', 'EA'],
  ['euro-6e-bis', 'EB EC ED EE'],
];
const HEAVY: readonly (readonly [EuroStandard, string])[] = [
  ['euro-6', 'A B C'],
  ['euro-vi-d', 'D'],
  ['euro-vi-e', 'E E+'],
];
/**
 * The standard a code stands for; null when the vehicle's table gives it none. One letter is read
 * for a heavy lorry only: what it means on an older light vehicle is not in the saved texts.
 */
export function standardOfCode(typed: string, heavy: boolean): EuroStandard | null {
  const code = typed.replace(/\s/g, '').toUpperCase();
  const found = (heavy ? HEAVY : LIGHT).find(([, codes]) => codes.split(' ').includes(code));
  return code === '' ? null : (found?.[0] ?? null);
}
