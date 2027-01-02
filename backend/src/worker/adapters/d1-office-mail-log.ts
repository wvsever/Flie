import type { OfficeMailLog, OfficeMailOpen, WaitingLetter } from '../../application/office-mail';
import type {
  LoggedReminder,
  ReminderMailState,
  ReminderOutcome,
} from '../../application/reminder-mail';
import type { LocalDate } from '../../domain/dates';
import { NOTHING_DUE, type OfficeCounts } from '../../domain/office-mail';
import { DECLARATION_DAYS_AHEAD, GUARANTEE_DAYS_AHEAD } from '../../application/handover-reminders';
import { PLANNED_SITES, STARTERS } from './crew-dates';
import { INVOICES_UNANSWERED } from './d1-invoice-answer-store';
import { DATED_HELD } from './d1-held-amount-store';
import { publicTermStatements, toRunning, toWaiting } from './d1-public-term-store';
import { DATED_ROOFS } from './d1-roof-premium-store';
import { roofStepDue, type DatedRoof } from '../../domain/roof-premiums';
import { DATED_CONTRACTS } from './d1-maintenance-contract-store';
import { paperworkStatements, readPaperwork } from './d1-open-paperwork';
import { OFFICE_DUE } from './d1-office-register-store';
import type { Row as StoredRow } from './d1-records';
import type { RecordSealer } from '../../application/sealed-records';
import { addDays } from '../../domain/timesheets';
import { PERMIT_SCOPE } from './d1-work-permits';
import { D1InspectionVisitStore } from './d1-inspection-visit-store';
import { DATED_APPLIANCES, DATED_VISITS, toDated } from './d1-maintained-appliance-store';
import type { ServiceFacts } from '../../application/long-service';
import { D1LongServiceStore, ownEngagements } from './d1-long-service-store';
import { D1PaymentHoldStore } from './d1-payment-hold-store';
import { AWAITING_FINAL } from './d1-project-acceptance-store';
import {
  contractKindStore,
  type D1SealedRecordStore,
  driverCardStore,
  wageClaimStore,
  workerRequestStore,
  type SealedRow,
} from './d1-sealed-record-store';
import { tachographsStatement, toTachograph, type TachographRow } from './d1-tachograph-store';
import type { WageClaim } from '../../domain/wage-claims';
import type { DriverCard } from '../../domain/tachographs';
import { tachographDue } from '../../domain/tachograph-dates';
import { powerDatesDue, type DatedPower } from '../../domain/site-power-dates';
import { openPowerStatement } from './d1-site-log-store';
import { toTender, type TenderRow } from './d1-tender-store';
import {
  CLAIMS_DUE,
  INBOX_UNREAD,
  LATE_INVOICES,
  OVERPAID_INVOICES,
  QUOTATIONS_TO_ASK,
  RECEIPTS_TO_REPAY,
  SUPPLIER_INVOICES_DUE,
} from './money-due';
import type { RunningContract } from '../../domain/contract-kinds';
import { ENERGY_DECLARATIONS_OPEN } from './energy-declarations-due';
import { INSTALLER_NOTICES_DUE } from './installer-notices-due';
import { CLOSURES_DUE } from './d1-closure-days';
import { LAYERS_TO_REMOVE } from './d1-recycled-load-store';
import { datedWorkStatements, uninvoicedCount, uninvoicedDays } from './d1-uninvoiced-store';
import { OWN_AGREEMENTS_DUE } from './own-agreements-due';
import { PREVENTION_DUE } from './prevention-due';
import { PREVENTION_VISIT_DUE } from './prevention-visit-due';
import { PUBLIC_ADVANCES_WAITING } from './public-advances-waiting';
import { PUBLIC_LETTERS_DUE } from './public-letters-due';
import { PUMPING_RETURNS_DUE } from './pumping-returns-due';
import { SERVICES_DUE } from './services-due';
import { TERM_REQUESTS_WAITING } from './term-requests-waiting';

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
 * (`renewSoon`). The counts about money are the Overview's. ?1 is today, ?2 the day from which
 * customer invoices are followed.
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
  ${PREVENTION_DUE} AS prevention,
  ${OWN_AGREEMENTS_DUE} AS ownAgreements,
  ${PUBLIC_LETTERS_DUE} AS publicLetters,
  ${PUBLIC_ADVANCES_WAITING} AS publicAdvances,
  ${LATE_INVOICES} AS lateInvoices,
  ${OVERPAID_INVOICES} AS overpaidInvoices,
  ${SUPPLIER_INVOICES_DUE} AS supplierInvoices,
  ${QUOTATIONS_TO_ASK} AS quotations,
  (SELECT count(*) FROM ${CLAIMS_DUE}) AS claims,
  ${RECEIPTS_TO_REPAY} AS repayments,
  ${INBOX_UNREAD} AS inbox,
  ${SERVICES_DUE} AS services,
  ${INVOICES_UNANSWERED} AS unanswered,
  ${LAYERS_TO_REMOVE} AS layers,
  ${CLOSURES_DUE} AS closures,
  ${PREVENTION_VISIT_DUE} AS serviceVisit,
  (SELECT count(*) FROM ${TERM_REQUESTS_WAITING}) AS termRequests`;

/**
 * The categories of each worker who may be starting out, and the people planned per site: only what
 * the dates and numbers are worked out from, never who or where.
 */
const CREW = `SELECT ${PLANNED_SITES} AS plannedSites,
  (SELECT json_group_array(json(dated)) FROM (
     SELECT (SELECT json_group_array(json_object('category', a.category, 'startsOn', a.starts_on))
       FROM wage_categories a WHERE a.worker_id = c.worker_id) AS dated
     FROM ${STARTERS})) AS starters`;

/**
 * Work that was handed over, by the days the Overview uses: contract guarantees and warranties that
 * end within 60 days, final acceptances to ask for, and open repairs whose next step was due. Money held back and maintenance
 * contracts come as dates and amounts, because their rules are worked out in code. With them the
 * installed devices nobody told the operator or agency about, and the energy declarations the
 * company has to file within 60 days or should have; asbestos roof premiums come as their facts.
 */
const HANDED_OVER = `SELECT
  (SELECT count(*) FROM project_acceptances
   WHERE guarantee_ends_on BETWEEN ?1 AND date(?1, '+${String(GUARANTEE_DAYS_AHEAD)} days'))
  + (SELECT count(*) FROM project_certificates
   WHERE ends_on BETWEEN ?1 AND date(?1, '+${String(GUARANTEE_DAYS_AHEAD)} days')) AS guarantees,
  (SELECT count(*) FROM ${AWAITING_FINAL}) AS finalAcceptances,
  (SELECT count(*) FROM after_sales_files WHERE closed_on IS NULL
     AND state NOT IN ('done', 'refused') AND next_by < ?1) AS repairs,
  ${INSTALLER_NOTICES_DUE} AS notices,
  (SELECT count(*) FROM ${ENERGY_DECLARATIONS_OPEN}
   WHERE lastOn <= date(?1, '+${String(DECLARATION_DAYS_AHEAD)} days')) AS energyDeclarations,
  ${DATED_ROOFS} AS roofs, ${DATED_HELD} AS held, ${DATED_CONTRACTS} AS agreements`;

/** The kinds of contract on the company's own engagements that are not over on the day ?1. */
const OPEN_CONTRACTS = `SELECT s.id, s.worker_id, s.engagement_id, s.sealed, s.version,
    e.starts_on AS startsOn
  FROM sealed_worker_records s JOIN engagements e ON e.id = s.engagement_id
  JOIN employers m ON m.id = e.employer_id JOIN workers w ON w.id = e.worker_id
  WHERE s.register = 'contract-kind' AND m.own_company = 1 AND w.erased_at IS NULL
    AND (e.ends_on IS NULL OR e.ends_on >= ?1) LIMIT 4000`;

/** What decides whether the long-service rules are the company's (BC126). */
const COMMITTEES =
  'SELECT staff_group AS staffGroup, committee, starts_on AS startsOn FROM joint_committees LIMIT 1000';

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
    /** The same for letters by which a creditor claims what the company owes. */
    private readonly claims = new D1PaymentHoldStore(db, null),
    /** The same for written requests of workers. */
    private readonly requests = workerRequestStore(db, () => Promise.resolve(null)),
    /** Without one, or where a permit does not open, that permit is not counted. */
    private readonly sealer: RecordSealer | null = null,
  ) {}

  private get seniority(): D1LongServiceStore {
    return new D1LongServiceStore(this.db, () => Promise.resolve(this.sealer));
  }

  private get cards(): D1SealedRecordStore<DriverCard> {
    return driverCardStore(this.db, () => Promise.resolve(this.sealer));
  }

  private get wages(): D1SealedRecordStore<WageClaim> {
    return wageClaimStore(this.db, () => Promise.resolve(this.sealer));
  }

  /** Each contract with its engagement's first day; the store keeps the order of the rows. */
  private async contracts(rows: readonly SealedRow[]): Promise<RunningContract[]> {
    const kinds = await contractKindStore(this.db, () => Promise.resolve(this.sealer)).opened(rows);
    return kinds.map((contract, index) => ({
      ...contract,
      startsOn: String(rows[index]?.['startsOn']),
    }));
  }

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

  async open(
    week: LocalDate,
    today: LocalDate,
    invoicesSince: LocalDate,
    answerBefore = '',
    timeZone = 'Europe/Brussels',
  ): Promise<OfficeMailOpen> {
    const [
      mail,
      due,
      papers,
      open,
      holds,
      tenders,
      letters,
      visits,
      claims,
      appliances,
      serviced,
      crew,
      handed,
      requests,
      permits,
      contracts,
      engagements,
      seniority,
      committees,
      running,
      waiting,
      tachographs,
      cards,
      wages,
      power,
      ...dated
    ] = await this.db.batch([
      this.select(week),
      this.db.prepare(OFFICE_DUE).bind(today),
      this.db.prepare(PAPERS_DUE).bind(today, invoicesSince, answerBefore),
      ...paperworkStatements(this.db, today),
      this.db.prepare(TENDERS),
      this.db.prepare(LETTERS),
      this.visits.openStatement(null),
      this.claims.openStatement(),
      this.db.prepare(DATED_APPLIANCES),
      this.db.prepare(DATED_VISITS),
      this.db.prepare(CREW).bind(today),
      this.db.prepare(HANDED_OVER).bind(today),
      this.requests.listStatement(),
      this.db.prepare(SEALED_PERMITS),
      this.db.prepare(OPEN_CONTRACTS).bind(today),
      ownEngagements(this.db),
      this.seniority.listStatement(),
      this.db.prepare(COMMITTEES),
      ...publicTermStatements(this.db),
      tachographsStatement(this.db),
      this.cards.listStatement(),
      this.wages.listStatement(),
      openPowerStatement(this.db, today),
      ...datedWorkStatements(this.db, ...uninvoicedDays(today)),
    ]);
    const after = handed?.results[0] as
      | {
          guarantees: number;
          finalAcceptances: number;
          repairs: number;
          notices: number;
          energyDeclarations: number;
          roofs: string;
          held: string;
          agreements: string;
        }
      | undefined;
    const planned = crew?.results[0] as { plannedSites: string; starters: string } | undefined;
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
        uninvoiced: uninvoicedCount(dated, today, timeZone),
        tachographs: ((tachographs?.results ?? []) as TachographRow[]).filter((row) =>
          tachographDue(toTachograph(row), today),
        ).length,
        sitePower: ((power?.results ?? []) as DatedPower[]).reduce(
          (sum, card) => sum + powerDatesDue(card, today),
          0,
        ),
        guarantees: after?.guarantees ?? 0,
        finalAcceptances: after?.finalAcceptances ?? 0,
        repairs: after?.repairs ?? 0,
        notices: after?.notices ?? 0,
        energyDeclarations: after?.energyDeclarations ?? 0,
        roofPremiums: (JSON.parse(after?.roofs ?? '[]') as DatedRoof[]).filter(
          (facts) => roofStepDue(facts, today) !== null,
        ).length,
      },
      paperwork: readPaperwork(open, holds),
      publicTerms: toRunning(running?.results ?? []),
      publicWaiting: toWaiting(waiting?.results ?? []),
      tenders: ((tenders?.results ?? []) as TenderRow[]).map(toTender),
      letters: (letters?.results ?? []) as WaitingLetter[],
      visits: {
        unlocked: this.visits.unlocked,
        open: () => this.visits.opened((visits?.results ?? []) as StoredRow[]),
      },
      claimLetters: {
        unlocked: this.claims.unlocked,
        list: () => this.claims.opened((claims?.results ?? []) as StoredRow[]),
      },
      requests: () => this.requests.opened((requests?.results ?? []) as SealedRow[]),
      contracts: () => this.contracts((contracts?.results ?? []) as SealedRow[]),
      driverCards: () => this.cards.opened((cards?.results ?? []) as SealedRow[]),
      wageClaims: () => this.wages.opened((wages?.results ?? []) as SealedRow[]),
      service: async () => ({
        own: (engagements?.results ?? []) as ServiceFacts['own'],
        records: await this.seniority.opened((seniority?.results ?? []) as SealedRow[]),
        committees: (committees?.results ?? []) as ServiceFacts['committees'],
      }),
      appliances: toDated(
        (appliances?.results ?? []) as Parameters<typeof toDated>[0],
        (serviced?.results ?? []) as Parameters<typeof toDated>[1],
      ),
      starters: JSON.parse(planned?.starters ?? '[]') as OfficeMailOpen['starters'],
      held: JSON.parse(after?.held ?? '[]') as OfficeMailOpen['held'],
      agreements: JSON.parse(after?.agreements ?? '[]') as OfficeMailOpen['agreements'],
      plannedSites: JSON.parse(planned?.plannedSites ?? '[]') as OfficeMailOpen['plannedSites'],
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
