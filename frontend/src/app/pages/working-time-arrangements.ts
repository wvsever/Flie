import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { covers, type Arrangement, type ArrangementKind } from '../shared/working-time';
import { CompanyProfile } from '../company/company.service';

const KINDS: readonly ArrangementKind[] = [
  'normal-week',
  'nine-hour-day',
  'overtime-agreement',
  'saturday-agreement',
  'saturday-in-rules',
  'sunday-in-rules',
  'holiday-in-rules',
];
const WORKER_KINDS: readonly ArrangementKind[] = ['overtime-agreement', 'saturday-agreement'];
const MAX_REFERENCE = 160;

/**
 * The company's working-time arrangements for administrators (BC22, ADR 0044 amendment of
 * 6 December 2026): the normal week, a 9-hour day and each worker's voluntary overtime or
 * Saturday agreement, with their dates and where the document is kept. They change the wording
 * of the working-time notes, never the hours counted; nothing here is checked or filed.
 */
@Component({
  selector: 'flie-working-time-arrangements',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('arrangements.back') }}</a>
        </p>
        <h1>{{ i18n.t('arrangements.title') }}</h1>
        <p class="muted">{{ i18n.t('arrangements.intro') }}</p>
        <p class="small">
          <a routerLink="/yearly-hours">{{ i18n.t('arrangements.yearlyLink') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          id="arrangements-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" [attr.aria-label]="i18n.t('arrangements.listTitle')">
        <h2>{{ i18n.t('arrangements.listTitle') }}</h2>
        <ul class="rows">
          @for (arrangement of arrangements(); track arrangement.id) {
            <li class="row" [attr.data-kind]="arrangement.kind">
              <div class="row-main">
                <span class="row-title">{{ title(arrangement) }}</span>
                <span class="row-meta">{{ period(arrangement) }}</span>
                @if (arrangement.reference !== null) {
                  <span class="row-meta">{{
                    i18n.t('arrangements.referenceShown', { reference: arrangement.reference })
                  }}</span>
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('arrangements.removeOne', {
                      name: title(arrangement),
                      period: period(arrangement),
                    })
                  "
                  (click)="remove(arrangement)"
                >
                  {{ i18n.t('arrangements.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('arrangements.none') }}</li>
          }
        </ul>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('arrangements.addTitle')">
        <h2>{{ i18n.t('arrangements.addTitle') }}</h2>
        <form class="form" (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="arrangement-kind">{{
              i18n.t('arrangements.kind')
            }}</label>
            <select
              id="arrangement-kind"
              aria-describedby="arrangement-kind-hint"
              (change)="kind.set($any($event.target).value)"
            >
              @for (option of kinds; track option) {
                <option [value]="option" [selected]="option === kind()">
                  {{ kindLabel(option) }}
                </option>
              }
            </select>
            <span id="arrangement-kind-hint" class="muted small">{{ kindHint() }}</span>
          </div>
          @if (forWorker()) {
            <div class="field">
              <label class="field-label" for="arrangement-worker">{{
                i18n.t('arrangements.worker')
              }}</label>
              <select
                id="arrangement-worker"
                required
                (change)="workerId.set($any($event.target).value)"
              >
                <option value="" [selected]="workerId() === ''">
                  {{ i18n.t('arrangements.workerChoose') }}
                </option>
                @for (worker of workers(); track worker.id) {
                  <option [value]="worker.id" [selected]="worker.id === workerId()">
                    {{ worker.displayName }}
                  </option>
                }
              </select>
            </div>
          }
          @if (kind() === 'normal-week') {
            <div class="field">
              <label class="field-label" for="arrangement-hours">{{
                i18n.t('arrangements.hours')
              }}</label>
              <input
                id="arrangement-hours"
                type="number"
                inputmode="decimal"
                min="1"
                max="39.75"
                step="0.25"
                required
                [value]="hours()"
                (input)="hours.set($any($event.target).value)"
              />
            </div>
          }
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="arrangement-from">{{
                i18n.t('arrangements.from')
              }}</label>
              <input
                id="arrangement-from"
                type="date"
                required
                [value]="startsOn()"
                (input)="startsOn.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="arrangement-until">{{
                i18n.t('arrangements.until')
              }}</label>
              <input
                id="arrangement-until"
                type="date"
                aria-describedby="arrangement-until-hint"
                [value]="endsOn()"
                (input)="endsOn.set($any($event.target).value)"
              />
              <span id="arrangement-until-hint" class="muted small">{{
                i18n.t('arrangements.untilHint')
              }}</span>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="arrangement-reference">{{
              i18n.t('arrangements.reference')
            }}</label>
            <input
              id="arrangement-reference"
              [attr.maxlength]="MAX_REFERENCE"
              aria-describedby="arrangement-reference-hint"
              [value]="reference()"
              (input)="reference.set($any($event.target).value)"
            />
            <span id="arrangement-reference-hint" class="muted small">{{
              i18n.t('arrangements.referenceHint')
            }}</span>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('arrangements.add') }}
          </button>
        </form>
      </section>
      <p class="muted small">{{ i18n.t('arrangements.source') }}</p>
    </div>
  `,
})
export class WorkingTimeArrangements implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly kinds = KINDS;
  protected readonly MAX_REFERENCE = MAX_REFERENCE;
  protected readonly arrangements = signal<Arrangement[]>([]);
  protected readonly workers = signal<Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly kind = signal<ArrangementKind>('normal-week');
  protected readonly workerId = signal('');
  protected readonly hours = signal('38');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly reference = signal('');
  protected readonly forWorker = computed(() => WORKER_KINDS.includes(this.kind()));
  protected readonly kindHint = computed(() =>
    this.i18n.t(`arrangements.hint.${this.kind()}` as MessageKey),
  );

  ngOnInit(): void {
    this.startsOn.set(localToday(this.company.timeZone()));
    void this.load();
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set(
          workers
            .filter((w) => w.active && !w.erased)
            .sort((a, b) => a.displayName.localeCompare(b.displayName)),
        );
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected kindLabel(kind: ArrangementKind): string {
    return this.i18n.t(`arrangements.kind.${kind}` as MessageKey);
  }

  protected title(arrangement: Arrangement): string {
    const label = this.kindLabel(arrangement.kind);
    if (arrangement.weeklyMinutes !== null)
      return `${label} · ${this.i18n.t('arrangements.weekHours', {
        hours: this.duration(arrangement.weeklyMinutes),
      })}`;
    if (arrangement.workerId === null) return label;
    const name =
      this.workers().find((w) => w.id === arrangement.workerId)?.displayName ??
      this.i18n.t('arrangements.unknownWorker');
    return `${label} · ${name}`;
  }

  protected period(arrangement: Arrangement): string {
    const from = this.i18n.formatLocalDate(arrangement.startsOn);
    const running = covers(arrangement, localToday(this.company.timeZone()));
    if (arrangement.endsOn === null) return this.i18n.t('arrangements.since', { from });
    return this.i18n.t(running ? 'arrangements.periodRunning' : 'arrangements.period', {
      from,
      until: this.i18n.formatLocalDate(arrangement.endsOn),
    });
  }

  private duration(minutes: number): string {
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  protected async add(): Promise<void> {
    const kind = this.kind();
    const hours = Number(this.hours().replace(',', '.'));
    const body = {
      id: crypto.randomUUID(),
      kind,
      workerId: this.forWorker() ? this.workerId() || null : null,
      startsOn: this.startsOn(),
      endsOn: this.endsOn() || null,
      weeklyMinutes: kind === 'normal-week' ? Math.round(hours * 60) : null,
      reference: this.reference().trim() || null,
    };
    await this.run(async () => {
      await this.api.send('POST', '/working-time/arrangements', body);
      this.endsOn.set('');
      this.reference.set('');
      return this.i18n.t('arrangements.added', { name: this.kindLabel(kind) });
    });
  }

  protected async remove(arrangement: Arrangement): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/working-time/arrangements/${arrangement.id}`);
      return this.i18n.t('arrangements.removed', { name: this.title(arrangement) });
    });
  }

  private async load(): Promise<void> {
    try {
      const { arrangements } = await this.api.get<{ arrangements: Arrangement[] }>(
        '/working-time/arrangements',
      );
      this.arrangements.set(arrangements);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('arrangements-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    this.notice.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }
}
