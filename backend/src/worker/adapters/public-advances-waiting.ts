/**
 * Advances on public contracts asked for at least 30 days ago without a day received (BC81, ADR
 * 0157), in projects that are not archived. The 30 days are an office rhythm, not a legal period:
 * no text read says by when an advance must be paid. ?1 is today.
 */
export const PUBLIC_ADVANCES_WAITING = `(SELECT COUNT(*) FROM public_advances a
   JOIN projects p ON p.id = a.project_id
   WHERE p.state = 'active' AND a.received_on IS NULL AND a.asked_on <= date(?1, '-30 days'))`;
