import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';

/**
 * On a quotation for a project with a site in Flanders (BC48, ADR 0096): the asbestos question
 * before offering to fix, cover or clean a roof or facade (Materials Decree, arts. 33/1 and 33/2).
 * Advice only, while the company's choice is on; the quotation can always be sent.
 */
@Component({
  selector: 'flie-quotation-asbestos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown()) {
      <section class="card no-print" aria-labelledby="quote-asbestos">
        <h2 id="quote-asbestos">{{ i18n.t('quoteAsbestos.title') }}</h2>
        <p>{{ i18n.t('quoteAsbestos.question') }}</p>
        <ul>
          <li>{{ i18n.t('quoteAsbestos.fix') }}</li>
          <li>{{ i18n.t('quoteAsbestos.clean') }}</li>
        </ul>
        <p class="small muted">{{ i18n.t('quoteAsbestos.source') }}</p>
      </section>
    }
  `,
})
export class QuotationAsbestos {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  protected readonly shown = signal(false);

  constructor() {
    effect(() => {
      void this.load(this.projectId());
    });
  }

  private async load(projectId: string): Promise<void> {
    try {
      const choices = await this.api.get<{ asbestosCheck?: boolean }>('/company-choices');
      if (choices.asbestosCheck !== true) {
        this.shown.set(false);
        return;
      }
      const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
      this.shown.set(
        worksites.some((site) => site.projectId === projectId && site.region === 'flanders'),
      );
    } catch {
      // Without an answer the quotation shows nothing extra.
      this.shown.set(false);
    }
  }
}
