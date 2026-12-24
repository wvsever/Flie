/**
 * The certificate checklist of a project (BC40, ADR 0079), for administrators. Lines are added and
 * removed, each with an audit event; no rule reads them and nothing is refused because one is
 * missing.
 */
import {
  CERTIFICATES_PER_PROJECT,
  readCertificate,
  sameCertificate,
  type ProjectCertificate,
} from '../domain/project-certificates';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import { currentChoices, type CompanyChoicesStore } from './company-choices';

/** A region whose papers for gas or energy performance the checklist explains (BC40). */
export type CertificateRegion = 'flanders' | 'wallonia' | 'brussels';

export interface ProjectCertificateStore {
  /** The regions recorded on the project's active sites, once each. */
  siteRegions(projectId: string): Promise<CertificateRegion[]>;
  /** Whether an active site of the project is in Belgium. */
  inBelgium(projectId: string): Promise<boolean>;
  /** The project's lines, by kind and name. */
  list(projectId: string): Promise<ProjectCertificate[]>;
  get(id: string): Promise<ProjectCertificate | null>;
  /** 'duplicate' when the id exists, 'kind-taken' when the project has a line of that kind. */
  add(
    value: ProjectCertificate,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'kind-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface ProjectCertificateDeps {
  readonly certificates: ProjectCertificateStore;
  readonly store: Pick<SiteStore, 'getProject'>;
  readonly choices: CompanyChoicesStore;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listCertificates(
  deps: ProjectCertificateDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<{
    certificates: ProjectCertificate[];
    gasRegions: CertificateRegion[];
    energyRegions: CertificateRegion[];
    electricalCheck: boolean;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const { regionalGasProof, regionalEnergyPapers, federalElectricalCheck } = await currentChoices(
    deps.choices,
  );
  const regions =
    regionalGasProof || regionalEnergyPapers ? await deps.certificates.siteRegions(projectId) : [];
  return ok({
    certificates: await deps.certificates.list(projectId),
    gasRegions: regionalGasProof ? regions : [],
    energyRegions: regionalEnergyPapers ? regions : [],
    electricalCheck: federalElectricalCheck && (await deps.certificates.inBelgium(projectId)),
  });
}

/** Adds one line. The browser chooses the id, so a repeated request returns the same one. */
export async function addCertificate(
  deps: ProjectCertificateDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ certificate: ProjectCertificate; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readCertificate(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const value: ProjectCertificate = { id, projectId, ...read.fields };
  const existing = await deps.certificates.get(id);
  if (existing !== null)
    return sameCertificate(existing, value)
      ? ok({ certificate: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.certificates.list(projectId)).length >= CERTIFICATES_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-certificates' });
  const now = new Date(deps.clock.now()).toISOString();
  const added = await deps.certificates.add(value, allowed.value.userId, now);
  if (added === 'kind-taken') return fail({ kind: 'conflict', reason: 'kind-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ certificate: value, replayed: false });
}

/** Removes a line; the kind is then "not recorded" again. */
export async function removeCertificate(
  deps: ProjectCertificateDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.certificates.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
