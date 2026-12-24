import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Engagement } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { ReadyWelcome } from './ready-check-rules';
import { ReadyWelcomeEntry } from './ready-welcome';

/**
 * The engagement a welcome is recorded for: the one running today, a known last day included, or
 * else the next to start. None once every engagement has ended.
 */
export function welcomeEngagement(
  engagements: readonly Engagement[],
  today: string,
): Engagement | null {
  return (
    engagements
      .filter((engagement) => engagement.endsOn === null || engagement.endsOn >= today)
      .sort((a, b) => a.startsOn.localeCompare(b.startsOn))[0] ?? null
  );
}

/**
 * A worker's welcome and, for an agency worker, the workstation sheet on the Workers page (BC44,
 * ADR 0065 amendment of 23 December 2026), for a newcomer who is not planned today or tomorrow.
 * The same form and statement as the ready-to-start check, read only when the administrator opens
 * it. Advice only: nothing is held without a record.
 */
@Component({
  selector: 'flie-worker-welcome',
  imports: [ReadyWelcomeEntry],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      flex-basis: 100%;
    }
    .worker-welcome {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    /* As wide as the worker's other buttons on a phone. */
    @media (max-width: 767px) {
      button {
        width: 100%;
      }
    }
  `,
  template: `
    <button
      type="button"
      class="btn btn-secondary"
      [attr.aria-expanded]="open()"
      [attr.aria-label]="i18n.t('workers.welcomeFor', { name: name() })"
      (click)="toggle()"
    >
      {{ i18n.t('workers.welcome') }}
    </button>
    @if (open()) {
      <div class="worker-welcome">
        <p class="small muted">{{ i18n.t('workers.welcomeHint') }}</p>
        @if (entry(); as entry) {
          <flie-ready-welcome
            [entry]="entry"
            [name]="name()"
            [planned]="colleagues()"
            [mentor]="mentor()"
            (changed)="saved()"
          />
        }
        <p class="small" role="status">
          @if (done()) {
            {{ i18n.t('workers.welcomeSaved') }}
          }
        </p>
        @if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
      </div>
    }
  `,
})
export class WorkerWelcome {
  readonly engagementId = input.required<string>();
  readonly name = input.required<string>();
  /** The active workers: anyone of them may have accompanied the newcomer. */
  readonly colleagues = input.required<readonly { readonly id: string; readonly name: string }[]>();
  /** An apprentice's mentor, who often is the one that accompanies them. */
  readonly mentor = input<string | null>(null);

  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly open = signal(false);
  protected readonly entry = signal<ReadyWelcome | null>(null);
  protected readonly done = signal(false);
  protected readonly error = signal<string | null>(null);

  protected toggle(): void {
    this.open.update((open) => !open);
    this.entry.set(null);
    this.done.set(false);
    if (this.open()) void this.load();
  }

  protected async saved(): Promise<void> {
    this.done.set(false);
    await this.load();
    this.done.set(this.error() === null);
  }

  private async load(): Promise<void> {
    this.error.set(null);
    try {
      this.entry.set(
        await this.api.get<ReadyWelcome>(`/engagements/${this.engagementId()}/welcome`),
      );
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }
}
