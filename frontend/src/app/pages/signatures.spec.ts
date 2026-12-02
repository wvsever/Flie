import {
  canonicalSummary,
  encodeStrokes,
  sha256Hex,
  strokePath,
  summaryMaterials,
} from './signatures';

// The server computes the same digest (backend/test/domain/signatures.test.ts uses this vector).
const VECTOR = 'b98b6e86d51cc60d221dcba22b48127c53caa40563c95033ff4d2a0d93a23e75';

describe('what a customer signs', () => {
  it('gives the digest the server gives for the same summary', async () => {
    const materials = summaryMaterials([
      { item: 'Zinc gutter (demo)', unit: 'metre', quantityThousandths: 6500 },
      { item: 'Gutter bracket (demo)', unit: 'piece', quantityThousandths: 8000 },
      { item: 'Gutter bracket (demo)', unit: 'piece', quantityThousandths: 8000 },
      { item: 'gutter bracket (demo)', unit: 'piece', quantityThousandths: -8000 },
    ]);
    const text = canonicalSummary(
      {
        title: 'Replace gutter (demo)',
        description: 'North side',
        completionNote: 'Fitted and tested',
      },
      materials,
    );
    expect(await sha256Hex(text)).toBe(VECTOR);
  });

  it('encodes the drawing compactly and draws it back', () => {
    const text = encodeStrokes([
      [
        [10, 20],
        [30, 40],
      ],
      [],
      [[500, 200]],
    ]);
    expect(text).toBe('10,20 30,40;500,200');
    expect(strokePath(text)).toBe('M10 20L30 40M500 200h1');
    expect(strokePath('')).toBe('');
  });

  it('stops before the size limit', () => {
    const long: [number, number][] = Array.from({ length: 2000 }, (_, i) => [i % 1000, 399]);
    expect(encodeStrokes([long, long, long]).length).toBeLessThanOrEqual(16_384);
  });
});
