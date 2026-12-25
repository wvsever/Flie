import { signatureSvg } from './signature-file';

// BC40, ADR 0195: an invented signature.
describe('signatureSvg', () => {
  const facts = {
    title: 'Roof <b>',
    signerName: 'Dana "D" Example',
    signedOn: '1 Dec 2026',
    strokes: '1,2 3,4;5,5',
  };

  it('draws the strokes, with who signed what and when as plain text', () => {
    const svg = signatureSvg(facts);
    const parsed = new DOMParser().parseFromString(svg, 'application/xml');
    expect(parsed.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(parsed.getElementsByTagName('path')[0]?.getAttribute('d')).toBe('M1 2L3 4M5 5h1');
    expect([...parsed.getElementsByTagName('text')].map((one) => one.textContent)).toEqual([
      'Dana "D" Example, 1 Dec 2026',
      'Roof <b>',
    ]);
  });

  it('has no drawing when the customer signed by name', () => {
    expect(signatureSvg({ ...facts, strokes: '' })).not.toContain('<path');
  });
});
