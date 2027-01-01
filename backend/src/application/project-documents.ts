/**
 * A project's product, as-built and maintenance documents (BC40, BC62; ADR 0188). Administrators
 * add, open and remove them. A customer opens a document only while it is a line of the newest
 * handover file shared for a project that customer may see (ADR 0164): withdrawing the file or
 * sharing a version without the document closes it at once. An administrator can also open one to
 * the project's sites: to who supervises there that day, or to everyone assigned there that day.
 */
import {
  DOCUMENT_MAX_BYTES,
  DOCUMENTS_PER_PROJECT,
  readDocument,
  readSiteAccess,
  sniffFileType,
  type DocumentFields,
  type FileType,
  type SiteAccess,
} from '../domain/attached-files';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import {
  newAttachedKey,
  readAttached,
  removeAttached,
  storeAttached,
  type AttachedFile,
  type AttachedFileDeps,
  type DocumentSites,
  type OpenedFile,
} from './attached-files';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { CustomerActor } from './customer-ports';
import { sharedDocumentIds, type CustomerHandoverDeps } from './handover-shares';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface ProjectDocument extends DocumentFields {
  readonly id: string;
  readonly contentType: FileType;
  readonly sizeBytes: number;
  readonly addedAt: string;
  /** Who on the project's sites may open it; null: nobody there. */
  readonly siteAccess: SiteAccess | null;
  /** The site it is for; null: every site of the project. */
  readonly onlyWorksiteId: string | null;
  /** The further sites it is for beside that one. */
  readonly alsoWorksiteIds: readonly string[];
  /** Whether a newer stored document replaces it: then only the office still sees it. */
  readonly replaced: boolean;
}
export type ProjectDocumentDeps = AttachedFileDeps & Pick<SiteDeps, 'store' | 'companyTimeZone'>;

const notFound = fail({ kind: 'not-found' });

const replacedIn = (files: readonly AttachedFile[]): ReadonlySet<string> =>
  new Set(
    files.flatMap(({ state, document }) =>
      state === 'stored' && document?.replacesId != null ? [document.replacesId] : [],
    ),
  );

const sitesOf = (file: AttachedFile | undefined): DocumentSites => ({
  onlyWorksiteId: file?.onlyWorksiteId ?? null,
  alsoWorksiteIds: file?.alsoWorksiteIds ?? [],
});

const view = (file: AttachedFile, replaced: ReadonlySet<string> = new Set()): ProjectDocument[] =>
  file.document === null || file.content === null || file.state !== 'stored'
    ? []
    : [
        {
          id: file.id,
          ...file.document,
          contentType: file.content.contentType,
          sizeBytes: file.content.sizeBytes,
          addedAt: file.createdAt,
          siteAccess: file.siteAccess ?? null,
          ...sitesOf(file),
          replaced: replaced.has(file.id),
        },
      ];

export async function listProjectDocuments(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<{
    readonly documents: readonly ProjectDocument[];
    /** Whether the installation has the key every file is sealed with. */
    readonly ready: boolean;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null) return notFound;
  const files = await deps.attached.of({ kind: 'project', id: projectId });
  const replaced = replacedIn(files);
  return ok({
    documents: files.flatMap((file) => view(file, replaced)),
    ready: deps.sealer !== null,
  });
}

/**
 * Announces a document: what it is and its title, before its bytes come in a request of their own.
 * It is listed once those arrived; one that never got them goes after a day. One that replaces an
 * older document is for the same site and open to the same people there as that one was.
 */
export async function announceDocument(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly id: string; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return notFound;
  const read = readDocument(asBody(raw));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { id, kind, title, part, replacesId } = read.fields;
  const owner = { kind: 'project', id: projectId } as const;
  const replay = (file: AttachedFile | null): Result<{ id: string; replayed: boolean }> =>
    file?.owner?.kind === 'project' &&
    file.owner.id === projectId &&
    file.document?.kind === kind &&
    file.document.title === title &&
    file.document.part === part &&
    file.document.replacesId === replacesId
      ? ok({ id, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const existing = await deps.attached.get(id);
  if (existing !== null) return replay(existing);
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  const files = await deps.attached.of(owner);
  if (files.length >= DOCUMENTS_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const older = files.find((file) => file.id === replacesId && file.state === 'stored');
  if (replacesId !== null && older === undefined)
    return fail({ kind: 'invalid', field: 'replacesId', reason: 'unknown' });
  if (replacesId !== null && replacedIn(files).has(replacesId))
    return fail({ kind: 'conflict', reason: 'already-replaced' });
  const added = await deps.attached.reserve(
    {
      id,
      document: { kind, title, part, replacesId },
      siteAccess: older?.siteAccess ?? null,
      ...sitesOf(older),
      objectKey: newAttachedKey(deps.random),
      content: null,
      createdAt: new Date(deps.clock.now()).toISOString(),
    },
    owner,
  );
  return added ? ok({ id, replayed: false }) : replay(await deps.attached.get(id));
}

/** The project an administrator's document belongs to. */
async function documentFor(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  id: string,
): Promise<
  Result<{ actorId: string; owner: { kind: 'project'; id: string }; sites: DocumentSites }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const file = UUID.test(id) ? await deps.attached.get(id) : null;
  return file?.owner?.kind === 'project'
    ? ok({
        actorId: allowed.value.userId,
        owner: { kind: 'project', id: file.owner.id },
        sites: sitesOf(file),
      })
    : notFound;
}

/** The bytes of an announced document. A stored one is never replaced: a new file is a new one. */
export async function storeDocument(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  id: string,
  bytes: Uint8Array,
): Promise<Result<{ readonly document: ProjectDocument; readonly replayed: boolean }>> {
  const found = await documentFor(deps, actor, id);
  if (!found.ok) return found;
  if (bytes.byteLength === 0 || bytes.byteLength > DOCUMENT_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'file', reason: 'size' });
  const contentType = sniffFileType(bytes);
  if (contentType === null) return fail({ kind: 'invalid', field: 'file', reason: 'type' });
  const { owner, actorId } = found.value;
  const stored = await storeAttached(deps, owner, actorId, { id, bytes, contentType }, null);
  if (!stored.ok) return stored;
  const [document] = view(stored.value.file);
  return document === undefined ? notFound : ok({ document, replayed: stored.value.replayed });
}

export async function openDocument(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<OpenedFile>> {
  const found = await documentFor(deps, actor, id);
  return found.ok ? readAttached(deps, found.value.owner, id) : found;
}

export async function removeDocument(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const found = await documentFor(deps, actor, id);
  return found.ok ? removeAttached(deps, found.value.owner, id, found.value.actorId) : found;
}

/**
 * Opens a document to the project's sites or to some of them, or closes it there; the same again is
 * fine. Only a site that is new here is checked, so a document can be closed after its site left.
 * Another first site without further ones named drops those of before.
 */
export async function setDocumentAccess(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Pick<ProjectDocument, 'siteAccess' | 'onlyWorksiteId' | 'alsoWorksiteIds'>>> {
  const found = await documentFor(deps, actor, id);
  if (!found.ok) return found;
  const read = readSiteAccess(asBody(raw));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { siteAccess } = read.fields;
  const { owner, actorId, sites: current } = found.value;
  const { onlyWorksiteId = current.onlyWorksiteId } = read.fields;
  const known = new Set([current.onlyWorksiteId, ...current.alsoWorksiteIds]);
  const elsewhere = async (site: string): Promise<boolean> =>
    !known.has(site) && (await deps.store.getWorksite(site))?.projectId !== owner.id;
  if (onlyWorksiteId !== null && (await elsewhere(onlyWorksiteId)))
    return fail({ kind: 'invalid', field: 'onlyWorksiteId', reason: 'unknown' });
  const kept = onlyWorksiteId === current.onlyWorksiteId ? current.alsoWorksiteIds : [];
  const alsoWorksiteIds = (read.fields.alsoWorksiteIds ?? kept).filter(
    (site) => site !== onlyWorksiteId,
  );
  if (onlyWorksiteId === null && alsoWorksiteIds.length > 0)
    return fail({ kind: 'invalid', field: 'alsoWorksiteIds', reason: 'not-allowed' });
  for (const site of alsoWorksiteIds)
    if (await elsewhere(site))
      return fail({ kind: 'invalid', field: 'alsoWorksiteIds', reason: 'unknown' });
  const sites = { onlyWorksiteId, alsoWorksiteIds };
  const at = new Date(deps.clock.now()).toISOString();
  await deps.attached.setSiteAccess(id, owner.id, siteAccess, sites, actorId, at);
  return ok({ siteAccess, ...sites });
}

/** What a site shows of a document: never the energy part, nor who else may open it. */
export interface SiteDocument extends Pick<
  ProjectDocument,
  'id' | 'kind' | 'title' | 'contentType' | 'sizeBytes' | 'addedAt'
> {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** Whether it replaced an older version, which someone may still have on their phone. */
  readonly newVersion: boolean;
}

/**
 * The documents of these sites that the reader may open today: an administrator and who supervises
 * the site read all that are open there, anyone else assigned to it only those for the crew.
 */
async function siteDocuments(
  deps: ProjectDocumentDeps,
  actor: Actor,
  only: string | null,
): Promise<SiteDocument[] | null> {
  const day = await today(deps);
  const admin = only !== null && hasPermission(actor.role, 'sites:manage');
  const [assigned, supervised] = admin
    ? [[only], [only]]
    : await Promise.all([
        deps.store.worksiteIdsForUser(actor.userId, day),
        hasPermission(actor.role, 'sites:read-supervised')
          ? deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor')
          : [],
      ]);
  const sites = only === null ? assigned : assigned.filter((id) => id === only);
  if (only !== null && sites.length === 0) return null;
  return (await deps.attached.forSites(sites)).flatMap(({ file, worksiteId, worksiteLabel }) =>
    file.siteAccess === 'crew' || supervised.includes(worksiteId)
      ? view(file).map(({ id, kind, title, contentType, sizeBytes, addedAt }) => ({
          ...{ id, kind, title, contentType, sizeBytes, addedAt },
          worksiteId,
          worksiteLabel,
          newVersion: file.document?.replacesId != null,
        }))
      : [],
  );
}

export async function listSiteDocuments(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly documents: readonly SiteDocument[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!UUID.test(worksiteId) || (await deps.store.getWorksite(worksiteId)) === null)
    return notFound;
  const documents = await siteDocuments(deps, actor, worksiteId);
  return documents === null ? notFound : ok({ documents });
}

/** Those of every site the reader is assigned to today, and whether their phone may keep them. */
export async function listMySiteDocuments(
  deps: ProjectDocumentDeps & Pick<CompanyChoicesDeps, 'choices'>,
  actor: Actor | null,
): Promise<Result<{ readonly documents: readonly SiteDocument[]; readonly keepOnPhone: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const documents = (await siteDocuments(deps, actor, null)) ?? [];
  const { keepSiteDocuments } = await currentChoices(deps.choices);
  return ok({ documents, keepOnPhone: keepSiteDocuments });
}

/** Judged again for every request, so an ended assignment or a closed document counts at once. */
export async function openSiteDocument(
  deps: ProjectDocumentDeps,
  actor: Actor | null,
  worksiteId: string,
  id: string,
): Promise<Result<OpenedFile>> {
  const listed = await listSiteDocuments(deps, actor, worksiteId);
  if (!listed.ok) return listed;
  if (!listed.value.documents.some((document) => document.id === id)) return notFound;
  const projectId = (await deps.store.getWorksite(worksiteId))?.projectId ?? null;
  return projectId === null ? notFound : readAttached(deps, { kind: 'project', id: projectId }, id);
}

/** A document of the newest shared handover file, for a customer of the project. */
export async function openSharedDocument(
  deps: ProjectDocumentDeps & CustomerHandoverDeps,
  customer: CustomerActor,
  projectId: string,
  id: string,
): Promise<Result<OpenedFile>> {
  if (
    !UUID.test(projectId) ||
    !(await deps.customerAccess.canSeeProject(customer.customerId, projectId, await today(deps)))
  )
    return notFound;
  const [current] = await deps.handovers.latest(projectId);
  if (current === undefined || !sharedDocumentIds(current.lines).includes(id)) return notFound;
  return readAttached(deps, { kind: 'project', id: projectId }, id);
}
