/**
 * Shared types for customers who follow their own projects (BC18, ADR 0029).
 * A customer is a separate kind of principal, never a member: it has no role and is never
 * accepted by a staff endpoint. Customer handlers take the customer from the session only.
 */
import type {
  AccessFact,
  Customer,
  CustomerInvitation,
  CustomerProjectAccess,
} from '../domain/customers';
import type { LocalDate } from '../domain/dates';

/** The signed-in customer behind a request, resolved on the server from a customer session. */
export interface CustomerActor {
  readonly customerId: string;
  readonly displayName: string;
  readonly sessionHash: string;
}

/** Whether a customer may see a project on a local date (YYYY-MM-DD). */
export interface CustomerAccessPort {
  /**
   * True only when the customer is active, holds an access row for the project covering `today`
   * (starts_on <= today and ends_on is null or >= today) and the project is not archived.
   */
  canSeeProject(customerId: string, projectId: string, today: string): Promise<boolean>;
}

// ---- Customer records, invitations and sessions (BC18 slice 1) ----------------------------

/** An access row as the office sees it, with the project's label. */
export interface CustomerAccessView extends CustomerProjectAccess {
  readonly projectLabel: string;
}

/** A customer as the office sees it: the record, a pending invitation and the project access. */
export interface CustomerView extends Customer {
  readonly pendingInvitation: { readonly id: string; readonly expiresAt: string } | null;
  readonly projects: readonly CustomerAccessView[];
}

export interface CustomerPatch {
  readonly displayName?: string;
  readonly email?: string;
}

/** A project a customer may see, with only what the customer is shown. */
export interface CustomerProject {
  readonly id: string;
  readonly label: string;
}

/**
 * Persistence for customers. Every mutation that changes access writes its audit entry in the
 * same batch. Methods taking `expectedVersion` return false when the record changed meanwhile.
 */
export interface CustomerStore {
  /** The active customer behind a live, unrevoked customer session; never a member's session. */
  findCustomerActor(sessionHash: string, now: string): Promise<CustomerActor | null>;
  createCustomerSession(
    sessionHash: string,
    customerId: string,
    now: string,
    expiresAt: string,
  ): Promise<void>;
  revokeCustomerSession(sessionHash: string, now: string): Promise<void>;

  getCustomer(id: string): Promise<Customer | null>;
  getCustomerView(id: string, now: string): Promise<CustomerView | null>;
  listCustomers(now: string): Promise<CustomerView[]>;
  findCustomerByIdentity(issuer: string, subject: string): Promise<Customer | null>;
  /** 'duplicate-id' when a record with this id already exists. */
  createCustomer(
    actorId: string,
    customer: Customer,
    now: string,
  ): Promise<'created' | 'duplicate-id'>;
  updateCustomer(
    actorId: string,
    id: string,
    patch: CustomerPatch,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Also revokes every session and pending invitation of the customer, in the same batch. */
  deactivateCustomer(
    actorId: string,
    id: string,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;

  /** Revokes the customer's earlier pending invitations in the same batch. */
  createCustomerInvitation(
    actorId: string,
    invitation: CustomerInvitation,
    tokenHash: string,
  ): Promise<void>;
  findCustomerInvitationByTokenHash(tokenHash: string): Promise<CustomerInvitation | null>;
  getCustomerInvitation(id: string): Promise<CustomerInvitation | null>;
  revokeCustomerInvitation(actorId: string, id: string, now: string): Promise<boolean>;
  /**
   * Binds the identity to the invitation's customer and marks the invitation accepted, only if
   * the invitation is pending and unexpired, the customer is active, and the customer has no
   * other identity bound. Returns the customer, or null when any condition fails.
   */
  acceptCustomerInvitation(
    invitationId: string,
    issuer: string,
    subject: string,
    now: string,
  ): Promise<Customer | null>;

  getProjectState(id: string): Promise<'active' | 'archived' | null>;
  getAccess(id: string): Promise<CustomerAccessView | null>;
  /**
   * Inserts the row only while the customer is active, or, with `reactivate`, makes a
   * deactivated customer that is not erased active again in the same batch (audited).
   * 'customer-inactive' when the customer is not, or no longer, in that state.
   */
  grantAccess(
    actorId: string,
    access: CustomerProjectAccess,
    now: string,
    reactivate: boolean,
  ): Promise<'created' | 'duplicate-id' | 'customer-inactive'>;
  changeAccessEnd(
    actorId: string,
    id: string,
    endsOn: LocalDate | null,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** Projects the customer may see on `today`, by label. */
  listVisibleProjects(customerId: string, today: LocalDate): Promise<CustomerProject[]>;

  /**
   * Active customers with no access row covering `today` or later on an active project, oldest
   * first, at most `limit`, with every access row they still have.
   */
  customersWithoutAccess(
    today: LocalDate,
    limit: number,
  ): Promise<{ id: string; createdAt: string; access: AccessFact[] }[]>;
  /**
   * Deactivates the customer as a system action, only while it is active and still has no
   * access covering `today` or later; revokes its sessions and pending invitations in the same
   * batch. False when anything changed meanwhile.
   */
  deactivateWithoutAccess(id: string, today: LocalDate, now: string): Promise<boolean>;
}
