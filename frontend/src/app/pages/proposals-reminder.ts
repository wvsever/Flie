import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

/**
 * The Overview's line about papers the company's agents proposed (ADR 0071), for administrators.
 * Shown only while some wait; a failure leaves it out.
 */
@Component({
  selector: 'flie-proposals-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (waiting() > 0) {
      <p class="notice" role="status">
        {{ i18n.t('review.waiting', { count: waiting() }) }}
        <a routerLink="/to-review">{{ i18n.t('review.open') }}</a>
      </p>
    }
  `,
})
export class ProposalsReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly waiting = signal(0);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.waiting.set((await this.api.get<{ waiting: number }>('/agent-proposals/count')).waiting);
    } catch {
      this.waiting.set(0);
    }
  }
}
