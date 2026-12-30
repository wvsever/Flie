import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { localToday } from '../shared/today';
import type { AnsweredInvoice, AnswerList } from './invoice-contest-rules';

const PARTS = ['waiting', 'draft', 'contested', 'done'] as const;
type Part = (typeof PARTS)[number];

/** A dispute ends when the two agreed, a person approved the invoice, or nothing is left of it. */
function partOf({ waiting, answer, approval, openCents }: AnsweredInvoice): Part {
  if (answer?.answer === 'contested' && answer.answeredOn === null) return 'draft';
  if (waiting) return 'waiting';
  return answer?.answer === 'contested' &&
    answer.solvedOn === null &&
    approval !== 'approved' &&
    openCents > 0
    ? 'contested'
    : 'done';
}

/**
 * Supplier invoices to approve or contest (BC124, ADR 0226), for administrators: those that waited
 * as many days as the company chose, letters not sent yet, and what was answered.
 */
@Component({
  selector: 'flie-invoice-answers',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('contest.listTitle') }}</h1>
        <p class="muted">{{ i18n.t('contest.listHint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices">{{
            i18n.t('supplierInvoices.title')
          }}</a>
          ·
          <a routerLink="/withholding-checks/supplier-invoices/to-pay">{{
            i18n.t('toPay.title')
          }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (listed(); as listed) {
        <p class="notice small" role="note" data-days>
          {{
            listed.days === 0
              ? i18n.t('contest.daysOff')
              : i18n.t('contest.days', { days: listed.days })
          }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
        @for (part of parts(); track part.name) {
          <section
            class="card"
            [attr.aria-labelledby]="'answers-' + part.name"
            [attr.data-part]="part.name"
          >
            <h2 [id]="'answers-' + part.name">{{ i18n.t(part.title) }}</h2>
            <ul class="rows">
              @for (item of part.items; track item.id) {
                <li class="row" [attr.data-invoice]="item.number">
                  <div class="row-main">
                    <span class="row-title">{{ item.supplierName }} · {{ item.number }}</span>
                    <span class="row-meta">{{ meta(item) }}</span>
                  </div>
                  <div class="row-actions">
                    <a
                      class="btn btn-secondary"
                      [routerLink]="[
                        '/withholding-checks/supplier-invoices',
                        item.id,
                        part.name === 'waiting' ? 'order' : 'contest',
                      ]"
                      [attr.aria-label]="
                        i18n.t(
                          part.name === 'waiting' ? 'invoiceOrder.openNamed' : 'contest.openNamed',
                          { number: item.number }
                        )
                      "
                      >{{
                        i18n.t(part.name === 'waiting' ? 'invoiceOrder.open' : 'contest.open')
                      }}</a
                    >
                    @if (part.name === 'waiting') {
                      <a
                        class="btn btn-secondary"
                        [routerLink]="['/withholding-checks/supplier-invoices', item.id, 'contest']"
                        [attr.aria-label]="i18n.t('contest.startNamed', { number: item.number })"
                        >{{ i18n.t('contest.start') }}</a
                      >
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('contest.agreeNamed', { number: item.number })"
                        (click)="agree(item)"
                      >
                        {{ i18n.t('contest.agree') }}
                      </button>
                    }
                  </div>
                </li>
              }
            </ul>
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('contest.none') }}</p>
        }
      }
    </div>
  `,
})
export default class InvoiceAnswers implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly listed = signal<AnswerList | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly parts = computed(() =>
    PARTS.map((name) => ({
      name,
      title: `contest.part.${name}` as const,
      items: (this.listed()?.invoices ?? []).filter((item) => partOf(item) === name),
    })).filter(({ items }) => items.length > 0),
  );

  ngOnInit(): void {
    void this.run(() => Promise.resolve());
  }

  protected meta(item: AnsweredInvoice): string {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    const { answer } = item;
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    return [
      day(item.issuedOn),
      this.i18n.t('toPay.gross', { amount: euro(item.totalCents) }),
      this.i18n.t('contest.recorded', {
        day: this.i18n.formatDate(item.recordedAt, this.company.timeZone(), 'short'),
      }),
      ...(item.disputedNowCents > 0
        ? [this.i18n.t('contest.inDispute', { amount: euro(item.disputedNowCents) })]
        : []),
      ...(answer === null || answer.answeredOn === null
        ? []
        : [
            this.i18n.t(answer.answer === 'agreed' ? 'contest.agreedOn' : 'contest.contestedOn', {
              day: day(answer.answeredOn),
            }),
          ]),
      ...(answer?.solvedOn ? [this.i18n.t('contest.solved', { day: day(answer.solvedOn) })] : []),
    ].join(' · ');
  }

  protected agree(item: AnsweredInvoice): Promise<void> {
    return this.run(async () => {
      await this.api.send('PUT', `/supplier-invoices/${item.id}/answer`, {
        version: item.answer?.version ?? 0,
        answer: 'agreed',
        answeredOn: localToday(this.company.timeZone()),
      });
      this.message.set({ text: this.i18n.t('office.saved'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.listed.set(await this.api.get<AnswerList>('/supplier-invoice-answers'));
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
