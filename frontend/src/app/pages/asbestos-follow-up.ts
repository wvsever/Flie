import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { instantOf, localNow, TOLD_WHOM_MAX } from '../shared/ground-works';
import { localToday } from '../shared/today';
import type { AsbestosFind, AsbestosPage, AsbestosResult } from './asbestos-check-rules';
import { textOf } from './asbestos-check-rules';
import { AsbestosText } from './asbestos-text';

/**
 * What the office does after a find (BC48, ADR 0096): the notice to the customer, when the customer
 * was told, the analysis, and who decided to resume. Records only; Flie sends nothing and never
 * says work may resume.
 */
@Component({
  selector: 'flie-asbestos-follow-up',
  imports: [AsbestosText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <flie-asbestos-text [label]="i18n.t('asbestos.notice')" [text]="notice()" />
    <details>
      <summary>{{ i18n.t('asbestos.followUp') }}</summary>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <form class="form" (submit)="tell($event)">
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'as-whom-' + find().id">{{
              i18n.t('asbestos.toldWhom')
            }}</label>
            <input
              [id]="'as-whom-' + find().id"
              required
              [maxLength]="textMax"
              [value]="toldWhom()"
              (input)="toldWhom.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'as-when-' + find().id">{{
              i18n.t('asbestos.toldAt')
            }}</label>
            <input
              [id]="'as-when-' + find().id"
              type="datetime-local"
              required
              [value]="toldAt()"
              (input)="toldAt.set($any($event.target).value)"
            />
          </div>
        </div>
        <button
          type="submit"
          class="btn btn-secondary"
          [disabled]="busy() || toldWhom().trim() === '' || toldAt() === ''"
        >
          {{ i18n.t('asbestos.saveTold') }}
        </button>
      </form>
      <form class="form" (submit)="save($event)">
        <div class="field">
          <label class="field-label" [for]="'as-result-' + find().id">{{
            i18n.t('asbestos.result')
          }}</label>
          <select [id]="'as-result-' + find().id" (change)="result.set($any($event.target).value)">
            <option value="" [selected]="result() === ''">
              {{ i18n.t('asbestos.result.none') }}
            </option>
            <option value="asbestos" [selected]="result() === 'asbestos'">
              {{ i18n.t('asbestos.result.asbestos') }}
            </option>
            <option value="not-in-sample" [selected]="result() === 'not-in-sample'">
              {{ i18n.t('asbestos.result.not-in-sample') }}
            </option>
          </select>
        </div>
        @if (result() !== '') {
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="'as-result-on-' + find().id">{{
                i18n.t('asbestos.resultOn')
              }}</label>
              <input
                [id]="'as-result-on-' + find().id"
                type="date"
                required
                [max]="today()"
                [value]="resultOn()"
                (input)="resultOn.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" [for]="'as-result-ref-' + find().id">{{
                i18n.t('asbestos.reference')
              }}</label>
              <input
                [id]="'as-result-ref-' + find().id"
                [maxLength]="textMax"
                [value]="resultReference()"
                (input)="resultReference.set($any($event.target).value)"
              />
            </div>
          </div>
        }
        <p class="small muted">{{ i18n.t('siteAsbestos.resume') }}</p>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'as-restart-' + find().id">{{
              i18n.t('asbestos.restartOn')
            }}</label>
            <input
              [id]="'as-restart-' + find().id"
              type="date"
              [max]="today()"
              [value]="restartOn()"
              (input)="restartOn.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'as-restart-by-' + find().id">{{
              i18n.t('asbestos.restartBy')
            }}</label>
            <input
              [id]="'as-restart-by-' + find().id"
              [maxLength]="textMax"
              [value]="restartBy()"
              (input)="restartBy.set($any($event.target).value)"
            />
          </div>
        </div>
        <button type="submit" class="btn btn-secondary" [disabled]="busy() || !complete()">
          {{ i18n.t('asbestos.saveOutcome') }}
        </button>
      </form>
    </details>
  `,
})
export class AsbestosFollowUp {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  readonly find = input.required<AsbestosFind>();
  readonly order = input.required<AsbestosPage['workOrder']>();
  /** Something was saved, or someone else saved first: the page reads again. */
  readonly saved = output();

  protected readonly textMax = TOLD_WHOM_MAX;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly toldWhom = linkedSignal(() => this.find().toldWhom ?? '');
  protected readonly toldAt = linkedSignal(() => {
    const at = this.find().toldAt;
    return at === null ? '' : localNow(new Date(at));
  });
  protected readonly result = linkedSignal<AsbestosResult | ''>(
    () => this.find().outcome?.result ?? '',
  );
  protected readonly resultOn = linkedSignal(() => this.find().outcome?.resultOn ?? '');
  protected readonly resultReference = linkedSignal(
    () => this.find().outcome?.resultReference ?? '',
  );
  protected readonly restartOn = linkedSignal(() => this.find().outcome?.restartOn ?? '');
  protected readonly restartBy = linkedSignal(() => this.find().outcome?.restartBy ?? '');
  /** A result has its day, and a restart has both its day and who decided. */
  protected readonly complete = computed(
    () =>
      (this.result() === '' || this.resultOn() !== '') &&
      (this.restartOn() === '') === (this.restartBy().trim() === ''),
  );

  protected readonly notice = computed(() => {
    const find = this.find();
    const order = this.order();
    return textOf([
      this.i18n.t('asbestos.notice.subject', { site: order.worksiteLabel }),
      order.address ?? null,
      this.i18n.t('asbestos.notice.found', {
        job: order.title,
        date: new Intl.DateTimeFormat(this.i18n.locale(), {
          dateStyle: 'long',
          timeStyle: 'short',
          timeZone: this.company.timeZone(),
        }).format(new Date(find.recordedAt)),
      }),
      find.note,
      this.i18n.t('asbestos.notice.stopped'),
      this.i18n.t('asbestos.notice.ask'),
      this.i18n.t('asbestos.notice.law'),
    ]);
  });

  protected async tell(event: Event): Promise<void> {
    event.preventDefault();
    const toldAt = instantOf(this.toldAt());
    if (toldAt === null) return;
    await this.send('POST', 'report', {
      mutationId: crypto.randomUUID(),
      version: this.find().version,
      toldWhom: this.toldWhom().trim(),
      toldAt,
    });
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const result = this.result() === '' ? null : this.result();
    const text = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    await this.send('PUT', 'asbestos-outcome', {
      version: this.find().outcome?.version ?? 0,
      result,
      resultOn: result === null ? null : this.resultOn(),
      resultReference: result === null ? null : text(this.resultReference()),
      restartOn: text(this.restartOn()),
      restartBy: text(this.restartBy()),
    });
  }

  private async send(method: 'POST' | 'PUT', route: string, body: object): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await this.api.send(method, `/ground-findings/${this.find().id}/${route}`, body);
      this.saved.emit();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(errorKey(error)));
      if (error instanceof ApiError && error.reason === 'stale-version') this.saved.emit();
    } finally {
      this.busy.set(false);
    }
  }
}

/** The reasons this page words itself; the rest is the app's. */
export function errorKey(error: unknown): MessageKey {
  if (!(error instanceof ApiError)) return 'error.generic';
  if (error.reason === 'stale-version' || error.reason === 'future')
    return `groundWorks.error.${error.reason}`;
  return error.reason === 'choice-off' ? 'asbestos.off' : error.messageKey();
}
