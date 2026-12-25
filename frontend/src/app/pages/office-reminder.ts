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
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { answerBy, notifyBy } from '../shared/privacy-log';
import { localToday } from '../shared/today';
import { lastNoticeDay } from './asbestos-removal-rules';

interface SiteRemovals {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly count: number;
}

interface OfficeReminders {
  readonly lateInvoices: number;
  readonly quotationsToAsk: number;
  readonly supplierInvoicesDue: number;
  readonly claimDays: readonly string[];
  readonly inspectionDay: string | null;
  /** Absent in an answer from before BC88. */
  readonly pumpingReturns?: number;
  /** Absent in an answer from before its count was added (BC43). */
  readonly publicLetters?: number;
  /** The open paperwork (ADR 0171), absent in an answer from before it. */
  readonly wasteReceipts?: readonly SiteRemovals[];
  /** Absent in an answer from before it (BC52). */
  readonly wasteRegister?: readonly SiteRemovals[];
  readonly privacyRequests?: readonly { readonly receivedOn: string; readonly extended: boolean }[];
  readonly privacyIncidents?: readonly string[];
  readonly privacySettingsChanged?: boolean;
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
  readonly assessmentsToReview?: readonly SiteRemovals[];
  /** Own asbestos removal and its trainings, absent in an answer from before it (BC48). */
  readonly asbestosNotices?: readonly OpenNotice[];
  readonly asbestosTrainings?: number;
}
interface OpenPollution {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly happenedOn: string;
}
interface OpenNotice {
  readonly workOrderId: string;
  readonly title: string;
  readonly plannedOn: string;
  readonly moved: boolean;
}

/** Sites, or work orders, named one by one; the others are counted. */
const SITES_NAMED = 5;

interface Line {
  readonly link: string;
  readonly text: string;
}

/**
 * The Overview's lines about money in and out (BC66, BC69, BC70 and BC77; ADRs 0133 to 0136) and
 * the yearly return for pumped groundwater (BC88, ADR 0152), and letters on public works (BC43,
 * ADR 0097), for administrators: counts and the first day to enter a claim, never a customer, a
 * supplier or an amount. Below them the paperwork that is still open (BC48, BC49, BC52, BC63, BC86, ADR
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

  protected readonly lines = computed(() => {
    const found = this.found();
    if (found === null) return [];
    const counted = (key: string, count: number, link: string): Line[] =>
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
      ...(found.pollution ?? []).map(({ worksiteId, worksiteLabel, happenedOn }) => ({
        link: `/sites/${worksiteId}/pollution`,
        text: this.i18n.t('officeReminder.pollution', {
          site: worksiteLabel,
          day: this.i18n.formatLocalDate(happenedOn),
        }),
      })),
      ...counted('officeReminder.publicLetters', found.publicLetters ?? 0, '/sites'),
      ...counted('officeReminder.late', found.lateInvoices, '/invoices/payments'),
      ...counted('officeReminder.notSent', found.invoicesNotSent ?? 0, '/invoices'),
      ...counted(
        'officeReminder.supplier',
        found.supplierInvoicesDue,
        '/withholding-checks/supplier-invoices/to-pay',
      ),
      ...counted('officeReminder.pumping', found.pumpingReturns ?? 0, '/pumping-years'),
      ...counted('officeReminder.ask', found.quotationsToAsk, '/quotations/follow-up'),
      ...this.privacy(found, today),
      ...counted('officeReminder.term', found.termsPassed ?? 0, '/shortcomings'),
      ...counted('officeReminder.contract', found.contractDates ?? 0, '/quotations'),
      ...this.notices(found.asbestosNotices ?? [], today),
      ...counted('officeReminder.asbestosTraining', found.asbestosTrainings ?? 0, '/dossier'),
      ...counted('officeReminder.training', found.trainingsEnding ?? 0, '/dossier'),
      ...counted('officeReminder.certificate', found.certificatesEnding ?? 0, '/dossier'),
      ...counted('officeReminder.products', found.productsToComplete ?? 0, '/hazardous-products'),
      ...this.removals('review', found.assessmentsToReview ?? []),
      ...this.removals('receipts', found.wasteReceipts ?? []),
      ...this.removals('register', found.wasteRegister ?? []),
    ];
  });

  private privacy(found: OfficeReminders, today: string): Line[] {
    const [incident] = (found.privacyIncidents ?? []).map(notifyBy).sort();
    const [request] = (found.privacyRequests ?? []).map(answerBy).sort();
    const log = '/settings/privacy-log';
    const lines: Line[] = [];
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

  private removals(
    kind: 'review' | 'receipts' | 'register',
    sites: readonly SiteRemovals[],
  ): Line[] {
    const more = sites.length - SITES_NAMED;
    return [
      ...sites.slice(0, SITES_NAMED).map(({ worksiteId, worksiteLabel, count }) => ({
        link: `/sites/${worksiteId}`,
        text: this.i18n.t(`officeReminder.${kind}${count === 1 ? '.one' : ''}`, {
          site: worksiteLabel,
          count,
        }),
      })),
      ...(more > 0
        ? [{ link: '/sites', text: this.i18n.t(`officeReminder.${kind}More`, { count: more }) }]
        : []),
    ];
  }

  /** Own asbestos removal with an open notice (BC48, ADR 0198), each with its own last day. */
  private notices(orders: readonly OpenNotice[], today: string): Line[] {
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

  ngOnInit(): void {
    void this.api.get<OfficeReminders>('/office-reminders').then(
      (found) => {
        this.found.set(found);
      },
      () => undefined,
    );
  }
}
