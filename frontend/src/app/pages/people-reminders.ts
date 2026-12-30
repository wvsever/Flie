import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { PeopleReminder } from './people-reminder-lines';

/**
 * The Overview's lines about certificates still to send (ADR 0141), written requests still to
 * answer (ADR 0156), temporary contracts, long service
 * and a building holiday to look at (ADRs 0239 to 0241), for administrators: how many and the first day, never a person. A list that
 * can't be read is left out. The rules for the dates load only when there is something to say,
 * since the Overview is in the first download.
 */
@Component({
  selector: 'flie-people-reminders',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (line of lines(); track line.link) {
      <p class="notice" role="status" [attr.data-reminder]="line.link">
        {{ line.text }}
        <a [routerLink]="line.link" [queryParams]="line.query">{{ line.open }}</a>
      </p>
    }
  `,
})
export class PeopleReminders implements OnInit {
  private readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly lines = signal<readonly PeopleReminder[]>([]);

  ngOnInit(): void {
    this.read().catch(() => undefined);
  }

  private async read(): Promise<void> {
    const answers = await Promise.all(
      ['/sick-pay-claims/due', '/worker-requests/due', '/contract-dates/due'].map((path) =>
        this.api.get<object>(path).catch(() => ({})),
      ),
    );
    if (!answers.some((answer) => Object.values(answer).some((list: unknown[]) => list.length > 0)))
      return;
    const { peopleReminders } = await import('./people-reminder-lines');
    this.lines.set(
      peopleReminders(
        Object.assign({}, ...answers) as object,
        this.i18n,
        localToday(this.company.timeZone()),
      ),
    );
  }
}
