import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { readingAsked } from './site-log-rules';

interface RunningJob {
  readonly id: string;
  readonly label: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly acknowledgedOn: string | null;
  readonly startedOn: string;
  readonly stoppedOn: string | null;
  readonly lastReadOn: string | null;
}
interface OpenJob extends RunningJob {
  readonly asked: 'today' | 'week';
}

/** Jobs named one by one; the others are counted. */
const JOBS_NAMED = 5;

/**
 * The Overview's line per pumping job whose meter reading of today or this week is not recorded yet
 * (BC88, ADR 0152), for administrators and the site's supervisors. It asks what the site's own page
 * asks. A failure leaves the lines out.
 */
@Component({
  selector: 'flie-pumping-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin-block-end: 0.75rem;
    }
  `,
  template: `
    @if (open().length > 0) {
      <ul class="notice rows" data-pumping>
        @for (job of open().slice(0, named); track job.id) {
          <li>
            <a [routerLink]="['/sites', job.worksiteId, 'pumping']">{{ text(job) }}</a>
          </li>
        }
        @if (open().length > named) {
          <li>{{ i18n.t('pumping.openMore', { count: open().length - named }) }}</li>
        }
      </ul>
    }
  `,
})
export class PumpingReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly named = JOBS_NAMED;
  protected readonly open = signal<readonly OpenJob[]>([]);

  protected text({ asked, siteLabel, label }: OpenJob): string {
    return this.i18n.t(`pumping.open.${asked}`, { site: siteLabel, job: label });
  }

  ngOnInit(): void {
    // The rest of the Overview shows without these lines, whatever goes wrong here.
    void this.load().catch(() => undefined);
  }

  private async load(): Promise<void> {
    const { today, jobs } = await this.api.get<{ today: string; jobs: readonly RunningJob[] }>(
      '/running-pumps',
    );
    this.open.set(
      jobs.flatMap((job) => {
        // The last reading is enough: only today's or this week's decides.
        const readings = job.lastReadOn === null ? [] : [{ readOn: job.lastReadOn }];
        const asked = readingAsked(job, readings, today);
        return asked === null ? [] : [{ ...job, asked }];
      }),
    );
  }
}
