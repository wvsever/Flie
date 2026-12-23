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
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { renewBy, renewSoon, type CompanyRecognition } from './recognition-rules';

/**
 * The Overview's lines about the company's own recognitions (BC31, ADR 0083), for administrators:
 * a provisional one whose extension must be asked soon, or one that ended. Shown only when there is
 * something to say; a failure leaves them out.
 */
@Component({
  selector: 'flie-recognition-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-recognition-reminder>
        <p>{{ i18n.t('recognitions.title') }}</p>
        <ul>
          @for (line of lines(); track line) {
            <li>{{ line }}</li>
          }
        </ul>
        <a routerLink="/settings/recognitions">{{ i18n.t('recognitions.open') }}</a>
      </div>
    }
  `,
})
export class RecognitionReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly own = signal<readonly CompanyRecognition[]>([]);
  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    return this.own().flatMap((one) => {
      if (one.validUntil === null) return [];
      const said =
        one.validUntil < today
          ? this.i18n.t('recognitions.ended', { date: this.i18n.formatLocalDate(one.validUntil) })
          : renewSoon(one, today)
            ? this.i18n.t('recognitions.renewBy', {
                date: this.i18n.formatLocalDate(renewBy(one.validUntil)),
              })
            : null;
      const name = this.i18n.t('recognitions.one', {
        category: one.category,
        class: one.recognitionClass,
      });
      return said === null ? [] : [`${name}: ${said}`];
    });
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ recognitions: CompanyRecognition[] }>(
        '/company-recognitions',
      );
      this.own.set(answer.recognitions);
    } catch {
      this.own.set([]);
    }
  }
}
