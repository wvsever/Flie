import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import { formatCompanyNumber } from './chain';
import { payments, type PaymentListing } from './counterparty-payment-rules';
import { OfficePaper } from './office-paper';
import {
  CLAIMANT_KINDS,
  declareBy,
  earlierClaims,
  HOLD_KINDS,
  holdState,
  owedTo,
  type HoldState,
  type PaymentHold,
  type PaymentHolds,
} from './payment-hold-rules';
import { holdSheet } from './payment-hold-sheet';
import type { ToPay } from './supplier-to-pay-rules';
import { readCompanyNumber } from './withholding-check-rules';

const EMPTY = {
  partyName: '',
  companyNumber: '',
  claimantKind: 'bailiff',
  claimant: '',
  reference: '',
  receivedOn: '',
  kind: 'hold',
  amount: '',
  declaredOn: '',
  closedOn: '',
};
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
const TONES: Readonly<Record<HoldState, string>> = {
  closed: 'active',
  declared: 'active',
  'no-day': 'pending',
  open: 'pending',
  passed: 'expired',
};

/**
 * Letters by which a creditor claims what the company owes to another company (BC82, ADR 0158),
 * for administrators, while the company keeps them: when the declaration is due, and the facts
 * for it from the supplier invoices and payments. Flie blocks no payment and sends nothing.
 */
@Component({
  selector: 'flie-payment-holds',
  imports: [FormField, OfficePaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .row-main {
      flex-basis: 20rem;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/withholding-checks">← {{ i18n.t('withholding.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('holds.title') }}</h1>
        <p class="muted">{{ i18n.t('holds.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (listed(); as listed) {
        @if (!listed.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('holds.off') }}
            @if (listed.holds.length > 0) {
              {{ i18n.t('holds.offLeft') }}
            }
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <p class="notice small" role="note">{{ i18n.t('holds.never') }}</p>
        }
        @if (listed.enabled || listed.holds.length > 0) {
          <section class="card" aria-labelledby="hold-list">
            <h2 id="hold-list">{{ i18n.t('holds.list') }}</h2>
            <ul class="rows">
              @for (hold of listed.holds; track hold.id) {
                <li class="row" data-hold>
                  <div class="row-main">
                    <span class="row-title">
                      {{ hold.partyName }}
                      <span class="badge" [attr.data-status]="status(hold).tone">{{
                        status(hold).text
                      }}</span>
                    </span>
                    <span class="row-meta">{{ meta(hold) }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="run.busy()"
                      [attr.aria-expanded]="sheet()?.id === hold.id"
                      [attr.aria-label]="named('holds.sheet', hold)"
                      (click)="toggleSheet(hold)"
                    >
                      {{ i18n.t('holds.sheet') }}
                    </button>
                    @if (listed.enabled) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="run.busy()"
                        [attr.aria-label]="named('holds.edit', hold)"
                        (click)="edit(hold)"
                      >
                        {{ i18n.t('holds.edit') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="run.busy()"
                      [attr.aria-label]="named('records.remove', hold)"
                      (click)="remove(hold)"
                    >
                      {{ i18n.t('records.remove') }}
                    </button>
                  </div>
                  @if (sheet(); as sheet) {
                    @if (sheet.id === hold.id) {
                      <div class="panel">
                        <flie-office-paper
                          [label]="i18n.t('holds.sheet')"
                          [paragraphs]="sheet.paragraphs"
                        />
                      </div>
                    }
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('holds.none') }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('holds.kept', { years: listed.years }) }}</p>
          </section>
        }
        @if (listed.enabled) {
          <section class="card" aria-labelledby="hold-form">
            <h2 id="hold-form" tabindex="-1">
              {{ i18n.t(editing() === null ? 'holds.add' : 'holds.change') }}
            </h2>
            <form class="form" (submit)="save($event)">
              <flie-form-field
                name="party"
                [label]="i18n.t('holds.partyName')"
                [hint]="i18n.t('holds.partyHint')"
                [required]="true"
                [max]="160"
                [value]="draft().partyName"
                (valueChange)="set('partyName', $event)"
              />
              <flie-form-field
                name="number"
                [label]="i18n.t('holds.companyNumber')"
                [required]="true"
                [max]="20"
                [value]="draft().companyNumber"
                (valueChange)="set('companyNumber', $event)"
              />
              <flie-form-field
                name="claimant-kind"
                kind="select"
                [label]="i18n.t('holds.claimantKind')"
                [options]="claimantKinds()"
                [value]="draft().claimantKind"
                (valueChange)="set('claimantKind', $event)"
              />
              <flie-form-field
                name="claimant"
                [label]="i18n.t('holds.claimant')"
                [required]="true"
                [max]="160"
                [value]="draft().claimant"
                (valueChange)="set('claimant', $event)"
              />
              <flie-form-field
                name="reference"
                [label]="i18n.t('holds.reference')"
                [max]="60"
                [value]="draft().reference"
                (valueChange)="set('reference', $event)"
              />
              <flie-form-field
                name="received"
                kind="date"
                [label]="i18n.t('holds.receivedOn')"
                [required]="true"
                [max]="today()"
                [value]="draft().receivedOn"
                (valueChange)="set('receivedOn', $event)"
              />
              <flie-form-field
                name="kind"
                kind="select"
                [label]="i18n.t('holds.kind')"
                [options]="holdKinds()"
                [value]="draft().kind"
                (valueChange)="set('kind', $event)"
              />
              <flie-form-field
                name="amount"
                mode="decimal"
                [label]="i18n.t('holds.amount')"
                [max]="14"
                [value]="draft().amount"
                (valueChange)="set('amount', $event)"
              />
              <flie-form-field
                name="declared"
                kind="date"
                [label]="i18n.t('holds.declaredOn')"
                [min]="draft().receivedOn"
                [max]="today()"
                [value]="draft().declaredOn"
                (valueChange)="set('declaredOn', $event)"
              />
              <flie-form-field
                name="closed"
                kind="date"
                [label]="i18n.t('holds.closedOn')"
                [hint]="i18n.t('holds.closedHint')"
                [min]="draft().receivedOn"
                [max]="today()"
                [value]="draft().closedOn"
                (valueChange)="set('closedOn', $event)"
              />
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="reset()">
                    {{ i18n.t('common.cancel') }}
                  </button>
                }
              </p>
            </form>
          </section>
          <p class="muted small">{{ i18n.t('holds.counted') }}</p>
          <p class="muted small">{{ i18n.t('holds.law') }}</p>
        }
      }
    </div>
  `,
})
export class PaymentHoldsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly listed = signal<PaymentHolds | null>(null);
  protected readonly editing = signal<PaymentHold | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** The one sheet that is open, so printing never prints two. */
  protected readonly sheet = signal<{ id: string; paragraphs: readonly string[] } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly claimantKinds = computed((): FieldOption[] =>
    CLAIMANT_KINDS.map((value) => ({ value, label: this.i18n.t(`holds.claimantKind.${value}`) })),
  );
  protected readonly holdKinds = computed((): FieldOption[] =>
    HOLD_KINDS.map((value) => ({ value, label: this.i18n.t(`holds.kind.${value}`) })),
  );
  /** Kept until the letter is saved or changed, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected set(field: keyof Draft, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected named(key: MessageKey, hold: PaymentHold): string {
    return `${this.i18n.t(key)}: ${hold.partyName}, ${hold.claimant}`;
  }

  protected status(hold: PaymentHold): { readonly text: string; readonly tone: string } {
    const state = holdState(hold, this.today());
    const day = hold.closedOn ?? hold.declaredOn ?? declareBy(hold);
    return {
      text: this.i18n.t(`holds.state.${state}`, {
        day: day === null ? '' : this.i18n.formatLocalDate(day),
      }),
      tone: TONES[state],
    };
  }

  protected meta(hold: PaymentHold): string {
    return [
      formatCompanyNumber(hold.companyNumber),
      hold.claimant,
      hold.reference ?? '',
      this.i18n.t('holds.received', { day: this.i18n.formatLocalDate(hold.receivedOn) }),
      hold.amountCents === null ? '' : formatEuro(hold.amountCents, this.i18n.locale()),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected edit(hold: PaymentHold): void {
    this.fill(hold);
    document.getElementById('hold-form')?.focus();
  }

  protected reset(): void {
    this.editing.set(null);
    this.draft.set(EMPTY);
    this.sendId = crypto.randomUUID();
  }

  private fill(hold: PaymentHold): void {
    this.editing.set(hold);
    this.draft.set({
      partyName: hold.partyName,
      companyNumber: formatCompanyNumber(hold.companyNumber),
      claimantKind: hold.claimantKind,
      claimant: hold.claimant,
      reference: hold.reference ?? '',
      receivedOn: hold.receivedOn,
      kind: hold.kind,
      amount: hold.amountCents === null ? '' : amountText(hold.amountCents),
      declaredOn: hold.declaredOn ?? '',
      closedOn: hold.closedOn ?? '',
    });
  }

  /** Reads what the company owes only when the office asks for the sheet. */
  protected async toggleSheet(hold: PaymentHold): Promise<void> {
    if (this.sheet()?.id === hold.id) {
      this.sheet.set(null);
      return;
    }
    this.run.busy.set(true);
    this.run.message.set(null);
    try {
      const [toPay, paid] = await Promise.all([
        this.api.get<ToPay>('/supplier-invoices-to-pay'),
        this.api.get<PaymentListing>(`/counterparty-payments?companyNumber=${hold.companyNumber}`),
      ]);
      this.sheet.set({
        id: hold.id,
        paragraphs: holdSheet(
          hold,
          {
            company: this.company.name(),
            today: this.today(),
            owed: owedTo(hold.companyNumber, toPay),
            paid: payments(paid.entries)
              .map(({ current }) => current)
              .filter(({ paidOn, amountCents }) => paidOn >= hold.receivedOn && amountCents > 0),
            earlier: earlierClaims(hold, this.listed()?.holds ?? []),
            cut: toPay.truncated || paid.truncated,
          },
          this.i18n,
        ),
      });
    } catch {
      this.run.message.set({ text: this.i18n.t('holds.sheetFailed'), error: true });
    }
    this.run.busy.set(false);
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const editing = this.editing();
    const companyNumber = readCompanyNumber(draft.companyNumber);
    const amountCents = draft.amount.trim() === '' ? null : parseAmountCents(draft.amount);
    if (companyNumber === null || (draft.amount.trim() !== '' && amountCents === null)) {
      this.run.message.set({ text: this.i18n.t('holds.badValue'), error: true });
      return;
    }
    const fields = {
      partyName: draft.partyName.trim(),
      companyNumber,
      claimantKind: draft.claimantKind,
      claimant: draft.claimant.trim(),
      reference: draft.reference.trim() || null,
      receivedOn: draft.receivedOn,
      kind: draft.kind,
      amountCents,
      declaredOn: draft.declaredOn || null,
      closedOn: draft.closedOn || null,
    };
    const saved = await this.run.do(async () => {
      if (editing === null)
        await this.api.send('POST', '/payment-holds', { id: this.sendId, ...fields });
      else
        await this.api.send('PUT', `/payment-holds/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
    }, 'records.saved');
    if (saved) this.reset();
  }

  protected async remove(hold: PaymentHold): Promise<void> {
    if (!window.confirm(this.i18n.t('holds.confirmRemove', { name: hold.partyName }))) return;
    await this.run.do(
      () => this.api.send('DELETE', `/payment-holds/${hold.id}`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const listed = await this.api.get<PaymentHolds>('/payment-holds');
    this.listed.set(listed);
    // What a sheet says may be out of date once something was saved.
    this.sheet.set(null);
    const before = this.editing();
    if (before === null) return;
    const now = listed.holds.find(({ id }) => id === before.id) ?? null;
    if (now === null) this.reset();
    // Somebody else saved it meanwhile: the next try starts from what is stored.
    else if (!sameStored(now, before)) this.fill(now);
  }
}
