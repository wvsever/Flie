import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { printsInsurance, withdrawalApplies, type ContractRecord } from './contract-check-rules';
import {
  WITHDRAWAL_EFFECTS,
  WITHDRAWAL_EFFECTS_TITLE,
  WITHDRAWAL_FORM,
  WITHDRAWAL_FORM_FOOTNOTE,
  WITHDRAWAL_FORM_HINT,
  WITHDRAWAL_FORM_TITLE,
  WITHDRAWAL_INSTRUCTIONS,
  WITHDRAWAL_TITLE,
} from './withdrawal-text';

/** Left open on paper: Flie holds no telephone number or e-mail address of the company. */
const BLANK = '…………………………';

/**
 * What the saved contract checks add to the printed customer copy (BC24, ADR 0087): the ten-year
 * insurance mention, and the withdrawal instructions with the model form. Neither is printed
 * while the answer it depends on is not recorded.
 */
@Component({
  selector: 'flie-contract-copy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    @media print {
      .no-print {
        display: none;
      }
    }
  `,
  template: `
    @if (insurance(); as insurance) {
      <p data-copy="insurance">
        {{
          i18n.t('contract.copy.insurance', {
            insurer: insurance.insurerName,
            number: insurance.insurerNumber,
            policy: insurance.policyNumber,
          })
        }}
      </p>
    }
    @if (withdrawal()) {
      <p class="small muted no-print">{{ i18n.t('contract.copy.dutchOnly') }}</p>
      <div data-copy="withdrawal" lang="nl">
        <h3>{{ title }}</h3>
        @for (line of instructions(); track $index) {
          <p class="small">{{ line }}</p>
        }
        <h3>{{ effectsTitle }}</h3>
        @for (line of effects; track $index) {
          <p class="small">{{ line }}</p>
        }
        <h3>{{ formTitle }}</h3>
        <p class="small">{{ formHint }}</p>
        <ul class="small">
          @for (line of form(); track $index) {
            <li>{{ line }}</li>
          }
        </ul>
        <p class="small">{{ footnote }}</p>
      </div>
    }
  `,
})
export class ContractCopy {
  readonly record = input.required<ContractRecord>();
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  protected readonly title = WITHDRAWAL_TITLE;
  protected readonly effectsTitle = WITHDRAWAL_EFFECTS_TITLE;
  protected readonly effects = WITHDRAWAL_EFFECTS;
  protected readonly formTitle = WITHDRAWAL_FORM_TITLE;
  protected readonly formHint = WITHDRAWAL_FORM_HINT;
  protected readonly footnote = WITHDRAWAL_FORM_FOOTNOTE;

  protected readonly insurance = computed(() =>
    printsInsurance(this.record()) ? this.record().insurance : null,
  );
  protected readonly withdrawal = computed(() => withdrawalApplies(this.record().checks));

  /** The company as its invoices name it, with room for what Flie does not hold. */
  private readonly details = computed(() => {
    const seller = this.record().seller;
    const address = seller?.address.trim().replace(/\s*\n\s*/g, ', ') ?? '';
    return { name: seller?.name || this.company.name(), address: address || BLANK };
  });
  protected readonly instructions = computed(() => {
    const { name, address } = this.details();
    return WITHDRAWAL_INSTRUCTIONS.map((line) =>
      line.replace('{company}', `${name}, ${address}, tel. ${BLANK}, e-mail ${BLANK}`),
    );
  });
  protected readonly form = computed(() => {
    const { name, address } = this.details();
    return WITHDRAWAL_FORM.map((line) =>
      line.replace('{company}', `${name}, ${address}, e-mail ${BLANK}`),
    );
  });
}
