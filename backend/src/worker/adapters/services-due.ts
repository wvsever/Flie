/**
 * Active vehicles whose next service is due (BC45, ADR 0215), by the rules of
 * `vehicle-service-rules.ts` in the browser: its day within the reminder period of permits and
 * papers or passed, or the last recorded trip or a reading typed with its costs within 1,000 of
 * its reading. ?1 is today.
 */
import { DEFAULT_REMINDER_DAYS } from '../../domain/site-permits';

export const SERVICES_DUE = `(SELECT COUNT(*) FROM vehicles v WHERE v.state = 'active' AND (
     v.service_due_on <= date(?1, '+' || COALESCE(
       (SELECT reminder_days FROM site_permit_settings WHERE id = 1),
       ${String(DEFAULT_REMINDER_DAYS)}) || ' days')
     OR (SELECT max(t.end_reading) FROM vehicle_trips t WHERE t.vehicle_id = v.id)
       >= v.service_due_reading - 1000
     OR (SELECT max(c.reading) FROM vehicle_costs c WHERE c.vehicle_id = v.id)
       >= v.service_due_reading - 1000))`;
