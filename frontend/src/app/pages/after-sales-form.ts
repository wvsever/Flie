import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import type { Employer, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import {
  BASES,
  isClosed,
  shortText,
  STATES,
  type AfterSalesFields,
  type AfterSalesFile,
  type Basis,
  type State,
} from './after-sales-rules';

const FIELDS = [
  'worksiteId',
  'place',
  'reportedOn',
  'reportedBy',
  'description',
  'basis',
  'state',
  'nextStep',
  'nextBy',
  'refusal',
  'closedOn',
  'repeatOf',
  'employerId',
  'supplier',
  'supplierReference',
] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;

/** The facts of one complaint (BC64, ADR 0130): a new one, or one that is stored. */
@Component({
  selector: 'flie-after-sales-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <flie-form-field
        name="site"
        kind="select"
        [label]="i18n.t('afterSales.site')"
        [options]="siteOptions()"
        [value]="draft().worksiteId"
        (valueChange)="set('worksiteId', $event)"
      />
      @if (draft().worksiteId === '') {
        <flie-form-field
          name="place"
          [label]="i18n.t('afterSales.place')"
          [required]="true"
          [max]="200"
          [value]="draft().place"
          (valueChange)="set('place', $event)"
        />
      }
      <flie-form-field
        name="reported-on"
        kind="date"
        [label]="i18n.t('afterSales.reportedOn')"
        [required]="true"
        [max]="today()"
        [value]="draft().reportedOn"
        (valueChange)="set('reportedOn', $event)"
      />
      <flie-form-field
        name="reported-by"
        [label]="i18n.t('afterSales.reportedBy')"
        [max]="120"
        [value]="draft().reportedBy"
        (valueChange)="set('reportedBy', $event)"
      />
      <flie-form-field
        name="description"
        kind="area"
        [label]="i18n.t('afterSales.description')"
        [hint]="i18n.t('afterSales.descriptionHint')"
        [required]="true"
        [max]="1000"
        [value]="draft().description"
        (valueChange)="set('description', $event)"
      />
      <flie-form-field
        name="basis"
        kind="select"
        [label]="i18n.t('afterSales.basis')"
        [hint]="i18n.t('afterSales.basisHint')"
        [options]="bases()"
        [value]="draft().basis"
        (valueChange)="set('basis', $event)"
      />
      @if (file() !== null) {
        <flie-form-field
          name="state"
          kind="select"
          [label]="i18n.t('afterSales.state')"
          [options]="states()"
          [value]="draft().state"
          (valueChange)="setState($event)"
        />
      }
      @if (closed()) {
        <flie-form-field
          name="closed-on"
          kind="date"
          [label]="i18n.t('afterSales.closedOn')"
          [required]="true"
          [min]="draft().reportedOn"
          [max]="today()"
          [value]="draft().closedOn"
          (valueChange)="set('closedOn', $event)"
        />
      } @else {
        <flie-form-field
          name="next-step"
          [label]="i18n.t('afterSales.nextStep')"
          [max]="200"
          [value]="draft().nextStep"
          (valueChange)="set('nextStep', $event)"
        />
        <flie-form-field
          name="next-by"
          kind="date"
          [label]="i18n.t('afterSales.nextBy')"
          [value]="draft().nextBy"
          (valueChange)="set('nextBy', $event)"
        />
      }
      @if (draft().state === 'refused' || draft().refusal !== '') {
        <flie-form-field
          name="refusal"
          [label]="i18n.t('afterSales.refusal')"
          [required]="draft().state === 'refused'"
          [max]="300"
          [value]="draft().refusal"
          (valueChange)="set('refusal', $event)"
        />
      }
      @if (repeats().length > 1) {
        <flie-form-field
          name="repeat"
          kind="select"
          [label]="i18n.t('afterSales.repeatOf')"
          [options]="repeats()"
          [value]="draft().repeatOf"
          (valueChange)="set('repeatOf', $event)"
        />
      }
      <flie-form-field
        name="employer"
        kind="select"
        [label]="i18n.t('afterSales.employer')"
        [options]="employerOptions()"
        [value]="draft().employerId"
        (valueChange)="set('employerId', $event)"
      />
      <flie-form-field
        name="supplier"
        [label]="i18n.t('afterSales.supplier')"
        [required]="draft().supplierReference !== ''"
        [max]="120"
        [value]="draft().supplier"
        (valueChange)="set('supplier', $event)"
      />
      <flie-form-field
        name="supplier-reference"
        [label]="i18n.t('afterSales.supplierReference')"
        [max]="60"
        [value]="draft().supplierReference"
        (valueChange)="set('supplierReference', $event)"
      />
      <p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('common.save') }}
        </button>
      </p>
    </form>
  `,
})
export class AfterSalesForm {
  protected readonly i18n = inject(I18n);
  /** The stored file; null for a new one. */
  readonly file = input<AfterSalesFile | null>(null);
  /** The other files, for a repeat. */
  readonly files = input<readonly AfterSalesFile[]>([]);
  readonly sites = input.required<readonly Worksite[]>();
  readonly employers = input.required<readonly Employer[]>();
  readonly today = input.required<string>();
  readonly busy = input(false);
  /** Something was typed: a new file gets a new id. */
  readonly changed = output();
  readonly saved = output<AfterSalesFields>();

  /** Starts again when another version is stored. */
  protected readonly draft = linkedSignal<AfterSalesFile | null, Draft>({
    source: this.file,
    computation: (file, previous) =>
      previous !== undefined && sameStored(file, previous.source)
        ? previous.value
        : this.fresh(file),
  });
  protected readonly closed = computed(() => isClosed(this.draft().state as State));
  protected readonly siteOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('afterSales.site.none') },
    ...this.sites().map((site) => ({
      value: site.id,
      label:
        site.state === 'archived'
          ? this.i18n.t('afterSales.site.archived', { name: site.label })
          : site.label,
    })),
  ]);
  protected readonly bases = computed(() =>
    BASES.map((value) => ({ value, label: this.i18n.t(`afterSales.basis.${value}`) })),
  );
  protected readonly states = computed(() =>
    STATES.map((value) => ({ value, label: this.i18n.t(`afterSales.state.${value}`) })),
  );
  /** First files at the same place; a file others point at stays a first one. */
  protected readonly repeats = computed((): FieldOption[] => {
    const own = this.file()?.id;
    const { worksiteId, place } = this.draft();
    const pointedAt = this.files().some((file) => file.repeatOf === own);
    const first = pointedAt
      ? []
      : this.files().filter(
          (file) =>
            file.id !== own &&
            file.repeatOf === null &&
            (worksiteId === '' ? file.place === place : file.worksiteId === worksiteId),
        );
    return [
      { value: '', label: this.i18n.t('afterSales.repeat.none') },
      ...first.map((file) => ({
        value: file.id,
        label: `${this.i18n.formatLocalDate(file.reportedOn)}: ${shortText(file.description)}`,
      })),
    ];
  });
  protected readonly employerOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('afterSales.employer.none') },
    ...this.employers()
      .filter((employer) => !employer.ownCompany && !employer.temporaryAgency)
      .map((employer) => ({ value: employer.id, label: employer.displayName })),
  ]);

  private fresh(file: AfterSalesFile | null): Draft {
    return Object.fromEntries(
      FIELDS.map((field) => [
        field,
        file === null
          ? ({ reportedOn: this.today(), basis: 'undecided', state: 'new' }[field as string] ?? '')
          : (file[field] ?? ''),
      ]),
    ) as Draft;
  }

  /** Empties the form after a new file was added. */
  reset(): void {
    this.draft.set(this.fresh(null));
  }

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({
      ...draft,
      [field]: value,
      // A repeat belongs to one place.
      ...(field === 'worksiteId' || field === 'place' ? { repeatOf: '' } : {}),
    }));
    this.changed.emit();
  }

  protected setState(state: string): void {
    this.set('state', state);
    if (this.closed() && this.draft().closedOn === '') this.set('closedOn', this.today());
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const text = (field: Field): string | null => draft[field].trim() || null;
    const moved = this.file()?.worksiteId !== (draft.worksiteId || null);
    const kept = (id: string | null | undefined): string | null => (moved ? null : (id ?? null));
    this.saved.emit({
      worksiteId: text('worksiteId'),
      place: draft.worksiteId === '' ? text('place') : null,
      reportedOn: draft.reportedOn,
      reportedBy: text('reportedBy'),
      description: draft.description.trim(),
      basis: draft.basis as Basis,
      state: draft.state as State,
      nextStep: this.closed() ? null : text('nextStep'),
      nextBy: this.closed() ? null : text('nextBy'),
      refusal: text('refusal'),
      closedOn: this.closed() ? text('closedOn') : null,
      repeatOf: text('repeatOf'),
      employerId: text('employerId'),
      supplier: text('supplier'),
      supplierReference: text('supplierReference'),
      visitId: kept(this.file()?.visitId),
      workOrderId: kept(this.file()?.workOrderId),
      snagId: kept(this.file()?.snagId),
    });
  }
}
