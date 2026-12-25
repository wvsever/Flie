/**
 * The advance on a public works contract (BC81, ADR 0157), for administrators. Flie asks, books
 * and refuses nothing: the page shows what the Act says about the facts the office typed.
 */
import { holds, UUID } from '../domain/record-fields';
import { readPublicAdvance, type PublicAdvanceFields } from '../domain/public-advances';
import type { CompanySize } from '../domain/company-choices';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export interface PublicAdvance extends PublicAdvanceFields {
  readonly projectId: string;
  readonly version: number;
}
/** The facts other pages hold: the project's value, the contract's estimate and its claims. */
export interface PublicAdvanceFacts {
  readonly projectLabel: string;
  readonly authority: string;
  readonly reference: string | null;
  readonly valueCents: number | null;
  readonly estimatedValueCents: number | null;
  /** Without VAT, as the claims are recorded. */
  readonly claimedCents: number;
  readonly advance: PublicAdvance | null;
}
export interface PublicAdvanceStore {
  /** Null when the project is not marked as a public works contract. */
  facts(projectId: string): Promise<PublicAdvanceFacts | null>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: PublicAdvance, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
}
export interface PublicAdvanceDeps extends SiteDeps {
  readonly advances: PublicAdvanceStore;
  /** The company's size, chosen once under Company choices; null while not chosen. */
  readonly companySize: () => Promise<CompanySize | null>;
}

export async function getPublicAdvance(
  deps: PublicAdvanceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<PublicAdvanceFacts & { readonly size: CompanySize | null }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.advances.facts(projectId) : null;
  return facts === null
    ? fail({ kind: 'not-found' })
    : ok({ ...facts, size: await deps.companySize() });
}

/** Saves the facts against the version read; version 0 records them for the first time. */
export async function savePublicAdvance(
  deps: PublicAdvanceDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly advance: PublicAdvance }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const facts = UUID.test(projectId) ? await deps.advances.facts(projectId) : null;
  if (facts === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPublicAdvance(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = facts.advance;
  if (stored !== null && holds<PublicAdvanceFields>(stored, read.fields))
    return ok({ advance: stored });
  const next: PublicAdvance = { projectId, ...read.fields, version: version + 1 };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.advances.save(next, allowed.value.userId, at))
    ? ok({ advance: next })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removePublicAdvance(
  deps: PublicAdvanceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.advances.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
