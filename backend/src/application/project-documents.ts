/**
 * A project's product, as-built and maintenance documents (BC40, BC62; ADR 0188). Administrators
 * add, open and remove them. A customer opens a document only while it is a line of the newest
 * handover file shared for a project that customer may see (ADR 0164): withdrawing the file or
 * sharing a version without the document closes it at once.
 */
import {
  DOCUMENT_MAX_BYTES,
  DOCUMENTS_PER_PROJECT,
  readDocument,
  sniffFileType,
  type DocumentFields,
  type FileType,
} from '../domain/attached-files';
import { UUID } from '../domain/record-fields';
import {
  newAttachedKey,
  readAttached,
  removeAttached,
  storeAttached,
  type AttachedFile,
  type AttachedFileDeps,
  type OpenedFile,
} from './attached-files';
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
}
export type ProjectDocumentDeps = AttachedFileDeps & Pick<SiteDeps, 'store'>;

const notFound = fail({ kind: 'not-found' });

const view = (file: AttachedFile): ProjectDocument[] =>
  file.document === null || file.content === null || file.state !== 'stored'
    ? []
    : [
        {
          id: file.id,
          ...file.document,
          contentType: file.content.contentType,
          sizeBytes: file.content.sizeBytes,
          addedAt: file.createdAt,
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
  return ok({ documents: files.flatMap(view), ready: deps.sealer !== null });
}

/**
 * Announces a document: what it is and its title, before its bytes come in a request of their own.
 * It is listed once those arrived; one that never got them goes after a day.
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
  const { id, kind, title, part } = read.fields;
  const owner = { kind: 'project', id: projectId } as const;
  const replay = (file: AttachedFile | null): Result<{ id: string; replayed: boolean }> =>
    file?.owner?.kind === 'project' &&
    file.owner.id === projectId &&
    file.document?.kind === kind &&
    file.document.title === title &&
    file.document.part === part
      ? ok({ id, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const existing = await deps.attached.get(id);
  if (existing !== null) return replay(existing);
  if (project.state === 'archived') return fail({ kind: 'conflict', reason: 'project-archived' });
  if ((await deps.attached.of(owner)).length >= DOCUMENTS_PER_PROJECT)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const added = await deps.attached.reserve(
    {
      id,
      document: { kind, title, part },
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
): Promise<Result<{ actorId: string; owner: { kind: 'project'; id: string } }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const file = UUID.test(id) ? await deps.attached.get(id) : null;
  return file?.owner?.kind === 'project'
    ? ok({ actorId: allowed.value.userId, owner: { kind: 'project', id: file.owner.id } })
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
