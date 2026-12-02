import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { HealthService } from '../api/health.service';
import { I18n } from '../i18n/i18n.service';

type ViewState = 'checking' | 'available' | 'unavailable';

@Component({
  selector: 'flie-health-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
    /* A quiet line under the greeting: the state with a dot, and "Check again" beside it. It
       stays a named region so readers can find it, without taking a card's room on a phone. */
    .health {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 0.5rem;
      font-size: 0.875rem;
    }
    .health h2 {
      margin: 0;
      font-size: inherit;
      font-weight: 600;
      color: var(--muted);
    }
    .health .status {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      margin: 0;
      font-weight: 600;
    }
    .dot {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
      background: var(--muted);
    }
    .status[data-state='available'] {
      color: var(--ok);
    }
    .status[data-state='available'] .dot {
      background: var(--ok);
    }
    .status[data-state='unavailable'] {
      color: var(--danger);
    }
    .status[data-state='unavailable'] .dot {
      background: var(--danger);
    }
    .health .link-button {
      font-size: inherit;
    }
  `,
  template: `
    <section class="health" aria-labelledby="health-heading">
      <h2 id="health-heading">{{ i18n.t('health.title') }}</h2>
      <p class="status" [attr.data-state]="state()" role="status" aria-live="polite">
        <span class="dot" aria-hidden="true"></span>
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
        }
      </p>
      @if (state() !== 'checking') {
        <button type="button" class="link-button" (click)="refresh()">
          {{ i18n.t('health.recheck') }}
        </button>
      }
    </section>
  `,
})
export class HealthStatus implements OnInit {
  private readonly health = inject(HealthService);
  protected readonly i18n = inject(I18n);
  protected readonly state = signal<ViewState>('checking');

  ngOnInit(): void {
    void this.refresh();
  }

  async refresh(): Promise<void> {
    this.state.set('checking');
    const result = await this.health.check();
    this.state.set(result.state);
  }
}
