/**
 * Finished works as references (BC114, ADR 0224), for administrators. The references themselves are
 * one of the office's registers; here Flie finds the finally accepted projects it still has to ask
 * about, with what it already knows of them, and keeps the answer "no".
 */
import type { LocalDate } from '../domain/dates';
import { answer, reading, required, UUID } from '../domain/record-fields';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';

/** A finally accepted project without a reference, with what Flie knows for one. */
export interface FinishedProject {
  readonly projectId: string;
  readonly label: string;
  /** The authority of a public contract; null otherwise: a customer can be a private person. */
  readonly client: string | null;
  readonly category: string | null;
  /**
   * The whole work without VAT. With a share in a partnership this is the contract's value,
   * otherwise what was invoiced, credit notes taken off. Null when neither is known.
   */
  readonly amountCents: number | null;
  readonly shareBasisPoints: number | null;
  /** The contract's start day, or the first planned shift on its sites. */
  readonly startedOn: LocalDate | null;
  readonly endedOn: LocalDate;
  /** An administrator said no; it is asked again only when that is undone. */
  readonly refused: boolean;
}
export interface ProjectReferenceStore {
  /** Latest first, at most 200. */
  finished(): Promise<FinishedProject[]>;
  /** False when there is no such project, or when nothing changes. */
  refuse(projectId: string, refused: boolean, actorId: string, at: string): Promise<boolean>;
  projectExists(projectId: string): Promise<boolean>;
}
export interface ProjectReferenceDeps extends Pick<SiteDeps, 'clock'> {
  readonly references: ProjectReferenceStore;
}

export async function listFinishedProjects(
  deps: ProjectReferenceDeps,
  actor: Actor | null,
): Promise<Result<{ readonly projects: readonly FinishedProject[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ projects: await deps.references.finished() }) : allowed;
}

/** Keeps "no, not as a reference", or takes it back. The same answer again changes nothing. */
export async function answerReference(
  deps: ProjectReferenceDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly refused: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || !(await deps.references.projectExists(projectId)))
    return fail({ kind: 'not-found' });
  const read = reading(() => required('refused', answer(asBody(raw), 'refused')));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const at = new Date(deps.clock.now()).toISOString();
  await deps.references.refuse(projectId, read.fields, allowed.value.userId, at);
  return ok({ refused: read.fields });
}
