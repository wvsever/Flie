import { localDateIn } from '../domain/dates';
import { confirmsName, erasureBlockers } from '../domain/erasure';
import { hasPermission } from '../domain/roles';
import { weekStart } from '../domain/timesheets';
import type { Actor, Clock } from './identity-ports';
import type { ObjectStore } from './ports';
import type {
  CustomerDataExport,
  CustomerPrivacyStore,
  ErasureOutcome,
  ErasureStore,
  PersonalDataExport,
  PrivacyStore,
} from './privacy-ports';
import { fail, ok, type Result } from './result';

export interface PrivacyDeps {
  readonly privacy: PrivacyStore;
  readonly clock: Clock;
  /** The company's choice to list kept compliance evaluations (ADR 0025 third amendment). */
  readonly includeComplianceEvidence: () => Promise<boolean>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Everything Flie holds about one person, for an access request. Administrators
 * only; each export is recorded in the audit trail.
 */
export async function exportPersonalData(
  deps: PrivacyDeps,
  actor: Actor | null,
  userId: string | null,
  workerId: string | null,
): Promise<Result<PersonalDataExport>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'members:manage')) return fail({ kind: 'forbidden' });
  const user = userId !== null && UUID.test(userId) ? userId : null;
  const worker = workerId !== null && UUID.test(workerId) ? workerId : null;
  if (user === null && worker === null)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  const subject = await deps.privacy.resolve(user, worker);
  if (subject === null) return fail({ kind: 'not-found' });
  const generatedAt = new Date(deps.clock.now()).toISOString();
  const sections = await deps.privacy.collect(subject.userId, subject.workerId, {
    includeComplianceEvidence: await deps.includeComplianceEvidence(),
  });
  await deps.privacy.recordExport(actor.userId, subject.userId, subject.workerId, generatedAt);
  return ok({ generatedAt, subject, sections });
}

export interface ErasureDeps {
  readonly erasure: ErasureStore;
  readonly objects: ObjectStore;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
}

/**
 * Erases one former worker or member once nothing still depends on them being
 * identifiable. Their name becomes a neutral label everywhere it is stored;
 * approved weeks stay, under that label, until time-record retention removes
 * them. Administrators only, with the person's name typed as confirmation.
 */
export async function erasePerson(
  deps: ErasureDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<ErasureOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'members:manage')) return fail({ kind: 'forbidden' });
  const body = (typeof input === 'object' && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  const id = (key: string): string | null => {
    const value = body[key];
    return typeof value === 'string' && UUID.test(value) ? value : null;
  };
  const user = id('userId');
  const worker = id('workerId');
  if (user === null && worker === null)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'uuid' });
  const subject = await deps.erasure.subject(user, worker);
  if (subject === null) return fail({ kind: 'not-found' });
  if (subject.erased) return fail({ kind: 'conflict', reason: 'already-erased' });

  const now = new Date(deps.clock.now()).toISOString();
  const timeZone = await deps.companyTimeZone();
  const facts = await deps.erasure.facts(
    subject.userId,
    subject.workerId,
    localDateIn(new Date(now), timeZone),
    now,
  );
  const blockers = erasureBlockers(facts, (at) => weekStart(localDateIn(new Date(at), timeZone)));
  if (blockers.length > 0)
    return fail({ kind: 'conflict', reason: 'erasure-blocked', details: blockers });
  if (!confirmsName(body['confirmName'], [subject.workerName, subject.userName]))
    return fail({ kind: 'invalid', field: 'confirmName', reason: 'mismatch' });

  // Objects first: if the batch then fails, the person is not erased and a retry finds them again.
  for (const photo of await deps.erasure.uploadedPhotos(subject.userId))
    await deps.objects.delete(photo.objectKey);
  return ok(await deps.erasure.erase(subject, actor.userId, now));
}

// ---- Customers (BC18, ADR 0029 amendment "Ending access, export and erasure") -------------

export interface CustomerPrivacyDeps {
  readonly customerPrivacy: CustomerPrivacyStore;
  readonly clock: Clock;
}

function customerAdmin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'customers:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/** Everything Flie holds about one customer, for an access request. Administrators only; audited. */
export async function exportCustomerData(
  deps: CustomerPrivacyDeps,
  actor: Actor | null,
  customerId: string,
): Promise<Result<CustomerDataExport>> {
  const allowed = customerAdmin(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(customerId)) return fail({ kind: 'not-found' });
  if ((await deps.customerPrivacy.customerSubject(customerId)) === null)
    return fail({ kind: 'not-found' });
  const generatedAt = new Date(deps.clock.now()).toISOString();
  const sections = await deps.customerPrivacy.collectCustomer(customerId);
  await deps.customerPrivacy.recordCustomerExport(allowed.value.userId, customerId, generatedAt);
  return ok({ generatedAt, subject: { customerId }, sections });
}

/**
 * Erases one deactivated customer: the name becomes "Former customer N", and the email
 * address, sign-in identity, sessions, invitations, project access and "I can't be there"
 * notes are deleted. Administrators only, with the customer's name typed as confirmation.
 * An active customer is deactivated first; a repeat answers already-erased.
 */
export async function eraseCustomer(
  deps: CustomerPrivacyDeps,
  actor: Actor | null,
  customerId: string,
  input: unknown,
): Promise<Result<{ customerLabel: string }>> {
  const allowed = customerAdmin(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(customerId)) return fail({ kind: 'not-found' });
  const subject = await deps.customerPrivacy.customerSubject(customerId);
  if (subject === null) return fail({ kind: 'not-found' });
  if (subject.erased) return fail({ kind: 'conflict', reason: 'already-erased' });
  if (subject.state === 'active')
    return fail({ kind: 'conflict', reason: 'erasure-blocked', details: ['active-customer'] });
  const body = (typeof input === 'object' && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  if (!confirmsName(body['confirmName'], [subject.displayName]))
    return fail({ kind: 'invalid', field: 'confirmName', reason: 'mismatch' });
  const at = new Date(deps.clock.now()).toISOString();
  const label = await deps.customerPrivacy.eraseCustomer(customerId, allowed.value.userId, at);
  // Changed meanwhile (erased by another request, or made active again): nothing was erased.
  if (label === null) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return ok({ customerLabel: label });
}
