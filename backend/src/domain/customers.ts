/**
 * Customers who follow their own projects (BC18, ADR 0029). A customer is a separate kind of
 * principal, never a member: no role, no member list, no time records. Access comes from an
 * accepted invitation that binds the provider's issuer and subject; the email address is the
 * office's contact data and is never used to sign in.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isExpired } from './lifetimes';

export type CustomerState = 'active' | 'deactivated';

export interface Customer {
  readonly id: string;
  readonly displayName: string;
  readonly email: string;
  readonly state: CustomerState;
  /** True once an invitation was accepted and a provider identity is bound. */
  readonly signedIn: boolean;
  /** Erased: the name is a neutral label, and the email address and identity are gone. */
  readonly erased: boolean;
  readonly version: number;
}

export type CustomerInvitationState = 'pending' | 'accepted' | 'revoked';

export interface CustomerInvitation {
  readonly id: string;
  readonly customerId: string;
  readonly state: CustomerInvitationState;
  readonly expiresAt: string;
  readonly createdAt: string;
}

/** Which project a customer may see, from and until local dates, both inclusive. */
export interface CustomerProjectAccess {
  readonly id: string;
  readonly customerId: string;
  readonly projectId: string;
  readonly startsOn: LocalDate;
  /** Null: until the office ends it or the project is archived. */
  readonly endsOn: LocalDate | null;
  readonly version: number;
}

export const CUSTOMER_NAME_MAX = 120;
export const CUSTOMER_EMAIL_MIN = 3;
export const CUSTOMER_EMAIL_MAX = 254;

/** A display name of 1 to 120 characters after trimming. */
export function validCustomerName(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length >= 1 && trimmed.length <= CUSTOMER_NAME_MAX;
}

/**
 * A contact address of 3 to 254 characters after trimming, with an @ and no spaces or control
 * characters. Deliberately loose: the office writes to it, Flie never sends to or signs in with it.
 */
export function validCustomerEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return (
    trimmed.length >= CUSTOMER_EMAIL_MIN &&
    trimmed.length <= CUSTOMER_EMAIL_MAX &&
    trimmed.includes('@') &&
    !/\s/.test(trimmed) &&
    !hasControlCharacter(trimmed)
  );
}

function hasControlCharacter(text: string): boolean {
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

/** Expiry is derived at read time, as for members' invitations. */
export function customerInvitationUsable(invitation: CustomerInvitation, now: string): boolean {
  return invitation.state === 'pending' && !isExpired(invitation.expiresAt, now);
}

/** Why an access range is refused, or null when it is valid. */
export function accessRangeProblem(startsOn: unknown, endsOn: unknown): string | null {
  if (!isLocalDate(startsOn)) return 'startsOn';
  if (endsOn !== null && !isLocalDate(endsOn)) return 'endsOn';
  if (endsOn !== null && endsOn < startsOn) return 'endsOn';
  return null;
}

/** Whether an access row covers a local date. */
export function accessCovers(
  access: Pick<CustomerProjectAccess, 'startsOn' | 'endsOn'>,
  today: LocalDate,
): boolean {
  return access.startsOn <= today && (access.endsOn === null || access.endsOn >= today);
}

/**
 * A customer who was just added is left active this long without any project access, so the
 * office can invite them and grant access later: the lifetime of an invitation (7 days).
 */
export const NEW_CUSTOMER_GRACE_MS = 7 * 86_400_000;

/** One access row as the nightly check reads it: its dates and whether its project is active. */
export interface AccessFact {
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly projectActive: boolean;
}

/** Whether any access row lets the customer see a project today or on a later date. */
export function hasAccessLeft(access: readonly AccessFact[], today: LocalDate): boolean {
  return access.some((row) => row.projectActive && (row.endsOn === null || row.endsOn >= today));
}

/**
 * Whether the nightly run deactivates an active customer (ADR 0029, "Ending access"): no access
 * row covers today or a later date on an active project, and the customer either had access
 * once or was added longer ago than the grace period.
 */
export function accessHasEnded(
  customer: { readonly createdAt: string; readonly access: readonly AccessFact[] },
  today: LocalDate,
  now: string,
): boolean {
  if (hasAccessLeft(customer.access, today)) return false;
  return (
    customer.access.length > 0 ||
    Date.parse(customer.createdAt) <= Date.parse(now) - NEW_CUSTOMER_GRACE_MS
  );
}

/** The start of an erased customer's label, before its number. */
export const ERASED_CUSTOMER_PREFIX = 'Former customer ';

/** The neutral label that replaces an erased customer's name; the number keeps them apart. */
export function erasedCustomerLabel(number: number): string {
  return `${ERASED_CUSTOMER_PREFIX}${String(number)}`;
}

/**
 * Stored in place of an erased customer's email address: the column stays NOT NULL with its
 * length check. Never shown; an erased customer's address reads as empty.
 */
export const ERASED_EMAIL = '(erased)';
