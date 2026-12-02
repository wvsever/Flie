import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';

const BLOCKERS = new Set([
  'active-member',
  'live-session',
  'active-engagement',
  'active-assignment',
  'future-shift',
  'open-work-order',
  'unapproved-week',
]);

/**
 * Erases a former worker after the administrator types the name. If something
 * still depends on the person, the server's reasons are listed instead.
 */
@Component({
  selector: 'flie-erase-worker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .erase-panel {
      flex-basis: 100%;
      margin-top: 0.5rem;
      padding-top: 0.5rem;
      border-top: 1px solid var(--border);
    }
  `,
  template: `
    <button
      #toggleButton
      type="button"
      class="btn btn-secondary"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="'erase-' + workerId()"
      [attr.aria-label]="i18n.t('workers.eraseFor', { name: name() })"
      (click)="toggle()"
    >
      {{ i18n.t('workers.erase') }}
    </button>
    @if (open()) {
      <form
        (keydown.escape)="close()"
        class="erase-panel form"
        [id]="'erase-' + workerId()"
        [attr.aria-label]="i18n.t('workers.eraseFor', { name: name() })"
        (submit)="$event.preventDefault(); erase()"
      >
        <p class="small">{{ i18n.t('workers.eraseExplain') }}</p>
        <div class="field">
          <label class="field-label" [for]="'erase-name-' + workerId()">{{
            i18n.t('workers.eraseConfirmLabel', { name: name() })
          }}</label>
          <input
            [id]="'erase-name-' + workerId()"
            autocomplete="off"
            required
            [value]="typed()"
            (input)="typed.set($any($event.target).value)"
          />
        </div>
        @if (blockers().length > 0) {
          <div class="notice notice-error" role="alert">
            <p>{{ i18n.t('workers.eraseBlocked') }}</p>
            <ul>
              @for (blocker of blockers(); track blocker) {
                <li>{{ i18n.t(blocker) }}</li>
              }
            </ul>
          </div>
        } @else if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
        <div class="row-actions">
          <button type="submit" class="btn btn-danger" [disabled]="busy() || typed().trim() === ''">
            {{ i18n.t('workers.eraseConfirm') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="close()">
            {{ i18n.t('common.cancel') }}
          </button>
        </div>
      </form>
    }
  `,
})
export class EraseWorker {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly workerId = input.required<string>();
  readonly name = input.required<string>();
  readonly erased = output<string>();
  protected readonly open = signal(false);
  protected readonly typed = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly blockers = signal<MessageKey[]>([]);
  private readonly toggleButton = viewChild<ElementRef<HTMLButtonElement>>('toggleButton');

  /** Escape or Cancel: close the panel and return to the button that opened it. */
  protected close(): void {
    this.toggle();
    this.toggleButton()?.nativeElement.focus();
  }

  protected toggle(): void {
    this.open.update((open) => !open);
    this.typed.set('');
    this.error.set(null);
    this.blockers.set([]);
  }

  protected async erase(): Promise<void> {
    const restore = holdFocus();
    this.busy.set(true);
    this.error.set(null);
    this.blockers.set([]);
    try {
      const outcome = await this.api.send<{ workerLabel: string | null }>(
        'POST',
        '/privacy/erase',
        { workerId: this.workerId(), confirmName: this.typed() },
      );
      this.open.set(false);
      this.erased.emit(outcome.workerLabel ?? '');
    } catch (error: unknown) {
      if (error instanceof ApiError && error.reason === 'erasure-blocked') {
        this.blockers.set(
          error.blockers
            .filter((blocker) => BLOCKERS.has(blocker))
            .map((blocker) => `erase.blocker.${blocker}` as MessageKey),
        );
      } else if (error instanceof ApiError && error.field === 'confirmName') {
        this.error.set(this.i18n.t('workers.eraseMismatch'));
      } else {
        this.error.set(
          this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        );
      }
    } finally {
      this.busy.set(false);
      restore();
    }
  }
}
