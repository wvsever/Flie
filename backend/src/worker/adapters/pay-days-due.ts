import { PAY_DAYS_AHEAD } from '../../domain/pay-days';

/** The days of each line that is on, from its first day to ?1 plus the days ahead. */
const LINE_DAYS = `WITH RECURSIVE months (m) AS (
    SELECT date(MIN(first_on), 'start of month') FROM pay_lines
    UNION ALL SELECT date(m, '+1 month') FROM months WHERE m < date(?1, 'start of month', '+1 month'))
  SELECT l.line, l.first_on, CASE l.line
      WHEN 'advance' THEN date(m, '+4 days')
      WHEN 'vat-month' THEN date(m, '+19 days')
      WHEN 'vat-quarter' THEN date(m, '+24 days')
      ELSE date(m, '+1 month', '-1 day') END AS due_on
  FROM months JOIN pay_lines l
    ON l.line IN ('advance', 'vat-month') OR CAST(substr(m, 6, 2) AS INTEGER) % 3 = 1`;

/** How many pay days are near or late and not ticked on the day ?1. */
export const PAY_DAYS_DUE = `(
  (SELECT COUNT(*) FROM (${LINE_DAYS}) d
   WHERE d.due_on >= d.first_on AND d.due_on <= date(?1, '+${String(PAY_DAYS_AHEAD)} days')
     AND NOT EXISTS (SELECT 1 FROM pay_days p
       WHERE p.kind = d.line AND p.due_on = d.due_on AND p.outcome IS NOT NULL))
  + (SELECT COUNT(*) FROM pay_days
     WHERE kind IN ('plan', 'other') AND outcome IS NULL
       AND due_on <= date(?1, '+${String(PAY_DAYS_AHEAD)} days')))`;
