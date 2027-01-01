/**
 * Extra days asked of a customer or an authority at least 14 days ago without an answer noted (BC97,
 * ADR 0222), where a page still shows the list: the project is active and has a term, its public one
 * when it is a public works contract. The 14 days are an office rhythm, not a legal period. ?1 is
 * today.
 */
export const TERM_REQUESTS_WAITING = `project_term_requests r
   JOIN projects p ON p.id = r.project_id
   LEFT JOIN public_contracts c ON c.project_id = r.project_id
   WHERE p.state = 'active' AND r.answered_on IS NULL AND r.asked_on <= date(?1, '-14 days')
     AND CASE WHEN c.project_id IS NULL
       THEN EXISTS (SELECT 1 FROM project_terms t WHERE t.project_id = r.project_id)
       ELSE EXISTS (SELECT 1 FROM public_terms t WHERE t.project_id = r.project_id) END`;
