const KEY = 'flie.customer';

/**
 * Whether this device last held a customer's session (ADR 0028); `true` or `false` records it
 * first. Only decides whether the staff guards ask the server about a customer session, so a
 * signed-out visitor's start makes no request that can only answer 401. It grants nothing: the
 * server decides on every request. Blocked storage reads as no customer.
 */
export function customerHint(set?: boolean): boolean {
  try {
    if (set === true) localStorage.setItem(KEY, '1');
    else if (set === false) localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
