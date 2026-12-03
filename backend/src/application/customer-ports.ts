/**
 * Shared types for customers who follow their own projects (BC18, ADR 0028).
 * A customer is a separate kind of principal, never a member: it has no role and is never
 * accepted by a staff endpoint. Customer handlers take the customer from the session only.
 */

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
