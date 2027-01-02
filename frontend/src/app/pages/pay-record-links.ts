import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

/**
 * Links from the payroll export to the pay records the company switched on (BC35, ADRs 0118 and 0214)
 * and to the claims on a wage (BC82, ADR 0250).
 * Nothing shows while all are off, or while the choices cannot be read.
 */
@Component({
  selector: 'flie-pay-record-links',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (hours()) {
      · <a routerLink="/payroll/supplement-hours">{{ i18n.t('payRecords.hoursLink') }}</a>
    }
    @if (tools()) {
      · <a routerLink="/payroll/own-tools">{{ i18n.t('payRecords.toolsLink') }}</a>
    }
    @if (away()) {
      · <a routerLink="/payroll/away-from-home">{{ i18n.t('awayStays.title') }}</a>
    }
    @if (claims()) {
      · <a routerLink="/payroll/wage-claims">{{ i18n.t('wageClaims.title') }}</a>
    }
    @if (statement()) {
      · <a routerLink="/payroll/hours-statement">{{ i18n.t('hoursStatement.title') }}</a>
    }
  `,
})
export class PayRecordLinks {
  protected readonly i18n = inject(I18n);
  protected readonly hours = signal(false);
  protected readonly tools = signal(false);
  protected readonly away = signal(false);
  protected readonly claims = signal(false);
  protected readonly statement = signal(false);

  constructor() {
    void inject(Api)
      .get<{
        paySpecialWork?: boolean;
        payShiftHours?: boolean;
        payOwnTools?: boolean;
        awayStays?: boolean;
        wageClaims?: boolean;
        hoursStatement?: boolean;
      }>('/company-choices')
      .then((choices) => {
        this.hours.set(choices.paySpecialWork === true || choices.payShiftHours === true);
        this.tools.set(choices.payOwnTools === true);
        this.away.set(choices.awayStays === true);
        this.claims.set(choices.wageClaims === true);
        this.statement.set(choices.hoursStatement === true);
      })
      .catch(() => undefined);
  }
}
