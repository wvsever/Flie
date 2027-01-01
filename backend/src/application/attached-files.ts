/**
 * Files attached to a record (ADRs 0188 and 0189). One way to store, read and remove them, whatever
 * they belong to; who may do so is decided by the callers, before anything here runs. Every file is
 * sealed with the installation's key, because a photo of a paper, a plan or a data sheet can name
 * somebody. Without the key nothing is stored or read, and removing still works.
 */
import type { DocumentFields, FileType, SiteAccess } from '../domain/attached-files';
import { DEFAULT_PHOTO_POLICY, exceedsBudget } from '../domain/photos';
import { UUID } from '../domain/record-fields';
import type { Clock, Random } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore } from './ports';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, UnreadableRecord, type FileSealer } from './sealed-records';

/** Anything a file can belong to. */
export interface OwnerRef {
  readonly kind: string;
  readonly id: string;
}
export type FileOwner =
  | { readonly kind: 'public-event'; readonly id: string; readonly projectId: string }
  /** The id is the work order's. */
  | { readonly kind: 'fire-permission'; readonly id: string }
  | { readonly kind: 'project'; readonly id: string };

export interface FileContent {
  readonly contentType: FileType;
  readonly sizeBytes: number;
  readonly sha256: string;
}
export interface AttachedFile<O extends OwnerRef = FileOwner> {
  readonly id: string;
  /** What it belongs to; null once that record is gone. */
  readonly owner: { readonly kind: O['kind']; readonly id: string } | null;
  /** Only for a project's document. */
  readonly document: DocumentFields | null;
  /** Who on the project's sites may open a document; absent or null: nobody there. */
  readonly siteAccess?: SiteAccess | null;
  /** The site of the project a document is for; absent or null: every site. */
  readonly onlyWorksiteId?: string | null;
  /** The further sites it is for beside that one. */
  readonly alsoWorksiteIds?: readonly string[];
  readonly objectKey: string;
  /** Null while a document is only announced. */
  readonly content: FileContent | null;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
}

/** The sites a document is for; without a first site every site, and then no further ones. */
export interface DocumentSites {
  readonly onlyWorksiteId: string | null;
  readonly alsoWorksiteIds: readonly string[];
}

/** Where the files of some kinds of records are listed. */
export interface FileStore<O extends OwnerRef = FileOwner> {
  get(id: string): Promise<AttachedFile<O> | null>;
  /** Every file of a record, oldest first, uploads under way included. */
  of(owner: Pick<O, 'kind' | 'id'>): Promise<AttachedFile<O>[]>;
  /** False when the id is taken. */
  reserve(file: Omit<AttachedFile, 'owner' | 'state'>, owner: O): Promise<boolean>;
  /** Says what an announced file holds; false when it already holds something else. */
  describe(id: string, content: FileContent): Promise<boolean>;
  /** Marks it stored with its audit event; false when it is gone or already stored. */
  markStored(id: string, owner: O, actorId: string, at: string): Promise<boolean>;
  remove(id: string, owner: O, actorId: string, at: string): Promise<boolean>;
}
export interface SiteFile {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly file: AttachedFile;
}
export interface AttachedFileStore extends FileStore {
  /** The stored photos of every event on a contract, oldest first. */
  eventPhotos(projectId: string): Promise<{ readonly id: string; readonly eventId: string }[]>;
  /**
   * Stored documents opened to the sites of their project, for these sites, by title; without
   * those that a newer stored document replaces or that are for another site.
   */
  forSites(worksiteIds: readonly string[]): Promise<SiteFile[]>;
  /** With its audit event; false when the file is gone or already has this access and site. */
  setSiteAccess(
    id: string,
    projectId: string,
    access: SiteAccess | null,
    sites: DocumentSites,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface FileDeps<O extends OwnerRef = FileOwner> {
  readonly attached: FileStore<O>;
  readonly objects: ObjectStore;
  /** For the storage budget shared with the photos. */
  readonly photos: Pick<PhotoStore, 'usage' | 'getPolicy'>;
  /** Null without the installation's key. */
  readonly sealer: FileSealer | null;
  readonly clock: Clock;
  readonly random: Random;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}
export interface AttachedFileDeps extends FileDeps {
  readonly attached: AttachedFileStore;
}

/** What a sealed file is bound to, beside its own id. */
const SCOPE = 'attached_files.object';
const notFound = fail({ kind: 'not-found' });
const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });
const nowIn = (deps: Pick<FileDeps, 'clock'>): string => new Date(deps.clock.now()).toISOString();

const belongsTo = <O extends OwnerRef>(file: AttachedFile<O>, owner: O): boolean =>
  file.owner?.kind === owner.kind && file.owner.id === owner.id;

export const newAttachedKey = (random: Random): string =>
  newObjectKey('attached', () => random.uuid());

/**
 * Stores a file: reserved first, marked stored once the object is written, so an object never
 * exists without its row. The same upload again completes or answers alike. `most` is how many the
 * record may hold; without it the file must have been announced before.
 */
export async function storeAttached<O extends OwnerRef>(
  deps: FileDeps<O>,
  owner: O,
  actorId: string,
  upload: { readonly id: string; readonly bytes: Uint8Array; readonly contentType: FileType },
  most: number | null,
): Promise<Result<{ readonly file: AttachedFile<O>; readonly replayed: boolean }>> {
  const { id, bytes, contentType } = upload;
  const { attached, sealer } = deps;
  if (!UUID.test(id)) return notFound;
  if (sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const content = { contentType, sizeBytes: bytes.byteLength, sha256: await deps.sha256Hex(bytes) };

  let file = await attached.get(id);
  if (file !== null && !belongsTo(file, owner)) return reused;
  if (file?.state === 'stored')
    return file.content?.sha256 === content.sha256 ? ok({ file, replayed: true }) : reused;
  if (file === null) {
    if (most === null) return notFound;
    if ((await attached.of(owner)).length >= most)
      return fail({ kind: 'conflict', reason: 'too-many-photos' });
  }
  if (file === null || file.content === null) {
    const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
    if (exceedsBudget(usage.bytes, content.sizeBytes, policy ?? DEFAULT_PHOTO_POLICY))
      return fail({ kind: 'conflict', reason: 'storage-budget' });
  }
  if (file === null) {
    const reserved = {
      id,
      document: null,
      objectKey: newAttachedKey(deps.random),
      content,
      createdAt: nowIn(deps),
    };
    // The same photo sent twice at once: whoever comes second goes on with the first one's row.
    await attached.reserve(reserved, owner);
    file = await attached.get(id);
    if (file === null) return notFound;
    if (!belongsTo(file, owner)) return reused;
  }
  if (!(await attached.describe(id, content))) return reused;
  await deps.objects.put(file.objectKey, await sealer.sealFile(SCOPE, id, bytes), {
    contentType: 'application/octet-stream',
  });
  const marked = await attached.markStored(id, owner, actorId, nowIn(deps));
  const stored = await attached.get(id);
  if (stored === null) {
    // Removed meanwhile, so nothing names this object any more.
    await deps.objects.delete(file.objectKey);
    return notFound;
  }
  // When the record itself went meanwhile, the row stays for the nightly run to clean up.
  return belongsTo(stored, owner) ? ok({ file: stored, replayed: !marked }) : notFound;
}

export interface OpenedFile {
  readonly file: Pick<AttachedFile, 'document'> & { readonly content: FileContent };
  readonly bytes: Uint8Array;
}

/** A stored file of the record; the caller checked who asks. */
export async function readAttached<O extends OwnerRef>(
  deps: Pick<FileDeps<O>, 'attached' | 'objects' | 'sealer'>,
  owner: O,
  id: string,
): Promise<Result<OpenedFile>> {
  const file = UUID.test(id) ? await deps.attached.get(id) : null;
  if (file === null || !belongsTo(file, owner) || file.state !== 'stored') return notFound;
  const { content } = file;
  const object = content === null ? null : await deps.objects.get(file.objectKey);
  if (content === null || object === null) return notFound;
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const sealed = new Uint8Array(await new Response(object.body).arrayBuffer());
  const bytes = await deps.sealer.openFile(SCOPE, id, sealed);
  if (bytes === undefined) throw new UnreadableRecord();
  return ok({ file: { ...file, content }, bytes });
}

/** Removes a file, its object first, so a failure leaves the row that names it. */
export async function removeAttached<O extends OwnerRef>(
  deps: Pick<FileDeps<O>, 'attached' | 'objects' | 'clock'>,
  owner: O,
  id: string,
  actorId: string,
): Promise<Result<{ readonly removed: true }>> {
  const file = UUID.test(id) ? await deps.attached.get(id) : null;
  if (file === null || !belongsTo(file, owner)) return notFound;
  await deps.objects.delete(file.objectKey);
  return (await deps.attached.remove(id, owner, actorId, nowIn(deps)))
    ? ok({ removed: true })
    : notFound;
}

/** Removes every file of a record that is about to be removed itself. */
export async function removeAllAttached(
  deps: Pick<AttachedFileDeps, 'attached' | 'objects' | 'clock'>,
  owner: FileOwner,
  actorId: string,
): Promise<void> {
  for (const { id } of await deps.attached.of(owner))
    await removeAttached(deps, owner, id, actorId);
}
