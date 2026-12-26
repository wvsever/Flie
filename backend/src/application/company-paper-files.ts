/**
 * The paper itself with a company paper (BC67, ADR 0137 amendment): a scan or PDF an administrator
 * adds, opens and removes. Sealed like every attached file (ADR 0188). A stored file is never
 * replaced: a renewed certificate is a new paper with its own file.
 */
import {
  DOCUMENT_MAX_BYTES,
  FILES_PER_PAPER,
  sniffFileType,
  type FileType,
} from '../domain/attached-files';
import { REGISTERS } from '../domain/office-registers';
import { UUID } from '../domain/record-fields';
import {
  readAttached,
  removeAttached,
  storeAttached,
  type AttachedFile,
  type FileDeps,
  type FileStore,
  type OpenedFile,
} from './attached-files';
import type { Actor } from './identity-ports';
import type { OfficeRegisterStore } from './office-registers';
import { administrator } from './records';
import { fail, ok, type Result } from './result';

export interface PaperOwner {
  readonly kind: 'company-paper';
  readonly id: string;
}
export interface PaperFile {
  readonly id: string;
  readonly paperId: string;
  readonly contentType: FileType;
  readonly sizeBytes: number;
  readonly addedAt: string;
}
export interface PaperFileStore extends FileStore<PaperOwner> {
  /** The stored files of every paper, oldest first. */
  all(): Promise<PaperFile[]>;
}
export interface PaperFileDeps extends FileDeps<PaperOwner> {
  readonly attached: PaperFileStore;
  readonly registers: Pick<OfficeRegisterStore, 'get'>;
}

const notFound = fail({ kind: 'not-found' });
const ownerOf = (paperId: string): PaperOwner => ({ kind: 'company-paper', id: paperId });

export async function listPaperFiles(
  deps: PaperFileDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly files: readonly PaperFile[];
    /** Whether the installation has the key every file is sealed with. */
    readonly ready: boolean;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ files: await deps.attached.all(), ready: deps.sealer !== null });
}

const view = (
  { id, content, createdAt }: AttachedFile<PaperOwner>,
  paperId: string,
): PaperFile[] =>
  content === null
    ? []
    : [
        {
          id,
          paperId,
          contentType: content.contentType,
          sizeBytes: content.sizeBytes,
          addedAt: createdAt,
        },
      ];

export async function addPaperFile(
  deps: PaperFileDeps,
  actor: Actor | null,
  paperId: string,
  upload: { readonly id: string; readonly bytes: Uint8Array },
): Promise<Result<{ readonly file: PaperFile; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { id, bytes } = upload;
  if (!UUID.test(paperId) || (await deps.registers.get(REGISTERS.companyPapers, paperId)) === null)
    return notFound;
  if (bytes.byteLength === 0 || bytes.byteLength > DOCUMENT_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'file', reason: 'size' });
  const contentType = sniffFileType(bytes);
  if (contentType === null) return fail({ kind: 'invalid', field: 'file', reason: 'type' });
  const stored = await storeAttached(
    deps,
    ownerOf(paperId),
    allowed.value.userId,
    { id, bytes, contentType },
    FILES_PER_PAPER,
  );
  if (!stored.ok)
    return stored.failure.kind === 'conflict' && stored.failure.reason === 'too-many-photos'
      ? fail({ kind: 'conflict', reason: 'too-many-records' })
      : stored;
  const [file] = view(stored.value.file, paperId);
  return file === undefined ? notFound : ok({ file, replayed: stored.value.replayed });
}

/** The file and the paper's name, for the download. */
export async function openPaperFile(
  deps: PaperFileDeps,
  actor: Actor | null,
  paperId: string,
  id: string,
): Promise<Result<OpenedFile & { readonly name: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [opened, paper] = await Promise.all([
    readAttached(deps, ownerOf(paperId), id),
    deps.registers.get(REGISTERS.companyPapers, paperId),
  ]);
  const name = paper?.['name'];
  return opened.ok ? ok({ ...opened.value, name: typeof name === 'string' ? name : '' }) : opened;
}

export async function removePaperFile(
  deps: PaperFileDeps,
  actor: Actor | null,
  paperId: string,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  return allowed.ok ? removeAttached(deps, ownerOf(paperId), id, allowed.value.userId) : allowed;
}
