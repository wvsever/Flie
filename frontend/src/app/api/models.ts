/** Types of the JSON contract in contracts/openapi.yaml. */
export type Role = 'employee' | 'supervisor' | 'admin';
export type MemberStatus = 'active' | 'deactivated';
export type InvitationStatus = 'pending' | 'accepted' | 'revoked' | 'expired';
export const ROLES: readonly Role[] = ['employee', 'supervisor', 'admin'];

export interface SessionUser {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
}

export interface Company {
  readonly displayName: string;
  readonly locale: string;
  readonly timezone: string;
  readonly version: number;
}

export interface Member {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: MemberStatus;
  readonly version: number;
}

export interface Invitation {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: InvitationStatus;
  readonly expiresAt: string;
  readonly createdAt: string;
}

export interface SignInMethods {
  readonly oidc: boolean;
  readonly development: boolean;
}

export interface DevMember {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
}
