/**
 * Letters still to send about something that happened on a public works contract (BC43, ADR 0097),
 * from a week before their last day until 30 days after it, in projects that are not archived. ?1 is
 * today. The periods are those of `public-event-rules.ts` in the browser, with the unmoved day; an
 * oral order counts from its day on, as its 48 hours are nearly over by then.
 */
export const PUBLIC_LETTERS_DUE = `(SELECT COUNT(*) FROM (
   SELECT CASE v.kind
       WHEN 'oral-order' THEN date(v.occurred_on, '+2 days')
       WHEN 'failure-record' THEN COALESCE(v.answer_by, date(v.occurred_on, '+15 days'))
       WHEN 'diary-entry' THEN date(v.occurred_on, '+15 days')
       ELSE date(v.occurred_on, '+30 days') END AS last_on
   FROM public_events v JOIN projects p ON p.id = v.project_id
   WHERE v.sent_on IS NULL AND p.state = 'active')
 WHERE last_on BETWEEN date(?1, '-30 days') AND date(?1, '+7 days'))`;
