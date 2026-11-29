import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HealthStatus } from './health/health-status';

@Component({
  selector: 'flie-root',
  imports: [HealthStatus],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="bar">
      <img src="icons/flie-icon-192.png" alt="" width="40" height="40" />
      <span class="brand">Flie</span>
    </header>
    <main id="main">
      <h1>Your crew. Your work. Your day.</h1>
      <p class="notice">
        Development build with synthetic data only. Timekeeping and planning are not available yet.
      </p>
      <flie-health-status />
    </main>
  `,
  styles: `
    :host {
      display: block;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .brand {
      font-size: 1.25rem;
      font-weight: 700;
    }
    main {
      max-width: 40rem;
      margin: 0 auto;
      padding: 1.5rem 1rem 3rem;
    }
    h1 {
      font-size: 1.5rem;
      margin: 0 0 0.75rem;
    }
    .notice {
      margin: 0 0 1.5rem;
      color: var(--muted);
    }
  `,
})
export class App {}
