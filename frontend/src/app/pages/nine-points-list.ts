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
import type { Employer, Worker } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { refusalKey } from '../shared/page-run';
import { localToday } from '../shared/today';
import { outsiders, type Outsider, type StoredAnswers } from './nine-points-rules';

interface Saved {
  readonly enabled: boolean;
  readonly records: readonly StoredAnswers[];
}

/**
 * Who works with the crew from another company, until when the commission can be asked after their
 * start, and since when the nine points were answered (BC85, ADR 0212). Administrators only. It
 * shows no answer and no count, and names nobody self-employed: the office knows that.
 */
@Component({
  selector: 'flie-nine-points-list',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/workers">← {{ i18n.t('workers.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('ninePoints.list') }}</h1>
        <p class="muted">{{ i18n.t('ninePoints.list.hint') }}</p>
      </header>
      @if (failed(); as failed) {
        <p class="notice notice-error" role="alert">{{ i18n.t(failed) }}</p>
      }
      @if (people(); as people) {
        @if (savedFailed(); as failed) {
          <p class="notice notice-error" role="alert">
            {{ i18n.t('ninePoints.list.unread') }} {{ i18n.t(failed) }}
          </p>
        } @else if (saved()?.enabled === false) {
          <p class="notice small" role="note">{{ i18n.t('ninePoints.list.off') }}</p>
        }
        <ul class="rows">
          @for (one of people; track one.engagementId) {
            <li class="row" data-outsider>
              <div class="row-main">
                <a class="row-title" [routerLink]="['/workers/nine-points', one.engagementId]">{{
                  one.name
                }}</a>
                <span class="row-meta">{{ one.employer }}</span>
                @if (answers(one); as text) {
                  <span class="small">{{ text }}</span>
                }
                <span class="small">{{ commission(one) }}</span>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('ninePoints.list.none') }}</li>
          }
        </ul>
      }
    </div>
  `,
})
export class NinePointsList implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly today = localToday('Europe/Brussels');

  private readonly read = signal<{ workers: Worker[]; employers: Employer[] } | null>(null);
  /** Null while it is not read, or could not be. */
  protected readonly saved = signal<Saved | null>(null);
  protected readonly savedFailed = signal<ReturnType<typeof refusalKey> | null>(null);
  protected readonly failed = signal<ReturnType<typeof refusalKey> | null>(null);
  protected readonly people = computed(() => {
    const read = this.read();
    return read === null
      ? null
      : outsiders(read.workers, read.employers, this.saved()?.records ?? [], this.today);
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [{ workers }, { employers }] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
        // Without the saved answers the list still says whom to look at.
        this.api.get<Saved>('/nine-points').then(
          (saved) => {
            this.saved.set(saved);
          },
          (error: unknown) => {
            this.savedFailed.set(refusalKey(error));
          },
        ),
      ]);
      this.read.set({ workers, employers });
    } catch (error: unknown) {
      this.failed.set(refusalKey(error));
    }
  }

  /** Nothing when Flie cannot know: the company keeps no answers, or they could not be read. */
  protected answers({ answeredOn }: Outsider): string {
    if (this.saved()?.enabled !== true) return '';
    return answeredOn === null
      ? this.i18n.t('ninePoints.list.unanswered')
      : this.i18n.t('ninePoints.list.answered', { date: this.i18n.formatLocalDate(answeredOn) });
  }

  protected commission({ commissionUntil }: Outsider): string {
    const date = this.i18n.formatLocalDate(commissionUntil);
    return this.i18n.t(
      commissionUntil < this.today ? 'ninePoints.commissionPassed' : 'ninePoints.commissionUntil',
      { date },
    );
  }
}
