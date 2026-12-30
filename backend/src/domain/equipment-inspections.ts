/**
 * The register of equipment inspections (BC37, from BC8, ADR 0111): what was inspected, when, by
 * which company, what the report concluded and where the office keeps it. Never a copy or a
 * person's name. Flie knows no interval and does not say what needs an inspection; the next day
 * is typed from the report. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

export const EQUIPMENT_KINDS = [
  'lifting',
  'scaffold',
  'fall-protection',
  'electrical',
  'other',
] as const;
export type EquipmentKind = (typeof EQUIPMENT_KINDS)[number];
export const INSPECTION_RESULTS = ['clear', 'remarks', 'out-of-use'] as const;
export type InspectionResult = (typeof INSPECTION_RESULTS)[number];
/** It only bounds the listing. */
export const EQUIPMENT_INSPECTIONS_MAX = 1000;

export interface EquipmentInspectionFields {
  readonly kind: EquipmentKind;
  readonly equipment: string;
  readonly identifier: string | null;
  readonly worksiteId: string | null;
  readonly inspectedOn: LocalDate;
  readonly inspectedBy: string;
  readonly result: InspectionResult;
  readonly reference: string | null;
  readonly nextOn: LocalDate | null;
}
export interface EquipmentInspection extends EquipmentInspectionFields {
  readonly id: string;
  /** When Flie received it. */
  readonly recordedAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function readEquipmentInspection(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: EquipmentInspectionFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const kind = EQUIPMENT_KINDS.find((known) => known === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const equipment = textLine(body['equipment'], 80);
  if (equipment === undefined) return bad('equipment', 'length');
  if (equipment === null) return bad('equipment', 'required');
  const identifier = textLine(body['identifier'], 40);
  if (identifier === undefined) return bad('identifier', 'length');
  const worksiteId = body['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !UUID.test(worksiteId)))
    return bad('worksiteId', 'uuid');
  const inspectedOn = body['inspectedOn'];
  if (!isLocalDate(inspectedOn)) return bad('inspectedOn', 'date');
  // It records what was inspected, not what is planned.
  if (inspectedOn > today) return bad('inspectedOn', 'not-after-today');
  const inspectedBy = textLine(body['inspectedBy'], 80);
  if (inspectedBy === undefined) return bad('inspectedBy', 'length');
  if (inspectedBy === null) return bad('inspectedBy', 'required');
  const result = INSPECTION_RESULTS.find((known) => known === body['result']);
  if (result === undefined) return bad('result', 'unknown');
  const reference = textLine(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const nextOn = body['nextOn'] ?? null;
  if (nextOn !== null && !isLocalDate(nextOn)) return bad('nextOn', 'date');
  if (nextOn !== null && nextOn <= inspectedOn) return bad('nextOn', 'order');
  return {
    ok: true,
    fields: {
      kind,
      equipment,
      identifier,
      worksiteId,
      inspectedOn,
      inspectedBy,
      result,
      reference,
      nextOn,
    },
  };
}

export const sameInspectionFields = (
  a: EquipmentInspectionFields,
  b: EquipmentInspectionFields,
): boolean =>
  (
    [
      'kind',
      'equipment',
      'identifier',
      'worksiteId',
      'inspectedOn',
      'inspectedBy',
      'result',
      'reference',
      'nextOn',
    ] as const
  ).every((key) => a[key] === b[key]);

/** Where the tools list says something is; gone tools too. */
export interface ToolPlacing {
  readonly name: string;
  readonly identifier: string | null;
  readonly worksiteId: string | null;
  readonly placedOn: LocalDate | null;
  readonly goneOn: LocalDate | null;
}

const equipmentKey = (name: string, identifier: string | null): string =>
  JSON.stringify([name, identifier ?? '']).toLowerCase();

/**
 * The latest inspection per piece of equipment, for what is at a site (ADR 0111, amendment of 30
 * December 2026). `all` comes latest first. When exactly one tool has the name and number, its
 * report goes along to the site where that tool is now. It leaves the site the report names only
 * when the tool moved or went on or after the day of the inspection: when in doubt it shows.
 */
export function inspectionsAt(
  worksiteId: string,
  all: readonly EquipmentInspection[],
  tools: readonly ToolPlacing[],
): EquipmentInspection[] {
  const latest = new Map<string, EquipmentInspection>();
  for (const one of all) {
    const key = equipmentKey(one.equipment, one.identifier);
    if (!latest.has(key)) latest.set(key, one);
  }
  const named = new Map<string, ToolPlacing[]>();
  for (const tool of tools) {
    const key = equipmentKey(tool.name, tool.identifier);
    named.set(key, [...(named.get(key) ?? []), tool]);
  }
  return [...latest].flatMap(([key, one]) => {
    const [tool, ...others] = named.get(key) ?? [];
    if (tool === undefined || others.length > 0) return one.worksiteId === worksiteId ? [one] : [];
    if (tool.goneOn === null && tool.worksiteId === worksiteId) return [one];
    const left = tool.goneOn ?? tool.placedOn;
    return one.worksiteId === worksiteId && (left === null || left < one.inspectedOn) ? [one] : [];
  });
}
