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
import { Session } from '../session/session.service';
import { localToday, shiftDays } from '../shared/today';
import { loadReadyCheck } from './ready-check-load';
import { readyCounts } from './ready-check-rules';

type DayCount = Readonly<Record<'gaps' | 'unknowns', number>>;

/**
 * The Overview's count of what is not ready to start (BC11, ADR 0032 amendment), for
 * administrators and supervisors: gaps and open questions today and tomorrow, each linking to the
 * check opened on that day; on the Plan page for administrators, on Obligations for supervisors.
 * The same reads as the check, scoped by the server. Shown only when there is something to say;
 * a failure leaves it out, since the rest of the Overview does not depend on it.
 */
@Component({
  selector: 'flie-ready-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown(); as days) {
      <div class="notice" role="status">
        <p>{{ i18n.t('ready.overview') }}</p>
        <ul>
          <li>
            <a [routerLink]="page()" fragment="ready-today">{{
              i18n.t('ready.overviewToday', days.today)
            }}</a>
          </li>
          <li>
            <a [routerLink]="page()" fragment="ready">{{
              i18n.t('ready.overviewTomorrow', days.tomorrow)
            }}</a>
          </li>
        </ul>
      </div>
    }
  `,
})
export class ReadyReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly session = inject(Session);
  private readonly days = signal<{ today: DayCount; tomorrow: DayCount } | null>(null);
  protected readonly page = computed(() => (this.session.isAdmin() ? '/plan' : '/obligations'));
  protected readonly shown = computed(() => {
    const days = this.days();
    if (days === null) return null;
    const total = (day: DayCount): number => day.gaps + day.unknowns;
    return total(days.today) + total(days.tomorrow) > 0 ? days : null;
  });

  ngOnInit(): void {
    void this.load();
  }

  async load(): Promise<void> {
    const today = localToday(this.company.timeZone());
    try {
      const [now, next] = await Promise.all([
        loadReadyCheck(this.api, today),
        loadReadyCheck(this.api, shiftDays(today, 1)),
      ]);
      this.days.set({ today: readyCounts(now.check), tomorrow: readyCounts(next.check) });
    } catch {
      this.days.set(null);
    }
  }
}
