import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { PaidClaim, PublicAdvanceFacts } from './public-advance-rules';
import { advanceText, claimSetOffLines, setOffLines } from './public-advance-text';

/**
 * The advance beside a public contract's claims (BC81, ADR 0157): whether one is due, and that a
 * claim may be paid lower because half of it is taken back.
 */
@Component({
  selector: 'flie-public-advance-note',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="small">
      <strong>{{ i18n.t('publicAdvance.title') }}:</strong>
      {{ text()?.answer ?? i18n.t('publicAdvance.none') }}
    </p>
    @if (setOff().length > 0) {
      <ul class="small">
        @for (line of setOff(); track line) {
          <li>{{ line }}</li>
        }
        @for (line of expected(); track line) {
          <li data-expected>{{ line }}</li>
        }
      </ul>
    }
    <p class="small">
      <a [routerLink]="['/projects', projectId(), 'public-advance']">{{
        i18n.t('publicAdvance.open')
      }}</a>
    </p>
  `,
})
export class PublicAdvanceNote {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  /** Read again when the claims change, as their sum decides when it is taken back. */
  readonly claims = input.required<readonly PaidClaim[]>();
  private readonly facts = signal<PublicAdvanceFacts | null>(null);
  private readonly recorded = computed(() => {
    const facts = this.facts();
    return facts === null || facts.advance === null ? null : { ...facts, advance: facts.advance };
  });
  protected readonly text = computed(() => {
    const facts = this.recorded();
    return facts === null ? null : advanceText(facts, this.i18n);
  });
  /** What is left of each claim the advance is set off against. */
  protected readonly expected = computed(() => {
    const facts = this.recorded();
    return facts === null ? [] : claimSetOffLines(facts, this.claims(), this.i18n);
  });
  /** Only once an advance was received: before that there is nothing to take back. */
  protected readonly setOff = computed(() => {
    const facts = this.recorded();
    return facts === null || facts.advance.receivedOn === null ? [] : setOffLines(facts, this.i18n);
  });

  constructor() {
    effect(() => {
      this.claims();
      void this.load(this.projectId());
    });
  }

  private async load(projectId: string): Promise<void> {
    try {
      this.facts.set(
        await this.api.get<PublicAdvanceFacts>(`/projects/${projectId}/public-advance`),
      );
    } catch {
      // The contract itself stays readable; the page behind the link says what went wrong.
      this.facts.set(null);
    }
  }
}
