import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { HealthService } from '../api/health.service';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { PILL_STYLES } from '../shared/card-styles';

type ViewState = 'checking' | 'available' | 'unavailable' | 'offline';

/**
 * Whether this device reaches the Flie service: a compact status line with a button to check
 * again, shown only while the phone is offline or the service cannot be reached. It follows the
 * browser's offline and online events, so it never says "available" without a connection. The
 * words carry the state; the colour only repeats it.
 */
@Component({
  selector: 'flie-health-status',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    PILL_STYLES,
    `
      .health {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.5rem;
      }

      .health h2 {
        margin: 0;
        color: var(--muted);
        font-size: 0.875rem;
        font-weight: 600;
      }

      .health .status {
        margin: 0;
        padding-block: 0.25rem;
        font-size: 0.875rem;
      }

      .recheck {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        color: var(--muted);
        background: none;
        border: 1px solid transparent;
        border-radius: 50%;
        cursor: pointer;
      }

      .recheck:hover:not(:disabled) {
        color: var(--text);
        border-color: var(--border);
      }

      .recheck:disabled {
        opacity: 0.5;
        cursor: progress;
      }
    `,
  ],
  template: `
    @if (shown()) {
      <section class="health" aria-labelledby="health-heading">
        <h2 id="health-heading">{{ i18n.t('health.title') }}</h2>
        <p
          class="pill status"
          [attr.data-state]="state()"
          [attr.data-tone]="tone()"
          role="status"
          aria-live="polite"
        >
          @switch (state()) {
            @case ('checking') {
              {{ i18n.t('health.checking') }}
            }
            @case ('available') {
              {{ i18n.t('health.available') }}
            }
            @case ('unavailable') {
              {{ i18n.t('health.unavailable') }}
            }
            @case ('offline') {
              {{ i18n.t('health.offline') }}
            }
          }
        </p>
        <button
          type="button"
          class="recheck"
          [attr.aria-label]="i18n.t('health.recheck')"
          [title]="i18n.t('health.recheck')"
          (click)="refresh()"
          [disabled]="state() === 'checking'"
        >
          <flie-icon name="refresh" [size]="18" />
        </button>
      </section>
    }
  `,
})
export class HealthStatus implements OnInit, OnDestroy {
  private readonly health = inject(HealthService);
  protected readonly i18n = inject(I18n);
  protected readonly state = signal<ViewState>(navigator.onLine ? 'checking' : 'offline');
  /**
   * Shown once the phone is offline or the service could not be reached, and while checking
   * again after that; hidden again once the service answers.
   */
  protected readonly shown = signal(!navigator.onLine);
  protected readonly tone = computed(() => {
    const state = this.state();
    return state === 'available' ? 'ok' : state === 'checking' ? null : 'warn';
  });
  /** Numbers each check, so an answer that arrives after going offline is ignored. */
  private checks = 0;
  private readonly onOnline = (): void => {
    void this.refresh();
  };
  private readonly onOffline = (): void => {
    this.checks += 1;
    this.state.set('offline');
    this.shown.set(true);
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
    if (navigator.onLine) void this.refresh();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  async refresh(): Promise<void> {
    const check = ++this.checks;
    this.state.set('checking');
    const result = await this.health.check();
    if (check !== this.checks) return;
    const state = result.state === 'unavailable' && !navigator.onLine ? 'offline' : result.state;
    this.state.set(state);
    this.shown.set(state !== 'available');
  }
}
