/**
 * Pumping jobs of last year whose yearly return nobody checked yet (BC88, ADR 0152): above 10 m³
 * per hour into a public sewer, in Flanders or a region nobody recorded. ?1 is today; the callers
 * ask only until 14 March and while the company keeps the log.
 */
export const PUMPING_RETURNS_DUE = `(SELECT count(*) FROM pumping_jobs j
  JOIN worksites s ON s.id = j.worksite_id
  WHERE (s.region IS NULL OR s.region = 'flanders') AND j.route IN ('sewer-plant', 'sewer')
    AND j.litres_per_hour > 10000 AND j.started_on < substr(?1, 1, 4) || '-01-01'
    AND (j.stopped_on IS NULL OR substr(j.stopped_on, 1, 4) >= substr(?1, 1, 4) - 1)
    AND COALESCE(j.return_checked_year, 0) < substr(?1, 1, 4) - 1)`;
