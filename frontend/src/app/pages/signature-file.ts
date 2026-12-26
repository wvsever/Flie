/** A customer's signature on accepted work as a drawing on its own (BC40, ADR 0195). */
import { GRID_HEIGHT, GRID_WIDTH, strokePath } from './signatures';

const escape = (text: string): string =>
  text.replace(/[&<>"']/g, (sign) => `&#${String(sign.charCodeAt(0))};`);

/**
 * An SVG with the drawing, who signed which work and when. A signature given by name only has no
 * drawing. Nothing in it can run: names are text, and the strokes are numbers.
 */
export function signatureSvg({
  title,
  signerName,
  signedOn,
  strokes,
}: {
  readonly title: string;
  readonly signerName: string;
  readonly signedOn: string;
  readonly strokes: string;
}): string {
  const path = escape(strokePath(strokes));
  const height = GRID_HEIGHT + 120;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(GRID_WIDTH)} ${String(height)}">`,
    `<rect width="${String(GRID_WIDTH)}" height="${String(height)}" fill="#fff"/>`,
    ...(path === ''
      ? []
      : [
          `<path d="${path}" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
        ]),
    `<text x="20" y="${String(GRID_HEIGHT + 45)}" font-family="sans-serif" font-size="32">${escape(`${signerName}, ${signedOn}`)}</text>`,
    `<text x="20" y="${String(GRID_HEIGHT + 95)}" font-family="sans-serif" font-size="28">${escape(title)}</text>`,
    '</svg>',
    '',
  ].join('\n');
}
