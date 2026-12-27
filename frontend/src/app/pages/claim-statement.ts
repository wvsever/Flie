import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { BillableSources } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { downloadText } from '../shared/download';
import { afterPaint, holdFocus } from '../shared/focus';
import { QUOTATION_UNITS } from '../shared/quotations';
import { ClaimAccepted } from './claim-accepted';
import { ClaimRecorded } from './claim-recorded';
import { ClaimStatementPrint } from './claim-statement-print';
import {
  aboveListed,
  CLAIM_LINE_KINDS,
  earlierStatements,
  FACTOR_DECIMALS,
  itemsFor,
  lineCents,
  LINES_PER_STATEMENT,
  quantitiesOf,
  recordedHours,
  recordedMaterials,
  revisionLine,
  statementCents,
  statementCsv,
  type ClaimLine,
  type ClaimLineKind,
  type RecordedMaterial,
  type StatementItem,
  type StoredStatement,
  withCorrections,
} from './claim-statement-rules';
import {
  formatMoney,
  formatQuantity,
  parseCents,
  parseDecimal,
  plainAmount,
  plainQuantity,
  unitKey,
} from './invoice-rules';
import type { PublicClaim, PublicContract } from './public-contract-rules';

/** A line outside the items shown: extra work, or an item typed by hand. */
interface OtherDraft {
  readonly id: string;
  readonly kind: ClaimLineKind;
  readonly description: string;
  readonly unit: string;
  readonly price: string;
  readonly listed: string;
  readonly quantity: string;
}
interface NumberField {
  readonly name: 'price' | 'listed' | 'quantity';
  readonly label: MessageKey;
}
interface Draft {
  readonly quantities: Readonly<Record<string, string>>;
  readonly others: readonly OtherDraft[];
  /** The price revision: its coefficient, and the amount it applies to when not all of the above. */
  readonly factor: string;
  readonly base: string;
}

/** The most bookings `/projects/{id}/billable` lists. */
const BOOKINGS_LISTED = 500;

const parseQuantity = (text: string): number | null => parseDecimal(text, 3, true);

/**
 * The detailed statement behind one claim on a public works contract, for administrators (BC25,
 * ADR 0094). The office types what was carried out; the browser adds the earlier claims and works
 * out the amounts. A quantity above the listed one is shown, never refused.
 */
@Component({
  selector: 'flie-claim-statement',
  imports: [ClaimAccepted, ClaimRecorded, ClaimStatementPrint, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .line {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--border, #d0d5dd);
    }
    .line p {
      margin: 0;
    }
    .line input[inputmode] {
      max-width: 12rem;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('claimStatement.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('claimStatement.open') }}</h1>
        @if (claim(); as claim) {
          <p class="muted">
            {{ project() }} ·
            {{ i18n.t('publicContract.claimName', { label: claim.label }) }}
          </p>
        }
        <p class="muted">{{ i18n.t('claimStatement.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (claim(); as claim) {
        @if (difference(); as difference) {
          <p class="notice">{{ difference }}</p>
        }
        <form (submit)="$event.preventDefault(); save()">
          <section class="card" aria-labelledby="claim-items">
            <h2 id="claim-items">{{ i18n.t('claimStatement.items') }}</h2>
            <p class="small muted">
              {{
                i18n.t(items().length === 0 ? 'claimStatement.noItems' : 'claimStatement.itemsHint')
              }}
            </p>
            @if (hasMaterial()) {
              <p class="small muted">{{ i18n.t('claimStatement.recordedHint') }}</p>
            }
            @if (hoursNote(); as note) {
              <p class="notice small" role="note" data-hours>{{ i18n.t(note) }}</p>
            }
            @if (recordedCut()) {
              <p class="notice small">{{ i18n.t('claimStatement.recordedCut') }}</p>
            }
            @for (row of rows(); track row.item.key) {
              <div class="line" data-item>
                <p>
                  <strong>{{ row.item.description }}</strong>
                  <br />
                  <span class="small muted">{{ row.listed }} · {{ row.earlier }}</span>
                </p>
                <div class="field">
                  <label class="small" [attr.for]="'claim-item-' + row.item.key"
                    >{{ row.label
                    }}<span class="visually-hidden">: {{ row.item.description }}</span></label
                  >
                  <input
                    [id]="'claim-item-' + row.item.key"
                    type="text"
                    inputmode="decimal"
                    autocomplete="off"
                    [value]="draft().quantities[row.item.key] ?? ''"
                    (input)="setQuantity(row.item.key, $event)"
                  />
                </div>
                <flie-claim-recorded
                  [item]="row.item"
                  [materials]="recorded()"
                  [earlier]="row.before"
                  (use)="take(row.item.key, $event)"
                />
                @if (row.result) {
                  <p class="small">{{ row.result }}</p>
                }
                @if (row.above) {
                  <p class="small">
                    <strong>{{ row.above }}</strong>
                  </p>
                }
              </div>
            }
          </section>
          <section class="card" aria-labelledby="claim-others">
            <h2 id="claim-others">{{ i18n.t('claimStatement.others') }}</h2>
            @for (line of draft().others; track line.id; let index = $index) {
              <div
                class="line"
                role="group"
                data-other
                [attr.aria-label]="i18n.t('claimStatement.line', { number: index + 1 })"
              >
                <div class="field">
                  <label class="small" [attr.for]="line.id + 'kind'">{{
                    i18n.t('claimStatement.kind')
                  }}</label>
                  <select [id]="line.id + 'kind'" (change)="setOther(line.id, 'kind', $event)">
                    @for (kind of kinds; track kind) {
                      <option [value]="kind" [selected]="kind === line.kind">
                        {{ i18n.t(kindKey(kind)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="small" [attr.for]="line.id + 'description'">{{
                    i18n.t('claimStatement.description')
                  }}</label>
                  <input
                    [id]="line.id + 'description'"
                    type="text"
                    maxlength="200"
                    [value]="line.description"
                    (input)="setOther(line.id, 'description', $event)"
                  />
                </div>
                <div class="field">
                  <label class="small" [attr.for]="line.id + 'unit'">{{
                    i18n.t('claimStatement.unit')
                  }}</label>
                  <select [id]="line.id + 'unit'" (change)="setOther(line.id, 'unit', $event)">
                    @for (unit of units; track unit) {
                      <option [value]="unit" [selected]="unit === line.unit">
                        {{ unitName(unit) }}
                      </option>
                    }
                  </select>
                </div>
                @for (field of numbersOf(line); track field.name) {
                  <div class="field">
                    <label class="small" [attr.for]="line.id + field.name">{{
                      i18n.t(field.label)
                    }}</label>
                    <input
                      [id]="line.id + field.name"
                      type="text"
                      inputmode="decimal"
                      autocomplete="off"
                      [value]="line[field.name]"
                      (input)="setOther(line.id, field.name, $event)"
                    />
                  </div>
                }
                <p>
                  <button type="button" class="btn btn-secondary" (click)="removeOther(line.id)">
                    {{ i18n.t('claimStatement.remove', { number: index + 1 }) }}
                  </button>
                </p>
              </div>
            }
            <p>
              <button type="button" class="btn btn-secondary" (click)="addOther()">
                {{ i18n.t('claimStatement.add') }}
              </button>
            </p>
          </section>
          <section class="card" aria-labelledby="claim-revision">
            <h2 id="claim-revision">{{ i18n.t('claimStatement.kind.revision') }}</h2>
            <p class="small muted">{{ i18n.t('claimStatement.revisionHint') }}</p>
            @for (field of revisionFields; track field.name) {
              <div class="field">
                <label class="small" [attr.for]="'claim-' + field.name">{{
                  i18n.t(field.label)
                }}</label>
                <input
                  [id]="'claim-' + field.name"
                  type="text"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="draft()[field.name]"
                  (input)="setRevision(field.name, $event)"
                />
              </div>
            }
            @if (revised(); as revised) {
              <p class="small" data-revision>{{ revised }}</p>
            }
            <p class="small">
              <a routerLink="/invoices/price-revision" target="_blank">{{
                i18n.t('claimStatement.revisionCalculator')
              }}</a>
            </p>
          </section>
          <p>
            <strong data-total>{{
              i18n.t('claimStatement.total', { amount: money(typedCents()) })
            }}</strong>
          </p>
          <div class="row-actions">
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('claimStatement.save') }}
            </button>
            @if (stored().length > 0) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="send([], claim.amountCents)"
              >
                {{ i18n.t('claimStatement.clear') }}
              </button>
            }
          </div>
        </form>
        @if (stored().length > 0 && contract(); as contract) {
          <section class="card" [attr.aria-label]="i18n.t('claimStatement.document')">
            @if (dirty()) {
              <p class="muted">{{ i18n.t('claimStatement.saveFirst') }}</p>
            } @else {
              <p class="row-actions">
                <button type="button" class="btn btn-secondary" (click)="print()">
                  {{ i18n.t('claimStatement.print') }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="download(claim.label)">
                  {{ i18n.t('claimStatement.download') }}
                </button>
              </p>
              <flie-claim-statement-print
                [company]="company.name()"
                [project]="project()"
                [contract]="contract"
                [claim]="claim"
                [lines]="stored()"
                [earlier]="earlier()"
              />
            }
          </section>
          @if (!dirty()) {
            <flie-claim-accepted
              [lines]="stored()"
              [busy]="busy()"
              (save)="send($event, claim.amountCents, 'claimAccepted.saved')"
            />
          }
        }
        <p class="small muted">{{ i18n.t('claimStatement.source') }}</p>
      } @else if (notice() === null) {
        <p class="muted" role="status">{{ i18n.t('claimStatement.loading') }}</p>
      }
    </div>
  `,
})
export class ClaimStatementPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Both bound from the route's parameters. */
  readonly id = input.required<string>();
  readonly claimId = input.required<string>();

  protected readonly kinds = CLAIM_LINE_KINDS.filter((kind) => kind !== 'revision');
  protected readonly revisionFields = [
    { name: 'factor', label: 'claimStatement.revisionFactor' },
    { name: 'base', label: 'claimStatement.revisionBase' },
  ] as const;
  protected readonly units = QUOTATION_UNITS;
  protected readonly project = signal('');
  protected readonly contract = signal<PublicContract | null>(null);
  protected readonly claim = signal<PublicClaim | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  private readonly quoted = signal<BillableSources['quotationLines']>([]);
  private readonly before = signal<readonly StoredStatement[]>([]);
  /** Material recorded on the project's work orders, and the approved hours, up to this claim. */
  protected readonly recorded = signal<readonly RecordedMaterial[]>([]);
  protected readonly hasMaterial = signal(false);
  /** The server lists the newest 500 bookings; with that many, an older one can be missing. */
  protected readonly recordedCut = signal(false);
  /** What to know about the approved hours; null without an item in hours. */
  protected readonly hoursNote = signal<MessageKey | null>(null);
  /** The lines as last saved. */
  protected readonly stored = signal<readonly ClaimLine[]>([]);
  protected readonly draft = signal<Draft>({ quantities: {}, others: [], factor: '', base: '' });
  private readonly clean = signal('');

  protected readonly earlier = computed(() => quantitiesOf(this.before()));
  protected readonly items = computed(() => itemsFor(this.quoted(), this.before(), this.stored()));
  protected readonly dirty = computed(() => JSON.stringify(this.draft()) !== this.clean());

  protected readonly rows = computed(() =>
    this.items().map((item) => {
      const unit = this.unitName(item.unit);
      const quantity = (value: number): string => `${this.quantity(value)} ${unit}`;
      const before = this.earlier().get(item.key) ?? 0;
      const now = parseQuantity(this.draft().quantities[item.key] ?? '');
      const toDate = before + (now ?? 0);
      const above = aboveListed(toDate, item.listedThousandths);
      return {
        item,
        before,
        label: this.i18n.t('claimStatement.quantity', { unit }),
        listed: this.i18n.t('claimStatement.listed', {
          quantity: quantity(item.listedThousandths),
          price: this.money(item.unitPriceCents),
        }),
        earlier: this.i18n.t('claimStatement.earlier', { quantity: quantity(before) }),
        result:
          now === null
            ? ''
            : this.i18n.t('claimStatement.toDate', {
                quantity: quantity(toDate),
                amount: this.money(lineCents({ ...item, quantityThousandths: now })),
              }),
        above:
          above === 0 ? '' : this.i18n.t('claimStatement.above', { quantity: quantity(above) }),
      };
    }),
  );

  /** The total of what can be read so far; an unreadable line is named when saving. */
  protected readonly typedCents = computed(() => statementCents(this.read().lines));
  protected readonly revised = computed(() => {
    const line = this.read().lines.find(({ kind }) => kind === 'revision');
    return line === undefined ? null : `${line.description}: ${this.money(lineCents(line))}`;
  });

  protected readonly difference = computed(() => {
    const claim = this.claim();
    const statement = statementCents(this.stored());
    if (claim === null || this.stored().length === 0 || claim.amountCents === statement)
      return null;
    return this.i18n.t('claimStatement.differs', {
      claim: this.money(claim.amountCents),
      statement: this.money(statement),
    });
  });

  ngOnInit(): void {
    void this.load();
  }

  protected kindKey(kind: ClaimLineKind): MessageKey {
    return `claimStatement.kind.${kind}`;
  }

  protected unitName(unit: string): string {
    const key = unitKey(unit);
    return key === null ? unit : this.i18n.t(key);
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected numbersOf(line: OtherDraft): readonly NumberField[] {
    const price: NumberField = { name: 'price', label: 'claimStatement.price' };
    const quantity: NumberField = { name: 'quantity', label: 'claimStatement.plainQuantity' };
    const listed: NumberField = { name: 'listed', label: 'claimStatement.listedQuantity' };
    return line.kind === 'item' ? [price, listed, quantity] : [price, quantity];
  }

  protected setQuantity(key: string, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.draft.update((draft) => ({
      ...draft,
      quantities: { ...draft.quantities, [key]: value },
    }));
  }

  /** Takes a recorded quantity over as if it were typed. */
  protected take(key: string, thousandths: number): void {
    this.draft.update((draft) => ({
      ...draft,
      quantities: { ...draft.quantities, [key]: plainQuantity(thousandths) },
    }));
    afterPaint(() => document.getElementById(`claim-item-${key}`)?.focus());
  }

  protected setOther(id: string, name: Exclude<keyof OtherDraft, 'id'>, event: Event): void {
    const { value } = event.target as HTMLInputElement | HTMLSelectElement;
    this.draft.update((draft) => ({
      ...draft,
      others: draft.others.map((line) => (line.id === id ? { ...line, [name]: value } : line)),
    }));
  }

  protected setRevision(name: 'factor' | 'base', event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.draft.update((draft) => ({ ...draft, [name]: value }));
  }

  protected addOther(): void {
    const id = crypto.randomUUID();
    const line: OtherDraft = {
      id,
      kind: this.items().length === 0 ? 'item' : 'order',
      description: '',
      unit: 'hour',
      price: '',
      listed: '',
      quantity: '',
    };
    this.draft.update((draft) => ({ ...draft, others: [...draft.others, line] }));
    afterPaint(() => document.getElementById(`${id}kind`)?.focus());
  }

  protected removeOther(id: string): void {
    const restore = holdFocus(() => this.find('button[type=submit]'));
    this.draft.update((draft) => ({
      ...draft,
      others: draft.others.filter((line) => line.id !== id),
    }));
    restore();
  }

  protected save(): void {
    const { lines, bad } = this.read();
    const total = statementCents(lines);
    if (bad !== null) this.say(this.i18n.t('claimStatement.bad', { name: bad }));
    else if (lines.length === 0) this.say(this.i18n.t('claimStatement.empty'));
    else if (lines.length > LINES_PER_STATEMENT) this.say(this.i18n.t('claimStatement.tooMany'));
    else if (total <= 0) this.say(this.i18n.t('claimStatement.tooLow'));
    else void this.send(withCorrections(lines, this.stored()), total);
  }

  /** Without lines the statement is removed and the claim keeps its amount. */
  protected async send(
    lines: readonly ClaimLine[],
    amountCents: number,
    done: MessageKey = 'claimStatement.saved',
  ): Promise<void> {
    const claim = this.claim();
    if (claim === null || this.busy()) return;
    const restore = holdFocus(() => this.find('.notice'));
    this.busy.set(true);
    this.notice.set(null);
    try {
      const saved = await this.api.send<{ claim: PublicClaim; lines: ClaimLine[] }>(
        'PUT',
        `/public-claims/${claim.id}/statement`,
        { version: claim.version, amountCents, lines },
      );
      this.claim.set(saved.claim);
      this.reset(saved.lines);
      this.notice.set({
        text:
          lines.length === 0
            ? this.i18n.t('claimStatement.cleared')
            : this.i18n.t(done, { amount: this.money(saved.claim.amountCents) }),
        error: false,
      });
    } catch (error: unknown) {
      this.say(this.failure(error));
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  protected print(): void {
    document.body.classList.add('printing-claim');
    try {
      window.print();
    } finally {
      document.body.classList.remove('printing-claim');
    }
  }

  protected download(label: string): void {
    // The label is typed: keep the file name to letters, digits and dashes.
    const name = label.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
    downloadText(
      `flie-claim-${name === '' ? 'statement' : name}.csv`,
      'text/csv',
      statementCsv(this.stored(), this.earlier()),
    );
  }

  /** What is typed as lines, with the first line that cannot be read. An empty item is left out. */
  private read(): { lines: ClaimLine[]; bad: string | null } {
    const { quantities, others } = this.draft();
    const lines: ClaimLine[] = [];
    let bad: string | null = null;
    for (const item of this.items()) {
      const text = (quantities[item.key] ?? '').trim();
      const quantityThousandths = parseQuantity(text);
      // Zero carried out is the same as nothing typed.
      if (text === '' || quantityThousandths === 0) continue;
      if (quantityThousandths === null) bad ??= item.description;
      else lines.push(this.itemLine(item, quantityThousandths));
    }
    for (const [index, line] of others.entries()) {
      const description = line.description.trim();
      const unitPriceCents = parseCents(line.price);
      const quantityThousandths = parseQuantity(line.quantity);
      const listed = line.kind === 'item' ? parseQuantity(line.listed) : null;
      if (
        description === '' ||
        unitPriceCents === null ||
        quantityThousandths === null ||
        quantityThousandths === 0 ||
        (line.kind === 'item' && (listed === null || listed <= 0))
      )
        bad ??=
          description === ''
            ? this.i18n.t('claimStatement.line', { number: index + 1 })
            : description;
      else
        lines.push({
          kind: line.kind,
          itemKey: line.kind === 'item' ? line.id : null,
          description,
          unit: line.unit,
          unitPriceCents,
          listedThousandths: listed,
          quantityThousandths,
        });
    }
    const revision = this.readRevision(statementCents(lines));
    if (revision === 'bad') bad ??= this.i18n.t('claimStatement.kind.revision');
    else if (revision !== null) lines.push(revision);
    return { lines, bad };
  }

  /** The revision as typed, over the amount given or else over the lines' total. */
  private readRevision(linesCents: number): ClaimLine | 'bad' | null {
    const { factor: typed, base } = this.draft();
    if (typed.trim() === '') return base.trim() === '' ? null : 'bad';
    const factor = parseDecimal(typed, FACTOR_DECIMALS);
    const baseCents = base.trim() === '' ? linesCents : parseCents(base);
    // Ten times the price is a slip, such as a percentage typed as a coefficient.
    if (factor === null || factor <= 0 || factor > 10 * 10 ** FACTOR_DECIMALS) return 'bad';
    if (baseCents === null || baseCents <= 0) return 'bad';
    return revisionLine(
      baseCents,
      factor,
      this.i18n.t('claimStatement.revisionLine', {
        base: this.money(baseCents),
        factor: this.factor(factor),
      }),
    );
  }

  private factor(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), {
      maximumFractionDigits: FACTOR_DECIMALS,
    }).format(value / 10 ** FACTOR_DECIMALS);
  }

  private itemLine(item: StatementItem, quantityThousandths: number): ClaimLine {
    return {
      kind: 'item',
      itemKey: item.key,
      description: item.description,
      unit: item.unit,
      unitPriceCents: item.unitPriceCents,
      listedThousandths: item.listedThousandths,
      quantityThousandths,
    };
  }

  /** The form as the saved lines say; an item typed by hand moves up among the items. */
  private reset(lines: readonly ClaimLine[]): void {
    this.stored.set(lines);
    const revision = lines.find((line) => line.kind === 'revision');
    const works = lines.filter((line) => line !== revision);
    const base = revision?.revisionBaseCents ?? null;
    this.draft.set({
      quantities: Object.fromEntries(
        lines.flatMap((line) =>
          line.itemKey === null ? [] : [[line.itemKey, plainQuantity(line.quantityThousandths)]],
        ),
      ),
      others: lines
        .filter((line) => line.itemKey === null && line !== revision)
        .map((line) => ({
          id: crypto.randomUUID(),
          kind: line.kind,
          description: line.description,
          unit: line.unit,
          price: plainAmount(line.unitPriceCents),
          listed: '',
          quantity: plainQuantity(line.quantityThousandths),
        })),
      factor:
        revision === undefined
          ? ''
          : ((revision.revisionFactor ?? 0) / 10 ** FACTOR_DECIMALS).toFixed(FACTOR_DECIMALS),
      base: base === null || base === statementCents(works) ? '' : plainAmount(base),
    });
    this.clean.set(JSON.stringify(this.draft()));
  }

  private quantity(thousandths: number): string {
    return formatQuantity(thousandths, this.i18n.locale());
  }

  private find(selector: string): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(selector);
  }

  private say(text: string): void {
    this.notice.set({ text, error: true });
    afterPaint(() => this.find('.notice-error')?.focus());
  }

  private failure(error: unknown): string {
    if (!(error instanceof ApiError)) return this.i18n.t('error.generic');
    if (error.status === 409) return this.i18n.t('claimStatement.conflict');
    return this.i18n.t(error.status === 404 ? 'claimStatement.missing' : error.messageKey());
  }

  private async load(): Promise<void> {
    const path = `/projects/${this.id()}`;
    try {
      const [{ contract, claims }, { statements }, billable] = await Promise.all([
        this.api.get<{ contract: PublicContract | null; claims: PublicClaim[] }>(
          `${path}/public-contract`,
        ),
        this.api.get<{ statements: StoredStatement[] }>(`${path}/claim-statements`),
        this.api.get<BillableSources>(`${path}/billable`),
      ]);
      const claim = claims.find((each) => each.id === this.claimId()) ?? null;
      if (contract === null || claim === null) {
        this.say(this.i18n.t('claimStatement.missing'));
        return;
      }
      this.project.set(billable.project.label);
      this.contract.set(contract);
      this.quoted.set(billable.quotationLines);
      this.recorded.set(
        recordedMaterials(billable.materials, claim.receivedOn, this.company.timeZone()),
      );
      this.hasMaterial.set(this.recorded().length > 0);
      this.recordedCut.set(billable.materials.length >= BOOKINGS_LISTED);
      this.before.set(earlierStatements(claim, claims, statements));
      this.reset(statements.find((each) => each.claimId === claim.id)?.lines ?? []);
      this.claim.set(claim);
      if (this.items().some(({ unit }) => unit === 'hour')) await this.loadHours(claim.receivedOn);
    } catch (error: unknown) {
      this.say(this.failure(error));
    }
  }

  /** The statement works without the hours, so a failed read only leaves the proposal out. */
  private async loadHours(until: string): Promise<void> {
    const hours = await this.api
      .get<{ minutes: number; complete: boolean }>(
        `/projects/${this.id()}/stop-hours?until=${until}`,
      )
      .catch(() => null);
    if (hours === null || hours.minutes === 0) return;
    this.hoursNote.set(hours.complete ? 'claimStatement.hoursHint' : 'claimStatement.hoursTooLong');
    this.recorded.update((recorded) => [
      ...recorded,
      ...recordedHours(hours, this.i18n.t('claimStatement.hours')),
    ]);
  }
}
