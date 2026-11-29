import { isExpired } from './lifetimes';
import type { Role } from './roles';

export type InvitationState = 'pending' | 'accepted' | 'revoked';

export interface Invitation {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly state: InvitationState;
  readonly expiresAt: string;
  readonly createdAt: string;
}

export type InvitationStatus = InvitationState | 'expired';

/** Expiry is derived at read time, so no background job is needed. */
export function invitationStatus(invitation: Invitation, now: string): InvitationStatus {
  if (invitation.state === 'pending' && isExpired(invitation.expiresAt, now)) return 'expired';
  return invitation.state;
}

export function canAccept(invitation: Invitation, now: string): boolean {
  return invitationStatus(invitation, now) === 'pending';
}

export function canRevoke(invitation: Invitation, now: string): boolean {
  return invitationStatus(invitation, now) === 'pending';
}
