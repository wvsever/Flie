import { HEADCOUNT_LINES, LINE_LIMIT, nearFrom } from '../../domain/headcount';

const OWN_ENGAGEMENTS = `FROM engagements e JOIN employers o ON o.id = e.employer_id AND o.own_company = 1`;
/** Half days in service in the 365 days up to the day ?1; under 30 of 40 hours counts as half. */
export const HALF_DAYS = `(SELECT CAST(COALESCE(SUM(
    (julianday(MIN(COALESCE(e.ends_on, ?1), ?1)) - julianday(MAX(e.starts_on, date(?1, '-364 days'))) + 1)
    * CASE WHEN e.part_time_weekly_minutes < 1800 THEN 1 ELSE 2 END), 0) AS INTEGER)
  ${OWN_ENGAGEMENTS}
  WHERE e.starts_on <= ?1 AND COALESCE(e.ends_on, ?1) >= date(?1, '-364 days'))`;
/** People in service on the day ?1, each counted once. */
export const PEOPLE_TODAY = `(SELECT COUNT(DISTINCT e.worker_id) ${OWN_ENGAGEMENTS}
  WHERE e.starts_on <= ?1 AND COALESCE(e.ends_on, ?1) >= ?1)`;

/** Lines of a limit that is near or reached and that nobody ticked, while the choice is on. */
export const HEADCOUNT_DUE = `(SELECT COUNT(*) FROM (
    ${HEADCOUNT_LINES.map((line) => `SELECT '${line}' AS line, ${String(nearFrom(LINE_LIMIT[line]))} AS half_days`).join(' UNION ALL ')}) l
  WHERE EXISTS (SELECT 1 FROM company_choice_values c WHERE c.name = 'headcountNotice' AND c.value = 1)
    AND NOT EXISTS (SELECT 1 FROM headcount_ticks t WHERE t.line = l.line)
    AND l.half_days <= ${HALF_DAYS})`;
