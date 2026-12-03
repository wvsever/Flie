/**
 * Customer sessions in the Worker (BC18, ADR 0029). A customer is resolved only for routes whose
 * id starts with `customer.`; every other route resolves members only, so a customer session
 * is anonymous there and refused before any other check. Customer routes, in turn, never
 * resolve a member, so a member session is anonymous on them.
 *
 * Kept out of the entry module, which may export only handlers, so other customer routes (such
 * as visits) can use the same resolver.
 */
import type { CustomerAccessPort, CustomerActor } from '../application/customer-ports';
import { authenticateCustomer, type CustomerDeps } from '../application/customers';
import type { IdentityDeps } from '../application/identity';
import { localDateIn } from '../domain/dates';
import { D1CustomerAccess } from './adapters/d1-customer-access';
import { D1CustomerStore } from './adapters/d1-customer-store';
import { SESSION_COOKIE, readCookie } from './cookies';
import { isCustomerRoute, type RouteId } from './routes';

/** Everything the customer use cases need for one request or run. */
export function customerDeps(db: D1Database, deps: IdentityDeps): CustomerDeps {
  return {
    ...deps,
    customers: new D1CustomerStore(db),
    today: async () =>
      localDateIn(
        new Date(deps.clock.now()),
        (await deps.store.getCompany())?.timezone ?? 'Europe/Brussels',
      ),
  };
}

/** Whether a customer may see a project today; customer handlers answer 404 when not. */
export function customerAccess(db: D1Database): CustomerAccessPort {
  return new D1CustomerAccess(db);
}

/**
 * The customer behind a request to a customer route, from the session cookie; null for any
 * other route, without a cookie, or for a member's, revoked, expired or deactivated session.
 */
export async function resolveCustomerActor(
  route: RouteId,
  request: Request,
  deps: CustomerDeps,
): Promise<CustomerActor | null> {
  if (!isCustomerRoute(route)) return null;
  return authenticateCustomer(deps, readCookie(request, SESSION_COOKIE));
}
