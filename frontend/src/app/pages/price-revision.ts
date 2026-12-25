import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatMoney } from './invoice-rules';
import { PriceRevisionLine } from './price-revision-line';
import {
  priceRevision,
  REVISION_DECIMALS,
  type PriceRevision,
  type RevisionField,
  type RevisionPart,
  type RevisionTyped,
} from './price-revision-rules';

/** The order the fields are read and filled in. */
const FIELDS: readonly RevisionField[] = [
  'amount',
  'wageWeight',
  'wageStart',
  'wageNow',
  'materialWeight',
  'materialStart',
  'materialNow',
];

/**
 * The price revision calculator (BC10, ADR 0068 amendment of 24 December 2026), for
 * administrators: the revised price from the weights and index values the office types from its
 * contract. It works in the browser alone, holds no index values, saves nothing and does not say
 * whether a contract allows a revision. Opened from a draft invoice (`?invoice=`), it offers the
 * difference as a line of that draft.
 */
@Component({
  selector: 'flie-price-revision',
  imports: [RouterLink, PriceRevisionLine],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .worked {
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/invoices">{{ i18n.t('invoices.back') }}</a>
        </p>
        <h1>{{ i18n.t('priceRevision.title') }}</h1>
        <p class="muted">{{ i18n.t('priceRevision.hint') }}</p>
      </header>

      <section class="card" aria-labelledby="price-revision-heading">
        <h2 id="price-revision-heading">{{ i18n.t('priceRevision.contract') }}</h2>
        <p class="worked">{{ i18n.t('priceRevision.formula') }}</p>
        <form class="form" (submit)="$event.preventDefault()">
          @for (field of fields; track field) {
            <div class="field">
              <label class="field-label" [for]="'revision-' + field">{{ label(field) }}</label>
              <input
                [id]="'revision-' + field"
                [name]="field"
                inputmode="decimal"
                maxlength="20"
                autocomplete="off"
                [attr.aria-invalid]="invalid().includes(field) ? true : null"
                [attr.aria-describedby]="
                  invalid().includes(field) ? 'revision-' + field + '-error' : null
                "
                (input)="type(field, $event)"
              />
              @if (invalid().includes(field)) {
                <p class="notice notice-error small" [id]="'revision-' + field + '-error'">
                  {{ i18n.t('priceRevision.invalid') }}
                </p>
              }
            </div>
          }
        </form>
      </section>

      <section class="card" aria-labelledby="price-revision-result-heading">
        <h2 id="price-revision-result-heading">{{ i18n.t('priceRevision.result') }}</h2>
        <div role="status" data-price-revision>
          @if (outcome(); as outcome) {
            @switch (outcome.kind) {
              @case ('revision') {
                <p>
                  <strong>{{
                    i18n.t('priceRevision.revised', {
                      amount: money(outcome.revision.revisedCents),
                    })
                  }}</strong>
                </p>
                <p>{{ difference(outcome.revision.differenceCents) }}</p>
                <p class="worked small">{{ worked() }}</p>
              }
              @case ('weights') {
                <p class="notice notice-error">{{ i18n.t('priceRevision.weights') }}</p>
              }
              @default {
                <p class="muted">{{ i18n.t('priceRevision.incomplete') }}</p>
              }
            }
          }
        </div>
        <ul class="small">
          @for (note of notes; track note) {
            <li>{{ i18n.t(note) }}</li>
          }
        </ul>
      </section>

      @if (invoiceId; as invoiceId) {
        <flie-price-revision-line
          [invoiceId]="invoiceId"
          [cents]="differenceCents()"
          [worked]="shortWorked()"
        />
      }
    </div>
  `,
})
export class PriceRevisionPage {
  protected readonly i18n = inject(I18n);
  protected readonly fields = FIELDS;
  /** The draft invoice the office came from, if any. */
  protected readonly invoiceId = inject(ActivatedRoute).snapshot.queryParamMap.get('invoice');
  protected readonly notes: readonly MessageKey[] = [
    'priceRevision.note.contract',
    'priceRevision.note.public',
    'priceRevision.note.private',
    'priceRevision.note.index',
    'priceRevision.note.status',
  ];

  private readonly typed = signal<RevisionTyped>({
    amount: '',
    wageWeight: '',
    wageStart: '',
    wageNow: '',
    materialWeight: '',
    materialStart: '',
    materialNow: '',
  });
  protected readonly outcome = computed(() => priceRevision(this.typed()));
  protected readonly invalid = computed<readonly RevisionField[]>(() => {
    const outcome = this.outcome();
    return outcome.kind === 'invalid' ? outcome.fields : [];
  });

  protected readonly differenceCents = computed(() => {
    const outcome = this.outcome();
    return outcome.kind === 'revision' ? outcome.revision.differenceCents : null;
  });

  /** The bracket of the formula with the numbers as Flie read them. */
  private bracket(revision: PriceRevision): string {
    const part = (values: RevisionPart | null): string[] =>
      values === null
        ? []
        : [
            `${this.number(values.weight)} × ${this.number(values.now)} / ${this.number(values.start)}`,
          ];
    return `(${[
      ...part(revision.wage),
      ...part(revision.material),
      this.number(revision.fixed),
    ].join(' + ')})`;
  }

  /** The calculation with the numbers as Flie read them, to check and to copy to an invoice. */
  protected readonly worked = computed(() => {
    const outcome = this.outcome();
    if (outcome.kind !== 'revision') return '';
    const { revision } = outcome;
    return `${this.money(revision.originalCents)} × ${this.bracket(revision)} = ${this.money(revision.originalCents)} × ${this.number(revision.factor)} = ${this.money(revision.revisedCents)}`;
  });

  /** Without the rounded factor, for a line on an invoice. */
  protected readonly shortWorked = computed(() => {
    const outcome = this.outcome();
    if (outcome.kind !== 'revision') return '';
    const { revision } = outcome;
    return `${this.money(revision.originalCents)} × ${this.bracket(revision)} = ${this.money(revision.revisedCents)}`;
  });

  protected label(field: RevisionField): string {
    return this.i18n.t(`priceRevision.${field}`);
  }

  protected type(field: RevisionField, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.typed.update((typed) => ({ ...typed, [field]: value }));
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected difference(cents: number): string {
    if (cents === 0) return this.i18n.t('priceRevision.same');
    return this.i18n.t(cents > 0 ? 'priceRevision.more' : 'priceRevision.less', {
      amount: this.money(Math.abs(cents)),
    });
  }

  private number(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), {
      maximumFractionDigits: REVISION_DECIMALS,
    }).format(value);
  }
}
