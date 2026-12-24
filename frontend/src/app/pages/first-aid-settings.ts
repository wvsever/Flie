import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { CompanyChoices } from './company-choices';

/** `GET /first-aid-card` (BC44, ADR 0065 amendment of 23 December 2026). */
export interface FirstAidCardSettings {
  readonly reach: string;
  readonly boxPlace: string;
  readonly prevention: string;
  readonly workRulesPlace: string;
  readonly people: readonly { readonly id: string; readonly name: string }[];
  readonly version: number;
}

const FIELDS = ['reach', 'boxPlace', 'prevention', 'workRulesPlace'] as const;
type Field = (typeof FIELDS)[number];
type Texts = Readonly<Record<Field, string>>;
const MAX_PEOPLE = 20;

/**
 * What the first-aid card on the worker's phone says: a sub-page of Company choices, where the
 * card is switched on. The card can be prepared while it is off.
 */
@Component({
  selector: 'flie-first-aid-settings',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .people {
      max-height: 20rem;
      overflow-y: auto;
    }
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    .choice input {
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
    textarea {
      width: 100%;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/choices">← {{ i18n.t('firstAidSettings.back') }}</a>
        </p>
        <h1>{{ i18n.t('firstAidSettings.title') }}</h1>
        <p class="muted">{{ i18n.t('firstAidSettings.intro') }}</p>
      </header>
      @if (on() !== null) {
        <p class="notice" data-card-state>
          {{ i18n.t(on() ? 'firstAidSettings.on' : 'firstAidSettings.off') }}
        </p>
      }
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (stored()) {
        <form class="card form" (submit)="$event.preventDefault(); save()">
          <fieldset>
            <legend class="field-label">{{ i18n.t('firstAid.people') }}</legend>
            <p class="muted small">{{ i18n.t('firstAidSettings.peopleHint') }}</p>
            <div class="people">
              @for (worker of workers(); track worker.id) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [value]="worker.id"
                    [checked]="chosen().has(worker.id)"
                    (change)="choose(worker.id, $any($event.target).checked)"
                  />
                  <span>{{ worker.displayName }}</span>
                </label>
              }
            </div>
            @if (tooMany()) {
              <p class="notice notice-error small" role="alert">
                {{ i18n.t('firstAidSettings.tooMany') }}
              </p>
            }
          </fieldset>
          @for (field of fields; track field) {
            <div class="field">
              <label class="field-label" [for]="'first-aid-' + field">{{
                i18n.t(label(field))
              }}</label>
              <textarea
                [id]="'first-aid-' + field"
                rows="2"
                maxlength="300"
                [attr.aria-describedby]="'first-aid-hint-' + field"
                [value]="texts()[field]"
                (input)="type(field, $any($event.target).value)"
              ></textarea>
              <span [id]="'first-aid-hint-' + field" class="muted small">{{
                i18n.t(hint(field))
              }}</span>
            </div>
          }
          <p class="muted small">{{ i18n.t('firstAidSettings.law') }}</p>
          <button type="submit" class="btn btn-primary" [disabled]="busy() || tooMany()">
            {{ busy() ? i18n.t('common.saving') : i18n.t('common.save') }}
          </button>
        </form>
      }
    </div>
  `,
})
export class FirstAidSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly fields = FIELDS;
  protected readonly stored = signal<FirstAidCardSettings | null>(null);
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly texts = signal<Texts>({
    reach: '',
    boxPlace: '',
    prevention: '',
    workRulesPlace: '',
  });
  /** Whether workers see the card now; null until known. */
  protected readonly on = signal<boolean | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly tooMany = computed(() => this.chosen().size > MAX_PEOPLE);

  ngOnInit(): void {
    void this.load();
    void this.api
      .get<CompanyChoices>('/company-choices')
      .then((choices) => {
        this.on.set(choices.workerFirstAid === true);
      })
      .catch(() => undefined);
  }

  protected label(field: Field): MessageKey {
    return `firstAid.${field}`;
  }

  protected hint(field: Field): MessageKey {
    return `firstAidSettings.${field}Hint`;
  }

  protected choose(id: string, on: boolean): void {
    const chosen = new Set(this.chosen());
    if (on) chosen.add(id);
    else chosen.delete(id);
    this.chosen.set(chosen);
  }

  protected type(field: Field, value: string): void {
    this.texts.update((texts) => ({ ...texts, [field]: value }));
  }

  private show(card: FirstAidCardSettings): void {
    this.stored.set(card);
    this.chosen.set(new Set(card.people.map(({ id }) => id)));
    const { reach, boxPlace, prevention, workRulesPlace } = card;
    this.texts.set({ reach, boxPlace, prevention, workRulesPlace });
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  private async load(): Promise<void> {
    try {
      const [card, { workers }] = await Promise.all([
        this.api.get<FirstAidCardSettings>('/first-aid-card'),
        this.api.get<{ workers: Worker[] }>('/workers'),
      ]);
      this.workers.set(workers.filter((worker) => worker.active && !worker.erased));
      this.show(card);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    const stored = this.stored();
    if (stored === null || this.tooMany()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      this.show(
        await this.api.send<FirstAidCardSettings>('PUT', '/first-aid-card', {
          ...this.texts(),
          workerIds: this.workers()
            .map(({ id }) => id)
            .filter((id) => this.chosen().has(id)),
          version: stored.version,
        }),
      );
      this.message.set({ text: this.i18n.t('firstAidSettings.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
      // Someone else saved in between: show what is stored now.
      if (error instanceof ApiError && error.status === 409) await this.load();
    } finally {
      this.busy.set(false);
    }
  }
}
