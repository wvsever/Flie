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
import { endingTerms, type RunningTerm } from './public-term-rules';

/**
 * The Overview's lines about the term of public works contracts (BC97, ADR 0222), for
 * administrators: which term ends within 30 days or has ended while no completion is noted. Shown
 * only when there is something to say; a failure leaves them out.
 */
@Component({
  selector: 'flie-public-term-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-term-reminder>
        <p>{{ i18n.t('publicTerm.reminder') }}</p>
        <ul>
          @for (line of lines(); track line.projectId) {
            <li>
              <a [routerLink]="['/projects', line.projectId, 'public-term']">{{
                line.projectLabel
              }}</a>:
              {{ line.text }}
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class PublicTermReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly running = signal<readonly RunningTerm[]>([]);
  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    return endingTerms(this.running(), today).map((term) => ({
      ...term,
      text: this.i18n.t(
        term.endsOn < today ? 'publicTerm.reminder.ended' : 'publicTerm.reminder.ends',
        { day: this.i18n.formatLocalDate(term.endsOn) },
      ),
    }));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.running.set((await this.api.get<{ terms: RunningTerm[] }>('/public-terms')).terms);
    } catch {
      this.running.set([]);
    }
  }
}
