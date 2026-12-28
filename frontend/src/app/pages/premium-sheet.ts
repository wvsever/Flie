import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceDetail, InvoiceOverview } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { holdFocus } from '../shared/focus';
import { formatMoney } from './invoice-rules';
import {
  choiceText,
  isChoice,
  isDate,
  isDecimal,
  noteText,
  premiumContent,
  readPremiumValue,
  shownPremiumValue,
  type PremiumInput,
} from './premium-content';
import { PremiumDocument } from './premium-document';
import {
  FIELD_CHOICES,
  kindRule,
  kindsOf,
  noteSource,
  placementsOf,
  premiumNotes,
  PREMIUM_RULES_VERSION,
  siteOf,
  takenOver,
  type ChoiceField,
  type PremiumField,
  type PremiumKind,
  type PremiumLine,
  type PremiumNote,
  type PremiumRecord,
  type PremiumSheet,
  type PremiumStatement,
} from './premium-rules';

const REFUSALS = ['not-issued', 'too-many-statements'] as const;

/**
 * The renovation premium sheet of one invoice (BC17, ADR 0088). An administrator marks the lines
 * a customer may ask a premium for and types what the region asks; the advice and the sheet follow
 * while typing. Issuing keeps the sheet word for word. Nothing is ticked, signed, computed or sent.
 */
@Component({
  selector: 'flie-premium-sheet',
  imports: [RouterLink, PremiumDocument],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .premium-notes {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .premium-notes li {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
    .premium-notes p {
      margin: 0.25rem 0 0;
    }
    .premium-line {
      min-width: 0;
      margin: 0;
    }
    .premium-line legend {
      overflow-wrap: anywhere;
    }
    .premium-fields {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: 0.75rem;
      margin-top: 0.75rem;
    }
    .premium-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a [routerLink]="['/invoices', id]">{{ i18n.t('premium.back') }}</a>
        </p>
        <h1>{{ i18n.t('premium.title') }}</h1>
        <p class="muted">{{ i18n.t('premium.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="premium-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (input(); as input) {
        <section class="card" [attr.aria-label]="i18n.t('premium.advice')">
          <h2>{{ i18n.t('premium.advice') }}</h2>
          <ul class="premium-notes" data-premium-notes>
            @for (note of notes(); track $index) {
              <li [attr.data-note]="note.id">
                <span class="badge">{{ i18n.t(toneKey(note)) }}</span>
                <p>{{ text(note) }}</p>
                @if (note.id === 'region-unknown' || note.id === 'no-site-address') {
                  <p>
                    <a [routerLink]="['/sites', input.sheet.worksiteId]">{{
                      i18n.t('premium.openSite')
                    }}</a>
                  </p>
                }
                @if (source(note); as source) {
                  <p class="small muted">{{ source }}</p>
                }
              </li>
            }
          </ul>
        </section>

        <form
          class="card form"
          [attr.aria-label]="i18n.t('premium.facts')"
          (submit)="$event.preventDefault(); save()"
        >
          <h2>{{ i18n.t('premium.facts') }}</h2>
          <div class="field">
            <label class="field-label" for="premium-site">{{ i18n.t('premium.site') }}</label>
            <select
              id="premium-site"
              (change)="patch({ worksiteId: $any($event.target).value || null })"
            >
              <option value="" [selected]="input.sheet.worksiteId === null">
                {{ i18n.t('premium.unrecorded') }}
              </option>
              @for (site of input.sources.sites; track site.id) {
                <option [value]="site.id" [selected]="input.sheet.worksiteId === site.id">
                  {{ site.label }}
                </option>
              }
            </select>
          </div>
          @if (region() === 'flanders') {
            <div class="field">
              <label class="field-label" for="premium-applied">{{
                i18n.t('premium.applied')
              }}</label>
              <select
                id="premium-applied"
                (change)="patch({ applied: $any($event.target).value || null })"
              >
                <option value="" [selected]="input.sheet.applied === null">
                  {{ i18n.t('premium.unrecorded') }}
                </option>
                <option
                  value="from-march-2026"
                  [selected]="input.sheet.applied === 'from-march-2026'"
                >
                  {{ i18n.t('premium.applied.from') }}
                </option>
                <option
                  value="before-march-2026"
                  [selected]="input.sheet.applied === 'before-march-2026'"
                >
                  {{ i18n.t('premium.applied.before') }}
                </option>
              </select>
            </div>
          }
          @if (kinds().length > 0) {
            <div class="field">
              <label class="field-label" for="premium-named">{{ i18n.t('premium.named') }}</label>
              <select
                id="premium-named"
                aria-describedby="premium-named-hint"
                (change)="patch({ applicantNamed: $any($event.target).value || null })"
              >
                <option value="" [selected]="input.sheet.applicantNamed === null">
                  {{ i18n.t('premium.unrecorded') }}
                </option>
                <option value="yes" [selected]="input.sheet.applicantNamed === 'yes'">
                  {{ i18n.t('premium.yes') }}
                </option>
                <option value="no" [selected]="input.sheet.applicantNamed === 'no'">
                  {{ i18n.t('premium.no') }}
                </option>
              </select>
              <span class="muted small" id="premium-named-hint">{{
                i18n.t('premium.namedHint')
              }}</span>
            </div>
            <div class="field">
              <label class="field-label" for="premium-done">{{ i18n.t('premium.done') }}</label>
              <input
                id="premium-done"
                type="date"
                [value]="input.sheet.worksDoneOn ?? ''"
                (input)="patch({ worksDoneOn: $any($event.target).value || null })"
              />
              @if (lastOrder(); as order) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  (click)="patch({ worksDoneOn: order.plannedOn })"
                >
                  {{
                    i18n.t('premium.useOrder', {
                      date: i18n.formatLocalDate(order.plannedOn),
                      title: order.title,
                    })
                  }}
                </button>
              }
            </div>
            @for (line of input.detail.lines; track line.id) {
              <fieldset class="premium-line">
                <legend class="field-label">
                  {{ line.position }}. {{ line.description }} ({{ money(line.netCents) }})
                </legend>
                <div class="field">
                  <label class="field-label" [for]="'premium-kind-' + line.id">{{
                    i18n.t('premium.kind')
                  }}</label>
                  <select
                    [id]="'premium-kind-' + line.id"
                    (change)="mark(line.id, $any($event.target).value)"
                  >
                    <option value="" [selected]="input.sheet.lines[line.id] === undefined">
                      {{ i18n.t('premium.kind.none') }}
                    </option>
                    @for (kind of kinds(); track kind) {
                      <option [value]="kind" [selected]="input.sheet.lines[line.id]?.kind === kind">
                        {{ i18n.t(kindKey(kind)) }}
                      </option>
                    }
                  </select>
                </div>
                @if (offered()[line.id]) {
                  <p>
                    <button type="button" class="btn btn-secondary" (click)="takeOver(line.id)">
                      {{ i18n.t('premium.takeOver') }}
                    </button>
                  </p>
                }
                @if (input.sheet.lines[line.id]; as marked) {
                  <div class="premium-fields">
                    @for (field of fields(marked); track field) {
                      <div class="field">
                        <label class="field-label" [for]="fieldId(line.id, field)">{{
                          i18n.t(fieldKey(field))
                        }}</label>
                        @if (options(marked.kind, field); as options) {
                          <select
                            [id]="fieldId(line.id, field)"
                            (change)="fill(line.id, field, $any($event.target).value)"
                          >
                            <option value="" [selected]="marked.values[field] === undefined">
                              {{ i18n.t('premium.unrecorded') }}
                            </option>
                            @for (option of options; track option.value) {
                              <option
                                [value]="option.value"
                                [selected]="marked.values[field] === option.value"
                              >
                                {{ option.text }}
                              </option>
                            }
                          </select>
                        } @else {
                          <input
                            [id]="fieldId(line.id, field)"
                            [type]="date(field) ? 'date' : 'text'"
                            [attr.inputmode]="decimal(field) ? 'decimal' : null"
                            [attr.list]="listOf(field)"
                            [attr.aria-describedby]="
                              field === 'certificateNumber' && certificates() !== null
                                ? 'premium-certificates-hint-' + line.id
                                : null
                            "
                            maxlength="80"
                            autocomplete="off"
                            [value]="typed()[fieldId(line.id, field)] ?? ''"
                            (input)="fill(line.id, field, $any($event.target).value)"
                          />
                          @if (field === 'certificateNumber' && certificates(); as recorded) {
                            <span
                              class="muted small"
                              [id]="'premium-certificates-hint-' + line.id"
                              >{{
                                i18n.t(
                                  recorded.length === 0
                                    ? 'premium.certificate.none'
                                    : 'premium.certificate.hint'
                                )
                              }}</span
                            >
                          }
                        }
                      </div>
                    }
                  </div>
                }
              </fieldset>
            }
            <datalist id="premium-declarations">
              @for (declaration of declarations(); track declaration.reference) {
                <option [value]="declaration.reference"></option>
              }
            </datalist>
            <datalist id="premium-certificates">
              @for (one of certificates() ?? []; track $index) {
                <option [value]="one.number">{{ one.text }}</option>
              }
            </datalist>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('premium.save') }}
          </button>
        </form>

        @if (kinds().length > 0) {
          <flie-premium-document
            [content]="content()"
            [printed]="printing() === 'draft'"
            data-premium-draft
          />
          <div class="premium-actions">
            <button type="button" class="btn btn-secondary" (click)="print('draft')">
              {{ i18n.t('premium.print') }}
            </button>
            @if (input.detail.invoice.state === 'issued') {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy() || dirty() || input.sheet.version === 0"
                (click)="issue()"
              >
                {{ i18n.t('premium.issue') }}
              </button>
            }
          </div>
          <p class="small muted">
            {{
              i18n.t(
                input.detail.invoice.state === 'issued' ? 'premium.issueHint' : 'premium.draftHint'
              )
            }}
          </p>
        }
        @if (statements().length > 0) {
          <section class="card" [attr.aria-label]="i18n.t('premium.statements')">
            <h2>{{ i18n.t('premium.statements') }}</h2>
            <p class="small muted">{{ i18n.t('premium.statementsHint') }}</p>
          </section>
          @for (statement of statements(); track statement.id) {
            <details [attr.data-statement]="statement.id">
              <summary>
                {{
                  i18n.t('premium.statement', {
                    date: i18n.formatDate(statement.issuedAt, company.timeZone(), 'short'),
                    version: statement.rulesVersion,
                  })
                }}
              </summary>
              <flie-premium-document
                [content]="statement.content"
                [printed]="printing() === statement.id"
              />
              <button type="button" class="btn btn-secondary" (click)="print(statement.id)">
                {{ i18n.t('premium.printStatement') }}
              </button>
            </details>
          }
        }
      }
    </div>
  `,
})
export class PremiumSheetPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '';

  protected readonly input = signal<PremiumInput | null>(null);
  protected readonly statements = signal<readonly PremiumStatement[]>([]);
  /** What each text field shows, by element id: a number half typed is kept as typed. */
  protected readonly typed = signal<Readonly<Record<string, string>>>({});
  protected readonly dirty = signal(false);
  protected readonly busy = signal(false);
  protected readonly printing = signal<string | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  protected readonly region = computed(() => {
    const input = this.input();
    return input === null ? null : (siteOf(input.sheet, input.sources)?.region ?? null);
  });
  protected readonly kinds = computed(() => kindsOf(this.region()));
  /** Facts typed on the quotation that a line's facts do not hold yet, by line (ADR 0166). */
  protected readonly offered = computed<Readonly<Record<string, PremiumLine>>>(() => {
    const input = this.input();
    if (input === null) return {};
    const { sheet, sources, detail } = input;
    return Object.fromEntries(
      detail.lines.flatMap((line) => {
        const quoted = takenOver(line, sources.quoted[line.id], this.region());
        return quoted === null || holds(sheet.lines[line.id], quoted) ? [] : [[line.id, quoted]];
      }),
    );
  });
  protected readonly notes = computed<PremiumNote[]>(() => {
    const input = this.input();
    return input === null
      ? []
      : premiumNotes(input.detail, input.sheet, input.sources, input.settings);
  });
  protected readonly content = computed(() => {
    const input = this.input();
    return input === null ? { title: '', sections: [] } : premiumContent(this.i18n, input);
  });
  protected readonly declarations = computed(() => this.atSite('declarations'));
  /** Recorded certificates to pick from, or null while the company does not use them (ADR 0211). */
  protected readonly certificates = computed(
    () =>
      this.input()?.sources.certificates?.map(({ number, label, workerName, validUntil }) => ({
        number,
        text:
          validUntil === null
            ? `${workerName}, ${label}`
            : this.i18n.t('premium.certificate.until', {
                name: workerName,
                label,
                date: this.i18n.formatLocalDate(validUntil),
              }),
      })) ?? null,
  );
  /** The latest finished work order at the site: a date to take over, not a claim. */
  protected readonly lastOrder = computed(() => this.atSite('orders')[0] ?? null);

  ngOnInit(): void {
    void this.load();
  }

  private atSite<K extends 'declarations' | 'orders' | 'photos'>(
    kind: K,
  ): PremiumInput['sources'][K][number][] {
    const input = this.input();
    if (input === null) return [];
    const rows: readonly PremiumInput['sources'][K][number][] = input.sources[kind];
    return rows.filter((row) => row.worksiteId === input.sheet.worksiteId);
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected toneKey(note: PremiumNote): MessageKey {
    return `premium.tone.${note.tone}`;
  }

  protected text(note: PremiumNote): string {
    return noteText(this.i18n, note);
  }

  protected source(note: PremiumNote): string | null {
    return noteSource(note, this.input()?.sheet.applied ?? null);
  }

  protected kindKey(kind: PremiumKind): MessageKey {
    return `premium.kind.${kind}`;
  }

  protected fieldKey(field: PremiumField): MessageKey {
    return `premium.field.${field}`;
  }

  protected fieldId(lineId: string, field: PremiumField): string {
    return `premium-${lineId}-${field}`;
  }

  /** The id of the list a field suggests from. */
  protected listOf(field: PremiumField): string | null {
    if (field === 'declarationNumber') return 'premium-declarations';
    return field === 'certificateNumber' && this.certificates() !== null
      ? 'premium-certificates'
      : null;
  }

  protected decimal(field: PremiumField): boolean {
    return isDecimal(field);
  }

  protected date(field: PremiumField): boolean {
    return isDate(field);
  }

  protected fields(marked: PremiumLine): PremiumField[] {
    const rule = kindRule(marked.kind, this.input()?.sheet.applied ?? null);
    return [...rule.asked.flat(), ...rule.optional];
  }

  /** The answers of a field that is a choice, or null for one that is typed. */
  protected options(
    kind: PremiumKind,
    field: PremiumField,
  ): readonly { value: string; text: string }[] | null {
    if (field === 'photo')
      return this.atSite('photos').map((photo) => ({
        value: `${photo.orderId}/${photo.id}`,
        text: this.i18n.t('premium.photo.caption', {
          order: photo.orderTitle,
          date: this.i18n.formatDate(photo.addedAt, this.company.timeZone(), 'short'),
        }),
      }));
    if (!isChoice(field)) return null;
    const choice: ChoiceField = field;
    const values = choice === 'placement' ? placementsOf(kind) : FIELD_CHOICES[choice];
    return values.map((value) => ({ value, text: choiceText(this.i18n, choice, value) }));
  }

  protected patch(change: Partial<PremiumSheet>): void {
    this.dirty.set(true);
    this.input.update((input) =>
      input === null ? null : { ...input, sheet: { ...input.sheet, ...change } },
    );
  }

  /** Marks a line or takes the mark off; facts of another kind do not carry over. */
  protected mark(lineId: string, kind: PremiumKind | ''): void {
    const lines = this.input()?.sheet.lines ?? {};
    const others = Object.fromEntries(Object.entries(lines).filter(([id]) => id !== lineId));
    const prefix = this.fieldId(lineId, 'brand').slice(0, -'brand'.length);
    this.typed.update((typed) =>
      Object.fromEntries(Object.entries(typed).filter(([id]) => !id.startsWith(prefix))),
    );
    this.patch({ lines: kind === '' ? others : { ...others, [lineId]: { kind, values: {} } } });
  }

  /** Puts the quotation's facts on a line; what was typed beside them for that kind stays. */
  protected takeOver(lineId: string): void {
    const input = this.input();
    const quoted = this.offered()[lineId];
    if (input === null || quoted === undefined) return;
    const line = input.sheet.lines[lineId];
    const values =
      line?.kind === quoted.kind ? { ...line.values, ...quoted.values } : quoted.values;
    const lines = { [lineId]: { kind: quoted.kind, values } };
    this.typed.update((typed) => ({ ...typed, ...this.typedOf(lines) }));
    this.patch({ lines: { ...input.sheet.lines, ...lines } });
  }

  protected fill(lineId: string, field: PremiumField, entered: string): void {
    const lines = this.input()?.sheet.lines ?? {};
    const line = lines[lineId];
    if (line === undefined) return;
    this.typed.update((typed) => ({ ...typed, [this.fieldId(lineId, field)]: entered }));
    const value = readPremiumValue(field, entered);
    const others = Object.fromEntries(
      Object.entries(line.values).filter(([name]) => name !== field),
    );
    const values = value === null ? others : { ...others, [field]: value };
    this.patch({ lines: { ...lines, [lineId]: { ...line, values } } });
  }

  private unreadable(input: PremiumInput): PremiumField | null {
    const typed = this.typed();
    for (const [lineId, line] of Object.entries(input.sheet.lines))
      for (const field of this.fields(line))
        if (
          (typed[this.fieldId(lineId, field)] ?? '').trim() !== '' &&
          line.values[field] === undefined
        )
          return field;
    return null;
  }

  protected async save(): Promise<void> {
    const input = this.input();
    if (input === null || this.busy()) return;
    const unreadable = this.unreadable(input);
    if (unreadable !== null) {
      const field = this.i18n.t(this.fieldKey(unreadable));
      this.notice.set({ text: this.i18n.t('premium.badNumber', { field }), error: true });
      return;
    }
    await this.run(async () => {
      // A line taken off the draft invoice since takes its facts with it.
      const ids = new Set(input.detail.lines.map((line) => line.id));
      const lines = Object.fromEntries(
        Object.entries(input.sheet.lines).filter(([id]) => ids.has(id)),
      );
      const sheet = await this.api.send<PremiumSheet>('PUT', `/invoices/${this.id}/premium-sheet`, {
        ...input.sheet,
        lines,
      });
      this.show({ ...input, sheet });
      this.notice.set({ text: this.i18n.t('premium.saved'), error: false });
    });
  }

  protected async issue(): Promise<void> {
    const input = this.input();
    if (input === null || this.busy() || this.dirty()) return;
    await this.run(async () => {
      const statement = await this.api.send<PremiumStatement>(
        'POST',
        `/invoices/${this.id}/premium-statements`,
        {
          id: crypto.randomUUID(),
          sheetVersion: input.sheet.version,
          rulesVersion: PREMIUM_RULES_VERSION,
          content: this.content(),
        },
      );
      this.statements.update((kept) => [...kept, statement]);
      this.notice.set({ text: this.i18n.t('premium.issued'), error: false });
    });
  }

  /** Prints one document through the browser's own dialog, once the page shows it is the one. */
  protected print(which: string): void {
    this.printing.set(which);
    setTimeout(() => {
      document.body.classList.add('printing-premium');
      try {
        window.print();
      } finally {
        document.body.classList.remove('printing-premium');
      }
    });
  }

  private async run(work: () => Promise<void>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('premium-notice'));
    this.busy.set(true);
    try {
      await work();
    } catch (error: unknown) {
      const stale = error instanceof ApiError && error.reason === 'stale-version';
      if (stale) await this.load();
      this.fail(error, stale);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private show(input: PremiumInput): void {
    this.input.set(input);
    this.typed.set(this.typedOf(input.sheet.lines));
    this.dirty.set(false);
  }

  private typedOf(lines: PremiumSheet['lines']): Record<string, string> {
    return Object.fromEntries(
      Object.entries(lines).flatMap(([lineId, line]) =>
        (Object.entries(line.values) as [PremiumField, string][]).map(([field, value]) => [
          this.fieldId(lineId, field),
          shownPremiumValue(this.i18n, field, value),
        ]),
      ),
    );
  }

  /** A sheet never saved starts with what the quotation says; the office checks and saves it. */
  private startFromQuotation(): void {
    const input = this.input();
    if (input?.sheet.version !== 0) return;
    const offered = this.offered();
    if (Object.keys(offered).length === 0) return;
    this.show({ ...input, sheet: { ...input.sheet, lines: offered } });
    this.dirty.set(true);
    this.notice.set({ text: this.i18n.t('premium.takenOver'), error: false });
  }

  private async load(): Promise<void> {
    try {
      const [detail, record, overview] = await Promise.all([
        this.api.get<InvoiceDetail>(`/invoices/${this.id}`),
        this.api.get<PremiumRecord>(`/invoices/${this.id}/premium-sheet`),
        this.api.get<InvoiceOverview>('/invoices'),
      ]);
      const { sources, statements } = record;
      // The project's only site is the one the works were done on; it is saved with the sheet.
      const only = sources.sites.length === 1 ? (sources.sites[0]?.id ?? null) : null;
      const sheet =
        record.sheet.version === 0 ? { ...record.sheet, worksiteId: only } : record.sheet;
      this.statements.set(statements);
      this.show({
        detail,
        sheet,
        sources,
        settings: overview.settings,
        timeZone: this.company.timeZone(),
      });
      this.startFromQuotation();
    } catch (error: unknown) {
      this.fail(error, false);
    }
  }

  private fail(error: unknown, stale: boolean): void {
    let key: MessageKey = 'error.generic';
    if (stale) key = 'premium.stale';
    else if (error instanceof ApiError) {
      const refusal = REFUSALS.find((reason) => reason === error.reason);
      key = refusal === undefined ? error.messageKey() : `premium.refused.${refusal}`;
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}

/** Whether a line's facts already say what the quotation says. */
function holds(line: PremiumLine | undefined, quoted: PremiumLine): boolean {
  return (
    line?.kind === quoted.kind &&
    (Object.entries(quoted.values) as [PremiumField, string][]).every(
      ([field, value]) => line.values[field] === value,
    )
  );
}
