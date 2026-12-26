import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  choiceText,
  isChoice,
  isDecimal,
  quotedGapTexts,
  readPremiumValue,
  shownPremiumValue,
} from './premium-content';
import {
  FIELD_CHOICES,
  FLEMISH_KINDS,
  placementsOf,
  quotedFieldsOf,
  type PremiumField,
  type PremiumKind,
  type PremiumLine,
} from './premium-rules';

/** The facts as typed: a number half typed is kept as typed. */
export interface TypedPremium {
  readonly kind: PremiumKind;
  readonly typed: Readonly<Partial<Record<PremiumField, string>>>;
}

export function typedPremium(i18n: I18n, line: PremiumLine | null): TypedPremium | null {
  if (line === null) return null;
  const values = Object.entries(line.values) as [PremiumField, string][];
  return {
    kind: line.kind,
    typed: Object.fromEntries(
      values.map(([field, value]) => [field, shownPremiumValue(i18n, field, value)]),
    ),
  };
}

/** The typed facts as they are stored, or the first field that cannot be read. */
export function readTypedPremium(
  premium: TypedPremium | null,
): { readonly line: PremiumLine | null } | { readonly unreadable: PremiumField } {
  if (premium === null) return { line: null };
  const values: Partial<Record<PremiumField, string>> = {};
  for (const field of quotedFieldsOf(premium.kind)) {
    const typed = premium.typed[field] ?? '';
    if (typed.trim() === '') continue;
    const value = readPremiumValue(field, typed);
    if (value === null) return { unreadable: field };
    values[field] = value;
  }
  return { line: { kind: premium.kind, values } };
}

/**
 * Optional product facts of one draft quotation line for the customer's renovation premium (BC17,
 * ADR 0166). The premium sheet of the invoice takes them over; they are not on the customer copy.
 */
@Component({
  selector: 'flie-quotation-premium',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .quoted-fields {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr));
      gap: 0.75rem;
      margin-top: 0.75rem;
    }
    select {
      max-width: 100%;
    }
  `,
  template: `
    <details [attr.data-quoted-premium]="index()">
      <summary>
        {{ i18n.t('quotes.premium.title') }}
        @if (premium(); as premium) {
          · {{ i18n.t(kindKey(premium.kind)) }}
        }
      </summary>
      <p class="small muted">{{ i18n.t('quotes.premium.hint') }}</p>
      <div class="field">
        <label class="field-label" [for]="id('kind')">{{ i18n.t('premium.kind') }}</label>
        <select [id]="id('kind')" (change)="mark($any($event.target).value)">
          <option value="" [selected]="premium() === null">
            {{ i18n.t('premium.kind.none') }}
          </option>
          @for (kind of kinds; track kind) {
            <option [value]="kind" [selected]="premium()?.kind === kind">
              {{ i18n.t(kindKey(kind)) }}
            </option>
          }
        </select>
      </div>
      @if (premium(); as premium) {
        <div class="quoted-fields">
          @for (field of fields(); track field) {
            <div class="field">
              <label class="field-label" [for]="id(field)">{{ i18n.t(fieldKey(field)) }}</label>
              @if (options(premium.kind, field); as options) {
                <select [id]="id(field)" (change)="fill(field, $any($event.target).value)">
                  <option value="" [selected]="premium.typed[field] === undefined">
                    {{ i18n.t('premium.unrecorded') }}
                  </option>
                  @for (option of options; track option.value) {
                    <option
                      [value]="option.value"
                      [selected]="premium.typed[field] === option.value"
                    >
                      {{ option.text }}
                    </option>
                  }
                </select>
              } @else {
                <input
                  [id]="id(field)"
                  [attr.inputmode]="decimal(field) ? 'decimal' : null"
                  maxlength="80"
                  autocomplete="off"
                  [value]="premium.typed[field] ?? ''"
                  (input)="fill(field, $any($event.target).value)"
                />
              }
            </div>
          }
        </div>
        @if (unreadable(); as field) {
          <p class="small" role="alert">
            {{ i18n.t('premium.badNumber', { field: i18n.t(fieldKey(field)) }) }}
          </p>
        } @else {
          @for (gap of gaps(); track gap) {
            <p class="small" data-premium-gap>{{ gap }}</p>
          }
        }
      }
    </details>
  `,
})
export class QuotationPremium {
  readonly premium = input.required<TypedPremium | null>();
  readonly index = input.required<number>();
  /** Whether the line is billed in square metres: its quantity is then the area. */
  readonly squareMetres = input.required<boolean>();
  readonly changed = output<TypedPremium | null>();
  protected readonly i18n = inject(I18n);
  protected readonly kinds: readonly PremiumKind[] = [...FLEMISH_KINDS, 'brussels'];
  protected readonly fields = computed(() => {
    const premium = this.premium();
    return premium === null ? [] : quotedFieldsOf(premium.kind);
  });
  protected readonly unreadable = computed(() => {
    const read = readTypedPremium(this.premium());
    return 'unreadable' in read ? read.unreadable : null;
  });
  /** Advice for the office; saving never waits for it. */
  protected readonly gaps = computed(() => {
    const read = readTypedPremium(this.premium());
    return 'line' in read && read.line !== null
      ? quotedGapTexts(this.i18n, read.line, this.squareMetres())
      : [];
  });

  protected id(name: string): string {
    return `line-premium-${String(this.index())}-${name}`;
  }
  protected kindKey(kind: PremiumKind): MessageKey {
    return `premium.kind.${kind}`;
  }
  protected fieldKey(field: PremiumField): MessageKey {
    return `premium.field.${field}`;
  }
  protected decimal(field: PremiumField): boolean {
    return isDecimal(field);
  }

  protected options(
    kind: PremiumKind,
    field: PremiumField,
  ): readonly { value: string; text: string }[] | null {
    if (!isChoice(field)) return null;
    const values = field === 'placement' ? placementsOf(kind) : FIELD_CHOICES[field];
    return values.map((value) => ({ value, text: choiceText(this.i18n, field, value) }));
  }

  /** Facts of another kind do not carry over. */
  protected mark(kind: PremiumKind | ''): void {
    this.changed.emit(kind === '' ? null : { kind, typed: {} });
  }

  protected fill(field: PremiumField, entered: string): void {
    const premium = this.premium();
    if (premium === null) return;
    const others = Object.fromEntries(
      Object.entries(premium.typed).filter(([name]) => name !== field),
    );
    this.changed.emit({
      ...premium,
      typed: entered === '' ? others : { ...others, [field]: entered },
    });
  }
}
