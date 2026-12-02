import { describe, expect, it } from 'vitest';
import {
  canonicalSummary,
  readSignerName,
  readStrokes,
  summaryMaterials,
} from '../../src/domain/signatures';

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// The phone computes the same digest (frontend/src/app/pages/signatures.spec.ts uses this vector).
const VECTOR = 'b98b6e86d51cc60d221dcba22b48127c53caa40563c95033ff4d2a0d93a23e75';

describe('what a customer signs', () => {
  it('nets materials per item and unit, ignoring case, sorted, without zero totals', () => {
    expect(
      summaryMaterials([
        { item: 'Zinc gutter (demo)', unit: 'metre', quantityThousandths: 6500 },
        { item: 'Gutter bracket (demo)', unit: 'piece', quantityThousandths: 8000 },
        { item: 'gutter BRACKET (demo)', unit: 'piece', quantityThousandths: 8000 },
        { item: 'Gutter bracket (demo)', unit: 'piece', quantityThousandths: -8000 },
        { item: 'Sealant', unit: 'pack', quantityThousandths: 1000 },
        { item: 'Sealant', unit: 'pack', quantityThousandths: -1000 },
      ]),
    ).toEqual([
      { item: 'gutter bracket (demo)', unit: 'piece', quantityThousandths: 8000 },
      { item: 'zinc gutter (demo)', unit: 'metre', quantityThousandths: 6500 },
    ]);
  });

  it('gives the digest the phone gives for the same summary', async () => {
    const text = canonicalSummary({
      title: 'Replace gutter (demo)',
      description: 'North side',
      completionNote: 'Fitted and tested',
      materials: summaryMaterials([
        { item: 'Zinc gutter (demo)', unit: 'metre', quantityThousandths: 6500 },
        { item: 'Gutter bracket (demo)', unit: 'piece', quantityThousandths: 8000 },
      ]),
    });
    expect(await sha256(text)).toBe(VECTOR);
  });

  it('reads the name and the drawing, or refuses them', () => {
    expect(readSignerName('  Ann   Peeters ')).toBe('Ann Peeters');
    expect(readSignerName(' ')).toBeNull();
    expect(readSignerName('x'.repeat(81))).toBeNull();
    expect(readStrokes(undefined)).toBe('');
    expect(readStrokes('10,20 30,40;1000,400')).toBe('10,20 30,40;1000,400');
    for (const bad of ['10,20,', '1001,10', '10,401', '10;', 'a,b', '1,2  3,4', 'x'.repeat(16_385)])
      expect(readStrokes(bad), bad).toBeNull();
  });
});
