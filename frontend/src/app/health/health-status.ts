import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { HealthService } from '../api/health.service';

type ViewState = 'checking' | 'available' | 'unavailable';

@Component({
  selector: 'flie-health-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="health-heading">
      <h2 id="health-heading">Connection</h2>
      <p class="status" [attr.data-state]="state()" role="status" aria-live="polite">
        @switch (state()) {
          @case ('checking') {
            <span aria-hidden="true">…</span> Checking the Flie service
          }
          @case ('available') {
            <span aria-hidden="true">✓</span> Flie service available
          }
          @case ('unavailable') {
            <span aria-hidden="true">!</span> Flie service unavailable. Check your connection and
            try again.
          }
        }
      </p>
      <button type="button" (click)="refresh()" [disabled]="state() === 'checking'">
        Check again
      </button>
    </section>
  `,
  styles: `
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1rem 1.25rem;
    }
    h2 {
      font-size: 1.125rem;
      margin: 0 0 0.5rem;
    }
    .status {
      margin: 0 0 1rem;
      font-weight: 600;
    }
    .status[data-state='available'] {
      color: var(--ok);
    }
    .status[data-state='unavailable'] {
      color: var(--warn);
    }
    button {
      min-height: 48px;
      min-width: 48px;
      padding: 0 1.25rem;
      font: inherit;
      font-weight: 600;
      border-radius: 8px;
      border: 2px solid var(--accent);
      background: var(--accent);
      color: var(--on-accent);
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.6;
      cursor: progress;
    }
    button:focus-visible {
      outline: 3px solid var(--focus);
      outline-offset: 2px;
    }
  `,
})
export class HealthStatus implements OnInit {
  private readonly health = inject(HealthService);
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
