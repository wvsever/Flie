import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { asksForConfirmation, serviceLines, type ServiceYear } from './long-service-rules';

/**
 * The office year's line about long service (BC126, ADR 0241): how many people reach 15, 25, 30 or
 * 35 years in the year shown, or could with an earlier contract, with the way to the list. Nothing while the company does not use it,
 * nobody reaches anything, or the list cannot be read.
 */
@Component({
  selector: 'flie-office-service',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (count(); as count) {
      <p class="notice" role="note" data-long-service>
        {{ i18n.t('longService.inYear', { count, year: year() }) }}
        <a routerLink="/plan/long-service">{{ i18n.t('longService.open') }}</a>
      </p>
    }
  `,
})
export class OfficeService {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly year = input.required<number>();
  private readonly read = signal<ServiceYear | null>(null);
  protected readonly count = computed(() => {
    const read = this.read();
    return read?.enabled !== true || read.year !== this.year()
      ? 0
      : serviceLines(read, localToday(this.company.timeZone())).filter(asksForConfirmation).length;
  });

  constructor() {
    effect(() => {
      this.api
        .get<ServiceYear>(`/long-service?year=${this.year()}`)
        .then((read) => {
          if (read.year === this.year()) this.read.set(read);
        })
        .catch(() => undefined);
    });
  }
}
