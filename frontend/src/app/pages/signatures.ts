/**
 * What a customer signs (E1, ADR 0027), computed on the phone exactly as the server computes it:
 * the canonical summary of a completed work order and its SHA-256 digest, and the drawing as
 * compact stroke points. The server refuses a signature whose digest differs from its own.
 */
import type { Material, WorkOrder } from '../api/models';

export const GRID_WIDTH = 1000;
export const GRID_HEIGHT = 400;
const STROKES_MAX = 16_384;

export interface SummaryMaterial {
  readonly item: string;
  readonly unit: string;
  readonly quantityThousandths: number;
}

/** Net material per item and unit: item in lower case, sorted, zero totals left out. */
export function summaryMaterials(
  rows: readonly Pick<Material, 'item' | 'unit' | 'quantityThousandths'>[],
): SummaryMaterial[] {
  const totals = new Map<string, SummaryMaterial>();
  for (const row of rows) {
    const item = row.item.toLowerCase();
    const key = `${item}\u0000${row.unit}`;
    const total = totals.get(key);
    totals.set(key, {
      item,
      unit: row.unit,
      quantityThousandths: (total?.quantityThousandths ?? 0) + row.quantityThousandths,
    });
  }
  return [...totals.values()]
    .filter((total) => total.quantityThousandths !== 0)
    .sort((a, b) =>
      a.item < b.item ? -1 : a.item > b.item ? 1 : a.unit < b.unit ? -1 : a.unit > b.unit ? 1 : 0,
    );
}

/** The canonical text of what the customer is shown; the same as the server's. */
export function canonicalSummary(
  order: Pick<WorkOrder, 'title' | 'description' | 'completionNote'>,
  materials: readonly SummaryMaterial[],
): string {
  return JSON.stringify({
    title: order.title,
    description: order.description,
    completionNote: order.completionNote,
    materials: materials.map((m) => ({
      item: m.item,
      unit: m.unit,
      quantityThousandths: m.quantityThousandths,
    })),
  });
}

export async function sha256Hex(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export type Stroke = readonly (readonly [number, number])[];

/** Strokes on the grid as "x,y x,y;x,y", dropping strokes that would pass the size limit. */
export function encodeStrokes(strokes: readonly Stroke[]): string {
  let text = '';
  for (const stroke of strokes) {
    if (stroke.length === 0) continue;
    const part = stroke.map(([x, y]) => `${String(x)},${String(y)}`).join(' ');
    const next = text === '' ? part : `${text};${part}`;
    if (next.length > STROKES_MAX) break;
    text = next;
  }
  return text;
}

/** SVG path data for stored strokes; a single point draws as a dot. */
export function strokePath(strokes: string): string {
  if (strokes === '') return '';
  return strokes
    .split(';')
    .map((stroke) => {
      const points = stroke.split(' ');
      const [first, ...rest] = points;
      if (first === undefined) return '';
      const [x, y] = first.split(',');
      return rest.length === 0
        ? `M${x ?? '0'} ${y ?? '0'}h1`
        : `M${x ?? '0'} ${y ?? '0'}${rest.map((p) => `L${p.replace(',', ' ')}`).join('')}`;
    })
    .join('');
}
