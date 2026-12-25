import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { holdFocus } from '../shared/focus';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import {
  ANSWERS,
  BREYNE_ITEMS,
  contractNotes,
  ITEM_ARTICLES,
  type Answer,
  type BreyneItem,
  type ContractChecks,
  type ContractNote,
  type ContractRecord,
  type ItemState,
} from './contract-check-rules';

type Fact = 'architectRequired' | 'breyne' | 'offPremises' | 'newOrConverted' | 'urgentRepair';
type Amount = 'depositCents' | 'worksDoneCents' | 'askedCents';
type Day =
  | 'certificateGivenOn'
  | 'signedOn'
  | 'conditionMetOn'
  | 'guaranteeProofOn'
  | 'provisionalOn'
  | 'firstReleaseOn'
  | 'finalOn'
  | 'secondReleaseOn'
  | 'withdrawalInfoOn'
  | 'earlyStartAskedOn'
  | 'withdrawnOn';

const AMOUNTS: readonly Amount[] = ['depositCents', 'worksDoneCents', 'askedCents'];

/**
 * Checks on a contract with a private customer, on the quotation page (BC24, ADR 0087). An
 * administrator answers what applies; the advice follows while typing, from versioned rules with
 * their source. Questions that do not matter for the answers given stay hidden and keep what was
 * recorded. Nothing here stops the quotation.
 */
@Component({
  selector: 'flie-contract-checks',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .contract-notes {
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }
    .contract-notes li {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
    }
    .contract-notes p {
      margin: 0.25rem 0 0;
    }
    .contract-items {
      display: grid;
      gap: 0.75rem;
    }
  `,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('contract.title')">
      <h2>{{ i18n.t('contract.title') }}</h2>
      <p class="muted small">{{ i18n.t('contract.intro') }}</p>
      @if (notice(); as notice) {
        <p
          id="contract-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (draft(); as draft) {
        <ul class="contract-notes" data-contract-notes>
          @for (note of notes(); track note.id) {
            <li [attr.data-note]="note.id">
              <span class="badge">{{ i18n.t(toneKey(note)) }}</span>
              <p>{{ text(note) }}</p>
              @if (note.id === 'insurance-missing') {
                <p>
                  <a routerLink="/quotations">{{ i18n.t('contract.insurance.link') }}</a>
                </p>
              }
              <p class="small muted">{{ source(note) }}</p>
            </li>
          }
        </ul>
        <form class="form" (submit)="$event.preventDefault(); save()">
          @for (fact of facts(); track fact) {
            <div class="field">
              <label class="field-label" [for]="'contract-' + fact">{{
                i18n.t(factKey(fact))
              }}</label>
              <select
                [id]="'contract-' + fact"
                [attr.aria-describedby]="'contract-hint-' + fact"
                (change)="set(fact, $any($event.target).value || null)"
              >
                <option value="" [selected]="draft[fact] === null">
                  {{ i18n.t('contract.unrecorded') }}
                </option>
                @for (answer of answers; track answer) {
                  <option [value]="answer" [selected]="draft[fact] === answer">
                    {{ i18n.t(answerKey(answer)) }}
                  </option>
                }
              </select>
              <span class="muted small" [id]="'contract-hint-' + fact">{{
                i18n.t(factHintKey(fact))
              }}</span>
            </div>
          }
          @if (draft.breyne === 'yes') {
            <fieldset class="contract-items">
              <legend class="field-label">{{ i18n.t('contract.items.title') }}</legend>
              @for (item of items; track item) {
                <div class="field">
                  <label class="field-label" [for]="'contract-item-' + item">{{
                    itemLabel(item)
                  }}</label>
                  <select
                    [id]="'contract-item-' + item"
                    (change)="setItem(item, $any($event.target).value)"
                  >
                    <option value="" [selected]="draft.breyneItems[item] === undefined">
                      {{ i18n.t('contract.unrecorded') }}
                    </option>
                    <option value="present" [selected]="draft.breyneItems[item] === 'present'">
                      {{ i18n.t('contract.item.present') }}
                    </option>
                    <option value="missing" [selected]="draft.breyneItems[item] === 'missing'">
                      {{ i18n.t('contract.item.missing') }}
                    </option>
                  </select>
                </div>
              }
            </fieldset>
            <div class="form-row">
              @for (amount of amounts; track amount) {
                <div class="field grow">
                  <label class="field-label" [for]="'contract-' + amount">{{
                    i18n.t(factKey(amount))
                  }}</label>
                  <input
                    [id]="'contract-' + amount"
                    inputmode="decimal"
                    autocomplete="off"
                    [value]="typed()[amount]"
                    (input)="type(amount, $any($event.target).value)"
                  />
                </div>
              }
            </div>
            <div class="field">
              <label class="field-label" for="contract-guarantee">{{
                i18n.t('contract.fact.guarantee')
              }}</label>
              <select
                id="contract-guarantee"
                (change)="set('guarantee', $any($event.target).value || null)"
              >
                <option value="" [selected]="draft.guarantee === null">
                  {{ i18n.t('contract.unrecorded') }}
                </option>
                <option value="deposit" [selected]="draft.guarantee === 'deposit'">
                  {{ i18n.t('contract.guarantee.deposit') }}
                </option>
                <option value="completion" [selected]="draft.guarantee === 'completion'">
                  {{ i18n.t('contract.guarantee.completion') }}
                </option>
              </select>
            </div>
          }
          @if (days().length > 0) {
            <div class="form-row">
              @for (day of days(); track day) {
                <div class="field grow">
                  <label class="field-label" [for]="'contract-' + day">{{
                    i18n.t(factKey(day))
                  }}</label>
                  <input
                    type="date"
                    [id]="'contract-' + day"
                    [value]="draft[day] ?? ''"
                    (input)="set(day, $any($event.target).value || null)"
                  />
                </div>
              }
            </div>
          }
          @if (draft.offPremises === 'yes' && draft.withdrawnOn !== null) {
            <flie-form-field
              name="contract-done"
              kind="number"
              [min]="0"
              [max]="100"
              [label]="i18n.t('contract.fact.donePercent')"
              [hint]="i18n.t('contract.hint.donePercent')"
              [value]="draft.donePercent === null ? '' : '' + draft.donePercent"
              (valueChange)="setShare($event)"
            />
          }
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('contract.save') }}
          </button>
        </form>
      }
    </section>
  `,
})
export class ContractChecksCard implements OnInit {
  readonly quotationId = input.required<string>();
  /** The shown version's total including tax. */
  readonly priceCents = input.required<number>();
  /** What is stored, each time it is read or saved, for the customer copy. */
  readonly recorded = output<ContractRecord>();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly answers = ANSWERS;
  protected readonly items = BREYNE_ITEMS;
  protected readonly amounts = AMOUNTS;
  private readonly record = signal<ContractRecord | null>(null);
  protected readonly draft = signal<ContractChecks | null>(null);
  protected readonly typed = signal<Record<Amount, string>>({
    depositCents: '',
    worksDoneCents: '',
    askedCents: '',
  });
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  /** The questions on a new building and an urgent repair only matter for a contract signed away from the premises. */
  protected readonly facts = computed<Fact[]>(() => [
    'architectRequired',
    'breyne',
    'offPremises',
    ...(this.draft()?.offPremises === 'yes' ? (['newOrConverted', 'urgentRepair'] as const) : []),
  ]);

  /** The dates the answers given make relevant, in the order they happen. */
  protected readonly days = computed<Day[]>(() => {
    const draft = this.draft();
    if (draft === null) return [];
    const breyne = draft.breyne === 'yes';
    const deposit = breyne && draft.guarantee === 'deposit';
    const away = draft.offPremises === 'yes';
    const shown: readonly (readonly [Day, boolean])[] = [
      ['signedOn', breyne || away],
      ['withdrawalInfoOn', away],
      ['earlyStartAskedOn', away],
      ['withdrawnOn', away],
      ['conditionMetOn', breyne],
      ['guaranteeProofOn', breyne],
      ['certificateGivenOn', draft.architectRequired === 'yes'],
      ['provisionalOn', breyne],
      ['firstReleaseOn', deposit],
      ['finalOn', breyne],
      ['secondReleaseOn', deposit],
    ];
    return shown.filter(([, relevant]) => relevant).map(([day]) => day);
  });

  protected readonly notes = computed<ContractNote[]>(() => {
    const draft = this.draft();
    if (draft === null) return [];
    return contractNotes(
      draft,
      this.record()?.insurance != null,
      this.priceCents(),
      localToday(this.company.timeZone()),
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  protected factKey(name: Fact | Amount | Day): MessageKey {
    return `contract.fact.${name}`;
  }

  protected factHintKey(fact: Fact): MessageKey {
    return `contract.hint.${fact}`;
  }

  protected answerKey(answer: Answer): MessageKey {
    return `contract.answer.${answer}`;
  }

  protected toneKey(note: ContractNote): MessageKey {
    return `contract.tone.${note.tone}`;
  }

  protected itemLabel(item: BreyneItem): string {
    return `${this.i18n.t(`contract.item.${item}`)} (${this.i18n.t('contract.article', { article: ITEM_ARTICLES[item] })})`;
  }

  protected source(note: ContractNote): string {
    return `${this.i18n.t(`contract.source.${note.source}`)}, ${this.i18n.t('contract.article', { article: note.article })}`;
  }

  protected text(note: ContractNote): string {
    const values: Record<string, string> = {};
    for (const [name, cents] of Object.entries(note.amounts ?? {}))
      values[name] = formatEuro(cents, this.i18n.locale());
    for (const [name, date] of Object.entries(note.dates ?? {}))
      values[name] = this.i18n.formatLocalDate(date);
    if (note.items !== undefined)
      values['items'] = note.items.map((item) => this.i18n.t(`contract.item.${item}`)).join('; ');
    const insurance = this.record()?.insurance;
    if (note.id === 'insurance-mention' && insurance != null) {
      values['insurer'] = insurance.insurerName;
      values['number'] = insurance.insurerNumber;
      values['policy'] = insurance.policyNumber;
    }
    return this.i18n.t(`contract.note.${note.id}`, values);
  }

  protected set(field: Fact | Day | 'guarantee', value: string | null): void {
    this.draft.update((draft) => (draft === null ? null : { ...draft, [field]: value }));
  }

  protected setShare(value: string): void {
    const donePercent = value.trim() === '' ? null : Number(value);
    this.draft.update((draft) => (draft === null ? null : { ...draft, donePercent }));
  }

  protected setItem(item: BreyneItem, state: ItemState | ''): void {
    this.draft.update((draft) => {
      if (draft === null) return null;
      // An item without an answer is left out of the request, so it is stored as not recorded.
      const breyneItems = { ...draft.breyneItems, [item]: state === '' ? undefined : state };
      return { ...draft, breyneItems };
    });
  }

  /** An amount that cannot be read counts as not recorded in the advice; saving refuses it. */
  protected type(amount: Amount, value: string): void {
    this.typed.update((typed) => ({ ...typed, [amount]: value }));
    this.draft.update((draft) =>
      draft === null ? null : { ...draft, [amount]: parseAmountCents(value) },
    );
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    const record = this.record();
    if (draft === null || record === null || this.busy()) return;
    const typed = this.typed();
    if (AMOUNTS.some((amount) => typed[amount].trim() !== '' && draft[amount] === null)) {
      this.notice.set({ text: this.i18n.t('contract.badAmount'), error: true });
      return;
    }
    const restore = holdFocus(() => document.getElementById('contract-notice'));
    this.busy.set(true);
    try {
      const checks = await this.api.send<ContractChecks>(
        'PUT',
        `/quotations/${this.quotationId()}/contract-checks`,
        draft,
      );
      this.show({ ...record, checks });
      this.notice.set({ text: this.i18n.t('contract.saved'), error: false });
    } catch (error: unknown) {
      const stale = error instanceof ApiError && error.reason === 'stale-version';
      if (stale) await this.load();
      this.fail(error, stale);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private show(record: ContractRecord): void {
    this.record.set(record);
    this.draft.set(record.checks);
    const text = (cents: number | null): string => (cents === null ? '' : amountText(cents));
    this.typed.set({
      depositCents: text(record.checks.depositCents),
      worksDoneCents: text(record.checks.worksDoneCents),
      askedCents: text(record.checks.askedCents),
    });
    this.recorded.emit(record);
  }

  private async load(): Promise<void> {
    try {
      this.show(
        await this.api.get<ContractRecord>(`/quotations/${this.quotationId()}/contract-checks`),
      );
    } catch (error: unknown) {
      this.fail(error, false);
    }
  }

  private fail(error: unknown, stale: boolean): void {
    let key: MessageKey = 'error.generic';
    if (stale) key = 'contract.stale';
    else if (error instanceof ApiError) key = error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
