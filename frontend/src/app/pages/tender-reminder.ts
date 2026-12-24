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
import { tenderReminders, type ListedTender } from './tender-rules';

/**
 * The Overview's lines about public tenders (BC58, ADR 0126), for administrators: what is due in
 * the coming two weeks, or was missed in the last one. Shown only when there is something to say;
 * a failure leaves them out.
 */
@Component({
  selector: 'flie-tender-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-tender-reminder>
        <p>{{ i18n.t('tender.reminder.title') }}</p>
        <ul>
          @for (line of lines(); track line.key) {
            <li>
              <a [routerLink]="['/quotations', line.quotationId]">{{ line.name }}</a>:
              {{ line.text }}
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class TenderReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly tenders = signal<readonly ListedTender[]>([]);
  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    return this.tenders().flatMap((tender) =>
      tenderReminders(tender, today).map(({ id, date }) => ({
        key: `${tender.quotationId} ${id}`,
        quotationId: tender.quotationId,
        name: [tender.authority, tender.reference].filter((part) => part !== null).join(' · '),
        text: this.i18n.t(`tender.reminder.${id}`, { date: this.i18n.formatLocalDate(date) }),
      })),
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.tenders.set((await this.api.get<{ tenders: ListedTender[] }>('/tenders')).tenders);
    } catch {
      this.tenders.set([]);
    }
  }
}
