import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import type { PersonalDataExport, PrivacyStore } from './privacy-ports';
import { fail, ok, type Result } from './result';

export interface PrivacyDeps {
  readonly privacy: PrivacyStore;
  readonly clock: Clock;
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
  const sections = await deps.privacy.collect(subject.userId, subject.workerId);
  await deps.privacy.recordExport(actor.userId, subject.userId, subject.workerId, generatedAt);
  return ok({ generatedAt, subject, sections });
}
