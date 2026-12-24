import {
  RECEIPT_AFTER_DAYS,
  RECEIPT_UNTIL_DAYS,
  type OpenRequest,
  type PaperworkFound,
  type SiteReceipts,
} from '../../application/open-paperwork';
import type { LocalDate } from '../../domain/dates';
import type { PrivacySettings } from '../../domain/privacy-papers';
import { PRIVACY_HOLDS, readHolds } from './d1-privacy-papers-store';

/**
 * By the rules the pages show: a removal without a kind of paper has no receipt recorded
 * (`wasteNotes`), and a term has passed the day after its last day (`shortcomingState`).
 * ?1 is today.
 */
const OPEN = `SELECT
  (SELECT json_group_array(json_object('worksiteId', id, 'worksiteLabel', label, 'count', n)) FROM (
     SELECT s.id, s.label, COUNT(*) AS n FROM waste_removals r JOIN worksites s ON s.id = r.worksite_id
     WHERE r.document_kind IS NULL
       AND r.removed_on BETWEEN date(?1, '-${String(RECEIPT_UNTIL_DAYS)} days')
         AND date(?1, '-${String(RECEIPT_AFTER_DAYS)} days')
     GROUP BY s.id ORDER BY n DESC, s.label COLLATE NOCASE, s.id)
  ) AS wasteReceipts,
  (SELECT json_group_array(json_object('receivedOn', received_on, 'extended', extended))
   FROM privacy_log WHERE kind = 'request' AND closed_on IS NULL) AS privacyRequests,
  (SELECT json_group_array(noticed_at ORDER BY noticed_at) FROM privacy_log
   WHERE kind = 'incident' AND authority = 'open' AND closed_on IS NULL) AS privacyIncidents,
  (SELECT COUNT(*) FROM shortcomings
   WHERE closed_on IS NULL AND sent_on IS NOT NULL AND term_on < ?1) AS termsPassed,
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
    wasteReceipts: parse('wasteReceipts') as SiteReceipts[],
    privacyRequests: (
      parse('privacyRequests') as (Omit<OpenRequest, 'extended'> & { extended: number })[]
    ).map(({ receivedOn, extended }) => ({ receivedOn, extended: extended === 1 })),
    privacyIncidents: parse('privacyIncidents') as string[],
    termsPassed: Number(row['termsPassed'] ?? 0),
    draft: typeof row['draft'] === 'string' ? (JSON.parse(row['draft']) as PrivacySettings) : null,
    holds: readHolds(holds?.results[0] as Record<string, number> | undefined),
  };
}
