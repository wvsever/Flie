/**
 * The kinds of prevention document whose period ends within 90 days without a next one that follows
 * on, or already ended (BC37, ADR 0084). The rule is `kindState` in `prevention-rules.ts` in the
 * browser: a kind that was never recorded, or whose latest document starts later, is not counted.
 * ?1 is today.
 */
export const PREVENTION_DUE = `(SELECT COUNT(*) FROM (
     SELECT kind, starts_on, ends_on, ROW_NUMBER() OVER (PARTITION BY kind
       ORDER BY (starts_on <= ?1 AND (ends_on IS NULL OR ends_on >= ?1)) DESC, starts_on DESC) AS place
     FROM prevention_documents) p
   WHERE p.place = 1 AND p.starts_on <= ?1 AND p.ends_on <= date(?1, '+90 days')
     AND (p.ends_on < ?1 OR NOT EXISTS (SELECT 1 FROM prevention_documents n
       WHERE n.kind = p.kind AND n.starts_on <= date(p.ends_on, '+1 day')
         AND (n.ends_on IS NULL OR n.ends_on > p.ends_on))))`;
