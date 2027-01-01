/**
 * Extra days asked of a private customer at least 14 days ago without an answer noted (BC97, ADR
 * 0222), where the page of the term still shows the list: the project is active, has a term and is
 * no public works contract. The 14 days are an office rhythm, not a legal period. ?1 is today.
 */
export const TERM_REQUESTS_WAITING = `project_term_requests r
   JOIN projects p ON p.id = r.project_id
   JOIN project_terms t ON t.project_id = r.project_id
   WHERE p.state = 'active' AND r.answered_on IS NULL AND r.asked_on <= date(?1, '-14 days')
     AND NOT EXISTS (SELECT 1 FROM public_contracts c WHERE c.project_id = r.project_id)`;
