import type { OfficeMailLog, OfficeMailOpen, WaitingLetter } from '../../application/office-mail';
import type {
  LoggedReminder,
  ReminderMailState,
  ReminderOutcome,
} from '../../application/reminder-mail';
import type { LocalDate } from '../../domain/dates';
import { NOTHING_DUE, type OfficeCounts } from '../../domain/office-mail';
import { paperworkStatements, readPaperwork } from './d1-open-paperwork';
import { OFFICE_DUE } from './d1-office-register-store';
import type { Row as StoredRow } from './d1-records';
import type { RecordSealer } from '../../application/sealed-records';
import { addDays } from '../../domain/timesheets';
import { PERMIT_SCOPE } from './d1-work-permits';
import { D1InspectionVisitStore } from './d1-inspection-visit-store';
import { toTender, type TenderRow } from './d1-tender-store';
import { PUBLIC_ADVANCES_WAITING } from './public-advances-waiting';
import { PUBLIC_LETTERS_DUE } from './public-letters-due';
import { PUMPING_RETURNS_DUE } from './pumping-returns-due';

interface Row {
  id: string;
  sendKey: string;
  state: ReminderMailState;
  updatedAt: string;
}

/**
 * What else the e-mail counts, by the rules the pages show: a dossier document of an active worker
 * or subcontractor that ended or ends within 30 days, 120 for a work permit (`validity` in
 * `dossier-rules.ts`), where an encrypted permit is counted by `permitsDue`; the latest inspection of each piece of equipment whose next day comes within
 * 30 days or passed, only while the company keeps that register; and a recognition that ended, or a
 * provisional one a month before the last day to ask its extension, three months before it ends
 * (`renewSoon`). ?1 is today.
 */
const PAPERS_DUE = `SELECT
  (SELECT COUNT(*) FROM dossier_documents d
   LEFT JOIN workers w ON w.id = d.worker_id
   LEFT JOIN employers e ON e.id = d.employer_id
   WHERE d.withdrawn_on IS NULL AND (w.active = 1 OR e.state = 'active')
     AND d.valid_from <= ?1
     AND d.valid_until <= date(?1, CASE d.kind WHEN 'work-permit' THEN '+120 days' ELSE '+30 days' END)
  ) AS dossier,
  (SELECT COUNT(*) FROM (
     SELECT equipment, identifier AS equipment_identifier, next_on, ROW_NUMBER() OVER (
       PARTITION BY lower(equipment), lower(COALESCE(identifier, ''))
       ORDER BY inspected_on DESC, created_at DESC) AS place
     FROM equipment_inspections)
   WHERE place = 1 AND next_on <= date(?1, '+30 days')
     -- A tool with the same day is counted with the tools.
     AND NOT EXISTS (SELECT 1 FROM tools t WHERE t.gone_on IS NULL AND t.next_inspection_on = next_on
       AND lower(t.name) = lower(equipment)
       AND lower(COALESCE(t.identifier, '')) = lower(COALESCE(equipment_identifier, '')))
     AND EXISTS (SELECT 1 FROM company_choices WHERE equipment_register = 1)
  ) AS inspections,
  (SELECT COUNT(*) FROM company_recognitions
   WHERE valid_until < ?1
     OR (provisional = 1 AND date(valid_until, '-3 months', '-30 days') <= ?1)
  ) AS recognitions,
  ${PUMPING_RETURNS_DUE} AS pumping,
  ${PUBLIC_LETTERS_DUE} AS publicLetters,
  ${PUBLIC_ADVANCES_WAITING} AS publicAdvances`;

/** Permits kept encrypted (ADR 0209): their days are compared once opened. */
const SEALED_PERMITS = `SELECT p.id, p.sealed FROM sealed_work_permits p
  JOIN workers w ON w.id = p.worker_id WHERE p.withdrawn = 0 AND w.active = 1 LIMIT 4000`;

/** As many tenders as the Overview reads, latest last day first. */
const TENDERS = 'SELECT * FROM quotation_tenders ORDER BY closes_on DESC, quotation_id LIMIT 500';
/** Only what decides whether a letter waits: no vehicle, reference or worker. */
const LETTERS = `SELECT sender, sent_on AS sentOn, outcome, closed_on AS closedOn
  FROM vehicle_letters WHERE outcome = 'open' OR (outcome = 'contested' AND closed_on IS NULL)`;

/** One row per week the office e-mail was sent or tried (BC67, ADR 0137). */
export class D1OfficeMailLog implements OfficeMailLog {
  constructor(
    private readonly db: D1Database,
    /** With the installation's key; without one no visit is counted. */
    private readonly visits = new D1InspectionVisitStore(db, null),
    /** Without one, or where a permit does not open, that permit is not counted. */
    private readonly sealer: RecordSealer | null = null,
  ) {}

  /** The encrypted permits that ended or end within 120 days. */
  private async permitsDue(rows: readonly unknown[], today: LocalDate): Promise<number> {
    const { sealer } = this;
    if (sealer === null) return 0;
    const due = await Promise.all(
      (rows as { id: string; sealed: string }[]).map(async ({ id, sealed }) => {
        const facts = (await sealer.open(PERMIT_SCOPE, id, sealed)) as
          { validFrom: LocalDate; validUntil: LocalDate | null } | undefined;
        return (
          facts !== undefined &&
          facts.validFrom <= today &&
          facts.validUntil !== null &&
          facts.validUntil <= addDays(today, 120)
        );
      }),
    );
    return due.filter(Boolean).length;
  }

  private select(week: LocalDate): D1PreparedStatement {
    return this.db
      .prepare(
        `SELECT id, send_key AS sendKey, state, updated_at AS updatedAt FROM office_mails
         WHERE week_start = ?`,
      )
      .bind(week);
  }

  async find(week: LocalDate): Promise<LoggedReminder | null> {
    return this.select(week).first<Row>();
  }

  async open(week: LocalDate, today: LocalDate): Promise<OfficeMailOpen> {
    const [mail, due, papers, open, holds, tenders, letters, visits, permits] = await this.db.batch(
      [
        this.select(week),
        this.db.prepare(OFFICE_DUE).bind(today),
        this.db.prepare(PAPERS_DUE).bind(today),
        ...paperworkStatements(this.db, today),
        this.db.prepare(TENDERS),
        this.db.prepare(LETTERS),
        this.visits.openStatement(null),
        this.db.prepare(SEALED_PERMITS),
      ],
    );
    const counts: OfficeCounts = {
      ...NOTHING_DUE,
      ...(due?.results[0] as Partial<OfficeCounts> | undefined),
      ...(papers?.results[0] as Partial<OfficeCounts> | undefined),
    };
    return {
      before: (mail?.results[0] as Row | undefined) ?? null,
      counts: {
        ...counts,
        dossier: counts.dossier + (await this.permitsDue(permits?.results ?? [], today)),
      },
      paperwork: readPaperwork(open, holds),
      tenders: ((tenders?.results ?? []) as TenderRow[]).map(toTender),
      letters: (letters?.results ?? []) as WaitingLetter[],
      visits: {
        unlocked: this.visits.unlocked,
        open: () => this.visits.opened((visits?.results ?? []) as StoredRow[]),
      },
    };
  }

  async claim(week: LocalDate, id: string, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO office_mails (id, week_start, send_key, state, created_at, updated_at)
         VALUES (?1, ?2, ?3, 'pending', ?4, ?4) ON CONFLICT DO NOTHING`,
      )
      .bind(id, week, sendKey, now)
      .run();
    return result.meta.changes === 1;
  }

  async retry(before: LoggedReminder, sendKey: string, now: string): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE office_mails SET send_key = ?, state = 'pending', failure = NULL,
           attempts = attempts + 1, updated_at = ?
         WHERE id = ? AND state = ? AND send_key = ? AND updated_at = ?`,
      )
      .bind(sendKey, now, before.id, before.state, before.sendKey, before.updatedAt)
      .run();
    return result.meta.changes === 1;
  }

  async finish(id: string, outcome: ReminderOutcome, now: string): Promise<void> {
    await this.db
      .prepare(
        `UPDATE office_mails SET state = ?, failure = ?, provider = ?, provider_message_id = ?,
           updated_at = ? WHERE id = ?`,
      )
      .bind(
        outcome.ok ? 'sent' : 'failed',
        outcome.ok ? null : outcome.reason,
        outcome.provider,
        outcome.ok ? outcome.messageId.slice(0, 200) : null,
        now,
        id,
      )
      .run();
  }
}
