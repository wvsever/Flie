/** So many months after the day in a column, or the last day of a shorter month; null without one. */
const later = (column: string, months: number): string =>
  `min(date(${column}, '+${String(months)} months'),
     date(${column}, 'start of month', '+${String(months + 1)} months', '-1 day'))`;

/** The first use or the end of the works, whichever came first. */
const FIRST_DAY =
  'min(coalesce(d.first_use_on, d.works_ended_on), coalesce(d.works_ended_on, d.first_use_on))';

/**
 * Projects whose Flemish energy declaration the company itself still has to file, with the last day
 * by the days the office typed (BC101, ADR 0217): it builds to sell or a quotation falls under the
 * Breyne Act, no declaration day is noted, and one of the three conditions under which the duty
 * moves has no day. `declarant` and `declareBy` in `energy-declaration-rules.ts` show the same in
 * the browser; `energy-declaration-api.test.ts` compares them. An archived project counts too: the
 * year for the declaration runs on after the works.
 */
export const ENERGY_DECLARATIONS_OPEN = `(
  SELECT d.project_id AS projectId, p.label AS projectLabel, CASE d.new_building
      WHEN 0 THEN ${later('d.permit_on', 72)}
      WHEN 1 THEN nullif(min(coalesce(${later('d.permit_on', 72)}, '9999'),
        coalesce(${later(FIRST_DAY, 12)}, '9999')), '9999')
    END AS lastOn
  FROM project_energy_declarations d JOIN projects p ON p.id = d.project_id
  WHERE d.declared_on IS NULL
    AND (d.deed_clause_on IS NULL OR d.interim_report_on IS NULL OR d.data_given_on IS NULL)
    AND (d.to_sell = 1 OR EXISTS (SELECT 1 FROM quotation_contract_checks c
      JOIN quotations q ON q.id = c.quotation_id
      WHERE q.project_id = d.project_id AND c.breyne = 'yes')))`;
