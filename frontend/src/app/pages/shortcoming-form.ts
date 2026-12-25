import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import { amountText, parseAmountCents } from '../shared/quotations';
import { parseMinutes } from './invoice-rules';
import {
  hoursText,
  proofTexts,
  SENT_HOW,
  type Proof,
  type Shortcoming,
  type ShortcomingParty,
} from './shortcoming-rules';

const FIELDS = ['agreed', 'missing', 'since', 'termOn', 'sentOn', 'answer', 'closedOn'] as const;
type Field = (typeof FIELDS)[number] | 'worksiteId' | 'party' | 'sentHow' | 'owed';
interface DraftCost {
  readonly description: string;
  readonly amount: string;
  readonly hours: string;
}
interface Draft extends Readonly<Record<Field, string>> {
  /** What was ticked: `day:…`, `snag:…` and `line:…`. */
  readonly picked: ReadonlySet<string>;
  readonly costs: readonly DraftCost[];
}
const NEW_COST: DraftCost = { description: '', amount: '', hours: '' };
const COSTS_MAX = 20;

const keysOf = (proof: Proof): string[] => [
  ...proof.days.map((day) => `day:${day.date}`),
  ...proof.snags.map((snag) => `snag:${snag.id}`),
  ...proof.lines.map((line) => `line:${String(line.position)}`),
];

/**
 * One file about a party who does not deliver (BC86, ADR 0146): a new one or a stored one. The
 * term, the letter and the amounts show for administrators only.
 */
@Component({
  selector: 'flie-shortcoming-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
    }
    .tick {
      display: flex;
      gap: 0.5rem;
      align-items: baseline;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <form class="form" (submit)="submit($event)">
      @if (file() === null) {
        <flie-form-field
          [name]="name('site')"
          kind="select"
          [label]="i18n.t('shortcoming.site')"
          [required]="true"
          [options]="siteOptions()"
          [value]="draft().worksiteId"
          (valueChange)="chooseSite($event)"
        />
        <flie-form-field
          [name]="name('party')"
          kind="select"
          [label]="i18n.t('shortcoming.party')"
          [hint]="i18n.t('shortcoming.partyHint')"
          [required]="true"
          [options]="partyOptions()"
          [value]="draft().party"
          (valueChange)="chooseParty($event)"
        />
      }
      <flie-form-field
        [name]="name('agreed')"
        kind="area"
        [label]="i18n.t('shortcoming.agreed')"
        [max]="1000"
        [value]="draft().agreed"
        (valueChange)="set('agreed', $event)"
      />
      <flie-form-field
        [name]="name('missing')"
        kind="area"
        [label]="i18n.t('shortcoming.missing')"
        [hint]="i18n.t('shortcoming.missingHint')"
        [required]="true"
        [max]="1000"
        [value]="draft().missing"
        (valueChange)="set('missing', $event)"
      />
      <flie-form-field
        [name]="name('since')"
        kind="date"
        [label]="i18n.t('shortcoming.since')"
        [required]="true"
        [max]="today()"
        [value]="draft().since"
        (valueChange)="set('since', $event)"
      />
      <fieldset>
        <legend>{{ i18n.t('shortcoming.proof') }}</legend>
        @for (choice of choices(); track choice.key) {
          <label class="tick">
            <input
              type="checkbox"
              [checked]="draft().picked.has(choice.key)"
              (change)="toggle(choice.key)"
            />
            <span>{{ choice.text }}</span>
          </label>
        } @empty {
          <p class="muted small">{{ i18n.t('shortcoming.proofNone') }}</p>
        }
      </fieldset>
      @if (canManage()) {
        <flie-form-field
          [name]="name('term')"
          kind="date"
          [label]="i18n.t('shortcoming.termOn')"
          [hint]="i18n.t('shortcoming.termHint')"
          [value]="draft().termOn"
          (valueChange)="set('termOn', $event)"
        />
        @if (file() !== null) {
          <flie-form-field
            [name]="name('sent-on')"
            kind="date"
            [label]="i18n.t('shortcoming.sentOn')"
            [max]="today()"
            [value]="draft().sentOn"
            (valueChange)="set('sentOn', $event)"
          />
          <flie-form-field
            [name]="name('sent-how')"
            kind="select"
            [label]="i18n.t('shortcoming.sentHow')"
            [hint]="i18n.t('shortcoming.sentHowHint')"
            [options]="sentOptions()"
            [value]="draft().sentHow"
            (valueChange)="set('sentHow', $event)"
          />
          <flie-form-field
            [name]="name('answer')"
            kind="area"
            [label]="i18n.t('shortcoming.answer')"
            [max]="1000"
            [value]="draft().answer"
            (valueChange)="set('answer', $event)"
          />
          <fieldset>
            <legend>{{ i18n.t('shortcoming.costs') }}</legend>
            @for (cost of draft().costs; track $index) {
              <flie-form-field
                [name]="name('cost-text-' + $index)"
                [label]="i18n.t('shortcoming.cost', { number: $index + 1 })"
                [required]="true"
                [max]="120"
                [value]="cost.description"
                (valueChange)="setCost($index, { description: $event })"
              />
              <flie-form-field
                [name]="name('cost-amount-' + $index)"
                mode="decimal"
                [label]="i18n.t('shortcoming.costAmount')"
                [max]="16"
                [value]="cost.amount"
                (valueChange)="setCost($index, { amount: $event })"
              />
              <flie-form-field
                [name]="name('cost-hours-' + $index)"
                [label]="i18n.t('shortcoming.costHours')"
                [max]="8"
                [value]="cost.hours"
                (valueChange)="setCost($index, { hours: $event })"
              />
              <p>
                <button type="button" class="btn btn-secondary" (click)="dropCost($index)">
                  {{ i18n.t('shortcoming.costRemove', { number: $index + 1 }) }}
                </button>
              </p>
            }
            @if (draft().costs.length < costsMax) {
              <button type="button" class="btn btn-secondary" (click)="addCost()">
                {{ i18n.t('shortcoming.costAdd') }}
              </button>
            }
          </fieldset>
          <flie-form-field
            [name]="name('owed')"
            mode="decimal"
            [label]="i18n.t('shortcoming.owed')"
            [hint]="i18n.t('shortcoming.owedHint')"
            [max]="16"
            [value]="draft().owed"
            (valueChange)="set('owed', $event)"
          />
          <flie-form-field
            [name]="name('closed-on')"
            kind="date"
            [label]="i18n.t('shortcoming.closedOn')"
            [min]="draft().since"
            [max]="today()"
            [value]="draft().closedOn"
            (valueChange)="set('closedOn', $event)"
          />
        }
      }
      @if (wrong()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('shortcoming.wrongNumber') }}</p>
      }
      <p>
        <button type="submit" class="btn btn-primary" [disabled]="busy() || wrong()">
          {{ i18n.t('common.save') }}
        </button>
      </p>
    </form>
  `,
})
export class ShortcomingForm {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly file = input<Shortcoming | null>(null);
  readonly sites = input.required<readonly Worksite[]>();
  /** The site a new file starts with. */
  readonly site = input('');
  readonly canManage = input.required<boolean>();
  readonly today = input.required<string>();
  readonly busy = input(false);
  /** Something was typed: a new file gets a new id. */
  readonly changed = output();
  /** What to send, without the id or the version. */
  readonly saved = output<Record<string, unknown>>();
  protected readonly costsMax = COSTS_MAX;

  protected readonly draft = linkedSignal<Shortcoming | null, Draft>({
    source: this.file,
    computation: (file, previous) =>
      previous !== undefined && sameStored(file, previous.source)
        ? previous.value
        : this.fresh(file),
  });
  private readonly known = signal<readonly ShortcomingParty[]>([]);
  protected readonly siteOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('shortcoming.choose') },
    ...this.sites().map((site) => ({ value: site.id, label: site.label })),
  ]);
  protected readonly partyOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('shortcoming.choose') },
    ...this.known().map((party) => ({
      value: party.id,
      label:
        party.kind === 'order'
          ? this.i18n.t('shortcoming.order', { name: party.name })
          : party.name,
    })),
  ]);
  protected readonly sentOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    ...SENT_HOW.map((value) => ({ value, label: this.i18n.t(`shortcoming.sent.${value}`) })),
  ]);
  /** What the file names already, with its own words, then what else Flie holds now. */
  protected readonly choices = computed(() => {
    const stored = this.file()?.proof;
    const now = this.known().find((party) => party.id === this.draft().party);
    const seen = new Set<string>();
    return [stored, now].flatMap((proof) =>
      proof === undefined
        ? []
        : this.lines(proof).filter(({ key }) => !seen.has(key) && seen.add(key)),
    );
  });
  protected readonly wrong = computed(() => {
    const { costs, owed } = this.draft();
    return (
      (owed.trim() !== '' && parseAmountCents(owed) === null) ||
      costs.some(
        ({ amount, hours }) =>
          (amount.trim() === '' && hours.trim() === '') ||
          (amount.trim() !== '' && parseAmountCents(amount) === null) ||
          (hours.trim() !== '' && parseMinutes(hours) === null),
      )
    );
  });

  constructor() {
    const worksiteId = computed(() => this.draft().worksiteId);
    // Read again for each site; without it a stored file still shows what it names.
    effect(() => {
      const site = worksiteId();
      this.known.set([]);
      if (site !== '') void this.read(site);
    });
  }

  private async read(site: string): Promise<void> {
    try {
      const { parties } = await this.api.get<{ parties: ShortcomingParty[] }>(
        `/worksites/${site}/shortcoming-parties`,
      );
      if (site === this.draft().worksiteId) this.known.set(parties);
    } catch {
      // The page still works on what is stored.
    }
  }

  private lines(proof: Proof): { key: string; text: string }[] {
    const { days, snags, goods } = proofTexts(proof, this.i18n);
    const texts = [...days, ...snags, ...goods];
    return keysOf(proof).map((key, index) => ({ key, text: texts[index] ?? '' }));
  }

  /** Two forms can stand on the page, so a stored file's fields carry its id. */
  protected name(field: string): string {
    return `${field}${this.file()?.id ?? ''}`;
  }

  private fresh(file: Shortcoming | null): Draft {
    const cents = (value: number | null | undefined): string =>
      value === null || value === undefined ? '' : amountText(value);
    return {
      ...(Object.fromEntries(FIELDS.map((field) => [field, file?.[field] ?? ''])) as Record<
        (typeof FIELDS)[number],
        string
      >),
      worksiteId: file?.worksiteId ?? this.site(),
      party: file?.employerId ?? file?.orderId ?? '',
      sentHow: file?.sentHow ?? '',
      owed: cents(file?.owedCents),
      picked: new Set(file === null ? [] : keysOf(file.proof)),
      costs: (file?.costs ?? []).map(({ description, amountCents, minutes }) => ({
        description,
        amount: cents(amountCents),
        hours: minutes === null ? '' : hoursText(minutes),
      })),
    };
  }

  /** Empties the form after a new file was added. */
  reset(): void {
    this.draft.set(this.fresh(null));
  }

  private change(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
    this.changed.emit();
  }

  protected set(field: Field, value: string): void {
    this.change({ [field]: value });
  }

  protected chooseSite(worksiteId: string): void {
    this.change({ worksiteId, party: '', picked: new Set() });
  }

  protected chooseParty(party: string): void {
    this.change({ party, picked: new Set() });
  }

  protected toggle(key: string): void {
    const picked = new Set(this.draft().picked);
    if (!picked.delete(key)) picked.add(key);
    this.change({ picked });
  }

  protected addCost(): void {
    this.change({ costs: [...this.draft().costs, NEW_COST] });
  }

  protected setCost(index: number, change: Partial<DraftCost>): void {
    this.change({
      costs: this.draft().costs.map((cost, at) => (at === index ? { ...cost, ...change } : cost)),
    });
  }

  protected dropCost(index: number): void {
    this.change({ costs: this.draft().costs.filter((_, at) => at !== index) });
  }

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.wrong()) return;
    const draft = this.draft();
    const file = this.file();
    const party = this.known().find(({ id }) => id === draft.party);
    const order = file === null ? party?.kind === 'order' : file.orderId !== null;
    const picked = (kind: string): string[] =>
      [...draft.picked].flatMap((key) =>
        key.startsWith(`${kind}:`) ? [key.slice(kind.length + 1)] : [],
      );
    const text = (field: Field): string | null => draft[field].trim() || null;
    this.saved.emit({
      worksiteId: draft.worksiteId,
      employerId: order ? null : text('party'),
      orderId: order ? text('party') : null,
      ...Object.fromEntries(FIELDS.map((field) => [field, text(field)])),
      sentHow: text('sentHow'),
      days: picked('day'),
      snagIds: picked('snag'),
      linePositions: picked('line').map(Number),
      ...(this.canManage()
        ? {
            owedCents: parseAmountCents(draft.owed),
            costs: draft.costs.map(({ description, amount, hours }) => ({
              description: description.trim(),
              amountCents: parseAmountCents(amount),
              minutes: parseMinutes(hours),
            })),
          }
        : {}),
    });
  }
}
