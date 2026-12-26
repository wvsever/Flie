/**
 * The register of equipment inspections (BC37, from BC8, ADR 0111), for administrators, and to
 * read per site for its supervisors, while the company choice `equipmentRegister` is on. While it is off nothing is listed or added; what was
 * recorded stays, under the same retention, and shows again when it is switched on. No rule reads
 * the register and nothing is refused because an inspection is missing or its next day has passed.
 */
import {
  EQUIPMENT_INSPECTIONS_MAX,
  readEquipmentInspection,
  sameInspectionFields,
  type EquipmentInspection,
} from '../domain/equipment-inspections';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface EquipmentInspectionStore {
  /** Latest inspection first. */
  list(): Promise<EquipmentInspection[]>;
  get(id: string): Promise<EquipmentInspection | null>;
  add(value: EquipmentInspection, actorId: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface EquipmentInspectionDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly equipment: EquipmentInspectionStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export interface EquipmentRegister {
  /** Whether the company keeps the register in Flie. */
  readonly enabled: boolean;
  readonly inspections: readonly EquipmentInspection[];
}

export async function listEquipmentInspections(
  deps: EquipmentInspectionDeps,
  actor: Actor | null,
): Promise<Result<EquipmentRegister>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const enabled = (await currentChoices(deps.choices)).equipmentRegister;
  return ok({ enabled, inspections: enabled ? await deps.equipment.list() : [] });
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addEquipmentInspection(
  deps: EquipmentInspectionDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly inspection: EquipmentInspection; readonly replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).equipmentRegister)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readEquipmentInspection(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;

  const existing = await deps.equipment.get(id);
  if (existing !== null)
    return sameInspectionFields(existing, fields)
      ? ok({ inspection: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (fields.worksiteId !== null && (await deps.store.getWorksite(fields.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  if ((await deps.equipment.list()).length >= EQUIPMENT_INSPECTIONS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const inspection: EquipmentInspection = {
    id,
    ...fields,
    recordedAt: new Date(deps.clock.now()).toISOString(),
  };
  return (await deps.equipment.add(inspection, actor.userId)) === 'added'
    ? ok({ inspection, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Removes a line recorded by mistake; the audit keeps that it was there. */
export async function removeEquipmentInspection(
  deps: EquipmentInspectionDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.equipment.remove(id, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** The latest inspection of a piece of equipment, without who inspected it or where the report is. */
export type SiteInspection = Pick<
  EquipmentInspection,
  'id' | 'kind' | 'equipment' | 'identifier' | 'inspectedOn' | 'result' | 'nextOn'
>;

/**
 * For administrators and the supervisors who lead the site today; another site is "not found". Per
 * piece of equipment only its latest inspection counts, and only when that one names this site.
 */
export async function listSiteInspections(
  deps: EquipmentInspectionDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly enabled: boolean; readonly inspections: readonly SiteInspection[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (!UUID.test(worksiteId) || (await deps.store.getWorksite(worksiteId)) === null)
    return fail({ kind: 'not-found' });
  if (!admin) {
    const day = await today(deps);
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  if (!(await currentChoices(deps.choices)).equipmentRegister)
    return ok({ enabled: false, inspections: [] });
  const latest = new Map<string, EquipmentInspection>();
  for (const one of await deps.equipment.list()) {
    const key = JSON.stringify([one.equipment, one.identifier]).toLowerCase();
    if (!latest.has(key)) latest.set(key, one);
  }
  return ok({
    enabled: true,
    inspections: [...latest.values()]
      .filter((one) => one.worksiteId === worksiteId)
      .map(({ id, kind, equipment, identifier, inspectedOn, result, nextOn }) => ({
        id,
        kind,
        equipment,
        identifier,
        inspectedOn,
        result,
        nextOn,
      })),
  });
}
