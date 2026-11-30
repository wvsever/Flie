import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** Why the server refused a link, in words; the server's check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  https: 'officialLink.needsHttps',
  host: 'officialLink.wrongHost',
  length: 'officialLink.tooLong',
};

/**
 * The site's official Check In and Out at Work link, for administrators (BE2, first slice;
 * D-bc8847cb-6945-48fe-90cf-5231e77fe3f3). Workers then see "Register official attendance"
 * on Today, which opens the government service. Flie sends nothing there.
 */
@Component({
  selector: 'flie-official-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="official-link-heading">
      <h2 id="official-link-heading">{{ i18n.t('officialLink.title') }}</h2>
      <p class="muted small">{{ i18n.t('officialLink.hint') }}</p>
      <form class="form" (submit)="$event.preventDefault(); save(link())">
        <div class="field">
          <label class="field-label" for="official-link">{{ i18n.t('officialLink.label') }}</label>
          <input
            id="official-link"
            type="url"
            inputmode="url"
            maxlength="500"
            placeholder="https://checkinout.socialsecurity.be/…"
            [value]="link()"
            (input)="link.set($any($event.target).value)"
          />
        </div>
        <div class="row-actions">
          <button type="submit" class="btn btn-primary" [disabled]="busy() || link().trim() === ''">
            {{ i18n.t('officialLink.save') }}
          </button>
          @if (site().officialAttendanceUrl !== null) {
            <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="save('')">
              {{ i18n.t('officialLink.clear') }}
            </button>
          }
        </div>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </section>
  `,
})
export class OfficialLink {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly site = input.required<Worksite>();
  readonly saved = output<Worksite>();
  protected readonly link = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  constructor() {
    effect(() => {
      this.link.set(this.site().officialAttendanceUrl ?? '');
    });
  }

  protected async save(value: string): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const site = await this.api.send<Worksite>('PATCH', `/worksites/${this.site().id}`, {
        officialAttendanceUrl: value.trim() === '' ? null : value.trim(),
        version: this.site().version,
      });
      this.saved.emit(site);
      this.message.set({
        text: this.i18n.t(
          site.officialAttendanceUrl === null ? 'officialLink.cleared' : 'officialLink.saved',
        ),
        error: false,
      });
    } catch (error: unknown) {
      const refusal =
        error instanceof ApiError && error.field === 'officialAttendanceUrl'
          ? REFUSALS[error.reason ?? '']
          : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
