import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField } from '../shared/form-field';
import { OfficePaper } from './office-paper';
import { proofTexts, type Shortcoming } from './shortcoming-rules';

const LETTERS = ['notice', 'suspend', 'replace'] as const;
type Letter = (typeof LETTERS)[number];
/** Left open on paper, to write by hand. */
const BLANK = '…………………………';

/**
 * Draft letters to a party who does not deliver (BC86, ADR 0146): the formal notice, and drafts to
 * suspend payment or to replace the party, each under the law's own condition. The reason typed
 * here is on the paper only. Flie sends nothing and does not say whether a measure is allowed.
 */
@Component({
  selector: 'flie-shortcoming-letter',
  imports: [FormField, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>{{ i18n.t('shortcoming.letters') }}</h3>
    <div class="row-actions">
      @for (each of letters; track each) {
        <button
          type="button"
          class="btn btn-secondary"
          [attr.aria-expanded]="letter() === each"
          (click)="letter.set(letter() === each ? null : each)"
        >
          {{ title(each) }}
        </button>
      }
    </div>
    @if (letter(); as letter) {
      <p class="notice small" role="note" data-condition>{{ condition(letter) }}</p>
      @if (letter !== 'notice') {
        <flie-form-field
          [name]="'reason' + file().id"
          kind="area"
          [label]="i18n.t('shortcoming.reason')"
          [hint]="i18n.t('shortcoming.reasonHint')"
          [max]="1000"
          [value]="reason()"
          (valueChange)="reason.set($event)"
        />
      }
      <flie-office-paper [label]="title(letter)" [paragraphs]="paragraphs()" />
    }
  `,
})
export class ShortcomingLetter {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly file = input.required<Shortcoming>();
  readonly today = input.required<string>();
  protected readonly letters = LETTERS;
  protected readonly letter = signal<Letter | null>(null);
  protected readonly reason = linkedSignal<Letter | null, string>({
    source: this.letter,
    computation: () => '',
  });

  protected title(letter: Letter): string {
    return this.i18n.t(`shortcoming.letter.${letter}`);
  }

  protected condition(letter: Letter): string {
    return this.i18n.t(`shortcoming.condition.${letter}`);
  }

  protected readonly paragraphs = computed((): string[] => {
    const file = this.file();
    const letter = this.letter() ?? 'notice';
    const t = this.i18n.t.bind(this.i18n);
    const day = (value: string | null): string =>
      value === null ? BLANK : this.i18n.formatLocalDate(value);
    const lines = (head: string, items: readonly string[]): string[] =>
      items.length === 0 ? [] : [[head, ...items.map((item) => `- ${item}`)].join('\n')];
    const { days, snags, goods } = proofTexts(file.proof, this.i18n);
    return [
      `${this.company.name()}\n${day(this.today())}`,
      t('shortcoming.doc.to', { name: file.partyName }),
      t(`shortcoming.doc.${letter}`, { site: file.siteLabel }),
      ...(file.agreed === null ? [] : [t('shortcoming.doc.agreed', { text: file.agreed })]),
      t('shortcoming.doc.missing', { date: day(file.since), text: file.missing }),
      ...lines(t('shortcoming.doc.days'), days),
      ...lines(t('shortcoming.doc.snags'), snags),
      ...lines(t('shortcoming.doc.goods'), goods),
      ...(letter === 'notice'
        ? [t('shortcoming.doc.demand', { term: day(file.termOn) }), t('shortcoming.doc.rights')]
        : [
            t('shortcoming.doc.noticed', { sent: day(file.sentOn), term: day(file.termOn) }),
            t(`shortcoming.doc.${letter}Text`, { reason: this.reason().trim() || BLANK }),
          ]),
      `${t('shortcoming.doc.sign')}\n${BLANK}`,
    ];
  });
}
