/**
 * Restricted identifiers for official attendance (BE2, ADR 0019): a worker's national number,
 * an employer's official number and a site's place of work. Administrators enter them; nobody
 * reads a national number back, only whether it is set and its last four digits.
 */
import {
  digitsOnly,
  readPlace,
  validEnterpriseNumber,
  validNationalNumber,
  type OfficialPlace,
} from '../domain/official-identifiers';
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export type EmployerNumber = {
  readonly kind: 'enterprise' | 'foreign-vat';
  readonly number: string;
};

export interface OfficialIdentifierSummary {
  readonly workers: readonly {
    readonly workerId: string;
    readonly last4: string;
    readonly updatedAt: string;
  }[];
  readonly employers: readonly (EmployerNumber & {
    readonly employerId: string;
    readonly updatedAt: string;
  })[];
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly place: OfficialPlace;
    readonly updatedAt: string;
  }[];
  /** False when OFFICIAL_ID_KEY is missing: national numbers can then be neither set nor read. */
  readonly canStoreNationalNumbers: boolean;
}

export interface OfficialIdStore {
  summary(): Promise<Omit<OfficialIdentifierSummary, 'canStoreNationalNumbers'>>;
  setNationalNumber(
    workerId: string,
    ciphertext: string,
    last4: string,
    actorId: string,
    now: string,
  ): Promise<void>;
  removeNationalNumber(workerId: string, actorId: string, now: string): Promise<boolean>;
  setEmployerNumber(
    employerId: string,
    value: EmployerNumber,
    actorId: string,
    now: string,
  ): Promise<void>;
  removeEmployerNumber(employerId: string, actorId: string, now: string): Promise<boolean>;
  setPlace(worksiteId: string, place: OfficialPlace, actorId: string, now: string): Promise<void>;
  removePlace(worksiteId: string, actorId: string, now: string): Promise<boolean>;
}

/** Seals a national number for one worker; see the Worker's AES-GCM wrapper. */
export interface NationalNumberSealer {
  encrypt(plain: string, ownerId: string): Promise<string>;
}

export interface OfficialIdentifierDeps {
  readonly ids: OfficialIdStore;
  /** Null when the installation has no OFFICIAL_ID_KEY. */
  readonly sealer: NationalNumberSealer | null;
  readonly store: Pick<SiteStore, 'getWorker' | 'getEmployer' | 'getWorksite'>;
  readonly clock: Clock;
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export async function officialIdentifiers(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
): Promise<Result<OfficialIdentifierSummary>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  return ok({ ...(await deps.ids.summary()), canStoreNationalNumbers: deps.sealer !== null });
}

export async function setNationalNumber(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  workerId: string,
  raw: unknown,
): Promise<Result<{ readonly last4: string }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if ((await deps.store.getWorker(workerId)) === null) return fail({ kind: 'not-found' });
  const value = asBody(raw)['nationalNumber'];
  const number = typeof value === 'string' ? digitsOnly(value) : '';
  if (!validNationalNumber(number))
    return fail({ kind: 'invalid', field: 'nationalNumber', reason: 'check-digits' });
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: 'official-id-key-missing' });
  const last4 = number.slice(-4);
  await deps.ids.setNationalNumber(
    workerId,
    await deps.sealer.encrypt(number, workerId),
    last4,
    allowed.value.userId,
    deps.clock.now(),
  );
  return ok({ last4 });
}

export async function removeNationalNumber(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  workerId: string,
): Promise<Result<{ readonly removed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  return ok({
    removed: await deps.ids.removeNationalNumber(workerId, allowed.value.userId, deps.clock.now()),
  });
}

export async function setEmployerNumber(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  employerId: string,
  raw: unknown,
): Promise<Result<EmployerNumber>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if ((await deps.store.getEmployer(employerId)) === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const kind = body['kind'];
  const value = typeof body['number'] === 'string' ? body['number'] : '';
  let number: string;
  if (kind === 'enterprise') {
    number = digitsOnly(value);
    if (!validEnterpriseNumber(number))
      return fail({ kind: 'invalid', field: 'number', reason: 'check-digits' });
  } else if (kind === 'foreign-vat') {
    number = value.trim().toUpperCase();
    if (number === '' || number.length > 30)
      return fail({ kind: 'invalid', field: 'number', reason: 'length' });
  } else {
    return fail({ kind: 'invalid', field: 'kind', reason: 'unknown-kind' });
  }
  const saved: EmployerNumber = { kind, number };
  await deps.ids.setEmployerNumber(employerId, saved, allowed.value.userId, deps.clock.now());
  return ok(saved);
}

export async function removeEmployerNumber(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  employerId: string,
): Promise<Result<{ readonly removed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  return ok({
    removed: await deps.ids.removeEmployerNumber(
      employerId,
      allowed.value.userId,
      deps.clock.now(),
    ),
  });
}

export async function setSitePlace(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<OfficialPlace>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if ((await deps.store.getWorksite(worksiteId)) === null) return fail({ kind: 'not-found' });
  const read = readPlace(asBody(raw));
  if ('problem' in read)
    return fail({ kind: 'invalid', field: read.problem.field, reason: read.problem.reason });
  await deps.ids.setPlace(worksiteId, read.place, allowed.value.userId, deps.clock.now());
  return ok(read.place);
}

export async function removeSitePlace(
  deps: OfficialIdentifierDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly removed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  return ok({
    removed: await deps.ids.removePlace(worksiteId, allowed.value.userId, deps.clock.now()),
  });
}
