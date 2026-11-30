import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { EventType, SiteLabel } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';

interface Entry {
  readonly id: string;
  readonly type: EventType;
  readonly occurredAt: string;
  readonly worksiteId: string | null;
  readonly origin: 'recorded' | 'added';
}

const TYPES: readonly EventType[] = ['start', 'break', 'resume', 'stop'];

/**
 * A reviewer's corrections for one worker's week: void a mistaken entry or add
 * a missing one, always with a reason. Recorded entries are never edited.
 */
@Component({
  selector: 'flie-week-corrections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="corrections">
      <h3>{{ i18n.t('corrections.entries') }}</h3>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <ul class="rows small">
        @for (entry of entries(); track entry.id) {
          <li class="row">
            <span>
              {{ when(entry.occurredAt) }} · {{ typeLabel(entry.type) }}
              @if (entry.origin === 'added') {
                <span class="badge">{{ i18n.t('corrections.added') }}</span>
              }
            </span>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              (click)="voidEntry(entry)"
            >
              {{ i18n.t('corrections.void') }}
            </button>
          </li>
        } @empty {
          <li class="row muted">{{ i18n.t('timesheets.noTime') }}</li>
        }
      </ul>

      <form class="form" (submit)="add($event)">
        <h3>{{ i18n.t('corrections.addTitle') }}</h3>
        <div class="form-row">
          <div class="field">
            <label class="field-label" [for]="id + '-type'">{{ i18n.t('corrections.type') }}</label>
            <select [id]="id + '-type'" (change)="type.set($any($event.target).value)">
              @for (option of types; track option) {
                <option [value]="option" [selected]="option === type()">
                  {{ typeLabel(option) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="id + '-when'">{{ i18n.t('corrections.when') }}</label>
            <input
              [id]="id + '-when'"
              type="datetime-local"
              step="1"
              required
              [value]="when_()"
              (input)="when_.set($any($event.target).value)"
            />
          </div>
        </div>
        @if (type() === 'start') {
          <div class="field">
            <label class="field-label" [for]="id + '-site'">{{ i18n.t('corrections.site') }}</label>
            <select [id]="id + '-site'" (change)="site.set($any($event.target).value)">
              <option value="" [selected]="site() === ''" disabled>—</option>
              @for (option of sites(); track option.id) {
                <option [value]="option.id" [selected]="option.id === site()">
                  {{ option.label }}
                </option>
              }
            </select>
          </div>
        }
        <div class="field">
          <label class="field-label" [for]="id + '-reason'">{{
            i18n.t('corrections.reason')
          }}</label>
          <input
            [id]="id + '-reason'"
            required
            minlength="3"
            maxlength="500"
            [value]="reason()"
            (input)="reason.set($any($event.target).value)"
          />
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="busy() || !ready()">
          {{ i18n.t('corrections.addButton') }}
        </button>
      </form>
    </div>
  `,
})
export class WeekCorrections implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  readonly workerId = input.required<string>();
  readonly week = input.required<string>();
  /** Emitted after a correction, so the week's totals are reloaded. */
  readonly changed = output();

  protected readonly id = `corrections-${crypto.randomUUID().slice(0, 8)}`;
  protected readonly types = TYPES;
  protected readonly entries = signal<Entry[]>([]);
  protected readonly sites = signal<SiteLabel[]>([]);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly type = signal<EventType>('stop');
  protected readonly when_ = signal('');
  protected readonly site = signal('');
  protected readonly reason = signal('');

  ngOnInit(): void {
    void this.load();
    void this.api.get<{ sites: SiteLabel[] }>('/site-labels').then(
      (response) => {
        this.sites.set(response.sites);
      },
      () => undefined,
    );
  }

  private async load(): Promise<void> {
    try {
      const response = await this.api.get<{ entries: Entry[] }>(
        `/timesheets/entries?workerId=${this.workerId()}&week=${this.week()}`,
      );
      this.entries.set(response.entries);
    } catch (error: unknown) {
      this.error.set(this.message(error));
    }
  }

  protected ready(): boolean {
    return (
      this.when_() !== '' &&
      this.reason().trim().length >= 3 &&
      (this.type() !== 'start' || this.site() !== '')
    );
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    await this.send({
      kind: 'add',
      type: this.type(),
      // The field is in the browser's time zone; the server stores the instant.
      occurredAt: new Date(this.when_()).toISOString(),
      ...(this.type() === 'start' ? { worksiteId: this.site() } : {}),
      reason: this.reason().trim(),
    });
  }

  protected async voidEntry(entry: Entry): Promise<void> {
    const reason = window.prompt(
      this.i18n.t('corrections.voidReason', {
        entry: `${this.when(entry.occurredAt)} · ${this.typeLabel(entry.type)}`,
      }),
    );
    if (reason === null || reason.trim().length < 3) return;
    await this.send({ kind: 'void', targetEventId: entry.id, reason: reason.trim() });
  }

  private async send(body: Record<string, unknown>): Promise<void> {
    // The add button is disabled once the reason is cleared: continue at the first field.
    const restore = holdFocus(() => document.getElementById(`${this.id}-type`));
    this.busy.set(true);
    this.error.set(null);
    try {
      await this.api.send('POST', '/timesheets/corrections', {
        id: crypto.randomUUID(),
        workerId: this.workerId(),
        ...body,
      });
      this.reason.set('');
      this.changed.emit();
      await this.load();
    } catch (error: unknown) {
      this.error.set(this.message(error));
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  private message(error: unknown): string {
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }

  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected typeLabel(type: EventType): string {
    return this.i18n.t(`corrections.kind.${type}`);
  }
}
