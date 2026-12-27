/**
 * Collective agreements the company added itself that run out within 90 days, or did in the last 30
 * (BC30, ADR 0074). The 90 days are those of `agreement-sources-rules.ts` in the browser. One that a later
 * agreement with the same subject follows is not counted. ?1 is today.
 */
export const OWN_AGREEMENTS_DUE = `(SELECT COUNT(*) FROM company_agreements c
   WHERE c.starts_on <= ?1 AND c.ends_on BETWEEN date(?1, '-30 days') AND date(?1, '+90 days')
     AND NOT EXISTS (SELECT 1 FROM company_agreements n
       WHERE lower(n.title) = lower(c.title) AND n.starts_on > c.starts_on
         AND (n.ends_on IS NULL OR n.ends_on > c.ends_on)))`;
