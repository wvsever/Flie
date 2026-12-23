/**
 * Consults RSZ's BillRetainment for one company (BC34, ADR 0081). A search only: no payment is
 * prepared. Off unless an installation configures it with its own access, and not exercised
 * against RSZ.
 */
import type {
  BillRetainmentReader,
  RetainmentStatus,
} from '../../application/bill-retainment-ports';
import type { RszAnswer, RszMode } from '../../application/rsz-ports';
import { postToRsz, type RszPostDeps } from '../rsz/rsz-post';
import {
  BILLRETAINMENT_BASE_URL,
  readStatus,
  searchBody,
  type BillRetainmentEnvironment,
} from './billretainment-contract';

export interface BillRetainmentProviderDeps extends RszPostDeps {
  readonly environment: BillRetainmentEnvironment;
  /** What the page calls it; the mock passes `mock`. */
  readonly mode?: RszMode;
}

export class BillRetainmentProvider implements BillRetainmentReader {
  readonly mode: RszMode;

  constructor(private readonly deps: BillRetainmentProviderDeps) {
    this.mode = deps.mode ?? deps.environment;
  }

  statusOf(companyNumber: string): Promise<RszAnswer<RetainmentStatus>> {
    return postToRsz(
      this.deps,
      `${BILLRETAINMENT_BASE_URL[this.deps.environment]}/retainmentObligations/search`,
      searchBody(companyNumber),
      (answer) => readStatus(answer, companyNumber),
    );
  }
}
