/**
 * "Ask the service" on Withholding checks (BC34, ADR 0081): reads one company's status at RSZ
 * when an administrator asks. Nothing is stored: the administrator records the check, as before.
 */
import { readCompanyNumber } from '../domain/chain';
import { hasPermission } from '../domain/roles';
import type { BillRetainmentReader, RetainmentStatus } from './bill-retainment-ports';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { RszFailure, RszMode } from './rsz-ports';

export type RetainmentReading = {
  readonly mode: RszMode;
  readonly companyNumber: string;
  /** The server's clock when the service was asked. */
  readonly consultedAt: string;
} & (
  | { readonly outcome: 'read'; readonly status: RetainmentStatus }
  | { readonly outcome: 'failed'; readonly failure: RszFailure }
);

export async function consultRetainment(
  deps: {
    /** Null while the installation has not configured it. */
    readonly service: BillRetainmentReader | null;
    readonly clock: { now(): string };
  },
  actor: Actor | null,
  raw: unknown,
): Promise<Result<RetainmentReading>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const { service } = deps;
  if (service === null) return fail({ kind: 'conflict', reason: 'billretainment-off' });
  const typed =
    typeof raw === 'object' && raw !== null && 'companyNumber' in raw ? raw.companyNumber : null;
  const companyNumber = typeof typed === 'string' ? readCompanyNumber(typed) : null;
  if (companyNumber === null)
    return fail({ kind: 'invalid', field: 'companyNumber', reason: 'company-number' });
  const asked = {
    mode: service.mode,
    companyNumber,
    consultedAt: new Date(deps.clock.now()).toISOString(),
  };
  const answer = await service.statusOf(companyNumber);
  return ok(
    answer.kind === 'read'
      ? { ...asked, outcome: 'read', status: answer.value }
      : { ...asked, outcome: 'failed', failure: answer },
  );
}
