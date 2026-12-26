/**
 * A project's evidence for the energy performance declaration (BC62, ADR 0117), for administrators,
 * and what is still missing for a site's supervisors, while the company choice `energyEvidence` is on. While it is off nothing is listed or changed;
 * what was recorded stays, under the same retention. Nothing is refused because evidence is missing
 * and nothing is sent. Links name records of the same project only.
 */
import {
  linkKey,
  readEnergyFields,
  type EnergyFields,
  type EnergyPart,
  type EvidenceKind,
} from '../domain/energy-evidence';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface EnergyFile extends EnergyFields {
  readonly version: number;
}

/** A record of the project that can show a part; no price, person's name or remark. */
export interface EvidenceRecord {
  readonly kind: EvidenceKind;
  readonly recordId: string;
  readonly line: number;
  /** The item, the quotation line, or the work order a photo belongs to. */
  readonly label: string;
  readonly quantityThousandths: number | null;
  readonly unit: string | null;
  readonly day: string;
  /** The work order whose photo it is. */
  readonly workOrderId: string | null;
  /** Whether a picture belongs to it: a work-order photo, or the photo of a delivery note. */
  readonly hasImage: boolean;
}

export interface EnergyEvidenceStore {
  get(projectId: string): Promise<EnergyFile | null>;
  /** What the project holds that can be linked, latest first, bounded per kind. */
  records(projectId: string): Promise<EvidenceRecord[]>;
  /** Writes the whole file against the version read (0: none yet); false when it changed since. */
  save(
    projectId: string,
    fields: EnergyFields,
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
}

export interface EnergyEvidenceDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly energy: EnergyEvidenceStore;
}

export interface EnergyEvidenceView {
  /** Whether the company collects this in Flie. */
  readonly enabled: boolean;
  /** Null while nobody said that a reporter is involved. */
  readonly file: EnergyFile | null;
  readonly records: readonly EvidenceRecord[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

async function administrator(
  deps: EnergyEvidenceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<Actor>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return UUID.test(projectId) && (await deps.store.getProject(projectId)) !== null
    ? ok(actor)
    : fail({ kind: 'not-found' });
}

export async function readEnergyEvidence(
  deps: EnergyEvidenceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<EnergyEvidenceView>> {
  const allowed = await administrator(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).energyEvidence)
    return ok({ enabled: false, file: null, records: [] });
  const [file, records] = await Promise.all([
    deps.energy.get(projectId),
    deps.energy.records(projectId),
  ]);
  return ok({ enabled: true, file, records });
}

/** Saves the whole file against the version read; the same content again changes nothing. */
export async function saveEnergyEvidence(
  deps: EnergyEvidenceDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly file: EnergyFile }>> {
  const allowed = await administrator(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).energyEvidence)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readEnergyFields(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields } = read;
  const stored = await deps.energy.get(projectId);
  if (stored !== null) {
    const { askedOn, givenOn, parts } = stored;
    if (JSON.stringify({ askedOn, givenOn, parts }) === JSON.stringify(fields))
      return ok({ file: stored });
  }
  if ((stored?.version ?? 0) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  // A link already stored may stay, also when its record has been deleted since.
  const before = new Set((stored?.parts ?? []).flatMap((part) => part.links.map(linkKey)));
  const added = fields.parts
    .flatMap((part) => part.links.map(linkKey))
    .filter((key) => !before.has(key));
  if (added.length > 0) {
    const known = new Set((await deps.energy.records(projectId)).map(linkKey));
    if (added.some((key) => !known.has(key)))
      return fail({ kind: 'invalid', field: 'links', reason: 'unknown' });
  }
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.energy.save(projectId, fields, version, allowed.value.userId, at))
    ? ok({ file: { ...fields, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Takes the mark off the project, with its parts; the linked records stay where they are. */
export async function removeEnergyEvidence(
  deps: EnergyEvidenceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = await administrator(deps, actor, projectId);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.energy.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** What is recorded for one part, without a product link, a quotation or who recorded it. */
export interface SiteEnergyPart {
  readonly part: EnergyPart;
  readonly product: string | null;
  readonly thicknessMm: number | null;
  /** Linked records that show what was used and that Flie still holds. */
  readonly deliveries: number;
  readonly materials: number;
  readonly photos: number;
}
export interface SiteEnergyEvidence {
  readonly siteLabel: string;
  /** Null while the choice is off, or while the site's project keeps no list. */
  readonly parts: readonly SiteEnergyPart[] | null;
}

/**
 * The parts of the site's project, for administrators and the supervisors who lead the site today;
 * another site is "not found". A quotation line is not counted, as it is no proof of use.
 */
export async function readSiteEnergyEvidence(
  deps: EnergyEvidenceDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteEnergyEvidence>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(
      actor.userId,
      await today(deps),
      'supervisor',
    );
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  const siteLabel = site.label;
  if (site.projectId === null || !(await currentChoices(deps.choices)).energyEvidence)
    return ok({ siteLabel, parts: null });
  const [file, records] = await Promise.all([
    deps.energy.get(site.projectId),
    deps.energy.records(site.projectId),
  ]);
  if (file === null) return ok({ siteLabel, parts: null });
  const held = new Set(records.map(linkKey));
  return ok({
    siteLabel,
    parts: file.parts.map(({ part, product, thicknessMm, links }) => {
      const count = (kind: EvidenceKind): number =>
        links.filter((link) => link.kind === kind && held.has(linkKey(link))).length;
      return {
        part,
        product,
        thicknessMm,
        deliveries: count('delivery'),
        materials: count('material'),
        photos: count('photo'),
      };
    }),
  });
}
