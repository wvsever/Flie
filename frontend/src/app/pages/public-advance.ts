import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type Signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import {
  amountText,
  formatRate,
  parseAmountCents,
  parseRateBasisPoints,
} from '../shared/quotations';
import { localToday } from '../shared/today';
import { REQUEST_LANGUAGES, type RequestLanguage } from './chain-request-text';
import { OfficePaper } from './office-paper';
import { advanceLetter } from './public-advance-letter';
import type { PublicAdvanceFacts } from './public-advance-rules';
import { advanceText, setOffLines } from './public-advance-text';

const EMPTY = {
  authorityKind: '',
  procedure: '',
  excludedKind: 'no',
  duration: '',
  documents: '',
  vat: '21',
  ownSetOff: 'no',
  higher: 'no',
  higherRate: '',
  askedOn: '',
  receivedOn: '',
  received: '',
};
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
const LOCALES: Readonly<Record<RequestLanguage, string>> = {
  nl: 'nl-BE',
  fr: 'fr-BE',
  en: 'en-GB',
};
/** Months typed with at most one decimal, as tenths. */
function parseTenths(text: string): number | null {
  const match = /^(\d{1,3})(?:[.,](\d))?$/.exec(text.trim());
  const tenths = match === null ? 0 : Number(match[1]) * 10 + Number(match[2] ?? 0);
  return tenths >= 1 && tenths <= 6000 ? tenths : null;
}

/**
 * The advance on a public works contract (BC81, ADR 0157), for administrators: what the office
 * reads in the contract documents, what the Act says about it as advice, the request to print,
 * and when the advance is taken back. Flie sends no request and books no money.
 */
@Component({
  selector: 'flie-public-advance',
  imports: [FormField, OfficePaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('publicAdvance.title') }}</h1>
        <p class="muted">{{ facts()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('publicAdvance.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (facts(); as facts) {
        <section class="card" aria-labelledby="advance-answer">
          <h2 id="advance-answer">{{ i18n.t('publicAdvance.answer') }}</h2>
          @if (text(); as text) {
            <p>
              <strong>{{ text.answer }}</strong>
            </p>
            <ul>
              @for (line of text.lines; track line) {
                <li>{{ line }}</li>
              }
            </ul>
          } @else {
            <p>{{ i18n.t('publicAdvance.none') }}</p>
          }
          @if (facts.size === null) {
            <p>
              <a routerLink="/settings/choices">{{ i18n.t('publicAdvance.chooseSize') }}</a>
            </p>
          }
          <p class="muted small">{{ i18n.t('publicAdvance.law') }}</p>
        </section>

        <section class="card" aria-labelledby="advance-facts">
          <h2 id="advance-facts">{{ i18n.t('publicAdvance.facts') }}</h2>
          <p class="muted small">{{ valueLine() }}</p>
          <form class="form" (submit)="save($event)">
            <flie-form-field
              name="authority"
              kind="select"
              [label]="i18n.t('publicAdvance.authority')"
              [options]="options.authority()"
              [value]="draft().authorityKind"
              (valueChange)="set('authorityKind', $event)"
            />
            <flie-form-field
              name="procedure"
              kind="select"
              [label]="i18n.t('publicAdvance.procedure')"
              [hint]="i18n.t('publicAdvance.procedureHint')"
              [options]="options.procedure()"
              [value]="draft().procedure"
              (valueChange)="set('procedure', $event)"
            />
            <flie-form-field
              name="duration"
              mode="decimal"
              [label]="i18n.t('publicAdvance.duration')"
              [hint]="i18n.t('publicAdvance.durationHint')"
              [max]="5"
              [value]="draft().duration"
              (valueChange)="set('duration', $event)"
            />
            <flie-form-field
              name="documents"
              mode="decimal"
              [label]="i18n.t('publicAdvance.documents')"
              [hint]="i18n.t('publicAdvance.documentsHint')"
              [max]="6"
              [value]="draft().documents"
              (valueChange)="set('documents', $event)"
            />
            <flie-form-field
              name="vat"
              kind="select"
              [label]="i18n.t('publicAdvance.vat')"
              [options]="options.vat()"
              [value]="draft().vat"
              (valueChange)="set('vat', $event)"
            />
            <flie-form-field
              name="excluded"
              kind="select"
              [label]="i18n.t('publicAdvance.excluded')"
              [options]="options.answers()"
              [value]="draft().excludedKind"
              (valueChange)="set('excludedKind', $event)"
            />
            <flie-form-field
              name="set-off"
              kind="select"
              [label]="i18n.t('publicAdvance.ownSetOff')"
              [options]="options.answers()"
              [value]="draft().ownSetOff"
              (valueChange)="set('ownSetOff', $event)"
            />
            <flie-form-field
              name="higher"
              kind="select"
              [label]="i18n.t('publicAdvance.higher')"
              [hint]="i18n.t('publicAdvance.higherHint')"
              [options]="options.answers()"
              [value]="draft().higher"
              (valueChange)="set('higher', $event)"
            />
            @if (draft().higher === 'yes') {
              <flie-form-field
                name="higher-rate"
                mode="decimal"
                [label]="i18n.t('publicAdvance.higherRate')"
                [hint]="i18n.t('publicAdvance.higherRateHint')"
                [max]="6"
                [value]="draft().higherRate"
                (valueChange)="set('higherRate', $event)"
              />
            }
            <flie-form-field
              name="asked"
              kind="date"
              [label]="i18n.t('publicAdvance.askedOn')"
              [hint]="i18n.t('publicAdvance.askedHint')"
              [max]="today()"
              [value]="draft().askedOn"
              (valueChange)="set('askedOn', $event)"
            />
            <flie-form-field
              name="received-on"
              kind="date"
              [label]="i18n.t('publicAdvance.receivedOn')"
              [max]="today()"
              [value]="draft().receivedOn"
              (valueChange)="set('receivedOn', $event)"
            />
            <flie-form-field
              name="received"
              mode="decimal"
              [label]="i18n.t('publicAdvance.received')"
              [max]="14"
              [value]="draft().received"
              (valueChange)="set('received', $event)"
            />
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                {{ i18n.t('common.save') }}
              </button>
              @if (facts.advance !== null) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  (click)="remove()"
                >
                  {{ i18n.t('records.remove') }}
                </button>
              }
            </p>
          </form>
        </section>

        @if (facts.advance !== null) {
          <section class="card" aria-labelledby="advance-set-off">
            <h2 id="advance-set-off">{{ i18n.t('publicAdvance.setOff') }}</h2>
            <ul data-set-off>
              @for (line of setOff(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('publicAdvance.setOff.hint') }}</p>
          </section>

          <section class="card" aria-labelledby="advance-letter">
            <h2 id="advance-letter">{{ i18n.t('publicAdvance.letter') }}</h2>
            <p class="muted small">{{ i18n.t('publicAdvance.letterHint') }}</p>
            <flie-form-field
              name="language"
              kind="select"
              [label]="i18n.t('publicAdvance.language')"
              [options]="languages()"
              [value]="language()"
              (valueChange)="setLanguage($event)"
            />
            <flie-office-paper
              [label]="i18n.t('publicAdvance.letter')"
              [paragraphs]="letter()"
              [attr.lang]="language()"
            />
          </section>
        }
      }
    </div>
  `,
})
export class PublicAdvancePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly facts = signal<PublicAdvanceFacts | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  private readonly chosen = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  private readonly recorded = computed(() => {
    const facts = this.facts();
    return facts === null || facts.advance === null ? null : { ...facts, advance: facts.advance };
  });
  /** What follows from what is stored, never from what is still being typed. */
  protected readonly text = computed(() => {
    const facts = this.recorded();
    return facts === null ? null : advanceText(facts, this.i18n);
  });
  protected readonly setOff = computed(() => {
    const facts = this.recorded();
    return facts === null ? [] : setOffLines(facts, this.i18n);
  });
  protected readonly valueLine = computed(() => {
    const cents = this.facts()?.valueCents ?? null;
    return cents === null
      ? this.i18n.t('publicAdvance.valueNone')
      : this.i18n.t('publicAdvance.value', { amount: formatEuro(cents, this.i18n.locale()) });
  });
  protected readonly options = {
    authority: this.choices([
      ['', 'records.unknown'],
      ['public', 'publicAdvance.authority.public'],
      ['other', 'publicAdvance.authority.other'],
    ]),
    procedure: this.choices([
      ['', 'records.unknown'],
      ['published', 'publicAdvance.procedure.published'],
      ['unpublished', 'publicAdvance.procedure.unpublished'],
      ['unpublished-other', 'publicAdvance.procedure.unpublishedOther'],
    ]),
    vat: this.choices([
      ['21', 'publicAdvance.vat.21'],
      ['12', 'publicAdvance.vat.12'],
      ['6', 'publicAdvance.vat.6'],
      ['0', 'publicAdvance.vat.0'],
      ['reverse', 'publicAdvance.vat.reverse'],
    ]),
    answers: this.choices([
      ['no', 'publicAdvance.no'],
      ['yes', 'publicAdvance.yes'],
    ]),
  };
  protected readonly languages = computed((): FieldOption[] =>
    REQUEST_LANGUAGES.map((value) => ({ value, label: this.i18n.t(`chain.request.${value}`) })),
  );
  protected readonly letter = computed((): readonly string[] => {
    const facts = this.recorded();
    const text = this.text();
    if (facts === null || text === null) return [];
    const language = this.language();
    const locale = LOCALES[language];
    const { amounts, basisPoints, higher, kind } = text.outcome;
    const { higherAdvance, higherBasisPoints } = facts.advance;
    // With the VAT charged by the authority two amounts are possible, so the office fills one in.
    const amount =
      higher?.grantedCents ?? (amounts.length === 1 ? amounts[0]?.amountCents : undefined);
    const rate = higherAdvance ? higherBasisPoints : basisPoints;
    return advanceLetter(
      {
        company: this.company.name(),
        authority: facts.authority,
        reference: facts.reference,
        project: facts.projectLabel,
        day: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
          new Date(`${this.today()}T00:00:00Z`),
        ),
        amount: amount === undefined ? null : formatEuro(amount, locale),
        percentage: rate === null ? null : formatRate(rate, locale),
        ground: higherAdvance ? 'higher' : kind === 'due' ? 'act' : 'documents',
      },
      language,
    );
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  private choices(rows: readonly (readonly [string, MessageKey])[]): Signal<FieldOption[]> {
    return computed((): FieldOption[] =>
      rows.map(([value, key]) => ({ value, label: this.i18n.t(key) })),
    );
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected setLanguage(value: string): void {
    this.chosen.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const durationTenths = draft.duration.trim() === '' ? null : parseTenths(draft.duration);
    const documents = draft.documents.trim() === '' ? null : parseRateBasisPoints(draft.documents);
    const higherAdvance = draft.higher === 'yes';
    const rateText = higherAdvance ? draft.higherRate.trim() : '';
    const higherBasisPoints = rateText === '' ? null : parseRateBasisPoints(rateText);
    const receivedCents = draft.received.trim() === '' ? null : parseAmountCents(draft.received);
    if (
      (draft.duration.trim() !== '' && durationTenths === null) ||
      (draft.documents.trim() !== '' && (documents === null || documents > 2000)) ||
      (rateText !== '' &&
        (higherBasisPoints === null || higherBasisPoints === 0 || higherBasisPoints > 5000)) ||
      (draft.received.trim() !== '' && receivedCents === null)
    ) {
      this.run.message.set({ text: this.i18n.t('publicAdvance.badValue'), error: true });
      return;
    }
    void this.run.do(
      () =>
        this.api.send('PUT', `/projects/${this.id()}/public-advance`, {
          version: this.facts()?.advance?.version ?? 0,
          authorityKind: draft.authorityKind || null,
          procedure: draft.procedure || null,
          excludedKind: draft.excludedKind === 'yes',
          durationTenths,
          documentsBasisPoints: documents === 0 ? null : documents,
          vat: draft.vat,
          ownSetOff: draft.ownSetOff === 'yes',
          higherAdvance,
          higherBasisPoints,
          askedOn: draft.askedOn || null,
          receivedOn: draft.receivedOn || null,
          receivedCents,
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('publicAdvance.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/public-advance`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const facts = await this.api.get<PublicAdvanceFacts>(`/projects/${this.id()}/public-advance`);
    const before = this.facts()?.advance?.version;
    this.facts.set(facts);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    const stored = facts.advance;
    if (before === stored?.version && this.draft() !== EMPTY) return;
    this.draft.set(
      stored === null
        ? EMPTY
        : {
            authorityKind: stored.authorityKind ?? '',
            procedure: stored.procedure ?? '',
            excludedKind: stored.excludedKind ? 'yes' : 'no',
            duration: stored.durationTenths === null ? '' : String(stored.durationTenths / 10),
            documents:
              stored.documentsBasisPoints === null ? '' : String(stored.documentsBasisPoints / 100),
            vat: stored.vat,
            ownSetOff: stored.ownSetOff ? 'yes' : 'no',
            higher: stored.higherAdvance ? 'yes' : 'no',
            higherRate:
              stored.higherBasisPoints === null ? '' : String(stored.higherBasisPoints / 100),
            askedOn: stored.askedOn ?? '',
            receivedOn: stored.receivedOn ?? '',
            received: stored.receivedCents === null ? '' : amountText(stored.receivedCents),
          },
    );
  }
}
