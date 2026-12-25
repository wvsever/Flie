/**
 * The collective agreements a company adds itself (BC30, ADR 0074), for administrators. Nothing is
 * looked up at an authority, no rule on the server reads them and nothing is blocked by them.
 */
import {
  readCompanyAgreement,
  sameCompanyAgreement,
  type CompanyAgreement,
} from '../domain/company-agreements';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

/** As many as the list reads; far above what one company has. */
export const MAX_COMPANY_AGREEMENTS = 100;

export interface CompanyAgreementStore {
  /** By start day, newest first. */
  list(): Promise<CompanyAgreement[]>;
  get(id: string): Promise<CompanyAgreement | null>;
  /** 'number-taken' when a line has that registration number; 'full' at the limit. */
  add(
    value: CompanyAgreement,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'number-taken' | 'full'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface CompanyAgreementDeps {
  readonly agreements: CompanyAgreementStore;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const nowOf = (deps: CompanyAgreementDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listCompanyAgreements(
  deps: CompanyAgreementDeps,
  actor: Actor | null,
): Promise<Result<{ agreements: CompanyAgreement[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ agreements: await deps.agreements.list() }) : allowed;
}

/** Adds one agreement. The browser chooses the id, so a repeated request returns the same one. */
export async function addCompanyAgreement(
  deps: CompanyAgreementDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ agreement: CompanyAgreement; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readCompanyAgreement(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const value: CompanyAgreement = { id, ...read.fields };
  const existing = await deps.agreements.get(id);
  if (existing !== null)
    return sameCompanyAgreement(existing, value)
      ? ok({ agreement: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const added = await deps.agreements.add(value, allowed.value.userId, nowOf(deps));
  if (added === 'added') return ok({ agreement: value, replayed: false });
  return fail({
    kind: 'conflict',
    reason:
      added === 'duplicate'
        ? 'mutation-reused'
        : added === 'full'
          ? 'too-many-agreements'
          : 'number-taken',
  });
}

export async function removeCompanyAgreement(
  deps: CompanyAgreementDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.agreements.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
