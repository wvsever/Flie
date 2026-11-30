import type { Role } from './roles';

export type MemberStatus = 'active' | 'deactivated';

export interface Member {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: MemberStatus;
  readonly version: number;
  /** Set once erased under the privacy gate; such a member can never be changed again. */
  readonly erased?: true;
}

/**
 * The installation-setup record that issues the first administrator invitation
 * (`npm run bootstrap:admin`). It is not a person, has no sign-in and stays deactivated.
 * Keep in step with SETUP_USER_ID in scripts/bootstrap-admin.ts.
 */
export const SETUP_MEMBER_ID = '00000000-0000-4000-8000-0000000b0075';

export type MemberRuleViolation =
  'last-admin' | 'self-deactivation' | 'already-in-state' | 'self-demotion';

/**
 * An installation must always keep at least one active administrator, or
 * nobody could manage members or settings again without database access.
 */
export function checkRoleChange(
  actorId: string,
  target: Member,
  newRole: Role,
  activeAdminCount: number,
): MemberRuleViolation | null {
  if (target.role === newRole) return 'already-in-state';
  if (target.id === actorId && target.role === 'admin') return 'self-demotion';
  if (target.role === 'admin' && target.status === 'active' && activeAdminCount <= 1)
    return 'last-admin';
  return null;
}

export function checkDeactivation(
  actorId: string,
  target: Member,
  activeAdminCount: number,
): MemberRuleViolation | null {
  if (target.status === 'deactivated') return 'already-in-state';
  if (target.id === actorId) return 'self-deactivation';
  if (target.role === 'admin' && activeAdminCount <= 1) return 'last-admin';
  return null;
}

export function checkReactivation(target: Member): MemberRuleViolation | null {
  return target.status === 'active' ? 'already-in-state' : null;
}

export function validDisplayName(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length >= 1 && value.trim().length <= 120;
}
