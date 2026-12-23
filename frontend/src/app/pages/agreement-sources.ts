import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import {
  AGREEMENTS,
  AGREEMENTS_VERSION,
  type Agreement,
  type AgreementUse,
} from './agreement-sources-data';
import {
  agreementState,
  bindsByNoticeFrom,
  bindsGenerallyFrom,
  type AgreementState,
} from './agreement-sources-rules';

const USES: Record<AgreementUse, { path: string; title: MessageKey }> = {
  safety: { path: '/workers', title: 'safety.title' },
  calendar: { path: '/plan/calendar', title: 'calendar.title' },
  allowances: { path: '/settings/agreements/allowances', title: 'allowances.title' },
  economic: { path: '/economic-unemployment', title: 'econDays.title' },
};

/**
 * The collective agreements behind Flie's figures and dates (BC30, ADR 0074): what each one is,
 * from when it binds and when it ends. The list ships with the release, so the page makes no
 * request and stores nothing. It judges no contract, computes no pay and blocks nothing.
 */
@Component({
  selector: 'flie-agreement-sources',
  imports: [RouterLink],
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
              <li class="row" [attr.data-agreement]="one.number">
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

  /** What a reader needs beside the title: whom it binds from when, and when it ends. */
  protected lines(agreement: Agreement): string[] {
    const { changes, decree, end, notice, start, successor } = agreement;
    const lines: string[] = [];
    if (changes !== null) lines.push(this.i18n.t('agreements.changes', { number: changes }));
    lines.push(
      end === null
        ? this.i18n.t('agreements.runsOpen', { from: this.day(start) })
        : this.i18n.t('agreements.runs', { from: this.day(start), until: this.day(end) }),
    );
    if (end !== null) {
      if (successor !== null) {
        lines.push(this.i18n.t('agreements.followed', { number: successor }));
      } else if (['ending', 'ended'].includes(this.state(agreement))) {
        lines.push(this.i18n.t('agreements.successorUnknown'));
      }
    }
    const generally = bindsGenerallyFrom(agreement);
    if (generally !== null && decree !== null) {
      lines.push(
        this.i18n.t('agreements.binds.decree', {
          from: this.day(generally),
          signed: this.day(decree.signed),
          published: this.day(decree.published),
        }),
      );
      return lines;
    }
    lines.push(this.i18n.t('agreements.binds.noDecree'));
    const byNotice = bindsByNoticeFrom(agreement);
    lines.push(
      byNotice === null || notice === null
        ? this.i18n.t('agreements.binds.noNotice')
        : this.i18n.t('agreements.binds.notice', {
            from: this.day(byNotice),
            published: this.day(notice.published),
          }),
    );
    return lines;
  }

  /** A calendar day, the same in every time zone. */
  protected day(value: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${value}T00:00:00Z`));
  }
}
