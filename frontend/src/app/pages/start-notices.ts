import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { permitName } from './site-permits';
import {
  conditionQuestions,
  startNotices,
  type ComingStart,
  type StartNotice,
} from './start-notices-rules';

/**
 * The notices before a site starts (BC11, ADR 0032 amendment of 24 December 2026), in the
 * ready-to-start check for administrators: each with its last day, counted back from the first
 * planned day, or the day it was done. "Done today" records today's date on the permit, the same
 * date the site page holds. Flie sends no notice, decides no applicability and blocks nothing.
 */
@Component({
  selector: 'flie-start-notices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    h3 {
      font-size: inherit;
      margin: 0.75rem 0 0;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    @if (notices().length > 0 || questions().length > 0) {
      <section aria-labelledby="start-notices-heading" data-start-notices>
        <h3 id="start-notices-heading">{{ i18n.t('startNotices.title') }}</h3>
        <p class="small muted">{{ i18n.t('startNotices.hint') }}</p>
        @if (error(); as error) {
          <p class="notice notice-error small" role="alert">{{ error }}</p>
        }
        <ul>
          @for (notice of notices(); track notice.permit.id + notice.rule) {
            <li class="small" [attr.data-notice]="notice.rule">
              <span class="badge" [attr.data-status]="status(notice)">{{
                when(notice)
              }}</span>&ngsp;<strong>{{ notice.worksiteLabel }}</strong
              >: {{ text(notice) }}
              @if (notice.state !== 'done') {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="doneLabel(notice)"
                  (click)="done(notice)"
                >
                  {{ i18n.t('startNotices.done') }}
                </button>
              }
              <a [routerLink]="['/sites', notice.worksiteId]">{{ i18n.t('ready.openSite') }}</a>
            </li>
          }
          @for (question of questions(); track question.worksiteId + question.ask) {
            <li class="small" [attr.data-question]="question.ask">
              <strong>{{ question.worksiteLabel }}</strong>:
              {{
                i18n.t(
                  question.ask === 'photos' ? 'startNotices.noPhotos' : 'startNotices.accessToSend',
                  { start: i18n.formatLocalDate(question.firstOn) }
                )
              }}
              <a [routerLink]="['/sites', question.worksiteId, 'condition']">{{
                i18n.t('siteCondition.open')
              }}</a>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class StartNotices {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly starts = input.required<readonly ComingStart[]>();
  /** A date was recorded, so the check reads its answer again. */
  readonly changed = output();

  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notices = computed(() =>
    startNotices(this.starts(), localToday(this.company.timeZone())),
  );

  protected readonly questions = computed(() => conditionQuestions(this.starts()));

  protected status(notice: StartNotice): string {
    return { late: 'expired', due: 'pending', done: 'accepted' }[notice.state];
  }

  protected when(notice: StartNotice): string {
    const keys: Record<StartNotice['state'], MessageKey> = {
      late: 'startNotices.late',
      due: 'startNotices.due',
      done: 'startNotices.doneOn',
    };
    return this.i18n.t(keys[notice.state], {
      date: this.i18n.formatLocalDate(notice.doneOn ?? notice.dueBy),
    });
  }

  protected text(notice: StartNotice): string {
    return this.i18n.t(`startNotices.rule.${notice.rule}`, {
      permit: permitName(this.i18n, notice.permit),
      start: this.i18n.formatLocalDate(notice.firstOn),
    });
  }

  protected doneLabel(notice: StartNotice): string {
    return `${this.i18n.t('startNotices.done')}: ${notice.worksiteLabel}, ${this.text(notice)}`;
  }

  protected async done(notice: StartNotice): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await this.api.send('PATCH', `/site-permits/${notice.permit.id}`, {
        [notice.field]: localToday(this.company.timeZone()),
        version: notice.permit.version,
      });
      this.changed.emit();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
      // Someone else changed the permit: read it again, so the next tap uses its version.
      if (error instanceof ApiError && error.status === 409) this.changed.emit();
    } finally {
      this.busy.set(false);
    }
  }
}
