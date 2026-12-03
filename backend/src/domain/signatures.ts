/**
 * Customer signatures on completed work orders (E1, ADR 0027). A signature is bound to what the
 * customer was shown: the phone and the server each compute the same digest of the order's
 * summary, and a signature whose digest differs is refused. Pure functions, no I/O.
 */
import type { MaterialRow } from './materials';

export const SIGNER_NAME_MAX = 80;
/** The drawing, as stroke points on a 1,000 by 400 grid, at most this many characters. */
export const STROKES_MAX = 16_384;
export const GRID_WIDTH = 1000;
export const GRID_HEIGHT = 400;

/** Net material per item and unit, as the summary names it: item in lower case, sorted. */
export interface SummaryMaterial {
  readonly item: string;
  readonly unit: string;
  readonly quantityThousandths: number;
}

/** What the customer is shown and confirms. Its canonical JSON is what is digested. */
export interface ShownSummary {
  readonly title: string;
  readonly description: string;
  readonly completionNote: string | null;
  readonly materials: readonly SummaryMaterial[];
}

export function summaryMaterials(
  rows: readonly Pick<MaterialRow, 'item' | 'unit' | 'quantityThousandths'>[],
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

/** The canonical text of a summary: fixed key order, so the phone and the server agree. */
export function canonicalSummary(summary: ShownSummary): string {
  return JSON.stringify({
    title: summary.title,
    description: summary.description,
    completionNote: summary.completionNote,
    materials: summary.materials.map((m) => ({
      item: m.item,
      unit: m.unit,
      quantityThousandths: m.quantityThousandths,
    })),
  });
}

/** The signer's name, trimmed with inner spaces collapsed; null when blank or too long. */
export function readSignerName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const name = raw.trim().replace(/\s+/g, ' ');
  return name === '' || name.length > SIGNER_NAME_MAX ? null : name;
}

/**
 * The drawing as "x,y x,y;x,y x,y": strokes separated by ";", points by spaces, each within the
 * grid. Empty when the customer confirmed by name only. Null when it is not such a drawing.
 */
export function readStrokes(raw: unknown): string | null {
  if (raw === undefined || raw === null || raw === '') return '';
  if (typeof raw !== 'string' || raw.length > STROKES_MAX) return null;
  for (const stroke of raw.split(';')) {
    const points = stroke.split(' ');
    if (points.length < 1) return null;
    for (const point of points) {
      const match = /^(\d{1,4}),(\d{1,3})$/.exec(point);
      if (match === null) return null;
      if (Number(match[1]) > GRID_WIDTH || Number(match[2]) > GRID_HEIGHT) return null;
    }
  }
  return raw;
}

/** The customer's e-mail address for their copy (ADR 0028), at most 254 characters. */
export const EMAIL_MAX = 254;

/**
 * The address trimmed and in lower case; null when none was given. Not valid when it does not
 * look like an address: one "@", no spaces, a dot in the domain.
 */
export function readEmail(
  raw: unknown,
): { readonly valid: true; readonly email: string | null } | { readonly valid: false } {
  if (raw === undefined || raw === null) return { valid: true, email: null };
  if (typeof raw !== 'string') return { valid: false };
  const email = raw.trim().toLowerCase();
  if (email === '') return { valid: true, email: null };
  return email.length <= EMAIL_MAX && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? { valid: true, email }
    : { valid: false };
}
