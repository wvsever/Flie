/**
 * Roles and permissions. Access is derived from the authenticated member's
 * role (and, from ticket I2, their assignments), never from a request body.
 * Deny by default: a permission not listed for a role is refused.
 */
export const ROLES = ['employee', 'supervisor', 'admin'] as const;
export type Role = (typeof ROLES)[number];

export type Permission =
  | 'session:read'
  | 'company:update'
  | 'members:list'
  | 'members:manage'
  | 'invitations:manage'
  | 'customers:manage'
  /** Quotations, their cost rates and margins, and tax codes (B1, ADR 0058). */
  | 'quotations:manage'
  | 'sites:manage'
  | 'sites:read-supervised'
  | 'workers:manage'
  | 'invoices:manage'
  | 'assignments:read-own';

const GRANTS: Readonly<Record<Role, readonly Permission[]>> = {
  employee: ['session:read', 'assignments:read-own'],
  supervisor: ['session:read', 'assignments:read-own', 'sites:read-supervised'],
  admin: [
    'session:read',
    'assignments:read-own',
    'company:update',
    'members:list',
    'members:manage',
    'invitations:manage',
    'customers:manage',
    'quotations:manage',
    'sites:manage',
    'workers:manage',
    // Invoices to customers and their rates (B3, ADR 0059).
    'invoices:manage',
  ],
};

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as readonly string[]).includes(value);
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return GRANTS[role].includes(permission);
}
