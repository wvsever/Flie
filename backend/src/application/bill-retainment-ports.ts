/** What Flie reads from RSZ's BillRetainment (BC34, ADR 0081): one company's status, per part. */
import type { LocalDate } from '../domain/dates';
import type { RszAnswer, RszMode } from './rsz-ports';

export interface RetainmentPart {
  /** `not-in-domain`: the service does not hold the company for this part ("grey"). */
  readonly situation: 'obligation' | 'no-obligation' | 'not-in-domain';
  /** As the service gave it; 0 without an obligation. */
  readonly percentage: number;
  /** How long the service says a status without obligation holds; null when it does not say. */
  readonly validUntil: LocalDate | null;
}

export interface RetainmentStatus {
  /** RSZ's reference of this consultation; null when it gave none. */
  readonly reference: string | null;
  /** Social debts: RSZ and RSVZ together, as the service adds them up. */
  readonly social: RetainmentPart;
  readonly tax: RetainmentPart;
}

/** Consults one company; nothing is prepared, paid or changed at RSZ. */
export interface BillRetainmentReader {
  readonly mode: RszMode;
  statusOf(companyNumber: string): Promise<RszAnswer<RetainmentStatus>>;
}
