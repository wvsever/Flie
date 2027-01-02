import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { answerBy, notifyBy } from '../shared/privacy-log';
import { localToday, shiftDays } from '../shared/today';
import { starterDates, type WorkerWageCategory } from '../shared/wage-categories';
import { lastNoticeDay } from './asbestos-removal-rules';
import { moreToilets, type PlannedDay } from './facility-rules';
import type { MaintenanceRegister } from './maintenance';
import { maintenanceTasks } from './maintenance-rules';
import {
  pollutionLines,
  siteLines,
  SITES_NAMED,
  type OpenPollution,
  type ReminderLine,
  type SiteCount,
} from './paperwork-lines';
import { declareBy } from './payment-hold-rules';
import { claimDeclareBy } from './wage-claim-rules';

interface OfficeReminders {
  readonly lateInvoices: number;
  readonly overpaidInvoices?: number;
  readonly quotationsToAsk: number;
  readonly supplierInvoicesDue: number;
  readonly claimDays: readonly string[];
  readonly inspectionDay: string | null;
  /** Absent in an answer from before it (BC80). */
  readonly plannedSites?: readonly PlannedSite[];
  /** The days claim letters came, and the size of the register; absent before them (BC82, BC57). */
  readonly undeclaredHolds?: readonly string[];
  /** Absent in an answer from before claims on a wage (BC82, ADR 0250). */
  readonly undeclaredWageClaims?: readonly string[];
  readonly wageClaimsToPass?: number;
  readonly maintainedAppliances?: number;
  /** Absent in an answer from before BC88. */
  readonly pumpingReturns?: number;
  /** Absent in an answer from before its count was added (BC43). */
  readonly publicLetters?: number;
  /** Absent in an answer from before it (BC81). */
  readonly publicAdvances?: number;
  /** Absent in an answer from before it (BC37). */
  readonly preventionDue?: number;
  /** Absent in an answer from before it (BC107). */
  readonly serviceVisit?: number;
  /** Absent in an answer from before it (BC30). */
  readonly ownAgreements?: number;
  /** Absent in an answer from before it (BC38). */
  readonly inboxUnread?: number;
  /** Absent in an answer from before it (BC124). */
  readonly invoicesUnanswered?: number;
  /** Absent in an answer from before it (BC96). */
  readonly projectsToInvoice?: number;
  /** Absent in an answer from before it (BC116). */
  readonly damagesToReport?: number;
  readonly layersToRemove?: number;
  /** Absent in an answer from before them (BC14, BC35). */
  readonly receiptsToRepay?: number;
  readonly starters?: number;
  /** The open paperwork (ADR 0171), absent in an answer from before it. */
  readonly wasteReceipts?: readonly SiteCount[];
  /** Absent in an answer from before it (BC52). */
  readonly wasteRegister?: readonly SiteCount[];
  /** Absent in an answer from before it (BC19). */
  readonly lateSnags?: readonly SiteCount[];
  readonly privacyRequests?: readonly { readonly receivedOn: string; readonly extended: boolean }[];
  readonly privacyIncidents?: readonly string[];
  readonly privacySettingsChanged?: boolean;
  /** Absent in an answer from before it (BC63). */
  readonly agreementsMissing?: number;
  readonly termsPassed?: number;
  /** Absent in an answer from before it (BC24). */
  readonly contractDates?: number;
  readonly productsToComplete?: number;
  readonly trainingsEnding?: number;
  readonly certificatesEnding?: number;
  /** Absent in an answer from before them (BC84, BC38). */
  readonly pollution?: readonly OpenPollution[];
  readonly invoicesNotSent?: number;
  /** Absent in an answer from before it (BC37). */
  readonly assessmentsToReview?: readonly SiteCount[];
  /** Own asbestos removal and its trainings, absent in an answer from before it (BC48). */
  readonly asbestosNotices?: readonly OpenNotice[];
  readonly asbestosTrainings?: number;
}
interface PlannedSite {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly others: number;
  readonly planned: readonly PlannedDay[];
}
interface OpenNotice {
  readonly workOrderId: string;
  readonly title: string;
  readonly plannedOn: string;
  readonly moved: boolean;
}

/** Maintenance is announced as long before its last day as the bankruptcy claims. */
const MAINTENANCE_DAYS = 30;

/** A date for a starter's wage category is named this long before and after it. */
const STARTER_AHEAD_DAYS = 30;
const STARTER_UNTIL_DAYS = 90;

/**
 * The Overview's lines about money in and out (BC66, BC69, BC70 and BC77; ADRs 0133 to 0136) and
 * the yearly return for pumped groundwater (BC88, ADR 0152), and letters on public works (BC43,
 * ADR 0097), for administrators: counts and the first day to enter a claim, never a customer, a
 * supplier or an amount; so also the last day to answer a creditor's claim (BC82, ADR 0158) and the
 * maintenance to plan (BC57, ADR 0116), both worked out here. Below them the paperwork that is still open (BC48, BC49, BC52, BC63, BC86, ADR
 * 0171), with the first day or moment to answer. Shown only when there is something to do; a failure
 * leaves them out.
 */
@Component({
  selector: 'flie-office-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <ul class="notice rows" data-office-reminder>
        @for (line of lines(); track line.text) {
          <li>
            <a [routerLink]="line.link">{{ line.text }}</a>
          </li>
        }
      </ul>
    }
  `,
})
export class OfficeReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly found = signal<OfficeReminders | null>(null);

  /** Days of maintenance to plan, earliest first; read only when the register holds appliances. */
  private readonly maintenance = signal<readonly string[]>([]);

  /** Dates of the categories agreement for workers who may be starting out, earliest first. */
  private readonly starters = signal<readonly string[]>([]);

  protected readonly lines = computed(() => {
    const found = this.found();
    if (found === null) return [];
    const counted = (key: string, count: number, link: string): ReminderLine[] =>
      count === 0
        ? []
        : [
            {
              link,
              text: this.i18n.t(`${key}${count === 1 ? '.one' : ''}` as MessageKey, { count }),
            },
          ];
    const [first] = found.claimDays;
    const today = localToday(this.company.timeZone());
    const passed = first !== undefined && first < today;
    const inspection = found.inspectionDay;
    const [declaration] = (found.undeclaredHolds ?? [])
      .flatMap((receivedOn) => declareBy({ kind: 'hold', receivedOn }) ?? [])
      .sort();
    const [wage] = (found.undeclaredWageClaims ?? [])
      .map((receivedOn) => claimDeclareBy({ receivedOn }))
      .sort();
    const maintenance = this.maintenance();
    const [service] = maintenance;
    const starters = this.starters();
    const [category] = starters;
    return [
      ...(first === undefined
        ? []
        : [
            {
              link: '/invoices/bankruptcies',
              text: this.i18n.t(passed ? 'officeReminder.claimPassed' : 'officeReminder.claim', {
                day: this.i18n.formatLocalDate(first),
              }),
            },
          ]),
      ...(inspection === null
        ? []
        : [
            {
              link: '/inspection-visits',
              text: this.i18n.t(
                inspection < today
                  ? 'officeReminder.inspectionPassed'
                  : 'officeReminder.inspection',
                { day: this.i18n.formatLocalDate(inspection) },
              ),
            },
          ]),
      ...(declaration === undefined
        ? []
        : [
            {
              link: '/payment-holds',
              text: this.i18n.t(
                declaration < today
                  ? 'officeReminder.declarationPassed'
                  : 'officeReminder.declaration',
                { day: this.i18n.formatLocalDate(declaration) },
              ),
            },
          ]),
      ...(wage === undefined
        ? []
        : [
            {
              link: '/payroll/wage-claims',
              text: this.i18n.t(
                wage < today ? 'officeReminder.wageClaimPassed' : 'officeReminder.wageClaim',
                { day: this.i18n.formatLocalDate(wage) },
              ),
            },
          ]),
      ...counted(
        'officeReminder.wageClaimPass',
        found.wageClaimsToPass ?? 0,
        '/payroll/wage-claims',
      ),
      ...(service === undefined
        ? []
        : [
            {
              link: '/maintenance',
              text: this.i18n.t(
                maintenance.length === 1
                  ? 'officeReminder.maintenance.one'
                  : 'officeReminder.maintenance',
                { count: maintenance.length, day: this.i18n.formatLocalDate(service) },
              ),
            },
          ]),
      ...(category === undefined
        ? []
        : [
            {
              link: '/payroll/wage-categories',
              text: this.i18n.t(
                starters.length === 1 ? 'officeReminder.starter.one' : 'officeReminder.starter',
                { count: starters.length, day: this.i18n.formatLocalDate(category) },
              ),
            },
          ]),
      ...pollutionLines(this.i18n, found.pollution ?? []),
      ...counted('officeReminder.publicLetters', found.publicLetters ?? 0, '/sites'),
      ...counted('officeReminder.publicAdvances', found.publicAdvances ?? 0, '/sites'),
      ...counted('officeReminder.prevention', found.preventionDue ?? 0, '/settings/prevention'),
      ...counted(
        'officeReminder.serviceVisit',
        found.serviceVisit ?? 0,
        '/settings/prevention-service',
      ),
      ...counted('officeReminder.ownAgreements', found.ownAgreements ?? 0, '/settings/agreements'),
      ...counted('officeReminder.late', found.lateInvoices, '/invoices/payments'),
      ...counted('officeReminder.overpaid', found.overpaidInvoices ?? 0, '/invoices/payments'),
      ...counted('officeReminder.notSent', found.invoicesNotSent ?? 0, '/invoices'),
      ...counted(
        'officeReminder.supplier',
        found.supplierInvoicesDue,
        '/withholding-checks/supplier-invoices/to-pay',
      ),
      ...counted(
        'officeReminder.unanswered',
        found.invoicesUnanswered ?? 0,
        '/withholding-checks/supplier-invoices/answers',
      ),
      ...counted('officeReminder.uninvoiced', found.projectsToInvoice ?? 0, '/invoices/uninvoiced'),
      ...((found.inboxUnread ?? 0) === 0
        ? []
        : [
            {
              link: '/withholding-checks/supplier-invoices',
              text: this.i18n.t('officeReminder.inbox'),
            },
          ]),
      ...counted('officeReminder.damages', found.damagesToReport ?? 0, '/delivery-damages'),
      ...counted('officeReminder.layers', found.layersToRemove ?? 0, '/recycled-loads'),
      ...counted('officeReminder.repay', found.receiptsToRepay ?? 0, '/expense-receipts'),
      ...counted('officeReminder.pumping', found.pumpingReturns ?? 0, '/pumping-years'),
      ...counted('officeReminder.ask', found.quotationsToAsk, '/quotations/follow-up'),
      ...this.privacy(found, today),
      ...counted(
        'officeReminder.agreement',
        found.agreementsMissing ?? 0,
        '/settings/privacy-papers',
      ),
      ...counted('officeReminder.term', found.termsPassed ?? 0, '/shortcomings'),
      ...counted('officeReminder.contract', found.contractDates ?? 0, '/quotations'),
      ...this.notices(found.asbestosNotices ?? [], today),
      ...counted('officeReminder.asbestosTraining', found.asbestosTrainings ?? 0, '/dossier'),
      ...counted('officeReminder.training', found.trainingsEnding ?? 0, '/dossier'),
      ...counted('officeReminder.certificate', found.certificatesEnding ?? 0, '/dossier'),
      ...counted('officeReminder.products', found.productsToComplete ?? 0, '/hazardous-products'),
      ...this.toilets(found.plannedSites ?? []),
      ...siteLines(this.i18n, 'review', found.assessmentsToReview ?? []),
      ...siteLines(this.i18n, 'receipts', found.wasteReceipts ?? []),
      ...siteLines(this.i18n, 'register', found.wasteRegister ?? []),
      ...siteLines(this.i18n, 'snags', found.lateSnags ?? []),
    ];
  });

  private privacy(found: OfficeReminders, today: string): ReminderLine[] {
    const [incident] = (found.privacyIncidents ?? []).map(notifyBy).sort();
    const [request] = (found.privacyRequests ?? []).map(answerBy).sort();
    const log = '/settings/privacy-log';
    const lines: ReminderLine[] = [];
    if (incident !== undefined)
      lines.push({
        link: log,
        text: this.i18n.t(
          incident < new Date().toISOString()
            ? 'officeReminder.incidentPassed'
            : 'officeReminder.incident',
          { at: this.moment(incident) },
        ),
      });
    if (request !== undefined)
      lines.push({
        link: log,
        text: this.i18n.t(
          request < today ? 'officeReminder.requestPassed' : 'officeReminder.request',
          { day: this.i18n.formatLocalDate(request) },
        ),
      });
    if (found.privacySettingsChanged === true)
      lines.push({
        link: '/settings/privacy-papers',
        text: this.i18n.t('officeReminder.privacyPapers'),
      });
    return lines;
  }

  /** The next two weeks' plan passes a step in toilets or urinals (BC80, ADR 0149). */
  private toilets(sites: readonly PlannedSite[]): ReminderLine[] {
    return sites
      .flatMap(({ worksiteId, worksiteLabel, planned, others }) => {
        const step = moreToilets(planned, others);
        return step === null
          ? []
          : [
              {
                link: `/sites/${worksiteId}/facilities`,
                text: this.i18n.t('officeReminder.toilets', {
                  site: worksiteLabel,
                  day: this.i18n.formatLocalDate(step.from),
                  people: step.people,
                  toilets: step.needs.toilets,
                  urinals: step.needs.urinals,
                }),
              },
            ];
      })
      .slice(0, SITES_NAMED);
  }

  /** Own asbestos removal with an open notice (BC48, ADR 0198), each with its own last day. */
  private notices(orders: readonly OpenNotice[], today: string): ReminderLine[] {
    const more = orders.slice(SITES_NAMED);
    return [
      ...orders.slice(0, SITES_NAMED).map(({ workOrderId, title, plannedOn, moved }) => {
        const last = lastNoticeDay(plannedOn);
        const kind = moved ? 'Moved' : last < today ? 'Late' : '';
        return {
          link: `/work-orders/${workOrderId}/asbestos`,
          text: this.i18n.t(`officeReminder.asbestosNotice${kind}`, {
            title,
            start: this.i18n.formatLocalDate(plannedOn),
            last: this.i18n.formatLocalDate(last),
          }),
        };
      }),
      ...(more.length > 0
        ? [
            {
              link: '/sites',
              text: this.i18n.t('officeReminder.asbestosNoticesMore', { count: more.length }),
            },
          ]
        : []),
    ];
  }

  private moment(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  private async readMaintenance(): Promise<void> {
    try {
      const [{ appliances }, { worksites }] = await Promise.all([
        this.api.get<MaintenanceRegister>('/maintained-appliances'),
        this.api.get<{ worksites: readonly Worksite[] }>('/worksites'),
      ]);
      const regions = new Map(worksites.map(({ id, region }) => [id, region]));
      const until = shiftDays(localToday(this.company.timeZone()), MAINTENANCE_DAYS);
      this.maintenance.set(
        maintenanceTasks(appliances, (id) => regions.get(id) ?? null).flatMap(({ by }) =>
          by !== null && by <= until ? [by] : [],
        ),
      );
    } catch {
      // Left out, like the other lines when they cannot be read.
    }
  }

  private async readStarters(): Promise<void> {
    try {
      const [{ categories }, { workers }] = await Promise.all([
        this.api.get<{ categories: readonly WorkerWageCategory[] }>('/payroll/wage-categories'),
        this.api.get<{ workers: readonly Worker[] }>('/workers'),
      ]);
      const today = localToday(this.company.timeZone());
      const from = shiftDays(today, -STARTER_UNTIL_DAYS);
      const until = shiftDays(today, STARTER_AHEAD_DAYS);
      this.starters.set(
        workers
          .filter(({ active, erased }) => active && !erased)
          .flatMap(({ id }) =>
            starterDates(
              categories.filter(({ workerId }) => workerId === id),
              today,
            ).filter((day) => from <= day && day <= until),
          )
          .sort(),
      );
    } catch {
      // Left out, like the other lines when they cannot be read.
    }
  }

  ngOnInit(): void {
    void this.api.get<OfficeReminders>('/office-reminders').then(
      (found) => {
        this.found.set(found);
        if ((found.maintainedAppliances ?? 0) > 0) void this.readMaintenance();
        if ((found.starters ?? 0) > 0) void this.readStarters();
      },
      () => undefined,
    );
  }
}
