import {
  MissingRecordKey,
  openRecord,
  UnreadableRecord,
  type RecordSealer,
} from '../../application/sealed-records';
import type { ProposalContent } from '../../domain/agent-proposals';
import type { DossierDocument } from '../../domain/dossier';

/**
 * Work permits, encrypted (ADR 0209). The dossier's other documents stay in `dossier_documents`;
 * so does a permit from before, until the nightly run or a correction moves it here.
 */
export const PERMIT_SCOPE = 'sealed_work_permits.sealed';
export const PROPOSAL_SCOPE = 'sealed_permit_proposals.sealed';
/** What a proposal's own row says once its facts are encrypted. */
export const SEALED_SOURCE = '(encrypted)';
/** Older permits moved in one night; a company has far fewer. */
export const PERMITS_PER_NIGHT = 200;

/** Everything a permit says; `checkedBy` is a member's id and stays out of a data export. */
type PermitFacts = Pick<
  DossierDocument,
  'reference' | 'validFrom' | 'validUntil' | 'note' | 'checkedOn' | 'checkedBy' | 'withdrawnOn'
>;
const factsOf = (d: PermitFacts): PermitFacts => ({
  reference: d.reference,
  validFrom: d.validFrom,
  validUntil: d.validUntil,
  note: d.note,
  checkedOn: d.checkedOn,
  checkedBy: d.checkedBy,
  withdrawnOn: d.withdrawnOn,
});
export type ProposalFacts = Pick<
  ProposalContent,
  'reference' | 'validFrom' | 'validUntil' | 'source'
>;

export interface PermitRow {
  readonly id: string;
  readonly worker_id: string;
  readonly sealed: string;
  readonly version: number;
}

export type Sealer = () => Promise<RecordSealer | null>;
export const noSealer: Sealer = () => Promise.resolve(null);
export async function requireKey(sealer: Sealer): Promise<RecordSealer> {
  const key = await sealer();
  if (key === null) throw new MissingRecordKey();
  return key;
}
/** Whether a record is kept but cannot be opened, now or with this key. */
export const isUnreadable = (error: unknown): boolean =>
  error instanceof UnreadableRecord || error instanceof MissingRecordKey;

export const sealPermit = (key: RecordSealer, permit: DossierDocument): Promise<string> =>
  key.seal(PERMIT_SCOPE, permit.id, factsOf(permit));

export async function openPermit(key: RecordSealer, row: PermitRow): Promise<DossierDocument> {
  const facts = await openRecord<PermitFacts>(key, PERMIT_SCOPE, row.id, row.sealed);
  return {
    id: row.id,
    workerId: row.worker_id,
    employerId: null,
    kind: 'work-permit',
    label: null,
    issuingCountry: null,
    ...factsOf(facts),
    version: row.version,
  };
}

/**
 * Moves a permit out of `dossier_documents`: the first statement writes the sealed copy, only while
 * the older row is still at `version`; `after` may add statements that need that change; the last
 * one deletes the older row, only once the sealed copy is there.
 */
export function movePermit(
  db: D1Database,
  permit: {
    readonly id: string;
    /** As read. */
    readonly version: number;
    readonly sealed: string;
    readonly withdrawn: boolean;
  },
  /** For a correction: the version goes up and the row counts as changed now. */
  changedAt: string | null = null,
  after: readonly D1PreparedStatement[] = [],
): D1PreparedStatement[] {
  return [
    db
      .prepare(
        `INSERT INTO sealed_work_permits (id, worker_id, withdrawn, sealed, version, created_at, updated_at)
         SELECT id, worker_id, ?1, ?2, version + ?3, created_at, coalesce(?4, updated_at)
         FROM dossier_documents
         WHERE id = ?5 AND version = ?6 AND kind = 'work-permit' AND (?4 IS NULL OR withdrawn_on IS NULL)`,
      )
      .bind(
        permit.withdrawn ? 1 : 0,
        permit.sealed,
        changedAt === null ? 0 : 1,
        changedAt,
        permit.id,
        permit.version,
      ),
    ...after,
    db
      .prepare(
        `DELETE FROM dossier_documents WHERE id = ?1 AND kind = 'work-permit'
           AND EXISTS (SELECT 1 FROM sealed_work_permits p WHERE p.id = ?1)`,
      )
      .bind(permit.id),
  ];
}

/** Seals, opens again and compares, so that nothing readable is deleted for a text that fails. */
export async function sealChecked(
  key: RecordSealer,
  scope: string,
  id: string,
  facts: object,
): Promise<string> {
  const sealed = await key.seal(scope, id, facts);
  if (JSON.stringify(await key.open(scope, id, sealed)) !== JSON.stringify(facts))
    throw new Error('A record did not open after sealing');
  return sealed;
}

/**
 * The nightly step: encrypts permits and waiting proposals from before, in one call to D1 to read
 * and one to write. Without a key nothing changes. It also clears what the previous Worker, after a
 * rollback, may have left behind: it does not know these tables when it decides on a proposal or
 * erases a worker.
 */
export async function sealOlderPermits(
  db: D1Database,
  key: RecordSealer | null,
  limit = PERMITS_PER_NIGHT,
): Promise<{ readonly permits: number; readonly proposals: number } | null> {
  if (key === null) return null;
  const [permits, proposals] = await db.batch<Record<string, unknown>>([
    db
      .prepare(
        `SELECT id, version, reference, valid_from AS validFrom, valid_until AS validUntil, note,
           checked_on AS checkedOn, checked_by AS checkedBy, withdrawn_on AS withdrawnOn
         FROM dossier_documents WHERE kind = 'work-permit' ORDER BY id LIMIT ?`,
      )
      .bind(limit),
    db
      .prepare(
        `SELECT id, reference, valid_from AS validFrom, valid_until AS validUntil, source
         FROM agent_proposals p WHERE kind = 'work-permit' AND state = 'waiting'
           AND NOT EXISTS (SELECT 1 FROM sealed_permit_proposals s WHERE s.id = p.id)
         ORDER BY id LIMIT ?`,
      )
      .bind(limit),
    db.prepare(CLEAR_SEALED_PROPOSALS),
    db.prepare(
      `DELETE FROM sealed_work_permits WHERE worker_id IN (
         SELECT id FROM workers WHERE erased_at IS NOT NULL)`,
    ),
  ]);
  const statements: D1PreparedStatement[] = [];
  const older = (permits?.results ?? []) as unknown as (PermitFacts & {
    id: string;
    version: number;
  })[];
  for (const row of older)
    statements.push(
      ...movePermit(db, {
        id: row.id,
        version: row.version,
        sealed: await sealChecked(key, PERMIT_SCOPE, row.id, factsOf(row)),
        withdrawn: row.withdrawnOn !== null,
      }),
    );
  const waiting = (proposals?.results ?? []) as unknown as (ProposalFacts & { id: string })[];
  for (const { id, ...facts } of waiting)
    statements.push(...sealProposal(db, id, await sealChecked(key, PROPOSAL_SCOPE, id, facts)));
  if (statements.length === 0) return { permits: 0, proposals: 0 };
  const written = await db.batch(statements);
  // Both come in pairs, of which the first says whether the row was still as read.
  const moved = (from: number, count: number): number =>
    Array.from({ length: count }, (_, at) => written[from + at * 2]?.meta.changes ?? 0).reduce(
      (sum, changes) => sum + changes,
      0,
    );
  return { permits: moved(0, older.length), proposals: moved(older.length * 2, waiting.length) };
}

/** The facts go with the decision, whoever takes it; run it after the proposal's own change. */
export const CLEAR_SEALED_PROPOSALS = `DELETE FROM sealed_permit_proposals WHERE id IN (
  SELECT s.id FROM sealed_permit_proposals s JOIN agent_proposals p ON p.id = s.id
  WHERE p.state <> 'waiting')`;

/** Writes a waiting proposal's facts encrypted and takes them out of its own row. */
export const sealProposal = (
  db: D1Database,
  id: string,
  sealed: string,
): readonly D1PreparedStatement[] => [
  db
    .prepare(
      `INSERT INTO sealed_permit_proposals (id, sealed)
       SELECT id, ?2 FROM agent_proposals WHERE id = ?1 AND state = 'waiting'`,
    )
    .bind(id, sealed),
  db
    .prepare(
      `UPDATE agent_proposals SET source = ?2, reference = NULL, valid_from = NULL, valid_until = NULL
       WHERE id = ?1 AND state = 'waiting'
         AND EXISTS (SELECT 1 FROM sealed_permit_proposals s WHERE s.id = ?1)`,
    )
    .bind(id, SEALED_SOURCE),
];
