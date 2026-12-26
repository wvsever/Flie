import { ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';

/** Refusals the trip screens explain (E3); the server's check is the one that counts. */
const TRIP_REFUSALS: Readonly<Record<string, MessageKey>> = {
  'overlapping-trip': 'trips.error.overlapping-trip',
  'reading-out-of-order': 'trips.error.reading-out-of-order',
  'vehicle-not-assigned': 'trips.error.vehicle-not-assigned',
  'nothing-to-correct': 'trips.error.nothing-to-correct',
  'too-many-trips': 'trips.error.too-many-trips',
  'version-mismatch': 'error.conflict',
  'in-the-future': 'trips.error.in-the-future',
  'too-old': 'trips.error.too-old',
  'office-trip': 'trips.error.office-trip',
  'no-worker': 'trips.error.no-worker',
  'before-start': 'trips.error.before-start',
  'too-long': 'trips.error.too-long',
  'not-assigned-to-site': 'trips.error.not-assigned-to-site',
  'reason:length': 'trips.error.reason',
  'to:range': 'trips.error.range',
};

/** The message for a failed trip request: a known refusal, or the general one for its status. */
export function tripErrorKey(error: unknown): MessageKey {
  if (!(error instanceof ApiError)) return 'error.generic';
  return (
    TRIP_REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`] ??
    TRIP_REFUSALS[error.reason ?? ''] ??
    error.messageKey()
  );
}
