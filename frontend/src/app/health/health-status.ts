import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { HealthService } from '../api/health.service';
import { I18n } from '../i18n/i18n.service';

type ViewState = 'checking' | 'available' | 'unavailable';

@Component({
  selector: 'flie-health-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host .health-card {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem 1rem;
      padding-block: 0.625rem;
    }

    .health-card h2 {
      margin: 0;
      font-size: 1rem;
    }

    .health-card .status {
      flex: 1 1 auto;
      margin: 0;
    }

    .health-card .btn {
      min-height: 44px;
      padding-inline: 1rem;
    }
  `,
  template: `
    <section class="card health-card" aria-labelledby="health-heading">
      <h2 id="health-heading">{{ i18n.t('health.title') }}</h2>
      <p class="status" [attr.data-state]="state()" role="status" aria-live="polite">
        @switch (state()) {
          @case ('checking') {
            <span aria-hidden="true">…</span> {{ i18n.t('health.checking') }}
          }
          @case ('available') {
            <span aria-hidden="true">✓</span> {{ i18n.t('health.available') }}
          }
          @case ('unavailable') {
            <span aria-hidden="true">!</span> {{ i18n.t('health.unavailable') }}
          }
        }
      </p>
      <button
        type="button"
        class="btn btn-secondary"
        (click)="refresh()"
        [disabled]="state() === 'checking'"
      >
        {{ i18n.t('health.recheck') }}
      </button>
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
