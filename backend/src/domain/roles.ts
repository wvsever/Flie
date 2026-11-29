/**
 * Roles and permissions. Access is derived from the authenticated member's
 * role (and, from ticket I2, their assignments), never from a request body.
 * Deny by default: a permission not listed for a role is refused.
 */
export const ROLES = ['employee', 'supervisor', 'admin'] as const;
export type Role = (typeof ROLES)[number];

export type Permission =
  'session:read' | 'company:update' | 'members:list' | 'members:manage' | 'invitations:manage';

const GRANTS: Readonly<Record<Role, readonly Permission[]>> = {
  employee: ['session:read'],
  supervisor: ['session:read'],
  admin: ['session:read', 'company:update', 'members:list', 'members:manage', 'invitations:manage'],
};

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as readonly string[]).includes(value);
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return GRANTS[role].includes(permission);
}
