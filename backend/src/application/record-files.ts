/**
 * The paper itself with a record that names one: a company paper (BC67, ADR 0137), the
 * certificate of a maintenance visit (BC57, ADR 0116), the report of an equipment inspection
 * (BC37, ADR 0111), a vehicle's paper (BC45, ADR 0049), the receipt of a waste removal (BC52,
 * ADR 0115) a supplier's invoice (BC38, ADR 0080) or
 * a paper of a damage file (BC73, ADR 0139)
 * or the signed copy of a quotation (BC69, ADR 0067), or a part of a building's fire file (BC120,
 * ADR 0233). An administrator adds, opens and removes a scan or PDF. Sealed like every attached file (ADR 0188). A stored file is never replaced.
 */
import {
  DOCUMENT_MAX_BYTES,
  FILES_PER_RECORD,
  sniffFileType,
  type FileType,
} from '../domain/attached-files';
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
import { administrator } from './records';
import { fail, ok, type Result } from './result';

export type RecordKind =
  | 'company-paper'
  | 'appliance-visit'
  | 'equipment-inspection'
  | 'vehicle-paper'
  | 'waste-removal'
  | 'supplier-invoice'
  | 'damage-file'
  | 'signed-quotation'
  | 'recycled-load'
  | 'fire-part';
export interface RecordOwner {
  readonly kind: RecordKind;
  readonly id: string;
}
export interface RecordFile {
  readonly id: string;
  /** The record it belongs to. */
  readonly recordId: string;
  readonly contentType: FileType;
  readonly sizeBytes: number;
  readonly addedAt: string;
}
export interface RecordFileStore extends FileStore<RecordOwner> {
  /** The stored files of every record of this kind, or of one record; oldest first. */
  all(recordId?: string): Promise<RecordFile[]>;
}
export interface RecordFileDeps extends FileDeps<RecordOwner> {
  readonly attached: RecordFileStore;
  readonly kind: RecordKind;
  /** What a download is called after; null when there is no such record. */
  readonly nameOf: (recordId: string) => Promise<string | null>;
  /** Whether the company keeps these records in Flie; while it does not, files only go. */
  readonly enabled: () => Promise<boolean>;
}

const notFound = fail({ kind: 'not-found' });
const switchedOff = fail({ kind: 'conflict', reason: 'switched-off' });

export async function listRecordFiles(
  deps: RecordFileDeps,
  actor: Actor | null,
  recordId?: string,
): Promise<
  Result<{
    readonly files: readonly RecordFile[];
    /** Whether the installation has the key every file is sealed with. */
    readonly ready: boolean;
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const files = (await deps.enabled()) ? await deps.attached.all(recordId) : [];
  return ok({ files, ready: deps.sealer !== null });
}

const view = (
  { id, content, createdAt }: AttachedFile<RecordOwner>,
  recordId: string,
): RecordFile | null =>
  content && {
    id,
    recordId,
    contentType: content.contentType,
    sizeBytes: content.sizeBytes,
    addedAt: createdAt,
  };

export async function addRecordFile(
  deps: RecordFileDeps,
  actor: Actor | null,
  recordId: string,
  upload: { readonly id: string; readonly bytes: Uint8Array },
): Promise<Result<{ readonly file: RecordFile; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await deps.enabled())) return switchedOff;
  const { id, bytes } = upload;
  if (!UUID.test(recordId) || (await deps.nameOf(recordId)) === null) return notFound;
  if (bytes.byteLength === 0 || bytes.byteLength > DOCUMENT_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'file', reason: 'size' });
  const contentType = sniffFileType(bytes);
  if (contentType === null) return fail({ kind: 'invalid', field: 'file', reason: 'type' });
  const stored = await storeAttached(
    deps,
    { kind: deps.kind, id: recordId },
    allowed.value.userId,
    { id, bytes, contentType },
    FILES_PER_RECORD,
  );
  if (!stored.ok)
    return stored.failure.kind === 'conflict' && stored.failure.reason === 'too-many-photos'
      ? fail({ kind: 'conflict', reason: 'too-many-records' })
      : stored;
  const file = view(stored.value.file, recordId);
  return file === null ? notFound : ok({ file, replayed: stored.value.replayed });
}

/** The file and the record's name, for the download. */
export async function openRecordFile(
  deps: RecordFileDeps,
  actor: Actor | null,
  recordId: string,
  id: string,
): Promise<Result<OpenedFile & { readonly name: string }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await deps.enabled())) return switchedOff;
  const [opened, name] = await Promise.all([
    readAttached(deps, { kind: deps.kind, id: recordId }, id),
    deps.nameOf(recordId),
  ]);
  return opened.ok ? ok({ ...opened.value, name: name ?? '' }) : opened;
}

export async function removeRecordFile(
  deps: RecordFileDeps,
  actor: Actor | null,
  recordId: string,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  return allowed.ok
    ? removeAttached(deps, { kind: deps.kind, id: recordId }, id, allowed.value.userId)
    : allowed;
}
