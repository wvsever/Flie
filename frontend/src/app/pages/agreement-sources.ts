import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { agreementDay, agreementLines } from './agreement-lines';
import {
  AGREEMENTS,
  AGREEMENTS_VERSION,
  type Agreement,
  type AgreementUse,
} from './agreement-sources-data';
import { agreementState, type AgreementState } from './agreement-sources-rules';
import { OwnAgreements } from './own-agreements';

const USES: Record<AgreementUse, { path: string; title: MessageKey }> = {
  safety: { path: '/workers', title: 'safety.title' },
  calendar: { path: '/plan/calendar', title: 'calendar.title' },
  travel: { path: '/payroll/travel-days', title: 'travelDays.title' },
  allowances: { path: '/settings/agreements/allowances', title: 'allowances.title' },
  economic: { path: '/economic-unemployment', title: 'econDays.title' },
};

/**
 * The collective agreements behind Flie's figures and dates (BC30, ADR 0074): what each one is,
 * from when it binds and when it ends. That list ships with the release; below it, the company
 * keeps the agreements it adds itself. It judges no contract, computes no pay and blocks nothing.
 */
@Component({
  selector: 'flie-agreement-sources',
  imports: [RouterLink, OwnAgreements],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .badge[data-state='in-force'] {
      background: var(--accent-soft);
      color: var(--ok);
    }

    .badge {
      justify-self: start;
    }

    .row-main p {
      margin: 0.25rem 0 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('agreements.back') }}</a>
        </p>
        <h1>{{ i18n.t('agreements.title') }}</h1>
        <p class="muted">{{ i18n.t('agreements.intro') }}</p>
        <p>
          <a routerLink="/settings/agreements/allowances">{{ i18n.t('allowances.link') }}</a>
        </p>
      </header>
      <p class="notice" role="note">{{ i18n.t('agreements.never') }}</p>
      @for (group of groups; track group.title) {
        <section class="card" [attr.aria-label]="i18n.t(group.title)">
          <h2>{{ i18n.t(group.title) }}</h2>
          <ul class="rows">
            @for (one of group.agreements; track one.number) {
              <li class="row" [id]="'agreement-' + one.number" [attr.data-agreement]="one.number">
                <div class="row-main">
                  <span class="row-title">{{ one.title[i18n.language()] }}</span>
                  <span class="badge" [attr.data-state]="state(one)">{{
                    i18n.t(stateKey(one))
                  }}</span>
                  <span class="row-meta">{{
                    i18n.t('agreements.number', { number: one.number, date: day(one.concluded) })
                  }}</span>
                  @for (line of lines(one); track line) {
                    <p class="small">{{ line }}</p>
                  }
                  @if (one.usedIn.length > 0) {
                    <p class="small">
                      {{ i18n.t('agreements.usedIn') }}
                      @for (use of one.usedIn; track use) {
                        <a [routerLink]="uses[use].path">{{ i18n.t(uses[use].title) }}</a>
                      }
                    </p>
                  }
                </div>
              </li>
            }
          </ul>
        </section>
      }
      <flie-own-agreements />
      <p class="small muted">{{ i18n.t('agreements.law') }}</p>
      <p class="small muted">
        {{ i18n.t('agreements.version', { number: version.number, date: day(version.date) }) }}
      </p>
    </div>
  `,
})
export class AgreementSources {
  protected readonly i18n = inject(I18n);
  private readonly profile = inject(CompanyProfile);
  protected readonly version = AGREEMENTS_VERSION;
  protected readonly uses = USES;
  protected readonly groups: readonly { title: MessageKey; agreements: readonly Agreement[] }[] = [
    { title: 'agreements.used', agreements: AGREEMENTS.filter((one) => one.usedIn.length > 0) },
    { title: 'agreements.unused', agreements: AGREEMENTS.filter((one) => one.usedIn.length === 0) },
  ];

  protected state(agreement: Agreement): AgreementState {
    return agreementState(agreement, localToday(this.profile.timeZone()));
  }

  protected stateKey(agreement: Agreement): MessageKey {
    return `agreements.state.${this.state(agreement)}`;
  }

  protected lines(agreement: Agreement): string[] {
    return agreementLines(this.i18n, agreement, localToday(this.profile.timeZone()));
  }

  protected day(value: string): string {
    return agreementDay(this.i18n, value);
  }
}
