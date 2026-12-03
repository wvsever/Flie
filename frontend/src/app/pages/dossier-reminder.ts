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
import type { DossierDocument } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { reminderCounts } from './dossier-rules';

/**
 * The Overview's line about the dossier (BC4, ADR 0031), for administrators: how many documents
 * end within 30 days or have ended. Shown only when there is something to say; a failure leaves
 * it out, since the rest of the Overview does not depend on it.
 */
@Component({
  selector: 'flie-dossier-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (counts(); as counts) {
      @if (counts.ending > 0 || counts.ended > 0) {
        <p class="notice" role="status">
          {{ i18n.t('overview.dossier', counts) }}
          <a routerLink="/dossier">{{ i18n.t('overview.dossierLink') }}</a>
        </p>
      }
    }
  `,
})
export class DossierReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly documents = signal<readonly DossierDocument[] | null>(null);
  protected readonly counts = computed(() => {
    const documents = this.documents();
    return documents === null
      ? null
      : reminderCounts(documents, localToday(this.company.timeZone()));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ documents: DossierDocument[] }>('/dossier');
      this.documents.set(answer.documents);
    } catch {
      this.documents.set(null);
    }
  }
}
