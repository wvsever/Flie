import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { HoursStatementAnswer } from '../shared/hours-statement';

/**
 * On Today: the way to the worker's own statement of hours, while the company makes them (BC125,
 * ADR 0244). Hidden while it does not, and offline.
 */
@Component({
  selector: 'flie-my-hours-statement',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enabled()) {
      <section class="card" aria-labelledby="my-hours-heading">
        <h2 id="my-hours-heading">{{ i18n.t('hoursStatement.ownTitle') }}</h2>
        <p>
          <a routerLink="/my-hours">{{ i18n.t('hoursStatement.ownOpen') }}</a>
        </p>
      </section>
    }
  `,
})
export class MyHoursStatement {
  protected readonly i18n = inject(I18n);
  protected readonly enabled = signal(false);

  constructor() {
    void inject(Api)
      .get<HoursStatementAnswer>('/me/hours-statement')
      .then((answer) => {
        this.enabled.set(answer.enabled);
      })
      .catch(() => undefined);
  }
}
