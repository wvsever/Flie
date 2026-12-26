import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import type { ContractFields, MaintenanceContract } from './contract-rules';
import { centsText, readCents } from './held-rules';

const FIELDS = [
  'worksiteId',
  'label',
  'reference',
  'customer',
  'customerKind',
  'startsOn',
  'endsOn',
  'renewalMonths',
  'objectBy',
  'noticeMonths',
  'remindedOn',
  'endedOn',
  'billingMonths',
  'price',
  'visitMonths',
] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;

/** The facts of one maintenance contract (BC76, ADR 0132): a new one or a stored one. */
@Component({
  selector: 'flie-maintenance-contract-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <flie-form-field
        [name]="name('site')"
        kind="select"
        [label]="i18n.t('contracts.site')"
        [required]="true"
        [options]="siteOptions()"
        [value]="draft().worksiteId"
        (valueChange)="set('worksiteId', $event)"
      />
      <flie-form-field
        [name]="name('label')"
        [label]="i18n.t('contracts.label')"
        [hint]="i18n.t('contracts.labelHint')"
        [required]="true"
        [max]="80"
        [value]="draft().label"
        (valueChange)="set('label', $event)"
      />
      <flie-form-field
        [name]="name('reference')"
        [label]="i18n.t('contracts.reference')"
        [max]="60"
        [value]="draft().reference"
        (valueChange)="set('reference', $event)"
      />
      <flie-form-field
        [name]="name('customer')"
        [label]="i18n.t('contracts.customer')"
        [max]="120"
        [value]="draft().customer"
        (valueChange)="set('customer', $event)"
      />
      <flie-form-field
        [name]="name('customer-kind')"
        kind="select"
        [label]="i18n.t('contracts.kind')"
        [hint]="i18n.t('contracts.kindHint')"
        [options]="kinds()"
        [value]="draft().customerKind"
        (valueChange)="set('customerKind', $event)"
      />
      <flie-form-field
        [name]="name('starts-on')"
        kind="date"
        [label]="i18n.t('contracts.startsOn')"
        [required]="true"
        [value]="draft().startsOn"
        (valueChange)="set('startsOn', $event)"
      />
      <flie-form-field
        [name]="name('ends-on')"
        kind="date"
        [label]="i18n.t('contracts.endsOn')"
        [hint]="i18n.t('contracts.endsOnHint')"
        [required]="renews()"
        [min]="draft().startsOn || null"
        [value]="draft().endsOn"
        (valueChange)="set('endsOn', $event)"
      />
      <flie-form-field
        [name]="name('renewal')"
        kind="number"
        [label]="i18n.t('contracts.renewal')"
        [hint]="i18n.t('contracts.renewalHint')"
        [min]="1"
        [max]="120"
        [value]="draft().renewalMonths"
        (valueChange)="set('renewalMonths', $event)"
      />
      @if (renews()) {
        <flie-form-field
          [name]="name('object-by')"
          kind="date"
          [label]="i18n.t('contracts.objectBy')"
          [hint]="i18n.t('contracts.objectByHint')"
          [max]="draft().endsOn || null"
          [value]="draft().objectBy"
          (valueChange)="set('objectBy', $event)"
        />
        <flie-form-field
          [name]="name('reminded-on')"
          kind="date"
          [label]="i18n.t('contracts.remindedOn')"
          [max]="today()"
          [value]="draft().remindedOn"
          (valueChange)="set('remindedOn', $event)"
        />
      }
      <flie-form-field
        [name]="name('notice')"
        kind="number"
        [label]="i18n.t('contracts.notice')"
        [min]="0"
        [max]="24"
        [value]="draft().noticeMonths"
        (valueChange)="set('noticeMonths', $event)"
      />
      <flie-form-field
        [name]="name('billing')"
        kind="number"
        [label]="i18n.t('contracts.billingMonths')"
        [hint]="i18n.t('contracts.billingHint')"
        [min]="1"
        [max]="60"
        [value]="draft().billingMonths"
        (valueChange)="set('billingMonths', $event)"
      />
      @if (draft().billingMonths !== '') {
        <flie-form-field
          [name]="name('price')"
          mode="decimal"
          [label]="i18n.t('contracts.price')"
          [hint]="wrongPrice() ? i18n.t('held.amountWrong') : ''"
          [required]="true"
          [max]="16"
          [value]="draft().price"
          (valueChange)="set('price', $event)"
        />
      }
      <flie-form-field
        [name]="name('visits')"
        kind="number"
        [label]="i18n.t('contracts.visitMonths')"
        [hint]="i18n.t('contracts.visitMonthsHint')"
        [min]="1"
        [max]="120"
        [value]="draft().visitMonths"
        (valueChange)="set('visitMonths', $event)"
      />
      @if (contract() !== null) {
        <flie-form-field
          [name]="name('ended-on')"
          kind="date"
          [label]="i18n.t('contracts.endedOn')"
          [hint]="i18n.t('contracts.endedOnHint')"
          [value]="draft().endedOn"
          (valueChange)="set('endedOn', $event)"
        />
      }
      <p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('common.save') }}
        </button>
      </p>
    </form>
  `,
})
export class MaintenanceContractForm {
  protected readonly i18n = inject(I18n);
  readonly contract = input<MaintenanceContract | null>(null);
  readonly sites = input.required<readonly Worksite[]>();
  readonly today = input.required<string>();
  readonly busy = input(false);
  /** Something was typed: a new contract gets a new id. */
  readonly changed = output();
  readonly saved = output<ContractFields>();

  protected readonly draft = linkedSignal<MaintenanceContract | null, Draft>({
    source: this.contract,
    computation: (contract, previous) =>
      previous !== undefined && sameStored(contract, previous.source)
        ? previous.value
        : this.fresh(contract),
  });
  protected readonly renews = computed(() => this.draft().renewalMonths !== '');
  protected readonly wrongPrice = computed(
    () => this.draft().price !== '' && readCents(this.draft().price) === null,
  );
  protected readonly siteOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('contracts.site.choose') },
    ...this.sites()
      .filter((site) => site.state === 'active' || site.id === this.contract()?.worksiteId)
      .map((site) => ({ value: site.id, label: site.label })),
  ]);
  protected readonly kinds = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    { value: 'consumer', label: this.i18n.t('contracts.kind.consumer') },
    { value: 'business', label: this.i18n.t('contracts.kind.business') },
  ]);

  /** Two forms can stand on the page, so an edited one names its fields after its contract. */
  protected name(field: string): string {
    return `${field}${this.contract()?.id ?? ''}`;
  }

  private fresh(contract: MaintenanceContract | null): Draft {
    return Object.fromEntries(
      FIELDS.map((field) => [
        field,
        field === 'price'
          ? contract?.priceCents == null
            ? ''
            : centsText(contract.priceCents)
          : String(contract?.[field] ?? ''),
      ]),
    ) as Draft;
  }

  /** Empties the form after a new contract was added. */
  reset(): void {
    this.draft.set(this.fresh(null));
  }

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
    this.changed.emit();
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const text = (field: Field): string | null => draft[field].trim() || null;
    const months = (field: Field): number | null =>
      draft[field] === '' ? null : Number(draft[field]);
    const billingMonths = months('billingMonths');
    const priceCents = billingMonths === null ? null : readCents(draft.price);
    if (billingMonths !== null && priceCents === null) return;
    this.saved.emit({
      worksiteId: draft.worksiteId,
      label: draft.label.trim(),
      reference: text('reference'),
      customer: text('customer'),
      customerKind: text('customerKind') as ContractFields['customerKind'],
      startsOn: draft.startsOn,
      endsOn: text('endsOn'),
      renewalMonths: months('renewalMonths'),
      objectBy: this.renews() ? text('objectBy') : null,
      noticeMonths: months('noticeMonths'),
      remindedOn: this.renews() ? text('remindedOn') : null,
      endedOn: text('endedOn'),
      billingMonths,
      priceCents,
      visitMonths: months('visitMonths'),
    });
  }
}
