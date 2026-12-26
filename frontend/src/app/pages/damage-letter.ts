import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { OfficePaper } from './office-paper';
import type { CompanyPaper, DamageFile } from './office-rules';

/** Left open on paper, to write by hand. */
const BLANK = '…………………………';

/**
 * A draft letter to the insurer from a damage file (BC73, ADR 0139): the report while no day of
 * telling the insurer is recorded, and a question about the claim after that. Only what the office
 * typed is in it. Flie sends nothing and does not say whether the policy covers the damage.
 */
@Component({
  selector: 'flie-damage-letter',
  imports: [OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>{{ title() }}</h3>
    <p class="small muted">{{ i18n.t('damage.letterHint') }}</p>
    <flie-office-paper [label]="title()" [paragraphs]="paragraphs()" />
  `,
})
export class DamageLetter {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly file = input.required<DamageFile>();
  /** The policy of the file, when there is one. */
  readonly policy = input.required<CompanyPaper | null>();
  /** The vehicle and the tool the file names. */
  readonly items = input.required<readonly string[]>();
  readonly photos = input.required<number>();
  readonly today = input.required<string>();

  private readonly kind = computed(() => (this.file().reportedOn === null ? 'report' : 'ask'));
  protected readonly title = computed(() => this.i18n.t(`damage.letter.${this.kind()}`));

  protected readonly paragraphs = computed((): string[] => {
    const file = this.file();
    const policy = this.policy();
    const t = this.i18n.t.bind(this.i18n);
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    const what = t(`damage.kind.${file.kind}`);
    const happened = [day(file.happenedOn), file.happenedAt, file.place]
      .filter((part) => part !== null)
      .join(', ');
    const signed = `${t('damage.doc.sign')}\n${BLANK}`;
    const head = [
      `${this.company.name()}\n${day(this.today())}`,
      t('damage.doc.to', { name: policy?.otherParty ?? BLANK }),
      [
        t('damage.doc.policy', { number: policy?.reference ?? BLANK }),
        ...(file.claimNumber === null ? [] : [t('damage.doc.claim', { number: file.claimNumber })]),
      ].join('\n'),
    ];
    if (file.reportedOn !== null)
      return [
        ...head,
        t('damage.doc.told', { date: day(file.reportedOn), what, happened }),
        ...(file.claimNumber === null ? [t('damage.doc.askNumber')] : []),
        t(file.paidCents === null ? 'damage.doc.askDecision' : 'damage.doc.askRest', {
          amount: formatEuro(file.paidCents ?? 0, this.i18n.locale()),
        }),
        signed,
      ];
    return [
      ...head,
      t('damage.doc.report', { what, happened }),
      file.description,
      ...(this.items().length === 0
        ? []
        : [t('damage.doc.items', { names: this.items().join(', ') })]),
      ...(file.policeReference === null
        ? []
        : [t('damage.doc.police', { number: file.policeReference })]),
      ...(file.estimatedCents === null
        ? []
        : [
            t('damage.doc.estimated', {
              amount: formatEuro(file.estimatedCents, this.i18n.locale()),
            }),
          ]),
      ...(this.photos() === 0 ? [] : [t('damage.doc.photos', { count: this.photos() })]),
      t('damage.doc.confirm'),
      signed,
    ];
  });
}
