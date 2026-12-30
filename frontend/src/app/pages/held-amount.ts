import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Project } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import { BankruptcyWarning } from './bankruptcy-warning';
import { HeldAmountForm } from './held-amount-form';
import { InterestRateForm } from './interest-rate-form';
import { percentText, type InterestRate } from './interest-rules';
import {
  askable,
  centsText,
  outstanding,
  PARTS,
  readCents,
  releaseBy,
  releaseInterest,
  unasked,
  type HeldAmount,
  type HeldDocument,
  type HeldFields,
  type Part,
  type Release,
} from './held-rules';

/** One amount held back or guarantee (BC68, ADR 0131), its requests, and the letter that asks. */
@Component({
  selector: 'flie-held-amount',
  imports: [BankruptcyWarning, FormField, HeldAmountForm, InterestRateForm, PrintPaper, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>
      {{ kind() }}
      @if (held().reference; as reference) {
        · {{ reference }}
      }
    </p>
    <p>
      <strong>{{
        i18n.t('held.left', { left: euro(left()), total: euro(held().amountCents) })
      }}</strong>
    </p>
    @if (left() > 0) {
      <flie-bankruptcy-warning
        [side]="held().side === 'theirs' ? 'pay' : 'collect'"
        [companyNumber]="null"
        [name]="held().party"
      />
    }
    @if (held().invoiceNumber; as number) {
      <p>
        @if (held().invoiceId; as id) {
          <a [routerLink]="['/invoices', id]">{{ i18n.t('held.fromInvoice', { number }) }}</a>
        } @else {
          <a routerLink="/supplier-invoices">{{ i18n.t('held.fromInvoice', { number }) }}</a>
        }
      </p>
    }
    @if (held().condition; as condition) {
      <p>{{ i18n.t('held.conditionIs', { text: condition }) }}</p>
    }
    @if (held().endsOn; as endsOn) {
      <p>{{ i18n.t('held.ends', { date: day(endsOn) }) }}</p>
    }
    @for (half of halves(); track half.part) {
      <p class="notice small" role="note">
        {{
          i18n.t('held.canAsk', {
            part: partName(half.part),
            amount: euro(half.amountCents),
            date: day(half.since),
          })
        }}
      </p>
    }
    @if (held().rule === 'breyne') {
      <p class="muted small">{{ i18n.t('held.breyneHint') }}</p>
    }

    <h3>{{ i18n.t('held.releases') }}</h3>
    <ul class="rows">
      @for (release of held().releases; track release.id) {
        <li class="row">
          <div class="row-main">
            <span class="row-title"
              >{{ partName(release.part) }}: {{ euro(release.amountCents) }}</span
            >
            <span class="row-meta">{{ line(release) }}</span>
            @for (text of interest(release); track text) {
              <span class="row-meta" data-interest>{{ text }}</span>
            }
          </div>
          <div class="row-actions">
            @if (release.releasedOn === null) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run().busy()"
                (click)="released(release)"
              >
                {{ i18n.t('held.releasedToday') }}
              </button>
            }
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="run().busy()"
              (click)="removeRelease(release)"
            >
              {{ i18n.t('records.remove') }}
            </button>
          </div>
        </li>
      } @empty {
        <li class="muted">{{ i18n.t('held.releases.none') }}</li>
      }
    </ul>
    @for (period of missingRates(); track period) {
      <flie-interest-rate-form kind="legal" [startsOn]="period" (saved)="ratesSaved.emit($event)" />
    }
    @if (free() > 0) {
      <form class="form" (submit)="ask($event)">
        <flie-form-field
          [name]="'part' + held().id"
          kind="select"
          [label]="i18n.t('held.part')"
          [options]="parts()"
          [value]="part()"
          (valueChange)="pickPart($event)"
        />
        <flie-form-field
          [name]="'ask' + held().id"
          mode="decimal"
          [label]="i18n.t('held.amount')"
          [required]="true"
          [max]="16"
          [value]="amount()"
          (valueChange)="typed.set($event); renew()"
        />
        <flie-form-field
          [name]="'asked' + held().id"
          kind="date"
          [label]="i18n.t('held.askedOn')"
          [required]="true"
          [max]="today()"
          [value]="askedOn() || today()"
          (valueChange)="askedOn.set($event); renew()"
        />
        <p>
          <button type="submit" class="btn btn-primary" [disabled]="run().busy()">
            {{ i18n.t('held.addRelease') }}
          </button>
        </p>
      </form>
    }

    @if (held().side === 'ours') {
      <h3>{{ i18n.t('held.letter') }}</h3>
      <p class="muted small">{{ i18n.t('held.letterHint') }}</p>
      <flie-print-paper />
      <article class="paper-doc" [attr.aria-label]="i18n.t('held.letter')">
        <p>{{ company.name() }}<br />{{ day(today()) }}</p>
        <p>{{ i18n.t('held.doc.to', { name: held().party }) }}</p>
        <h3>{{ i18n.t('held.letter') }}</h3>
        <p>
          {{ i18n.t('held.doc.works', { name: held().projectLabel }) }}
          @if (held().reference; as reference) {
            <br />{{ i18n.t('held.doc.reference', { reference }) }}
          }
          @if (held().invoiceNumber; as number) {
            <br />{{ i18n.t('held.doc.invoice', { number }) }}
          }
        </p>
        <p>{{ letterText() }}</p>
        <p>
          {{
            i18n.t(held().rule === 'breyne' ? 'held.doc.breyne' : 'held.doc.contract', {
              text: held().condition ?? dots,
            })
          }}
        </p>
        @if (letterInterest(); as text) {
          <p>{{ text }}</p>
        }
        <p class="paper-sign">{{ company.name() }}</p>
      </article>
    }

    <h3>{{ i18n.t('held.change') }}</h3>
    <flie-held-amount-form
      [held]="held()"
      [projects]="projects()"
      [documents]="documents()"
      [today]="today()"
      [busy]="run().busy()"
      (saved)="save($event)"
    />
    <p>
      <button type="button" class="btn btn-secondary" [disabled]="run().busy()" (click)="remove()">
        {{ i18n.t('held.remove') }}
      </button>
    </p>
  `,
})
export class HeldAmountDetail {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly held = input.required<HeldAmount>();
  readonly projects = input.required<readonly Project[]>();
  readonly documents = input<readonly HeldDocument[]>([]);
  readonly today = input.required<string>();
  readonly run = input.required<PageRun>();
  /** Official rates the office typed for periods this version does not know (ADR 0177). */
  readonly rates = input<readonly InterestRate[]>([]);
  readonly ratesSaved = output<readonly InterestRate[]>();
  readonly gone = output();

  protected readonly dots = '…………………………';
  protected readonly left = computed(() => outstanding(this.held()));
  protected readonly free = computed(() => unasked(this.held()));
  protected readonly halves = computed(() => askable(this.held()));
  protected readonly askedOn = signal('');
  private readonly pickedPart = signal<Part | null>(null);
  protected readonly part = computed(() => this.pickedPart() ?? this.halves()[0]?.part ?? 'other');
  protected readonly typed = signal<string | null>(null);
  protected readonly amount = computed(
    () =>
      this.typed() ??
      centsText(this.halves().find(({ part }) => part === this.part())?.amountCents ?? this.free()),
  );
  protected readonly parts = computed((): FieldOption[] =>
    PARTS.map((value) => ({ value, label: this.i18n.t(`held.part.${value}`) })),
  );
  /** The letter asks for what the last open request holds, or else what stands in the form. */
  protected readonly letterText = computed(() => {
    const open = this.held()
      .releases.filter((release) => release.releasedOn === null)
      .at(-1);
    const part = open?.part ?? this.part();
    const cents = open?.amountCents ?? readCents(this.amount());
    const since =
      part === 'provisional'
        ? this.held().provisionalOn
        : part === 'final'
          ? this.held().finalOn
          : null;
    return this.i18n.t(part === 'other' ? 'held.doc.ask' : `held.doc.ask.${part}`, {
      amount: cents === null ? this.dots : this.euro(cents),
      date: since === null ? this.dots : this.day(since),
    });
  });
  /** Years whose legal rate the office still has to type. */
  protected readonly missingRates = computed(() => [
    ...new Set(
      this.held().releases.flatMap(
        (release) =>
          releaseInterest(this.held(), release, this.today(), this.rates())?.missing ?? [],
      ),
    ),
  ]);
  /** What the letter asks on top when the last open request is late. */
  protected readonly letterInterest = computed(() => {
    const open = this.held()
      .releases.filter((release) => release.releasedOn === null)
      .at(-1);
    if (open === undefined) return null;
    const due = releaseInterest(this.held(), open, this.today(), this.rates());
    return due === null || due.missing.length > 0
      ? null
      : this.i18n.t('held.doc.interest', {
          day: this.day(this.today()),
          amount: this.euro(due.totalCents),
        });
  });
  /** Kept until the request is added or edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  protected readonly kind = computed(() =>
    [
      this.i18n.t(`held.form.${this.held().form}`),
      this.i18n.t(`held.rule.${this.held().rule}`),
    ].join(' · '),
  );

  protected partName(part: Part): string {
    return this.i18n.t(`held.part.${part}`);
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected day(date: string): string {
    return this.i18n.formatLocalDate(date);
  }

  protected line(release: Release): string {
    const by = releaseBy(this.held(), release);
    return [
      this.i18n.t('held.asked', { date: this.day(release.askedOn) }),
      release.releasedOn === null
        ? ''
        : this.i18n.t('held.released', { date: this.day(release.releasedOn) }),
      by === null
        ? ''
        : this.i18n.t(by < this.today() ? 'held.late' : 'held.releaseBy', { date: this.day(by) }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  /** Interest on a late release, line by line; nothing while a rate is missing. */
  protected interest(release: Release): string[] {
    const due = releaseInterest(this.held(), release, this.today(), this.rates());
    return due === null || due.missing.length > 0
      ? []
      : due.lines.map((line) =>
          this.i18n.t('held.interest', {
            amount: this.euro(line.interestCents),
            rate: percentText(line.rateBp, this.i18n.locale()),
            from: this.day(line.from),
            until: this.day(line.until),
          }),
        );
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected pickPart(value: string): void {
    this.pickedPart.set(value as Part);
    this.typed.set(null);
    this.renew();
  }

  protected async ask(event: Event): Promise<void> {
    event.preventDefault();
    const amountCents = readCents(this.amount());
    if (amountCents === null) {
      this.run().message.set({ text: this.i18n.t('held.amountWrong'), error: true });
      return;
    }
    const added = await this.run().do(
      () =>
        this.api.send('POST', `/held-amounts/${this.held().id}/releases`, {
          id: this.sendId,
          part: this.part(),
          amountCents,
          askedOn: this.askedOn() || this.today(),
          releasedOn: null,
        }),
      'records.saved',
    );
    if (!added) return;
    this.renew();
    this.pickedPart.set(null);
    this.typed.set(null);
  }

  protected released(release: Release): void {
    const { part, amountCents, askedOn } = release;
    void this.run().do(
      () =>
        this.api.send('PUT', `/held-releases/${release.id}`, {
          part,
          amountCents,
          askedOn,
          releasedOn: this.today(),
        }),
      'records.saved',
    );
  }

  protected removeRelease(release: Release): void {
    if (!window.confirm(this.i18n.t('held.confirmRelease'))) return;
    void this.run().do(
      () => this.api.send('DELETE', `/held-releases/${release.id}`),
      'records.removed',
    );
  }

  protected save(fields: HeldFields): void {
    const { id, version } = this.held();
    void this.run().do(
      () => this.api.send('PUT', `/held-amounts/${id}`, { ...fields, version }),
      'records.saved',
    );
  }

  protected async remove(): Promise<void> {
    if (!window.confirm(this.i18n.t('held.confirmRemove'))) return;
    const { id } = this.held();
    if (
      await this.run().do(() => this.api.send('DELETE', `/held-amounts/${id}`), 'records.removed')
    )
      this.gone.emit();
  }
}
