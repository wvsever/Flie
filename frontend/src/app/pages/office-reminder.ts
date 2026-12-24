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
import { localToday } from '../shared/today';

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
}

interface Line {
  readonly link: string;
  readonly text: string;
}

/**
 * The Overview's lines about money in and out (BC66, BC69, BC70 and BC77; ADRs 0133 to 0136) and
 * the yearly return for pumped groundwater (BC88, ADR 0152), and letters on public works (BC43,
 * ADR 0097), for administrators: counts and the first day to enter a claim, never a customer, a supplier or an
 * amount. Shown only when there is something to do; a failure leaves them out.
 */
@Component({
  selector: 'flie-office-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <ul class="notice rows" data-office-reminder>
        @for (line of lines(); track line.link) {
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
      ...counted('officeReminder.publicLetters', found.publicLetters ?? 0, '/sites'),
      ...counted('officeReminder.late', found.lateInvoices, '/invoices/payments'),
      ...counted(
        'officeReminder.supplier',
        found.supplierInvoicesDue,
        '/withholding-checks/supplier-invoices/to-pay',
      ),
      ...counted('officeReminder.pumping', found.pumpingReturns ?? 0, '/pumping-years'),
      ...counted('officeReminder.ask', found.quotationsToAsk, '/quotations/follow-up'),
    ];
  });

  ngOnInit(): void {
    void this.api.get<OfficeReminders>('/office-reminders').then(
      (found) => {
        this.found.set(found);
      },
      () => undefined,
    );
  }
}
