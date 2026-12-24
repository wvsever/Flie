import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { localToday } from '../shared/today';
import { AGREEMENTS } from './agreement-sources-data';
import { agreementState } from './agreement-sources-rules';

/**
 * The collective agreements behind the figures beside it (BC30, ADR 0074 amendment of 24 December
 * 2026), each with a link to its entry for administrators, and a word when it is not simply in
 * force. The numbers come from the page that uses the figures.
 */
@Component({
  selector: 'flie-agreement-links',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="small muted" data-agreement-links>
      {{ i18n.t('agreements.behind') }}
      @for (one of agreements(); track one.number) {
        @if (admin()) {
          <a routerLink="/settings/agreements" [fragment]="'agreement-' + one.number">{{
            one.name
          }}</a>
        } @else {
          {{ one.name }}
        }
        @if (one.state; as state) {
          <strong>({{ i18n.t(state) }})</strong>
        }
        @if (!$last) {
          ·
        }
      }
    </p>
  `,
})
export class AgreementLinks {
  protected readonly i18n = inject(I18n);
  private readonly profile = inject(CompanyProfile);
  private readonly session = inject(Session);
  /** Registration numbers without /CO/124, each on the list Flie ships. */
  readonly numbers = input.required<readonly string[]>();

  protected readonly admin = computed(() => this.session.user()?.role === 'admin');
  protected readonly agreements = computed(() => {
    const today = localToday(this.profile.timeZone());
    return AGREEMENTS.filter((one) => this.numbers().includes(one.number)).map((one) => {
      const state = agreementState(one, today);
      const key: MessageKey = `agreements.state.${state}`;
      return {
        number: one.number,
        name: `${one.title[this.i18n.language()]} (${one.number}/CO/124)`,
        state: state === 'in-force' ? null : key,
      };
    });
  });
}
