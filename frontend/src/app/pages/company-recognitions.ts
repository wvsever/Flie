import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { RecognitionNeeds } from './recognition-needs';
import { CATEGORY_CODES, renewBy, renewSoon, type CompanyRecognition } from './recognition-rules';

/**
 * The company's own contractor recognitions (BC31, ADR 0083), typed from its certificate. A
 * project marked as a public works contract compares them with the class it needs. Flie looks
 * nothing up in the official list and decides no category.
 */
@Component({
  selector: 'flie-company-recognitions',
  imports: [RecognitionNeeds, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('settings.title') }}</a>
        </p>
        <h1>{{ i18n.t('recognitions.title') }}</h1>
        <p class="muted">{{ i18n.t('recognitions.intro') }}</p>
        <p>
          <a routerLink="/references">{{ i18n.t('references.title') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" [attr.aria-label]="i18n.t('recognitions.list')">
        <h2>{{ i18n.t('recognitions.list') }}</h2>
        <ul class="rows">
          @for (one of recognitions(); track one.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ name(one) }}</span>
                @if (one.provisional) {
                  <span class="badge" data-status="pending">{{
                    i18n.t('recognitions.provisional')
                  }}</span>
                }
                @if (one.registerNumber !== null) {
                  <span class="row-meta">{{ one.registerNumber }}</span>
                }
                @if (validity(one); as line) {
                  <span class="row-meta">{{ line }}</span>
                }
                @if (renewal(one); as line) {
                  <span class="small">{{ line }}</span>
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('recognitions.removeOne', { name: name(one) })"
                  (click)="remove(one)"
                >
                  {{ i18n.t('recognitions.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            @if (loaded()) {
              <li>{{ i18n.t('recognitions.none') }}</li>
            }
          }
        </ul>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('recognitions.add')">
        <h2>{{ i18n.t('recognitions.add') }}</h2>
        <form (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="recognition-category">{{
              i18n.t('recognitions.category')
            }}</label>
            <select
              id="recognition-category"
              name="category"
              (change)="category.set(value($event))"
            >
              @for (code of codes; track code) {
                <option [value]="code" [selected]="code === category()">{{ code }}</option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="recognition-class">{{
              i18n.t('recognitions.class')
            }}</label>
            <select id="recognition-class" name="class" (change)="klass.set(value($event))">
              @for (one of classes; track one) {
                <option [value]="one" [selected]="one === klass()">{{ one }}</option>
              }
            </select>
          </div>
          <flie-recognition-needs [category]="category()" [recognitionClass]="+klass()" />
          <div class="field">
            <label class="field-label" for="recognition-number">{{
              i18n.t('recognitions.number')
            }}</label>
            <input
              id="recognition-number"
              name="number"
              maxlength="40"
              [value]="number()"
              (input)="number.set(value($event))"
            />
          </div>
          <div class="field">
            <label class="field-label" for="recognition-until">{{
              i18n.t('recognitions.until')
            }}</label>
            <input
              id="recognition-until"
              name="until"
              type="date"
              [required]="provisional()"
              [value]="until()"
              (input)="until.set(value($event))"
            />
          </div>
          <p>
            <label>
              <input
                type="checkbox"
                name="provisional"
                [checked]="provisional()"
                (change)="provisional.set($any($event.target).checked)"
              />
              {{ i18n.t('recognitions.isProvisional') }}
            </label>
          </p>
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('recognitions.record') }}
          </button>
        </form>
      </section>
      <p class="small muted">{{ i18n.t('recognitions.law') }}</p>
    </div>
  `,
})
export class CompanyRecognitions {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly profile = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly codes = CATEGORY_CODES;
  protected readonly classes = ['1', '2', '3', '4', '5', '6', '7', '8'];
  protected readonly recognitions = signal<readonly CompanyRecognition[]>([]);
  /** Until the list has been read, an empty one says nothing. */
  protected readonly loaded = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly category = signal('D');
  protected readonly klass = signal('1');
  protected readonly number = signal('');
  protected readonly until = signal('');
  protected readonly provisional = signal(false);
  private readonly today = computed(() => localToday(this.profile.timeZone()));

  constructor() {
    void this.load();
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected name(one: CompanyRecognition): string {
    return this.i18n.t('recognitions.one', { category: one.category, class: one.recognitionClass });
  }

  protected validity(one: CompanyRecognition): string | null {
    if (one.validUntil === null) return null;
    return this.i18n.t(
      one.validUntil < this.today() ? 'recognitions.ended' : 'recognitions.validUntil',
      { date: this.i18n.formatLocalDate(one.validUntil) },
    );
  }

  protected renewal(one: CompanyRecognition): string | null {
    if (one.validUntil === null || !renewSoon(one, this.today())) return null;
    return this.i18n.t('recognitions.renewBy', {
      date: this.i18n.formatLocalDate(renewBy(one.validUntil)),
    });
  }

  protected async add(): Promise<void> {
    const added = await this.run(async () => {
      const { recognition } = await this.api.send<{ recognition: CompanyRecognition }>(
        'POST',
        '/company-recognitions',
        {
          id: crypto.randomUUID(),
          category: this.category(),
          recognitionClass: Number(this.klass()),
          registerNumber: this.number(),
          provisional: this.provisional(),
          validUntil: this.until() === '' ? null : this.until(),
        },
      );
      return this.i18n.t('recognitions.recorded', { name: this.name(recognition) });
    });
    if (!added) return;
    this.number.set('');
    this.until.set('');
    this.provisional.set(false);
  }

  protected async remove(one: CompanyRecognition): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/company-recognitions/${one.id}`);
      return this.i18n.t('recognitions.removed', { name: this.name(one) });
    });
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.host.nativeElement.querySelector<HTMLElement>('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private async load(): Promise<void> {
    try {
      const { recognitions } = await this.api.get<{ recognitions: CompanyRecognition[] }>(
        '/company-recognitions',
      );
      this.recognitions.set(recognitions);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError && error.reason === 'category-taken'
        ? 'recognitions.taken'
        : error instanceof ApiError && error.field === 'validUntil'
          ? 'recognitions.untilNeeded'
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic';
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
