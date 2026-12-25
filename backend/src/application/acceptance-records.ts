/**
 * Acceptance records of a project (BC65, ADR 0194), for administrators: copied from a signed paper
 * or signed on the screen by both parties. A signature is stored only for exactly what they were
 * shown. A record never changes; a wrong one is removed.
 */
import {
  canonicalAcceptance,
  readAcceptanceRecord,
  snagLines,
  type AcceptanceRecordFields,
  type Signer,
} from '../domain/acceptance-records';
import { UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, openRecord, type RecordSealer } from './sealed-records';
import { sha256Hex } from './signatures';
import type { SnagDeps } from './snags';
import { today } from './sites';

export const ACCEPTANCE_RECORD_SCOPE = 'acceptance_records.sealed';
/** Records one project can hold: a guard, far above any number of phases. */
export const ACCEPTANCE_RECORDS_MAX = 100;

/** What a signed record holds encrypted. */
export interface SignedAcceptance {
  readonly client: Signer;
  readonly contractor: Signer;
  /** The text both were shown, and its SHA-256. */
  readonly shown: string;
  readonly digest: string;
}
export interface AcceptanceRecord extends AcceptanceRecordFields {
  readonly id: string;
  readonly projectId: string;
  readonly snags: readonly string[];
  readonly createdAt: string;
}
export interface StoredAcceptanceRecord extends AcceptanceRecord {
  readonly sealed: string | null;
}
export interface AcceptanceRecordView extends AcceptanceRecord {
  readonly signed: Omit<SignedAcceptance, 'shown'> | null;
  /** True when it was signed but the installation's key does not open it. */
  readonly locked: boolean;
}

export interface AcceptanceRecordStore {
  list(projectId: string): Promise<StoredAcceptanceRecord[]>;
  get(id: string): Promise<StoredAcceptanceRecord | null>;
  /** Writes the record and its audit event; 'taken' when the id exists. */
  add(record: StoredAcceptanceRecord, actorId: string): Promise<'added' | 'taken'>;
  remove(record: AcceptanceRecord, actorId: string, at: string): Promise<boolean>;
}
export interface AcceptanceRecordDeps extends SnagDeps {
  readonly records: AcceptanceRecordStore;
  /** The company's name as every page shows it. */
  readonly companyName: () => Promise<string>;
  readonly sealer: RecordSealer | null;
}

async function view(
  sealer: RecordSealer | null,
  { sealed, ...record }: StoredAcceptanceRecord,
): Promise<AcceptanceRecordView> {
  if (sealed === null) return { ...record, signed: null, locked: false };
  const opened = await sealer?.open(ACCEPTANCE_RECORD_SCOPE, record.id, sealed);
  if (typeof opened !== 'object' || opened === null)
    return { ...record, signed: null, locked: true };
  const { client, contractor, digest } = opened as SignedAcceptance;
  return { ...record, signed: { client, contractor, digest }, locked: false };
}

export async function listAcceptanceRecords(
  deps: AcceptanceRecordDeps,
  actor: Actor | null,
  projectId: string,
): Promise<
  Result<{ readonly records: readonly AcceptanceRecordView[]; readonly canSign: boolean }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const stored = await deps.records.list(projectId);
  return ok({
    records: await Promise.all(stored.map((record) => view(deps.sealer, record))),
    canSign: deps.sealer !== null,
  });
}

export async function addAcceptanceRecord(
  deps: AcceptanceRecordDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly record: AcceptanceRecordView; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readAcceptanceRecord(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { fields, snagIds, signatures } = read.fields;

  const before = await deps.records.get(id);
  if (before !== null) return replay(deps, before, projectId, read.fields);

  const existing = await deps.records.list(projectId);
  if (existing.length >= ACCEPTANCE_RECORDS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const open =
    snagIds.length === 0
      ? []
      : (await deps.snags.listForProject(projectId)).filter(
          (snag) => snag.state !== 'accepted' && snagIds.includes(snag.id),
        );
  // One was accepted or its site left the project since the page was read.
  if (open.length !== snagIds.length)
    return fail({ kind: 'conflict', reason: 'changed-since-shown' });
  const snags = snagLines(open);

  let sealed: string | null = null;
  if (signatures !== null) {
    if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
    const contractor = await deps.companyName();
    const shown = canonicalAcceptance({ ...fields, project: project.label, contractor, snags });
    const digest = await sha256Hex(shown);
    if (digest !== signatures.shownDigest)
      return fail({ kind: 'conflict', reason: 'changed-since-shown' });
    const facts: SignedAcceptance = {
      client: signatures.client,
      contractor: signatures.contractor,
      shown,
      digest,
    };
    sealed = await deps.sealer.seal(ACCEPTANCE_RECORD_SCOPE, id, facts);
  }
  const record: StoredAcceptanceRecord = {
    id,
    projectId,
    ...fields,
    snags,
    sealed,
    createdAt: new Date(deps.clock.now()).toISOString(),
  };
  if ((await deps.records.add(record, allowed.value.userId)) === 'taken') {
    const winner = await deps.records.get(id);
    return winner === null
      ? fail({ kind: 'conflict', reason: 'mutation-reused' })
      : replay(deps, winner, projectId, read.fields);
  }
  return ok({ record: await view(deps.sealer, record), replayed: false });
}

/** The same request again gives the stored record; another one under its id is refused. */
async function replay(
  deps: AcceptanceRecordDeps,
  stored: StoredAcceptanceRecord,
  projectId: string,
  {
    fields,
    snagIds,
    signatures,
  }: {
    readonly fields: AcceptanceRecordFields;
    readonly snagIds: readonly string[];
    readonly signatures: {
      readonly client: Signer;
      readonly contractor: Signer;
      readonly shownDigest: string;
    } | null;
  },
): Promise<Result<{ readonly record: AcceptanceRecordView; readonly replayed: boolean }>> {
  const same =
    stored.projectId === projectId &&
    (Object.keys(fields) as (keyof AcceptanceRecordFields)[]).every(
      (key) => stored[key] === fields[key],
    ) &&
    stored.snags.length === snagIds.length &&
    (stored.sealed === null) === (signatures === null);
  if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (stored.sealed !== null && signatures !== null) {
    if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
    const signed = await openRecord<SignedAcceptance>(
      deps.sealer,
      ACCEPTANCE_RECORD_SCOPE,
      stored.id,
      stored.sealed,
    );
    if (
      signed.digest !== signatures.shownDigest ||
      JSON.stringify([signed.client, signed.contractor]) !==
        JSON.stringify([signatures.client, signatures.contractor])
    )
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return ok({ record: await view(deps.sealer, stored), replayed: true });
}

export async function removeAcceptanceRecord(
  deps: AcceptanceRecordDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const record = UUID.test(id) ? await deps.records.get(id) : null;
  const at = new Date(deps.clock.now()).toISOString();
  return record !== null && (await deps.records.remove(record, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
