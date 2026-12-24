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
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import {
  LONGEST_NOTICE,
  reminderAdvice,
  renewed,
  type ContractFields,
  type MaintenanceContract,
} from './contract-rules';
import { LetterMail } from './letter-mail';
import { MaintenanceContractForm } from './maintenance-contract-form';
import { MaintenanceContractInvoices } from './maintenance-contract-invoices';
import { MaintenanceContractVisits } from './maintenance-contract-visits';
import type { Appliance } from './maintenance-rules';

/** One maintenance contract (BC76, ADR 0132): what its renewal asks, its papers and its facts. */
@Component({
  selector: 'flie-maintenance-contract',
  imports: [
    FormField,
    LetterMail,
    MaintenanceContractForm,
    MaintenanceContractInvoices,
    MaintenanceContractVisits,
    PrintPaper,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (line of advice(); track line) {
      <p>{{ line }}</p>
    }
    @if (canRemind()) {
      <p>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="run().busy()"
          (click)="reminded()"
        >
          {{ i18n.t('contracts.remindedToday') }}
        </button>
      </p>
    }
    @if (after(); as next) {
      <p>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="run().busy()"
          (click)="save(next)"
        >
          {{ i18n.t('contracts.renewed', { date: day(next.endsOn) }) }}
        </button>
      </p>
    }
    <h3>{{ i18n.t('contracts.appliances') }}</h3>
    <ul>
      @for (appliance of appliances(); track appliance.id) {
        <li>
          <a [routerLink]="['/maintenance', appliance.id]">{{ appliance.label }}</a>
        </li>
      } @empty {
        <li class="muted">{{ i18n.t('contracts.appliances.none') }}</li>
      }
    </ul>

    @if (contract().renewalMonths !== null) {
      <h3>{{ i18n.t('contracts.papers') }}</h3>
      <p class="muted small">{{ i18n.t('contracts.papersHint') }}</p>
      <flie-form-field
        [name]="'paper' + contract().id"
        kind="select"
        [label]="i18n.t('contracts.paper')"
        [options]="papers()"
        [value]="paper()"
        (valueChange)="paper.set($event)"
      />
      <flie-print-paper />
      <article class="paper-doc" [attr.aria-label]="i18n.t('contracts.papers')">
        @if (paper() === 'clause') {
          <div class="paper-box">
            @for (line of terms(); track line) {
              <p>{{ line }}</p>
            }
          </div>
        } @else {
          <p>{{ company.name() }}<br />{{ day(today()) }}</p>
          <p>
            {{ contract().customer ?? dots }}
            @if (contract().siteAddress; as address) {
              <br />{{ address }}
            }
          </p>
          <h3>{{ i18n.t('contracts.doc.title') }}</h3>
          <p>{{ about() }}</p>
          @for (line of terms(); track line) {
            <p>{{ line }}</p>
          }
          <p class="paper-sign">{{ company.name() }}</p>
        }
      </article>
      @if (paper() === 'letter' && contract().endedOn === null) {
        <flie-letter-mail
          kind="contract-renewal"
          [subjectId]="contract().id"
          [title]="i18n.t('contracts.doc.title')"
          [paragraphs]="mail()"
          [writtenOn]="today()"
          (sent)="reload()"
        />
      }
    }

    <flie-maintenance-contract-visits [contract]="contract()" [today]="today()" [run]="run()" />

    <flie-maintenance-contract-invoices
      [contract]="contract()"
      [sites]="sites()"
      [today]="today()"
      [run]="run()"
    />

    <h3>{{ i18n.t('contracts.change') }}</h3>
    <flie-maintenance-contract-form
      [contract]="contract()"
      [sites]="sites()"
      [today]="today()"
      [busy]="run().busy()"
      (saved)="save($event)"
    />
    <p>
      <button type="button" class="btn btn-secondary" [disabled]="run().busy()" (click)="remove()">
        {{ i18n.t('contracts.remove') }}
      </button>
    </p>
  `,
})
export class MaintenanceContractDetail {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly contract = input.required<MaintenanceContract>();
  readonly sites = input.required<readonly Worksite[]>();
  /** The appliances in service at the contract's site. */
  readonly appliances = input.required<readonly Appliance[]>();
  readonly today = input.required<string>();
  readonly run = input.required<PageRun>();
  readonly gone = output();

  protected readonly dots = '…………………………';
  protected readonly paper = signal('letter');
  protected readonly papers = computed((): FieldOption[] =>
    (['letter', 'clause'] as const).map((value) => ({
      value,
      label: this.i18n.t(`contracts.paper.${value}`),
    })),
  );
  protected readonly canRemind = computed(() => {
    const { renewalMonths, remindedOn, endedOn } = this.contract();
    return renewalMonths !== null && remindedOn === null && endedOn === null;
  });
  /** Only once its end has passed: before that, the customer can still object. */
  protected readonly after = computed(() => {
    const { endsOn, endedOn } = this.contract();
    return endsOn !== null && endsOn < this.today() && endedOn === null
      ? renewed(this.contract())
      : null;
  });
  protected readonly values = computed(() => {
    const { endsOn, objectBy, renewalMonths, noticeMonths } = this.contract();
    return {
      end: this.day(endsOn),
      months: renewalMonths ?? this.dots,
      object: this.day(objectBy),
      how: this.dots,
      // The act allows a consumer no longer notice than this, whatever the contract says.
      notice: noticeMonths === null ? this.dots : Math.min(noticeMonths, LONGEST_NOTICE),
    };
  });
  protected readonly about = computed(() => {
    const { label, reference } = this.contract();
    return this.i18n.t('contracts.doc.about', { label, reference: reference ?? this.dots });
  });
  /** What the renewal means for the customer, in the letter and in the clause. */
  protected readonly terms = computed(() => {
    const lines = [
      this.i18n.t('contracts.doc.renews', this.values()),
      this.i18n.t('contracts.doc.object', this.values()),
    ];
    return this.contract().customerKind === 'business'
      ? lines
      : [...lines, this.i18n.t('contracts.doc.after', this.values())];
  });
  protected readonly mail = computed(() => [this.about(), ...this.terms(), this.company.name()]);
  protected readonly advice = computed(() => {
    const contract = this.contract();
    const advice = reminderAdvice(contract);
    const lines: string[] = [];
    if (advice.kind === 'unknown') lines.push(this.i18n.t('contracts.advice.unknown'));
    if ('by' in advice) {
      lines.push(this.i18n.t(`contracts.advice.${advice.kind}`, { date: this.day(advice.by) }));
      if (advice.dayOff && advice.remindedOn === null)
        lines.push(this.i18n.t('contracts.advice.dayOff'));
      if (advice.remindedOn !== null)
        lines.push(
          this.i18n.t(
            advice.remindedOn > advice.by ? 'contracts.advice.sentLate' : 'contracts.advice.sent',
            { date: this.day(advice.remindedOn) },
          ),
        );
    }
    if (contract.renewalMonths !== null && contract.customerKind !== 'business') {
      if ((contract.noticeMonths ?? 0) > LONGEST_NOTICE)
        lines.push(this.i18n.t('contracts.advice.notice'));
      lines.push(this.i18n.t('contracts.advice.clause'));
    }
    return lines;
  });

  protected day(date: string | null): string {
    return date === null ? this.dots : this.i18n.formatLocalDate(date);
  }

  /** The server recorded the day of the reminder on the contract. */
  protected reload(): void {
    void this.run().do(() => Promise.resolve());
  }

  protected reminded(): void {
    this.save({ ...this.contract(), remindedOn: this.today() });
  }

  protected save(fields: ContractFields): void {
    const { id, version } = this.contract();
    const { worksiteId, label, reference, customer, customerKind, startsOn, endsOn } = fields;
    const { renewalMonths, objectBy, noticeMonths, remindedOn, endedOn } = fields;
    const { billingMonths, priceCents, visitMonths } = fields;
    void this.run().do(
      () =>
        this.api.send('PUT', `/maintenance-contracts/${id}`, {
          worksiteId,
          label,
          reference,
          customer,
          customerKind,
          startsOn,
          endsOn,
          renewalMonths,
          objectBy,
          noticeMonths,
          remindedOn,
          endedOn,
          billingMonths,
          priceCents,
          visitMonths,
          version,
        }),
      'records.saved',
    );
  }

  protected async remove(): Promise<void> {
    if (!window.confirm(this.i18n.t('contracts.confirmRemove'))) return;
    const { id } = this.contract();
    const removed = await this.run().do(
      () => this.api.send('DELETE', `/maintenance-contracts/${id}`),
      'records.removed',
    );
    if (removed) this.gone.emit();
  }
}
