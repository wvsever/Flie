/**
 * What a project's own trades used that counts for the energy performance declaration (BC62, ADR
 * 0117): the parts, an optional product and thickness, and links to records Flie already holds.
 * Flie calculates no energy performance and does not say that a requirement is met. Pure
 * functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

/** After what the Flemish reporter proves (ministerial decision on energy, art. 88); not a contractor's duty. */
export const ENERGY_PARTS = [
  'insulation',
  'glazing',
  'heating',
  'hot-water',
  'ventilation',
  'sun-shading',
  'solar-water-heater',
  'solar-panels',
  'lighting',
] as const;
export type EnergyPart = (typeof ENERGY_PARTS)[number];
export const EVIDENCE_KINDS = ['delivery', 'material', 'photo', 'quotation'] as const;
export type EvidenceKind = (typeof EVIDENCE_KINDS)[number];
export const LINKS_PER_PART = 20;

export interface EvidenceLink {
  readonly kind: EvidenceKind;
  readonly recordId: string;
  /** The position of the delivered line; 0 for the other kinds. */
  readonly line: number;
}
export interface EnergyPartEvidence {
  readonly part: EnergyPart;
  readonly product: string | null;
  readonly thicknessMm: number | null;
  readonly links: readonly EvidenceLink[];
}
export interface EnergyFields {
  /** When the client or the reporter asked for it, and when it was handed over. */
  readonly askedOn: LocalDate | null;
  readonly givenOn: LocalDate | null;
  /** In the order of `ENERGY_PARTS`. */
  readonly parts: readonly EnergyPartEvidence[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const isBody = (raw: unknown): raw is Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw);

export const linkKey = (link: EvidenceLink): string =>
  `${link.kind}:${link.recordId}:${String(link.line)}`;

function readLink(raw: unknown): EvidenceLink | null {
  if (!isBody(raw)) return null;
  const kind = EVIDENCE_KINDS.find((known) => known === raw['kind']);
  const recordId = raw['recordId'];
  const line = raw['line'] ?? 0;
  if (kind === undefined || typeof recordId !== 'string' || !UUID.test(recordId)) return null;
  if (typeof line !== 'number' || !Number.isInteger(line) || line < 0 || line > 30) return null;
  return (kind === 'delivery') === line > 0 ? { kind, recordId, line } : null;
}

export function readEnergyFields(
  body: Body,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: EnergyFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const askedOn = body['askedOn'] ?? null;
  if (askedOn !== null && !isLocalDate(askedOn)) return bad('askedOn', 'date');
  if (askedOn !== null && askedOn > today) return bad('askedOn', 'not-after-today');
  const givenOn = body['givenOn'] ?? null;
  if (givenOn !== null && !isLocalDate(givenOn)) return bad('givenOn', 'date');
  if (givenOn !== null && givenOn > today) return bad('givenOn', 'not-after-today');
  const raw = body['parts'];
  if (!Array.isArray(raw)) return bad('parts', 'required');
  const parts = new Map<EnergyPart, EnergyPartEvidence>();
  for (const one of raw as readonly unknown[]) {
    if (!isBody(one)) return bad('parts', 'unknown');
    const part = ENERGY_PARTS.find((known) => known === one['part']);
    if (part === undefined || parts.has(part)) return bad('parts', 'unknown');
    const product = textLine(one['product'], 120);
    if (product === undefined) return bad('product', 'length');
    const thicknessMm = one['thicknessMm'] ?? null;
    if (
      thicknessMm !== null &&
      (typeof thicknessMm !== 'number' ||
        !Number.isInteger(thicknessMm) ||
        thicknessMm < 1 ||
        thicknessMm > 2000)
    )
      return bad('thicknessMm', 'range');
    const list = one['links'] ?? [];
    if (!Array.isArray(list) || list.length > LINKS_PER_PART) return bad('links', 'too-many');
    const links = new Map<string, EvidenceLink>();
    for (const item of list as readonly unknown[]) {
      const link = readLink(item);
      if (link === null) return bad('links', 'unknown');
      links.set(linkKey(link), link);
    }
    // One order, so the same content compares equal however it was sent.
    const sorted = [...links].sort(([a], [b]) => (a < b ? -1 : 1)).map(([, link]) => link);
    parts.set(part, { part, product, thicknessMm, links: sorted });
  }
  return {
    ok: true,
    fields: {
      askedOn,
      givenOn,
      parts: ENERGY_PARTS.flatMap((part) => parts.get(part) ?? []),
    },
  };
}
