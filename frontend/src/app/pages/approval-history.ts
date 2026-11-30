import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';

interface Approval {
  readonly id: string;
  readonly sequence: number;
  readonly totalMs: number;
  readonly approvedAt: string;
  readonly approvedByName: string | null;
  readonly reopenedAt: string | null;
  readonly reopenedByName: string | null;
  readonly reopenReason: string | null;
}

/** Every approval of a worker's week as it was approved, with reopenings; each can be downloaded. */
@Component({
  selector: 'flie-approval-history',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="corrections" [attr.aria-label]="i18n.t('history.title')">
      <h3>{{ i18n.t('history.title') }}</h3>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <ol class="rows">
        @for (approval of approvals(); track approval.id) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">
                {{
                  i18n.t('history.approval', {
                    n: approval.sequence,
                    total: hours(approval.totalMs),
                  })
                }}
              </span>
              <span class="row-meta">
                {{
                  i18n.t('history.approvedBy', {
                    name: approval.approvedByName ?? '—',
                    time: when(approval.approvedAt),
                  })
                }}
              </span>
              @if (approval.reopenedAt; as reopenedAt) {
                <span class="row-meta">
                  {{
                    i18n.t('history.reopenedBy', {
                      name: approval.reopenedByName ?? '—',
                      time: when(reopenedAt),
                      reason: approval.reopenReason ?? '',
                    })
                  }}
                </span>
              }
            </div>
            @if (canDownload()) {
              <div class="row-actions">
                <a
                  class="btn btn-secondary"
                  [href]="downloadUrl(approval.id)"
                  download
                  [attr.aria-label]="i18n.t('history.downloadLabel', { n: approval.sequence })"
                >
                  {{ i18n.t('history.download') }}
                </a>
              </div>
            }
          </li>
        } @empty {
          <li class="muted small">{{ i18n.t('history.none') }}</li>
        }
      </ol>
    </section>
  `,
})
export class ApprovalHistory {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly workerId = input.required<string>();
  readonly week = input.required<string>();
  readonly canDownload = input(false);
  /** Changes when the week is approved or reopened, so the history reloads. */
  readonly stamp = input('');
  protected readonly approvals = signal<Approval[]>([]);
  protected readonly error = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.workerId();
      this.week();
      this.stamp();
      void this.load();
    });
  }

  async load(): Promise<void> {
    try {
      const { approvals } = await this.api.get<{ approvals: Approval[] }>(
        `/timesheets/approvals?workerId=${this.workerId()}&week=${this.week()}`,
      );
      this.approvals.set(approvals);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected downloadUrl(id: string): string {
    return `/api/v1/timesheets/export?week=${this.week()}&approval=${id}`;
  }

  protected hours(ms: number): string {
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  protected when(iso: string): string {
    return `${this.i18n.formatDate(iso, this.company.timeZone(), 'short')} ${new Intl.DateTimeFormat(
      this.i18n.locale(),
      {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: this.company.timeZone(),
      },
    ).format(new Date(iso))}`;
  }
}
