import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import type { Project } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import {
  centsText,
  FORMS,
  readCents,
  SIDES,
  type HeldAmount,
  type HeldDocument,
  type HeldFields,
  type HeldForm,
  type Side,
} from './held-rules';

const FIELDS = [
  'projectId',
  'side',
  'party',
  'form',
  'amount',
  'rule',
  'condition',
  'reference',
  'heldOn',
  'endsOn',
  'document',
] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;

/** The facts of one amount held back or guarantee (BC68, ADR 0131): a new one or a stored one. */
@Component({
  selector: 'flie-held-amount-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <flie-form-field
        [name]="name('project')"
        kind="select"
        [label]="i18n.t('held.project')"
        [required]="true"
        [options]="projectOptions()"
        [value]="draft().projectId"
        (valueChange)="set('projectId', $event)"
      />
      <flie-form-field
        [name]="name('side')"
        kind="select"
        [label]="i18n.t('held.side')"
        [options]="sides()"
        [value]="draft().side"
        (valueChange)="set('side', $event)"
      />
      <flie-form-field
        [name]="name('party')"
        [label]="i18n.t('held.party')"
        [hint]="i18n.t('held.partyHint')"
        [required]="true"
        [max]="120"
        [value]="draft().party"
        (valueChange)="set('party', $event)"
      />
      <flie-form-field
        [name]="name('form')"
        kind="select"
        [label]="i18n.t('held.form')"
        [options]="forms()"
        [value]="draft().form"
        (valueChange)="set('form', $event)"
      />
      <flie-form-field
        [name]="name('amount')"
        mode="decimal"
        [label]="i18n.t('held.amount')"
        [hint]="wrongAmount() ? i18n.t('held.amountWrong') : ''"
        [required]="true"
        [max]="16"
        [value]="draft().amount"
        (valueChange)="set('amount', $event)"
      />
      @if (draft().side === 'ours') {
        <flie-form-field
          [name]="name('rule')"
          kind="select"
          [label]="i18n.t('held.rule')"
          [hint]="i18n.t('held.ruleHint')"
          [options]="rules()"
          [value]="draft().rule"
          (valueChange)="set('rule', $event)"
        />
      }
      @if (draft().form === 'money') {
        <flie-form-field
          [name]="name('document')"
          kind="select"
          [label]="i18n.t('held.invoice')"
          [hint]="i18n.t('held.invoiceHint')"
          [options]="documentOptions()"
          [value]="document()"
          (valueChange)="set('document', $event)"
        />
      }
      <flie-form-field
        [name]="name('condition')"
        [label]="i18n.t('held.condition')"
        [hint]="i18n.t('held.conditionHint')"
        [max]="300"
        [value]="draft().condition"
        (valueChange)="set('condition', $event)"
      />
      <flie-form-field
        [name]="name('reference')"
        [label]="i18n.t('held.reference')"
        [max]="60"
        [value]="draft().reference"
        (valueChange)="set('reference', $event)"
      />
      <flie-form-field
        [name]="name('held-on')"
        kind="date"
        [label]="i18n.t('held.heldOn')"
        [max]="today()"
        [value]="draft().heldOn"
        (valueChange)="set('heldOn', $event)"
      />
      <flie-form-field
        [name]="name('ends-on')"
        kind="date"
        [label]="i18n.t('held.endsOn')"
        [hint]="i18n.t('held.endsOnHint')"
        [value]="draft().endsOn"
        (valueChange)="set('endsOn', $event)"
      />
      <p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('common.save') }}
        </button>
      </p>
    </form>
  `,
})
export class HeldAmountForm {
  protected readonly i18n = inject(I18n);
  readonly held = input<HeldAmount | null>(null);
  readonly projects = input.required<readonly Project[]>();
  readonly documents = input<readonly HeldDocument[]>([]);
  /** The project a new amount starts with. */
  readonly project = input('');
  readonly today = input.required<string>();
  readonly busy = input(false);
  /** Something was typed: a new amount gets a new id. */
  readonly changed = output();
  readonly saved = output<HeldFields>();

  protected readonly draft = linkedSignal<HeldAmount | null, Draft>({
    source: this.held,
    computation: (held, previous) =>
      previous !== undefined && sameStored(held, previous.source)
        ? previous.value
        : this.fresh(held),
  });
  protected readonly wrongAmount = computed(
    () => this.draft().amount !== '' && readCents(this.draft().amount) === null,
  );
  protected readonly projectOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('held.project.choose') },
    ...this.projects().map((project) => ({ value: project.id, label: project.label })),
  ]);
  protected readonly sides = computed(() =>
    SIDES.map((value) => ({ value, label: this.i18n.t(`held.side.${value}`) })),
  );
  protected readonly forms = computed(() =>
    FORMS.map((value) => ({ value, label: this.i18n.t(`held.form.${value}`) })),
  );
  protected readonly rules = computed(() =>
    (['contract', 'breyne'] as const).map((value) => ({
      value,
      label: this.i18n.t(`held.rule.${value}`),
    })),
  );

  /** The invoices of the project and side in the form; a stored link stays in the list. */
  protected readonly documentOptions = computed((): FieldOption[] => {
    const { projectId, side } = this.draft();
    const held = this.held();
    const known = this.documents()
      .filter(
        (one) =>
          one.side === side &&
          projectId !== '' &&
          (one.projectId === projectId || (one.projectId === null && side === 'theirs')),
      )
      .map((one) => ({ value: one.id, label: one.label }));
    const stored = held === null ? '' : (held.invoiceId ?? held.supplierInvoiceId ?? '');
    const missing =
      stored !== '' &&
      held?.side === side &&
      held.projectId === projectId &&
      !known.some(({ value }) => value === stored);
    return [
      { value: '', label: this.i18n.t('held.invoice.none') },
      ...(missing ? [{ value: stored, label: held.invoiceNumber ?? stored }] : []),
      ...known,
    ];
  });
  /** What was picked, while it still fits the project and the side. */
  protected readonly document = computed(() =>
    this.documentOptions().some(({ value }) => value === this.draft().document)
      ? this.draft().document
      : '',
  );

  /** Two forms can stand on the page, so an edited one names its fields after its amount. */
  protected name(field: string): string {
    return `${field}${this.held()?.id ?? ''}`;
  }

  private fresh(held: HeldAmount | null): Draft {
    const start: Partial<Draft> =
      held === null
        ? { projectId: this.project(), side: 'ours', form: 'money', rule: 'contract' }
        : {
            amount: centsText(held.amountCents),
            document: held.invoiceId ?? held.supplierInvoiceId ?? '',
          };
    return Object.fromEntries(
      FIELDS.map((field) => [
        field,
        start[field] ??
          (held === null || field === 'amount' || field === 'document' ? '' : (held[field] ?? '')),
      ]),
    ) as Draft;
  }

  /** Empties the form after a new amount was added. */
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
    const amountCents = readCents(draft.amount);
    if (amountCents === null) return;
    const text = (field: Field): string | null => draft[field].trim() || null;
    const document = draft.form === 'money' ? this.document() || null : null;
    this.saved.emit({
      projectId: draft.projectId,
      side: draft.side as Side,
      party: draft.party.trim(),
      form: draft.form as HeldForm,
      amountCents,
      rule: draft.side === 'ours' && draft.rule === 'breyne' ? 'breyne' : 'contract',
      condition: text('condition'),
      reference: text('reference'),
      heldOn: text('heldOn'),
      endsOn: text('endsOn'),
      invoiceId: draft.side === 'ours' ? document : null,
      supplierInvoiceId: draft.side === 'theirs' ? document : null,
    });
  }
}
