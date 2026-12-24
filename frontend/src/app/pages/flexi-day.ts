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
import { flexiNotes, type FlexiDayWorker } from './flexi-job-rules';

/**
 * In the ready-to-start check (BC89, ADR 0154), for administrators: what is not recorded for the
 * flexi-job workers planned that day, and who has no start yet. Nothing shows while the choice is
 * off or there is nothing to say; a list that can't be read says so. Advice only.
 */
@Component({
  selector: 'flie-flexi-day',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (failed()) {
      <p class="notice notice-error small" role="alert" data-flexi-failed>
        {{ i18n.t('flexiJobs.dayFailed') }}
      </p>
    }
    @if (lines().length > 0) {
      <div data-flexi-day>
        <h3>{{ i18n.t('flexiJobs.title') }}</h3>
        <ul class="small">
          @for (line of lines(); track line.key) {
            <li [attr.data-note]="line.code">
              <strong>{{ line.name }}</strong>: {{ line.text }}
            </li>
          }
        </ul>
        <p class="small">
          <a routerLink="/plan/flexi-jobs">{{ i18n.t('flexiJobs.open') }}</a>
        </p>
      </div>
    }
  `,
})
export class FlexiDay {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** The day the check is about. */
  readonly date = input.required<string>();
  private readonly read = signal<{ date: string; workers: readonly FlexiDayWorker[] } | null>(null);
  protected readonly failed = signal(false);

  protected readonly lines = computed(() => {
    const read = this.read();
    if (read === null || read.date !== this.date()) return [];
    const now = new Date();
    const timeZone = this.company.timeZone();
    const time =
      read.date === localToday(timeZone, now)
        ? new Intl.DateTimeFormat('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone,
          }).format(now)
        : null;
    return read.workers.flatMap((worker) =>
      flexiNotes(worker, read.date, time).map((code) => ({
        key: `${worker.workerId} ${code}`,
        code,
        name: worker.workerName,
        text: this.i18n.t(`flexiJobs.note.${code}`),
      })),
    );
  });

  constructor() {
    effect(() => {
      const date = this.date();
      this.api
        .get<{ date: string; workers: FlexiDayWorker[] }>(`/flexi-jobs/day?date=${date}`)
        .then(({ workers }) => {
          if (this.date() !== date) return;
          this.failed.set(false);
          this.read.set({ date, workers });
        })
        .catch(() => {
          if (this.date() === date) this.failed.set(true);
        });
    });
  }
}
