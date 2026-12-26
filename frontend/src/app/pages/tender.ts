import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { holdFocus } from '../shared/focus';
import { amountText, parseAmountCents, type QuotationLine } from '../shared/quotations';
import { localToday } from '../shared/today';
import { classFor, type CompanyRecognition } from './recognition-rules';
import { TenderLetter, type TenderLetterKind } from './tender-letter';
import {
  buyerDecides,
  TENDER_PROCEDURES,
  tenderDates,
  type Tender,
  type TenderDate,
} from './tender-rules';

type Text = 'authority' | 'reference';
type Amount = 'estimateCents' | 'awardCents';
type Count = 'bindingDays' | 'priceAnswerDays';
type Day =
  | 'closesOn'
  | 'priceQuestionOn'
  | 'priceAnsweredOn'
  | 'refusedOn'
  | 'reasonsAskedOn'
  | 'reasonsSentOn';
type Choice = 'procedure' | 'specialSectors' | 'priceCheck';
type FieldName = Text | Amount | Count | Day | Choice;

interface Field {
  readonly name: FieldName;
  readonly kind: 'text' | 'amount' | 'count' | 'day' | 'choice';
  readonly max?: number;
}
const FIELDS: readonly Field[] = [
  { name: 'authority', kind: 'text', max: 120 },
  { name: 'reference', kind: 'text', max: 60 },
  { name: 'procedure', kind: 'choice' },
  { name: 'specialSectors', kind: 'choice' },
  { name: 'closesOn', kind: 'day' },
  { name: 'estimateCents', kind: 'amount' },
  { name: 'bindingDays', kind: 'count' },
  { name: 'priceCheck', kind: 'choice' },
  { name: 'priceQuestionOn', kind: 'day' },
  { name: 'priceAnswerDays', kind: 'count' },
  { name: 'priceAnsweredOn', kind: 'day' },
  { name: 'refusedOn', kind: 'day' },
  { name: 'awardCents', kind: 'amount' },
  { name: 'reasonsAskedOn', kind: 'day' },
  { name: 'reasonsSentOn', kind: 'day' },
];
/** Fields that only matter once another one is filled in. */
const AFTER: Readonly<Partial<Record<FieldName, FieldName>>> = {
  priceAnswerDays: 'priceQuestionOn',
  priceAnsweredOn: 'priceQuestionOn',
  awardCents: 'refusedOn',
  reasonsAskedOn: 'refusedOn',
  reasonsSentOn: 'refusedOn',
};
const CHOICES: Readonly<Record<Choice, readonly string[]>> = {
  procedure: TENDER_PROCEDURES,
  specialSectors: ['unknown', 'no', 'yes'],
  priceCheck: ['unknown', 'yes', 'no'],
};
const EMPTY: Readonly<Record<FieldName, string>> = {
  authority: '',
  reference: '',
  procedure: 'unknown',
  specialSectors: 'unknown',
  closesOn: '',
  estimateCents: '',
  bindingDays: '90',
  priceCheck: 'unknown',
  priceQuestionOn: '',
  priceAnswerDays: '12',
  priceAnsweredOn: '',
  refusedOn: '',
  awardCents: '',
  reasonsAskedOn: '',
  reasonsSentOn: '',
};

/**
 * The public tender a quotation is priced for (BC58, ADR 0126): the days the office copies from the
 * invitation and the letters, the last days that follow from them with their article, what to look
 * at before submitting, and three letters to print. For administrators. Flie files no tender and
 * sends nothing.
 */
@Component({
  selector: 'flie-tender',
  imports: [RouterLink, TenderLetter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .tender-dates {
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }
    .tender-dates li {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
    }
    .tender-dates p {
      margin: 0.25rem 0 0;
    }
    summary h2 {
      display: inline;
    }
  `,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('tender.title')">
      <details (toggle)="opened($event)">
        <summary>
          <h2>{{ i18n.t('tender.title') }}</h2>
        </summary>
        <p class="muted small">{{ i18n.t('tender.intro') }}</p>
        @if (notice(); as notice) {
          <p
            id="tender-notice"
            tabindex="-1"
            class="notice"
            [class.notice-error]="notice.error"
            [attr.role]="notice.error ? 'alert' : 'status'"
          >
            {{ notice.text }}
          </p>
        }
        @if (loaded()) {
          @if (tender(); as tender) {
            @if (onlySomeBuyers()) {
              <p class="notice small" role="note" data-special-sectors>
                {{ i18n.t('tender.special.buyer') }}
              </p>
            }
            <ul class="tender-dates" data-tender-dates>
              @for (item of dates(); track item.id) {
                <li [attr.data-date]="item.id">
                  <strong>{{ i18n.t(dateKey(item)) }}:</strong> {{ dateText(item) }}
                  @if (otherText(item); as other) {
                    <p class="small">{{ other }}</p>
                  }
                  <p class="small muted">{{ i18n.t(sourceKey(item)) }}</p>
                </li>
              } @empty {
                <li>{{ i18n.t('tender.noDates') }}</li>
              }
            </ul>
            @if (tender.refusedOn !== null) {
              <p class="notice small" role="note">{{ i18n.t('tender.contest') }}</p>
            } @else {
              <h3>{{ i18n.t('tender.before') }}</h3>
              <ul class="small" data-tender-before>
                <li>
                  {{ recognitionText() }}
                  <a routerLink="/settings/recognitions">{{ i18n.t('recognitions.open') }}</a>
                </li>
                <li>
                  {{ i18n.t('tender.before.debts') }}
                  <a routerLink="/withholding-checks">{{ i18n.t('tender.before.debtsLink') }}</a>
                </li>
                <li>{{ i18n.t('tender.before.ownDebts') }}</li>
                @if (tender.specialSectors === 'yes') {
                  <li>{{ i18n.t('tender.before.special') }}</li>
                }
                <li>{{ i18n.t('tender.before.safety') }}</li>
              </ul>
            }
            <p class="muted small">{{ i18n.t('tender.counting') }}</p>
            <h3>{{ i18n.t('tender.letters') }}</h3>
            <div class="row-actions">
              @for (kind of letterKinds; track kind) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-pressed]="letter() === kind"
                  (click)="letter.set(letter() === kind ? null : kind)"
                >
                  {{ i18n.t(letterKey(kind)) }}
                </button>
              }
            </div>
            @if (letter(); as kind) {
              <flie-tender-letter
                [kind]="kind"
                [tender]="tender"
                [subject]="subject()"
                [lines]="lines()"
              />
            }
          }
          <form class="form" (submit)="$event.preventDefault(); save()">
            <div class="form-row">
              @for (field of fields(); track field.name) {
                <div class="field grow">
                  <label class="field-label" [for]="'tender-' + field.name">{{
                    i18n.t(fieldKey(field.name))
                  }}</label>
                  @if (field.kind === 'choice') {
                    <select
                      [id]="'tender-' + field.name"
                      (change)="set(field.name, $any($event.target).value)"
                    >
                      @for (option of options(field.name); track option.value) {
                        <option
                          [value]="option.value"
                          [selected]="option.value === values()[field.name]"
                        >
                          {{ i18n.t(option.label) }}
                        </option>
                      }
                    </select>
                  } @else {
                    <input
                      [id]="'tender-' + field.name"
                      [type]="field.kind === 'day' ? 'date' : 'text'"
                      [required]="field.name === 'authority'"
                      [attr.maxlength]="field.max ?? null"
                      [attr.inputmode]="
                        field.kind === 'amount'
                          ? 'decimal'
                          : field.kind === 'count'
                            ? 'numeric'
                            : null
                      "
                      autocomplete="off"
                      [value]="values()[field.name]"
                      (input)="set(field.name, $any($event.target).value)"
                    />
                  }
                </div>
              }
            </div>
            <div class="row-actions">
              <button type="submit" class="btn btn-secondary" [disabled]="busy()">
                {{ i18n.t(tender() === null ? 'tender.mark' : 'tender.save') }}
              </button>
              @if (tender() !== null) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="unmark()"
                >
                  {{ i18n.t('tender.unmark') }}
                </button>
              }
            </div>
          </form>
        }
      </details>
    </section>
  `,
})
export class TenderCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly quotationId = input.required<string>();
  /** The quotation's title and project, as the letters name the works. */
  readonly subject = input.required<string>();
  /** The shown version's lines as stored, for the price justification. */
  readonly lines = input.required<readonly QuotationLine[]>();

  protected readonly letterKinds: readonly TenderLetterKind[] = ['errors', 'price', 'reasons'];
  protected readonly loaded = signal(false);
  protected readonly tender = signal<Tender | null>(null);
  private readonly recognitions = signal<readonly CompanyRecognition[]>([]);
  protected readonly values = signal<Readonly<Record<FieldName, string>>>(EMPTY);
  protected readonly letter = signal<TenderLetterKind | null>(null);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  private asked = false;

  protected readonly fields = computed(() =>
    FIELDS.filter(({ name }) => {
      const first = AFTER[name];
      return first === undefined || this.values()[first] !== '';
    }),
  );
  protected readonly dates = computed(() => {
    const tender = this.tender();
    return tender === null ? [] : tenderDates(tender);
  });

  protected readonly onlySomeBuyers = computed(() => {
    const tender = this.tender();
    return tender !== null && buyerDecides(tender);
  });

  /** The class the estimate needs and the recognitions recorded, on the last day to submit. */
  protected readonly recognitionText = computed(() => {
    const tender = this.tender();
    const day = tender?.closesOn ?? localToday(this.company.timeZone());
    const valid = this.recognitions().filter(
      (one) => one.validUntil === null || one.validUntil >= day,
    );
    const own =
      valid.length === 0
        ? this.i18n.t('tender.before.noRecognition')
        : valid
            .map((one) =>
              this.i18n.t('recognitions.one', {
                category: one.category,
                class: one.recognitionClass,
              }),
            )
            .join(', ');
    const estimate = tender?.estimateCents ?? null;
    return estimate === null
      ? this.i18n.t('tender.before.recognition', { own })
      : this.i18n.t('tender.before.recognitionClass', { own, class: classFor(estimate) });
  });

  /** Read only when opened: most quotations are not for a public tender. */
  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.asked) return;
    this.asked = true;
    void this.load();
  }

  protected fieldKey(name: FieldName): MessageKey {
    return `tender.field.${name}`;
  }
  protected letterKey(kind: TenderLetterKind): MessageKey {
    return `tender.letter.${kind}`;
  }
  protected dateKey(item: TenderDate): MessageKey {
    return `tender.date.${item.id}`;
  }
  protected sourceKey(item: TenderDate): MessageKey {
    return `tender.source.${item.id}`;
  }

  protected options(name: FieldName): { value: string; label: MessageKey }[] {
    return CHOICES[name as Choice].map((value) => ({
      value,
      // The special sectors answer with the same yes, no and not known.
      label: `tender.${name === 'procedure' ? name : 'priceCheck'}.${value}` as MessageKey,
    }));
  }

  protected dateText(item: TenderDate): string {
    return item.date === null
      ? this.i18n.t(`tender.missing.${item.missing ?? 'procedure-unknown'}`)
      : this.i18n.formatLocalDate(item.date);
  }

  protected otherText({ id, other }: TenderDate): string | null {
    if (other === null) return null;
    return this.i18n.t(id === 'suspension' ? 'tender.other.short' : 'tender.other.workingDay', {
      date: this.i18n.formatLocalDate(other),
    });
  }

  protected set(name: FieldName, value: string): void {
    this.values.update((values) => ({ ...values, [name]: value }));
  }

  /** The form as the server reads it, or null when an amount or a number of days cannot be read. */
  private facts(): Readonly<Record<string, unknown>> | null {
    const values = this.values();
    const facts: Record<string, unknown> = {};
    for (const { name, kind } of FIELDS) {
      const first = AFTER[name];
      // A field that no longer matters goes back to what it is on a new tender.
      const hidden = first !== undefined && values[first] === '';
      const text = (hidden ? EMPTY : values)[name].trim();
      if (kind === 'amount' && text !== '') {
        const cents = parseAmountCents(text);
        if (cents === null) return null;
        facts[name] = cents;
      } else if (kind === 'count') {
        if (!/^\d{1,4}$/.test(text)) return null;
        facts[name] = Number(text);
      } else facts[name] = text === '' ? null : text;
    }
    return facts;
  }

  protected async save(): Promise<void> {
    if (this.busy()) return;
    const facts = this.facts();
    if (facts === null) {
      this.notice.set({ text: this.i18n.t('tender.badValue'), error: true });
      return;
    }
    await this.run(async () => {
      const { tender } = await this.api.send<{ tender: Tender }>('PUT', this.path(), {
        version: this.tender()?.version ?? 0,
        ...facts,
      });
      this.show(tender);
      return this.i18n.t('tender.saved');
    });
  }

  protected async unmark(): Promise<void> {
    if (!window.confirm(this.i18n.t('tender.confirmUnmark'))) return;
    await this.run(async () => {
      await this.api.send('DELETE', this.path());
      this.show(null);
      return this.i18n.t('tender.unmarked');
    });
  }

  private path(): string {
    return `/quotations/${this.quotationId()}/tender`;
  }

  private show(tender: Tender | null): void {
    this.tender.set(tender);
    if (tender === null) this.letter.set(null);
    const text = (cents: number | null): string => (cents === null ? '' : amountText(cents));
    this.values.set(
      tender === null
        ? EMPTY
        : {
            authority: tender.authority,
            reference: tender.reference ?? '',
            procedure: tender.procedure,
            specialSectors: tender.specialSectors,
            closesOn: tender.closesOn ?? '',
            estimateCents: text(tender.estimateCents),
            bindingDays: String(tender.bindingDays),
            priceCheck: tender.priceCheck,
            priceQuestionOn: tender.priceQuestionOn ?? '',
            priceAnswerDays: String(tender.priceAnswerDays),
            priceAnsweredOn: tender.priceAnsweredOn ?? '',
            refusedOn: tender.refusedOn ?? '',
            awardCents: text(tender.awardCents),
            reasonsAskedOn: tender.reasonsAskedOn ?? '',
            reasonsSentOn: tender.reasonsSentOn ?? '',
          },
    );
  }

  private async load(): Promise<void> {
    try {
      const [{ tender }, { recognitions }] = await Promise.all([
        this.api.get<{ tender: Tender | null }>(this.path()),
        this.api.get<{ recognitions: CompanyRecognition[] }>('/company-recognitions'),
      ]);
      this.recognitions.set(recognitions);
      this.show(tender);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.asked = false;
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('tender-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      // Another administrator changed it: their version is shown before the message.
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) {
      if (error.reason === 'stale-version') key = 'tender.stale';
      else if (error.reason === 'order') key = 'tender.badOrder';
      else key = error.messageKey();
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
