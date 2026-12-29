import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';

interface FollowUp {
  readonly validUntil: string | null;
  readonly askAgainOn: string | null;
  readonly lostReason: string | null;
  readonly version: number;
}

/** The last day the price of one version holds, or none. */
export interface HeldPrice {
  readonly revisionId: string;
  readonly validUntil: string | null;
}

/**
 * The last day the price holds, on the customer's copy of a quotation (BC69, ADR 0172). It is the
 * day the follow-up list keeps; the field beside it is not printed.
 */
@Component({
  selector: 'flie-quotation-holds',
  imports: [FormField, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (stored(); as stored) {
      @if (stored.validUntil; as day) {
        <p>
          <strong>{{ i18n.t('followUps.doc.holds', { day: i18n.formatLocalDate(day) }) }}</strong>
        </p>
      }
      <form class="form no-print" (submit)="save($event, stored)">
        <flie-form-field
          name="holds-until"
          kind="date"
          [label]="i18n.t('followUps.validUntil')"
          [hint]="i18n.t('quotes.holdsHint')"
          [value]="day()"
          (valueChange)="day.set($event)"
        />
        <p>
          <button
            type="submit"
            class="btn btn-secondary"
            [disabled]="run.busy() || day() === (stored.validUntil ?? '')"
          >
            {{ i18n.t('followUps.save') }}
          </button>
        </p>
      </form>
    }
    <div class="no-print"><flie-run-message [run]="run" /></div>
  `,
})
export class QuotationHolds {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly revisionId = input.required<string>();
  /** What is kept for this version, for the e-mail with the quotation. */
  readonly kept = output<HeldPrice>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly stored = signal<FollowUp | null>(null);
  protected readonly day = signal('');

  constructor() {
    effect(() => {
      this.revisionId();
      untracked(() => {
        this.stored.set(null);
        void this.run.refresh();
      });
    });
  }

  /** The day to ask again and the reason stay as they are. */
  protected save(event: Event, { askAgainOn, lostReason, version }: FollowUp): void {
    event.preventDefault();
    const path = this.path();
    const body = { validUntil: this.day() || null, askAgainOn, lostReason, version };
    void this.run.do(() => this.api.send('PUT', path, body), 'followUps.saved');
  }

  private path(): string {
    return `/quotation-revisions/${this.revisionId()}/follow-up`;
  }

  private async load(): Promise<void> {
    const id = this.revisionId();
    const stored = await this.api.get<FollowUp>(this.path());
    // Another version may have been opened meanwhile.
    if (id !== this.revisionId()) return;
    this.stored.set(stored);
    this.day.set(stored.validUntil ?? '');
    this.kept.emit({ revisionId: id, validUntil: stored.validUntil });
  }
}
