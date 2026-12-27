import { PLAN_AHEAD_DAYS } from '../../application/office-reminders';

/** SQL the Overview (ADR 0171) and the weekly office e-mail (ADR 0137) share. ?1 is today. */

/**
 * How many people the draft plans together per day in the coming weeks, on active Belgian sites
 * with a facilities card (BC80, ADR 0149). Nothing for a company recorded under another committee
 * than 124, whose rules give no numbers. ?1 is today.
 */
export const PLANNED_SITES = `(SELECT json_group_array(json_object('worksiteId', id,
    'worksiteLabel', label, 'others', others, 'planned', json(planned))) FROM (
  SELECT s.id, s.label, COALESCE(f.other_workers, 0) AS others,
    json_group_array(json_object('date', d.day, 'workers', d.people) ORDER BY d.day) AS planned
  FROM site_facilities f JOIN worksites s ON s.id = f.worksite_id
  JOIN (SELECT worksite_id, shift_date AS day, COUNT(DISTINCT worker_id) AS people FROM shifts
        WHERE shift_date BETWEEN ?1 AND date(?1, '+${String(PLAN_AHEAD_DAYS)} days')
        GROUP BY worksite_id, shift_date) d ON d.worksite_id = s.id
  WHERE s.state = 'active' AND s.country = 'BE'
    AND COALESCE((SELECT c.committee FROM joint_committees c
      WHERE c.staff_group = 'manual' AND c.starts_on <= ?1
      ORDER BY c.starts_on DESC LIMIT 1), '124') LIKE '124%'
  GROUP BY s.id ORDER BY s.label COLLATE NOCASE, s.id))`;

/**
 * Active workers whose first recorded category is I or I A and recent enough for a date of the
 * categories agreement to matter (BC35, ADR 0077).
 */
export const STARTERS = `wage_categories c JOIN workers w ON w.id = c.worker_id
  WHERE w.active = 1 AND c.category IN ('I', 'I-A')
    AND c.starts_on BETWEEN date(?1, '-28 months') AND ?1
    AND NOT EXISTS (SELECT 1 FROM wage_categories b
      WHERE b.worker_id = c.worker_id AND b.starts_on < c.starts_on)`;
