import type {
  PublicTerm,
  PublicTermFacts,
  PublicTermStore,
  RunningTerm,
  TermWeather,
  UnansweredRequest,
  WaitingContract,
} from '../../application/public-terms';
import type { TimeRange } from '../../domain/planning';
import type { Stoppage } from '../../domain/public-terms';
import { TERM_REQUESTS_WAITING } from './term-requests-waiting';

interface TermRow {
  label: string;
  value_cents: number | null;
  term_count: number | null;
  term_unit: PublicTerm['termUnit'];
  saturdays: number;
  start_letter_on: string | null;
  start_on: string | null;
  large_works: number | null;
  term_criterion: number;
  extra_days: number;
  balance_paid_on: string | null;
  accepted_days: string;
  stoppages: string;
  /** Null when no term is recorded. */
  version: number | null;
}
interface WeatherRow {
  day: string;
  site_label: string;
  kind: TermWeather['kind'];
  stopped_at: string;
  resumed_at: string | null;
  planned: string;
}

const ranges = (json: string): TimeRange[] => {
  const each = (JSON.parse(json) as string[]).flatMap((one) => JSON.parse(one) as TimeRange[]);
  return [...new Map(each.map((one) => [`${one.startsAt}-${one.endsAt}`, one])).values()];
};

type RunningRow = TermRow & {
  project_id: string;
  contract: RunningTerm['contract'];
  days_off: string;
};
type WaitingRow = Pick<
  TermRow,
  'label' | 'value_cents' | 'version' | 'start_letter_on' | 'start_on' | 'large_works'
> & {
  project_id: string;
  processing_days: number;
  verification_days: number | null;
  concluded_on: string | null;
  stoppages: string;
  claims: string;
};

// The days off are those `facts` reads: for the whole company or a region of the project.
const RUNNING = `SELECT t.*, p.label,
           (SELECT json_group_array(DISTINCT json_object('from', e.starts_on, 'to', e.ends_on))
            FROM calendar_entries e
            WHERE e.worksite_id IS NULL AND e.ends_on >= t.start_on AND (e.region IS NULL
              OR e.region IN (SELECT region FROM worksites WHERE project_id = t.project_id)))
             AS days_off
         FROM (SELECT 'public' AS contract, u.project_id, u.term_count, u.term_unit, u.saturdays,
             u.start_on, u.extra_days, u.accepted_days, u.stoppages
           FROM public_terms u JOIN public_contracts c ON c.project_id = u.project_id
           WHERE c.completed_on IS NULL AND c.provisional_on IS NULL
             AND u.start_on IS NOT NULL AND u.term_count IS NOT NULL
           UNION ALL
           SELECT 'private', r.project_id, r.term_count, r.term_unit, r.saturdays,
             r.start_on, r.extra_days, r.accepted_days, '[]'
           FROM project_terms r WHERE r.completed_on IS NULL
             AND NOT EXISTS (SELECT 1 FROM public_contracts c WHERE c.project_id = r.project_id)) t
           JOIN projects p ON p.id = t.project_id
         WHERE p.state = 'active'
         ORDER BY p.label, p.id LIMIT 200`;
const WAITING = `SELECT * FROM (SELECT p.id AS project_id, p.label,
             p.contract_value_excl_vat_cents AS value_cents, c.processing_days, c.verification_days,
             CASE WHEN c.completed_on IS NULL AND c.provisional_on IS NULL
               THEN c.concluded_on END AS concluded_on,
             t.version, t.start_letter_on, t.start_on, t.large_works,
             CASE WHEN c.completed_on IS NULL AND c.provisional_on IS NULL
               THEN COALESCE(t.stoppages, '[]') ELSE '[]' END AS stoppages,
             (SELECT json_group_array(json_object('label', k.label, 'receivedOn', k.received_on,
                'recordOn', k.record_on, 'invoiceOn', k.invoice_on,
                'suspendedDays', k.suspended_days, 'paidOn', NULL,
                'slowNoticeOn', k.slow_notice_on) ORDER BY k.received_on, k.id)
              FROM public_claims k WHERE k.project_id = c.project_id AND k.paid_on IS NULL
                AND c.buyer <> 'undertaking') AS claims
           FROM public_contracts c JOIN projects p ON p.id = c.project_id
             LEFT JOIN public_terms t ON t.project_id = c.project_id
           WHERE p.state = 'active')
         WHERE claims <> '[]' OR stoppages <> '[]'
           OR (concluded_on IS NOT NULL AND start_on IS NULL)
         ORDER BY label, project_id LIMIT 200`;

/**
 * The weather stops recorded on a project's sites and the company's days off, both from the start
 * day of its term in `table` on; nothing while there is none.
 */
export const surroundings = (
  db: D1Database,
  table: 'public_terms' | 'project_terms',
  projectId: string,
): [D1PreparedStatement, D1PreparedStatement] => [
  db
    .prepare(
      `SELECT w.stop_date AS day, s.label AS site_label, w.kind, w.stopped_at, w.resumed_at,
         (SELECT json_group_array(DISTINCT m.planned) FROM weather_stop_workers m
          WHERE m.stop_id = w.id) AS planned
       FROM ${table} t JOIN worksites s ON s.project_id = t.project_id
       JOIN weather_stops w ON w.worksite_id = s.id
       WHERE t.project_id = ? AND w.withdrawn = 0 AND w.stop_date >= t.start_on
       ORDER BY w.stop_date, s.label, w.id LIMIT 1000`,
    )
    .bind(projectId),
  // One site's own day off is no day off of the sector, so it does not stop the count.
  db
    .prepare(
      `SELECT DISTINCT e.starts_on AS "from", e.ends_on AS "to" FROM calendar_entries e
       WHERE e.worksite_id IS NULL AND (e.region IS NULL OR e.region IN
         (SELECT region FROM worksites WHERE project_id = ?1))
         AND e.ends_on >= (SELECT start_on FROM ${table} WHERE project_id = ?1)
       ORDER BY e.starts_on, e.ends_on LIMIT 1000`,
    )
    .bind(projectId),
];
export const toWeather = (rows: readonly unknown[]): TermWeather[] =>
  (rows as WeatherRow[]).map((one) => ({
    day: one.day,
    siteLabel: one.site_label,
    kind: one.kind,
    stoppedAt: one.stopped_at,
    resumedAt: one.resumed_at,
    planned: ranges(one.planned),
  }));

/** The running terms and the waiting contracts, also read by the weekly office e-mail. */
export const publicTermStatements = (
  db: D1Database,
): [D1PreparedStatement, D1PreparedStatement] => [db.prepare(RUNNING), db.prepare(WAITING)];
export const toRunning = (rows: readonly unknown[]): RunningTerm[] =>
  (rows as RunningRow[]).map((row) => ({
    projectId: row.project_id,
    projectLabel: row.label,
    contract: row.contract,
    term: {
      termCount: row.term_count,
      termUnit: row.term_unit,
      saturdays: row.saturdays === 1,
      startOn: row.start_on,
      extraDays: row.extra_days,
      acceptedDays: JSON.parse(row.accepted_days) as string[],
      stoppages: JSON.parse(row.stoppages) as Stoppage[],
    },
    daysOff: JSON.parse(row.days_off) as RunningTerm['daysOff'],
  }));
export const toWaiting = (rows: readonly unknown[]): WaitingContract[] =>
  (rows as WaitingRow[]).map((row) => ({
    projectId: row.project_id,
    projectLabel: row.label,
    valueCents: row.value_cents,
    processingDays: row.processing_days,
    verificationDays: row.verification_days,
    concludedOn: row.concluded_on,
    term:
      row.version === null
        ? null
        : {
            startLetterOn: row.start_letter_on,
            startOn: row.start_on,
            largeWorks: row.large_works === null ? null : row.large_works === 1,
            stoppages: JSON.parse(row.stoppages) as Stoppage[],
          },
    claims: JSON.parse(row.claims) as WaitingContract['claims'],
  }));

/**
 * The term of a public works contract (BC97 and BC117, ADRs 0221 and 0222). Each change is written
 * with an audit event on the project, which holds the version and never a day.
 */
export class D1PublicTermStore implements PublicTermStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<PublicTermFacts | null> {
    const [terms, weather, daysOff] = await this.db.batch([
      this.db
        .prepare(
          `SELECT p.label, p.contract_value_excl_vat_cents AS value_cents, t.*
           FROM public_contracts c JOIN projects p ON p.id = c.project_id
           LEFT JOIN public_terms t ON t.project_id = c.project_id WHERE c.project_id = ?`,
        )
        .bind(projectId),
      ...surroundings(this.db, 'public_terms', projectId),
    ]);
    const row = terms?.results[0] as TermRow | undefined;
    if (row === undefined) return null;
    return {
      projectLabel: row.label,
      valueCents: row.value_cents,
      term:
        row.version === null
          ? null
          : {
              projectId,
              termCount: row.term_count,
              termUnit: row.term_unit,
              saturdays: row.saturdays === 1,
              startLetterOn: row.start_letter_on,
              startOn: row.start_on,
              largeWorks: row.large_works === null ? null : row.large_works === 1,
              termCriterion: row.term_criterion === 1,
              extraDays: row.extra_days,
              balancePaidOn: row.balance_paid_on,
              acceptedDays: JSON.parse(row.accepted_days) as string[],
              stoppages: JSON.parse(row.stoppages) as Stoppage[],
              version: row.version,
            },
      weather: toWeather(weather?.results ?? []),
      daysOff: (daysOff?.results ?? []) as PublicTermFacts['daysOff'],
    };
  }

  async running(): Promise<readonly RunningTerm[]> {
    return toRunning((await this.db.prepare(RUNNING).all()).results);
  }

  async waiting(): Promise<readonly WaitingContract[]> {
    return toWaiting((await this.db.prepare(WAITING).all()).results);
  }

  async unanswered(today: string): Promise<readonly UnansweredRequest[]> {
    const { results } = await this.db
      .prepare(
        `SELECT r.id, r.project_id AS projectId, p.label AS projectLabel, r.asked_on AS askedOn,
           iif(c.project_id IS NULL, 'term', 'public-term') AS page
         FROM ${TERM_REQUESTS_WAITING} ORDER BY r.asked_on, r.id LIMIT 200`,
      )
      .bind(today)
      .all<UnansweredRequest>();
    return results;
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    projectId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify(metadata));
  }

  async save(value: PublicTerm, actorId: string, at: string): Promise<boolean> {
    const { projectId, version } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO public_terms (project_id, term_count, term_unit, saturdays, start_letter_on,
             start_on, large_works, term_criterion, extra_days, balance_paid_on, accepted_days,
             stoppages, version, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14
           WHERE ?13 = 1 OR EXISTS (SELECT 1 FROM public_terms WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET term_count = excluded.term_count,
             term_unit = excluded.term_unit, saturdays = excluded.saturdays,
             start_letter_on = excluded.start_letter_on, start_on = excluded.start_on,
             large_works = excluded.large_works, term_criterion = excluded.term_criterion,
             extra_days = excluded.extra_days, balance_paid_on = excluded.balance_paid_on,
             accepted_days = excluded.accepted_days, stoppages = excluded.stoppages,
             version = excluded.version, updated_at = excluded.updated_at
           WHERE public_terms.version = excluded.version - 1`,
        )
        .bind(
          projectId,
          value.termCount,
          value.termUnit,
          value.saturdays ? 1 : 0,
          value.startLetterOn,
          value.startOn,
          value.largeWorks === null ? null : value.largeWorks ? 1 : 0,
          value.termCriterion ? 1 : 0,
          value.extraDays,
          value.balancePaidOn,
          JSON.stringify(value.acceptedDays),
          JSON.stringify(value.stoppages),
          version,
          at,
        ),
      this.audit('project.public-term-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM public_terms WHERE project_id = ?').bind(projectId),
      this.audit('project.public-term-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
