import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { bankruptcyOf, type BankruptParty } from './bankruptcy-rules';

/** The parties with an open file, or that they could not be read. */
export type BankruptParties = readonly BankruptParty[] | 'failed';

/** Read once by a page that shows the warning for many companies, or for a name being typed. */
export async function readBankruptParties(api: Api): Promise<BankruptParties> {
  try {
    return (await api.get<{ parties: readonly BankruptParty[] }>('/bankruptcy-files/parties'))
      .parties;
  } catch {
    return 'failed';
  }
}

const TEXTS = {
  pay: 'bankruptcy.warningPay',
  collect: 'bankruptcy.warningCollect',
  deal: 'bankruptcy.warningDeal',
} as const;

/**
 * Says that the office keeps an open bankruptcy file about this company (BC77, ADR 0136), before it
 * is paid or reminded, or before the office orders from it or hires it. It blocks nothing, and says so when it could not look. It knows only the
 * files the office made itself, so showing nothing is no sign that a company is not bankrupt.
 */
@Component({
  selector: 'flie-bankruptcy-warning',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (text(); as text) {
      <p class="notice" aria-live="polite" data-bankruptcy-warning>
        {{ text }}
        <a routerLink="/invoices/bankruptcies">{{ i18n.t('bankruptcy.title') }}</a>
      </p>
    }
  `,
})
export class BankruptcyWarning {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly side = input.required<keyof typeof TEXTS>();
  /** A company or VAT number, or null when it is not known. */
  readonly companyNumber = input.required<string | null>();
  readonly name = input('');
  /** What the page read itself; null while it reads. Left out, the warning reads for its company. */
  readonly known = input<BankruptParties | null | undefined>(undefined);
  private readonly own = signal<BankruptParties | null>(null);
  private readonly parties = computed(() => {
    const known = this.known();
    return known === undefined ? this.own() : known;
  });
  /** Whom the question is about; a name being typed beside a number asks nothing new. */
  private readonly key = computed(() => this.companyNumber() ?? this.name().trim());
  protected readonly text = computed(() => {
    const parties = this.parties();
    if (this.key() === '' || parties === null) return null;
    if (parties === 'failed') return this.i18n.t('bankruptcy.warningFailed');
    const found = bankruptcyOf({ companyNumber: this.companyNumber(), name: this.name() }, parties);
    return found === null
      ? null
      : this.i18n.t(TEXTS[this.side()], {
          day: this.i18n.formatLocalDate(found.judgmentOn),
        });
  });

  constructor() {
    let asked = '';
    // Read again for each company chosen, so a file added meanwhile is not missed.
    effect(() => {
      const key = this.key();
      if (this.known() !== undefined || key === '' || key === asked) return;
      asked = key;
      void readBankruptParties(this.api).then((parties) => {
        this.own.set(parties);
      });
    });
  }
}
