import type { ElementRef } from '@angular/core';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { ProposalCard, type ProposalToReview } from './proposal-card';

/**
 * What the company's own agents proposed (ADR 0071), for administrators: each waits here until a
 * person records or rejects it, one at a time. There is deliberately no way to accept them all.
 */
@Component({
  selector: 'flie-to-review',
  imports: [ProposalCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1 #heading tabindex="-1">{{ i18n.t('review.title') }}</h1>
        <p class="muted">{{ i18n.t('review.intro') }}</p>
      </header>
      <p class="notice" role="status" [hidden]="done() === null">{{ done() }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (loaded()) {
        @if (proposals().length === 0) {
          <p class="card muted">{{ i18n.t('review.none') }}</p>
        } @else {
          <p class="small muted">{{ i18n.t('review.waiting', { count: waiting() }) }}</p>
        }
      }
      @for (proposal of proposals(); track proposal.id) {
        <flie-proposal-card
          [proposal]="proposal"
          (decided)="decided($event)"
          (gone)="load(i18n.t('review.gone'))"
        />
      }
    </div>
  `,
})
export class ToReview implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly proposals = signal<readonly ProposalToReview[]>([]);
  protected readonly waiting = signal(0);
  protected readonly loaded = signal(false);
  protected readonly done = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  /** Cards still listed keep what was typed in them: they are tracked by proposal. */
  protected async load(problem: string | null = null): Promise<void> {
    this.error.set(problem);
    try {
      const answer = await this.api.get<{ waiting: number; proposals: ProposalToReview[] }>(
        '/agent-proposals',
      );
      this.proposals.set(answer.proposals);
      this.waiting.set(answer.waiting);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected async decided(message: string): Promise<void> {
    this.done.set(message);
    // The card with the pressed button goes; keep the keyboard on the page.
    this.heading().nativeElement.focus();
    await this.load();
  }
}
