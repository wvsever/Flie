import type { LocalDate } from '../../domain/dates';
import { CLOSURE_AHEAD_DAYS, TELL_FUND_DAYS } from '../../domain/closure-days';

/**
 * First days of the company's building holidays whose six-week day is near (BC109, ADR 0239). An
 * entry that goes on where an earlier one stops, a weekend apart at most, is the same closure. The
 * calendar of one site or region is left out, as on the page itself. ?1 is today.
 */
const CLOSURES_SOON = `SELECT DISTINCT c.starts_on AS startsOn FROM calendar_entries c
  WHERE c.kind = 'building-holiday' AND c.worksite_id IS NULL AND c.region IS NULL
    AND c.starts_on BETWEEN date(?1, '+${String(TELL_FUND_DAYS)} days')
      AND date(?1, '+${String(TELL_FUND_DAYS + CLOSURE_AHEAD_DAYS)} days')
    AND NOT EXISTS (SELECT 1 FROM calendar_entries p WHERE p.kind = c.kind
      AND p.worksite_id IS NULL AND p.region IS NULL AND p.starts_on < c.starts_on
      AND p.ends_on >= date(c.starts_on, '-3 days'))`;

/** How many, for the weekly office e-mail. */
export const CLOSURES_DUE = `(SELECT count(*) FROM (${CLOSURES_SOON}))`;

export async function closuresSoon(db: D1Database, today: LocalDate): Promise<LocalDate[]> {
  const { results } = await db
    .prepare(`${CLOSURES_SOON} ORDER BY c.starts_on LIMIT 20`)
    .bind(today)
    .all<{ startsOn: LocalDate }>();
  return results.map(({ startsOn }) => startsOn);
}
