/** How many days ahead the next visit of the external prevention service is named. */
const VISIT_AHEAD_DAYS = 60;

/** The same day some months later, or that month's last day: `addMonths` in the browser. */
const plusMonths = (day: string, months: number): string =>
  `min(date(${day}, '+${String(months)} months'),
    date(${day}, 'start of month', '+${String(months + 1)} months', '-1 day'))`;

/**
 * 1 when the external prevention service has to come within 60 days, or should have come and no
 * visit is recorded since (BC107, ADR 0234). The rule is `nextVisit` over `latestFacts` in
 * `prevention-service-rules.ts` in the browser; while one of its facts is missing nothing is
 * counted, since the page then asks for it. ?1 is today.
 */
export const PREVENTION_VISIT_DUE = `(SELECT count(*) FROM (SELECT
    (SELECT tariff_group FROM prevention_service_years WHERE tariff_group IS NOT NULL
      ORDER BY year DESC LIMIT 1) AS rate_group,
    (SELECT own_adviser FROM prevention_service_years WHERE own_adviser IS NOT NULL
      ORDER BY year DESC LIMIT 1) AS adviser,
    (SELECT max(visited_on) FROM prevention_service_years) AS visited,
    (SELECT starts_on FROM prevention_documents WHERE kind = 'external-service'
      ORDER BY (starts_on <= ?1 AND (ends_on IS NULL OR ends_on >= ?1)) DESC, starts_on DESC
      LIMIT 1) AS since) f
  WHERE CASE
    WHEN rate_group IS NULL THEN NULL
    WHEN visited IS NULL AND rate_group <= 2 THEN ${plusMonths('since', 12)}
    WHEN visited IS NULL THEN ${plusMonths('since', 6)}
    WHEN rate_group > 2 OR adviser = 'yes' THEN ${plusMonths('visited', 24)}
    WHEN adviser = 'no' THEN ${plusMonths('visited', 36)}
  END <= date(?1, '+${String(VISIT_AHEAD_DAYS)} days'))`;
