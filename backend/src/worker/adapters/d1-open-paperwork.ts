import {
  CERTIFICATE_UNTIL_DAYS,
  NOTICE_AHEAD_DAYS,
  POLLUTION_UNTIL_DAYS,
  RECEIPT_AFTER_DAYS,
  RECEIPT_UNTIL_DAYS,
  SEND_UNTIL_DAYS,
  type OpenNotice,
  type OpenPollution,
  type OpenRequest,
  type PaperworkFound,
  type SitePaperwork,
  type SiteRemovals,
} from '../../application/open-paperwork';
import type { LocalDate } from '../../domain/dates';
import type { PrivacySettings } from '../../domain/privacy-papers';
import { PRIVACY_HOLDS, readHolds } from './d1-privacy-papers-store';

/** Lists that also go to a site's supervisor; `scope` narrows the sites `s`. ?1 is today. */
type SiteList = (scope: string) => string;
const RECEIPTS: SiteList = (
  scope,
) => `(SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label, 'count', n)) FROM (
     SELECT s.id, s.label, COUNT(*) AS n FROM waste_removals r JOIN worksites s ON s.id = r.worksite_id
     WHERE r.document_kind IS NULL ${scope}
       AND r.removed_on BETWEEN date(?1, '-${String(RECEIPT_UNTIL_DAYS)} days')
         AND date(?1, '-${String(RECEIPT_AFTER_DAYS)} days')
     GROUP BY s.id ORDER BY n DESC, s.label COLLATE NOCASE, s.id)
  )`;
const REGISTER: SiteList = (
  scope,
) => `(SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label, 'count', n)) FROM (
     SELECT s.id, s.label, COUNT(*) AS n FROM waste_removals r JOIN worksites s ON s.id = r.worksite_id
     WHERE s.region = 'flanders' ${scope} AND r.removed_on < date(?1, 'start of month')
       AND r.removed_on >= date(?1, '-${String(RECEIPT_UNTIL_DAYS)} days')
       -- Joined text is null as soon as one part is.
       AND ((r.transport_mode || r.kilograms || r.waste_code || r.description || r.processing
           || r.destination_name || r.destination_address || r.destination_number) IS NULL
         OR (r.carrier = 'collector' AND (r.collector_role || r.collector_name
           || r.collector_address || r.collector_number) IS NULL))
     GROUP BY s.id ORDER BY n DESC, s.label COLLATE NOCASE, s.id)
  )`;
/** Open snags whose last day has passed; one marked fixed waits for the site's own look. */
const LATE_SNAGS: SiteList = (
  scope,
) => `(SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label, 'count', n)) FROM (
     SELECT s.id, s.label, COUNT(*) AS n FROM snags g JOIN worksites s ON s.id = g.worksite_id
     WHERE g.state = 'open' AND g.fix_by < ?1 AND s.state = 'active' ${scope}
     GROUP BY s.id ORDER BY n DESC, s.label COLLATE NOCASE, s.id)
  )`;
const POLLUTION: SiteList = (
  scope,
) => `(SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label,
     'happenedOn', happened_on)) FROM (
     SELECT s.id, s.label, e.happened_on FROM pollution_events e
     JOIN worksites s ON s.id = e.worksite_id
     WHERE e.cause = 'caused' ${scope} AND s.country = 'BE'
       AND e.happened_on >= date(?1, '-${String(POLLUTION_UNTIL_DAYS)} days')
       -- In Wallonia the text read has us tell the client or operator; elsewhere the authority.
       AND NOT EXISTS (SELECT 1 FROM pollution_notices n WHERE n.event_id = e.id
         AND (n.party = 'authority'
           OR (s.region = 'wallonia' AND n.party IN ('client', 'operator'))))
     ORDER BY e.happened_on, s.label COLLATE NOCASE, e.id LIMIT 20)
  )`;

/**
 * By the rules the pages show: a removal without a kind of paper has no receipt recorded
 * (`wasteNotes`), the register's columns are those of `emptyFields`, and a term has passed the day after its last day (`shortcomingState`). A product
 * is in use until the work order it was linked to is accepted (`forSites`), here on active sites
 * only. A training ends as the dossier says (`safetyValidity`), unless the worker has a later one.
 * A contract's days are those of the browser's `contractNotes`: a guarantee without its proof, a
 * release for fifteen days after it was asked, and a repayment for fourteen after a withdrawal.
 * An assessment is no longer due once a later one of the same subject is recorded on its site, as on
 * the site's page. ?1 is today.
 */
const OPEN = `SELECT
  ${RECEIPTS('')} AS wasteReceipts,
  ${REGISTER('')} AS wasteRegister,
  ${LATE_SNAGS('')} AS lateSnags,
  (SELECT json_group_array(json_object('receivedOn', received_on, 'extended', extended))
   FROM privacy_log WHERE kind = 'request' AND closed_on IS NULL) AS privacyRequests,
  (SELECT json_group_array(noticed_at ORDER BY noticed_at) FROM privacy_log
   WHERE kind = 'incident' AND authority = 'open' AND closed_on IS NULL) AS privacyIncidents,
  (SELECT COUNT(*) FROM shortcomings
   WHERE closed_on IS NULL AND sent_on IS NOT NULL AND term_on < ?1) AS termsPassed,
  (SELECT COUNT(*) FROM quotation_contract_checks WHERE
     (breyne = 'yes' AND withdrawn_on IS NULL AND guarantee_proof_on IS NULL
       AND COALESCE(condition_met_on, signed_on) IS NOT NULL)
     OR (breyne = 'yes' AND guarantee = 'deposit'
       AND (first_release_on >= date(?1, '-15 days') OR second_release_on >= date(?1, '-15 days')))
     OR withdrawn_on >= date(?1, '-14 days')) AS contractDates,
  (SELECT COUNT(DISTINCT p.id) FROM hazardous_product_sites l
   JOIN hazardous_products p ON p.id = l.product_id
   JOIN worksites s ON s.id = l.worksite_id
   LEFT JOIN work_orders o ON o.id = l.work_order_id
   WHERE s.state = 'active' AND (o.id IS NULL OR o.state <> 'accepted')
     AND (p.diisocyanates = 'unknown' OR (p.sheet_url IS NULL AND p.stored_at IS NULL))
  ) AS productsToComplete,
  (SELECT COUNT(*) FROM (
     SELECT 1 FROM safety_qualifications q JOIN workers w ON w.id = q.worker_id
     WHERE q.kind = 'diisocyanate-training' AND q.withdrawn_on IS NULL AND w.active = 1
     GROUP BY q.worker_id
     HAVING MAX(COALESCE(q.valid_until, '9999-12-31')) <= date(?1, '+30 days'))
  ) AS trainingsEnding,
  (SELECT COUNT(*) FROM (
     SELECT 1 FROM safety_qualifications q JOIN workers w ON w.id = q.worker_id
     -- The trainings with a line of their own.
     WHERE q.kind NOT IN ('diisocyanate-training', 'asbestos-training', 'asbestos-simple-training',
         'asbestos-refresher')
       AND q.withdrawn_on IS NULL AND w.active = 1
     GROUP BY q.worker_id, q.kind, CASE WHEN q.kind = 'other' THEN lower(trim(q.label)) END
     HAVING MAX(COALESCE(q.valid_until, '9999-12-31'))
       BETWEEN date(?1, '-${String(CERTIFICATE_UNTIL_DAYS)} days') AND date(?1, '+30 days'))
  ) AS certificatesEnding,
  ${POLLUTION('')} AS pollution,
  (SELECT COUNT(DISTINCT f.invoice_id) FROM invoice_sends f
   WHERE f.test = 0 AND f.updated_at >= date(?1, '-${String(SEND_UNTIL_DAYS)} days')
     AND (f.state = 'unconfirmed' OR (f.state = 'refused' AND NOT EXISTS (
       SELECT 1 FROM invoice_sends o WHERE o.invoice_id = f.invoice_id AND o.test = 0
         AND o.state <> 'refused')))
  ) AS invoicesNotSent,
  (SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label, 'count', n)) FROM (
     SELECT s.id, s.label, COUNT(*) AS n FROM site_safety_records r
     JOIN worksites s ON s.id = r.worksite_id
     WHERE r.kind = 'risk-assessment' AND r.review_on <= ?1 AND s.state = 'active'
       AND NOT EXISTS (SELECT 1 FROM site_safety_records l
         WHERE l.worksite_id = r.worksite_id AND l.kind = r.kind AND l.done_on > r.done_on
           AND lower(trim(l.subject)) = lower(trim(r.subject)))
     GROUP BY s.id ORDER BY n DESC, s.label COLLATE NOCASE, s.id)
  ) AS assessmentsToReview,
  (SELECT json_group_array(json_object('workOrderId', id, 'title', title, 'plannedOn', planned_on,
     'moved', moved)) FROM (
     SELECT o.id, o.title, o.planned_on, r.notice_sent_on IS NOT NULL AS moved
     FROM work_order_asbestos_removals r JOIN work_orders o ON o.id = r.work_order_id
     JOIN worksites s ON s.id = o.worksite_id
     WHERE r.method IS NOT NULL AND s.country = 'BE' AND o.state <> 'accepted'
       AND o.planned_on >= ?1
       AND ((r.notice_sent_on IS NULL AND o.planned_on <= date(?1, '+${String(NOTICE_AHEAD_DAYS)} days'))
         OR r.notice_start_on <> o.planned_on)
     ORDER BY o.planned_on, o.title COLLATE NOCASE, o.id LIMIT 100)
  ) AS asbestosNotices,
  (SELECT COUNT(*) FROM (
     SELECT 1 FROM safety_qualifications q JOIN workers w ON w.id = q.worker_id
     WHERE q.kind IN ('asbestos-training', 'asbestos-simple-training', 'asbestos-refresher')
       AND q.withdrawn_on IS NULL AND w.active = 1
     GROUP BY q.worker_id
     -- A record without a last day counts one year: the refresher is yearly.
     HAVING MAX(COALESCE(q.valid_until, date(q.obtained_on, '+1 year', '-1 day'))) <= date(?1, '+30 days'))
  ) AS asbestosTrainings,
  (SELECT COUNT(*) FROM privacy_papers p, json_each(p.answers, '$.recipients') r
   WHERE p.id = 1 AND json_extract(r.value, '$.role') = 'processor'
     AND json_extract(r.value, '$.agreementOn') IS NULL) AS agreementsMissing,
  (SELECT draft_settings FROM privacy_papers WHERE id = 1) AS draft`;

/** The two statements, for a batch with the caller's own: the nightly run counts its calls. */
export const paperworkStatements = (db: D1Database, today: LocalDate): D1PreparedStatement[] => [
  db.prepare(OPEN).bind(today),
  db.prepare(PRIVACY_HOLDS),
];

export function readPaperwork(
  open: D1Result | undefined,
  holds: D1Result | undefined,
): PaperworkFound {
  const row = (open?.results[0] ?? {}) as Partial<Record<string, string | number | null>>;
  const parse = (field: string): unknown => JSON.parse(String(row[field] ?? '[]'));
  return {
    wasteReceipts: parse('wasteReceipts') as SiteRemovals[],
    wasteRegister: parse('wasteRegister') as SiteRemovals[],
    lateSnags: parse('lateSnags') as SiteRemovals[],
    privacyRequests: (
      parse('privacyRequests') as (Omit<OpenRequest, 'extended'> & { extended: number })[]
    ).map(({ receivedOn, extended }) => ({ receivedOn, extended: extended === 1 })),
    privacyIncidents: parse('privacyIncidents') as string[],
    termsPassed: Number(row['termsPassed'] ?? 0),
    contractDates: Number(row['contractDates'] ?? 0),
    productsToComplete: Number(row['productsToComplete'] ?? 0),
    trainingsEnding: Number(row['trainingsEnding'] ?? 0),
    certificatesEnding: Number(row['certificatesEnding'] ?? 0),
    pollution: parse('pollution') as OpenPollution[],
    invoicesNotSent: Number(row['invoicesNotSent'] ?? 0),
    assessmentsToReview: parse('assessmentsToReview') as SiteRemovals[],
    asbestosNotices: (
      parse('asbestosNotices') as (Omit<OpenNotice, 'moved'> & { moved: number })[]
    ).map((order) => ({ ...order, moved: order.moved === 1 })),
    asbestosTrainings: Number(row['asbestosTrainings'] ?? 0),
    agreementsMissing: Number(row['agreementsMissing'] ?? 0),
    draft: typeof row['draft'] === 'string' ? (JSON.parse(row['draft']) as PrivacySettings) : null,
    holds: readHolds(holds?.results[0] as Record<string, number> | undefined),
  };
}

/** The same lists for some sites only: what their supervisor can complete. */
export async function readSitePaperwork(
  db: D1Database,
  today: LocalDate,
  worksiteIds: readonly string[],
): Promise<SitePaperwork> {
  const mine = 'AND s.id IN (SELECT value FROM json_each(?2))';
  const row = await db
    .prepare(
      `SELECT ${RECEIPTS(mine)} AS wasteReceipts, ${REGISTER(mine)} AS wasteRegister,
         ${LATE_SNAGS(mine)} AS lateSnags, ${POLLUTION(mine)} AS pollution`,
    )
    .bind(today, JSON.stringify(worksiteIds))
    .first<Record<keyof SitePaperwork, string>>();
  return {
    wasteReceipts: JSON.parse(row?.wasteReceipts ?? '[]') as SiteRemovals[],
    wasteRegister: JSON.parse(row?.wasteRegister ?? '[]') as SiteRemovals[],
    lateSnags: JSON.parse(row?.lateSnags ?? '[]') as SiteRemovals[],
    pollution: JSON.parse(row?.pollution ?? '[]') as OpenPollution[],
  };
}
