import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { CompanyChoices } from './company-choices';

export type SickPaySize = 'below-20' | '20-or-more';
export type SickPaySender = 'company' | 'social-secretariat';
export type PartTimeAppNotice = 'yes' | 'no';

/** The choices of BC50, BC55 and BC51, as the page saves them. */
export interface PayrollChoices {
  readonly sickPaySize: SickPaySize | null;
  readonly sickPaySizeOn: string | null;
  readonly sickPayOffice: string | null;
  readonly sickPayOfficeUrl: string | null;
  readonly sickPaySender: SickPaySender | null;
  readonly partTime: boolean;
  readonly partTimeNoticeDays: number;
  readonly partTimeAgreement: string | null;
  readonly partTimeAppNotice: PartTimeAppNotice | null;
  readonly teamWork: boolean;
}
export type PayrollChoiceCard = 'sickPay' | 'partTime' | 'teamWork';

const SIZES: readonly (SickPaySize | null)[] = [null, 'below-20', '20-or-more'];
const SENDERS: readonly (SickPaySender | null)[] = [null, 'company', 'social-secretariat'];
const APP_NOTICES: readonly (PartTimeAppNotice | null)[] = [null, 'yes', 'no'];

/**
 * Three cards of Company choices (ADR 0045): the sick-pay refund's facts about the company (BC50,
 * ADR 0123), part-time engagements (BC55, ADR 0124) and team work on site (BC51, ADR 0125). The
 * page reads `values()` when it saves; the last two are off until an administrator turns them on.
 */
@Component({
  selector: 'flie-company-choices-payroll',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: contents;
    }
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      min-height: 2.75rem;
    }
    .choice input {
      margin-top: 0.25rem;
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
    .badge {
      display: inline-block;
      margin-inline-start: 0.375rem;
      padding: 0 0.375rem;
      border: 1px solid currentColor;
      border-radius: 0.25rem;
      font-size: 0.8125rem;
    }
    dt {
      font-weight: 600;
      margin-top: 0.5rem;
    }
    dd {
      margin: 0;
    }
  `,
  template: `
    <section class="card" aria-labelledby="choice-sick-pay">
      <h2 id="choice-sick-pay">{{ i18n.t('choices.sickPay.title') }}</h2>
      <fieldset>
        <legend class="field-label">{{ i18n.t('choices.sickPay.question') }}</legend>
        @for (option of sizes; track option) {
          <label class="choice">
            <input
              type="radio"
              name="sickPaySize"
              [value]="option ?? 'unknown'"
              [checked]="draft().sickPaySize === option"
              (change)="set({ sickPaySize: option })"
            />
            <span
              >{{ i18n.t(sizeKey(option)) }}
              @if (option === null) {
                <span class="badge">{{ i18n.t('choices.default') }}</span>
              }
            </span>
          </label>
        }
      </fieldset>
      @if (draft().sickPaySize !== null) {
        <div class="field">
          <label class="field-label" for="sick-pay-size-on">{{
            i18n.t('choices.sickPay.sizeOn')
          }}</label>
          <input
            id="sick-pay-size-on"
            type="date"
            [value]="draft().sickPaySizeOn ?? ''"
            (input)="set({ sickPaySizeOn: $any($event.target).value || null })"
          />
        </div>
      }
      <div class="field">
        <label class="field-label" for="sick-pay-office">{{
          i18n.t('choices.sickPay.office')
        }}</label>
        <input
          id="sick-pay-office"
          autocomplete="off"
          [attr.maxlength]="120"
          [value]="draft().sickPayOffice ?? ''"
          (input)="set({ sickPayOffice: $any($event.target).value })"
        />
      </div>
      <div class="field">
        <label class="field-label" for="sick-pay-url">{{ i18n.t('choices.sickPay.url') }}</label>
        <input
          id="sick-pay-url"
          type="url"
          autocomplete="off"
          aria-describedby="sick-pay-url-hint"
          [attr.maxlength]="300"
          [attr.aria-invalid]="urlOk() ? null : 'true'"
          [value]="draft().sickPayOfficeUrl ?? ''"
          (input)="set({ sickPayOfficeUrl: $any($event.target).value })"
        />
        <span id="sick-pay-url-hint" class="muted small">{{
          i18n.t('choices.sickPay.urlHint')
        }}</span>
      </div>
      <div class="field">
        <label class="field-label" for="sick-pay-sender">{{
          i18n.t('choices.sickPay.sender')
        }}</label>
        <select id="sick-pay-sender" (change)="setSender($any($event.target).value)">
          @for (option of senders; track option) {
            <option [value]="option ?? ''" [selected]="draft().sickPaySender === option">
              {{ i18n.t(senderKey(option)) }}
            </option>
          }
        </select>
      </div>
      <dl>
        <dt>{{ i18n.t('choices.law') }}</dt>
        <dd>{{ i18n.t('choices.sickPay.law') }}</dd>
        <dt>{{ i18n.t('choices.who') }}</dt>
        <dd>{{ i18n.t('choices.sickPay.who') }}</dd>
      </dl>
      <p>
        <a routerLink="/plan/sick-pay-refund">{{ i18n.t('choices.sickPay.link') }}</a>
      </p>
      <p class="muted small" data-changed>{{ changed()('sickPay') }}</p>
    </section>

    <section class="card" aria-labelledby="choice-part-time">
      <h2 id="choice-part-time">{{ i18n.t('choices.partTime.title') }}</h2>
      <fieldset>
        <legend class="field-label">{{ i18n.t('choices.partTime.question') }}</legend>
        @for (option of [false, true]; track option) {
          <label class="choice">
            <input
              type="radio"
              name="partTime"
              [value]="option"
              [checked]="draft().partTime === option"
              (change)="set({ partTime: option })"
            />
            <span
              >{{ i18n.t(option ? 'choices.partTime.on' : 'choices.partTime.off') }}
              @if (!option) {
                <span class="badge">{{ i18n.t('choices.default') }}</span>
              }
            </span>
          </label>
        }
      </fieldset>
      @if (draft().partTime) {
        <div class="field">
          <label class="field-label" for="part-time-days">{{
            i18n.t('choices.partTime.days')
          }}</label>
          <input
            id="part-time-days"
            type="number"
            min="3"
            max="30"
            required
            aria-describedby="part-time-days-hint"
            [value]="draft().partTimeNoticeDays"
            (input)="set({ partTimeNoticeDays: +$any($event.target).value })"
          />
          <span id="part-time-days-hint" class="muted small">{{
            i18n.t('choices.partTime.daysHint')
          }}</span>
        </div>
        <div class="field">
          <label class="field-label" for="part-time-agreement">{{
            i18n.t('choices.partTime.agreement')
          }}</label>
          <input
            id="part-time-agreement"
            autocomplete="off"
            [attr.maxlength]="120"
            [value]="draft().partTimeAgreement ?? ''"
            (input)="set({ partTimeAgreement: $any($event.target).value })"
          />
        </div>
        @if (shortWithoutAgreement()) {
          <p class="notice small" role="note" data-short>{{ i18n.t('choices.partTime.short') }}</p>
        }
        <div class="field">
          <label class="field-label" for="part-time-app">{{
            i18n.t('choices.partTime.app')
          }}</label>
          <select id="part-time-app" (change)="setAppNotice($any($event.target).value)">
            @for (option of appNotices; track option) {
              <option [value]="option ?? ''" [selected]="draft().partTimeAppNotice === option">
                {{ i18n.t(appKey(option)) }}
              </option>
            }
          </select>
        </div>
      }
      <dl>
        <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
        <dd>{{ i18n.t('choices.partTime.what') }}</dd>
        <dt>{{ i18n.t('choices.law') }}</dt>
        <dd>{{ i18n.t('choices.partTime.law') }}</dd>
      </dl>
      @if (stored().partTime) {
        <p>
          <a routerLink="/part-time">{{ i18n.t('choices.partTime.link') }}</a>
        </p>
      }
      <p class="muted small" data-changed>{{ changed()('partTime') }}</p>
    </section>

    <section class="card" aria-labelledby="choice-team-work">
      <h2 id="choice-team-work">{{ i18n.t('choices.teamWork.title') }}</h2>
      <fieldset>
        <legend class="field-label">{{ i18n.t('choices.teamWork.question') }}</legend>
        @for (option of [false, true]; track option) {
          <label class="choice">
            <input
              type="radio"
              name="teamWork"
              [value]="option"
              [checked]="draft().teamWork === option"
              (change)="set({ teamWork: option })"
            />
            <span
              >{{ i18n.t(option ? 'choices.teamWork.on' : 'choices.teamWork.off') }}
              @if (!option) {
                <span class="badge">{{ i18n.t('choices.default') }}</span>
              }
            </span>
          </label>
        }
      </fieldset>
      <dl>
        <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
        <dd>{{ i18n.t('choices.teamWork.what') }}</dd>
        <dt>{{ i18n.t('choices.law') }}</dt>
        <dd>{{ i18n.t('choices.teamWork.law') }}</dd>
        <dt>{{ i18n.t('choices.who') }}</dt>
        <dd>{{ i18n.t('choices.teamWork.who') }}</dd>
      </dl>
      @if (stored().teamWork) {
        <p>
          <a routerLink="/payroll/team-work">{{ i18n.t('choices.teamWork.link') }}</a>
        </p>
      }
      <p class="muted small" data-changed>{{ changed()('teamWork') }}</p>
    </section>
  `,
})
export class CompanyChoicesPayroll {
  protected readonly i18n = inject(I18n);
  readonly stored = input.required<CompanyChoices>();
  /** The page's own line on when a card last changed. */
  readonly changed = input.required<(card: PayrollChoiceCard) => string>();
  protected readonly sizes = SIZES;
  protected readonly senders = SENDERS;
  protected readonly appNotices = APP_NOTICES;

  /** What the form shows; it starts again from what is stored whenever that changes. */
  protected readonly draft = linkedSignal((): PayrollChoices => {
    const stored = this.stored();
    return {
      sickPaySize: stored.sickPaySize ?? null,
      sickPaySizeOn: stored.sickPaySizeOn ?? null,
      sickPayOffice: stored.sickPayOffice ?? null,
      sickPayOfficeUrl: stored.sickPayOfficeUrl ?? null,
      sickPaySender: stored.sickPaySender ?? null,
      partTime: stored.partTime ?? false,
      partTimeNoticeDays: stored.partTimeNoticeDays ?? 7,
      partTimeAgreement: stored.partTimeAgreement ?? null,
      partTimeAppNotice: stored.partTimeAppNotice ?? null,
      teamWork: stored.teamWork ?? false,
    };
  });
  readonly values = this.draft.asReadonly();
  protected readonly urlOk = computed(() => {
    const url = this.draft().sickPayOfficeUrl?.trim() ?? '';
    return url === '' || /^https:\/\/[^\s@/]+(\/\S*)?$/.test(url);
  });
  readonly valid = computed(() => {
    const days = this.draft().partTimeNoticeDays;
    return this.urlOk() && Number.isInteger(days) && days >= 3 && days <= 30;
  });
  /** Under seven days only a generally binding agreement allows; Flie says so and refuses nothing. */
  protected readonly shortWithoutAgreement = computed(
    () =>
      this.draft().partTimeNoticeDays < 7 && (this.draft().partTimeAgreement ?? '').trim() === '',
  );

  protected set(change: Partial<PayrollChoices>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected setSender(value: string): void {
    this.set({ sickPaySender: SENDERS.find((sender) => sender === value) ?? null });
  }

  protected setAppNotice(value: string): void {
    this.set({ partTimeAppNotice: APP_NOTICES.find((answer) => answer === value) ?? null });
  }

  protected sizeKey(size: SickPaySize | null): MessageKey {
    return `choices.sickPay.size.${size ?? 'unknown'}`;
  }

  protected senderKey(sender: SickPaySender | null): MessageKey {
    return `choices.sickPay.sender.${sender ?? 'unknown'}`;
  }

  protected appKey(answer: PartTimeAppNotice | null): MessageKey {
    return `choices.partTime.app.${answer ?? 'unknown'}`;
  }
}
