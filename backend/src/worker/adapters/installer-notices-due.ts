/**
 * Installed devices nobody told the operator or agency about, on a list the Overview names (BC56,
 * ADR 0122): `noticeList` and `isDue` in the browser's `installer-notices-rules.ts`. In Brussels
 * each job at once, also without a day; in Flanders solar panels and batteries of a month that is
 * over, and oil boilers of a quarter that is over. Never Wallonia, where the customer declares.
 * ?1 is today; `office-dates-api.test.ts` compares the two.
 */
export const INSTALLER_NOTICES_DUE = `(SELECT count(*) FROM installed_devices d
  JOIN work_orders o ON o.id = d.work_order_id
  JOIN worksites s ON s.id = o.worksite_id
  WHERE (d.sent_on IS NULL OR d.changed_after_sent = 1) AND s.country = 'BE'
    AND CASE
      WHEN s.region = 'brussels' THEN d.device <> 'oil-boiler'
      WHEN s.region IS NOT 'flanders' THEN 0
      WHEN d.device IN ('solar', 'battery') THEN d.installed_on < date(?1, 'start of month')
      WHEN d.device = 'oil-boiler' THEN d.installed_on <
        date(?1, 'start of month', '-' || ((CAST(substr(?1, 6, 2) AS INTEGER) - 1) % 3) || ' months')
      ELSE 0 END)`;
