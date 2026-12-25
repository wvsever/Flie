/**
 * A project's evidence for its energy performance declaration (BC62, ADR 0117): which records Flie
 * already holds show a part. It names what is not recorded and never says that a requirement is
 * met. Pure functions.
 */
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

export interface EvidenceLink {
  readonly kind: EvidenceKind;
  readonly recordId: string;
  readonly line: number;
}
export interface EvidenceRecord extends EvidenceLink {
  readonly label: string;
  readonly quantityThousandths: number | null;
  readonly unit: string | null;
  readonly day: string;
  readonly workOrderId: string | null;
  readonly hasImage: boolean;
}
export interface PartEvidence {
  readonly part: EnergyPart;
  readonly product: string | null;
  readonly thicknessMm: number | null;
  readonly links: readonly EvidenceLink[];
}
export interface EnergyFile {
  readonly askedOn: string | null;
  readonly givenOn: string | null;
  readonly parts: readonly PartEvidence[];
  readonly version: number;
}
export interface EnergyEvidence {
  readonly enabled: boolean;
  readonly file: EnergyFile | null;
  readonly records: readonly EvidenceRecord[];
}

export const linkKey = (link: EvidenceLink): string =>
  `${link.kind}:${link.recordId}:${String(link.line)}`;

/** A link with the record it names; null when Flie no longer holds it. */
export interface ShownLink {
  readonly key: string;
  readonly record: EvidenceRecord | null;
}
export function shownLinks(part: PartEvidence, records: readonly EvidenceRecord[]): ShownLink[] {
  const byKey = new Map(records.map((record) => [linkKey(record), record]));
  return part.links.map((link) => ({
    key: linkKey(link),
    record: byKey.get(linkKey(link)) ?? null,
  }));
}

/** What can still be linked to a part, per kind; a kind with nothing left is left out. */
export function choices(
  part: PartEvidence,
  records: readonly EvidenceRecord[],
): { readonly kind: EvidenceKind; readonly records: readonly EvidenceRecord[] }[] {
  const linked = new Set(part.links.map(linkKey));
  return EVIDENCE_KINDS.map((kind) => ({
    kind,
    records: records.filter((record) => record.kind === kind && !linked.has(linkKey(record))),
  })).filter((group) => group.records.length > 0);
}

/**
 * Where the picture of a record is read, for signed-in administrators: the work photo, or the photo
 * of the delivery note. Null when it has none.
 */
export function imageUrl(record: EvidenceRecord): string | null {
  if (!record.hasImage) return null;
  if (record.kind === 'delivery') return `/api/v1/purchase-deliveries/${record.recordId}/image`;
  return record.kind === 'photo' && record.workOrderId !== null
    ? `/api/v1/work-orders/${record.workOrderId}/photos/${record.recordId}`
    : null;
}
