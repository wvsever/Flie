import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { SickPayClaim } from './sick-pay-list-rules';

/**
 * The Overview's line about certificates still to send (ADR 0141), for administrators: how many
 * and the first safe day, never a person. A failure leaves it out. The rules for the dates load
 * only when there is something to send, since the Overview is in the first download.
 */
@Component({
  selector: 'flie-sick-pay-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (due(); as due) {
      <p class="notice" role="status" data-sick-pay-reminder>
        {{
          i18n.t('sickList.reminder', { count: due.count, date: i18n.formatLocalDate(due.first) })
        }}
        <a routerLink="/plan/sick-pay-list">{{ i18n.t('sickList.open') }}</a>
      </p>
    }
  `,
})
export class SickPayReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly due = signal<{ readonly count: number; readonly first: string } | null>(null);

  ngOnInit(): void {
    this.read().catch(() => undefined);
  }

  private async read(): Promise<void> {
    const { certificates } = await this.api.get<{
      certificates: Pick<SickPayClaim, 'firstDay' | 'kind'>[];
    }>('/sick-pay-claims/due');
    if (certificates.length === 0) return;
    const first = (await import('./sick-pay-list-rules')).firstSafeDay(certificates);
    if (first !== null) this.due.set({ count: certificates.length, first });
  }
}
