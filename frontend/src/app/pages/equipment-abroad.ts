import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Worksite } from '../api/models';
import { downloadText } from '../shared/download';
import { formatEuro } from '../shared/expense-receipts';
import {
  abroadCsv,
  closed,
  earlierValue,
  movedOn,
  nearLimit,
  nextNumber,
  partsBack,
  OTHER_EU_COUNTRIES,
  rest,
  storedParts,
  toolsAbroad,
  total,
  type AbroadLine,
  type PartBack,
  type ToolAbroad,
} from './equipment-abroad-rules';
import type { Tool } from './office-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * Own tools and machines sent to a site in another EU country (BC122, ADR 0249), for administrators:
 * the numbered list for VAT, started from the tools placed there now, closed when they are back, and
 * a file for the bookkeeper. Flie declares nothing and says nothing about goods outside the EU.
 */
@Component({
  selector: 'flie-equipment-abroad',
  imports: [RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('abroadTools.title') }}</h1>
        <p class="muted">{{ i18n.t('abroadTools.hint') }}</p>
        <p>
          <a routerLink="/tools">{{ i18n.t('tools.title') }}</a>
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
      @if (enabled()) {
        @if (abroad().length > 0) {
          <section class="card" aria-labelledby="abroad-ask">
            <h2 id="abroad-ask">{{ i18n.t('abroadTools.ask') }}</h2>
            <ul class="rows">
              @for (one of abroad(); track one.tool.id) {
                <li class="row" data-ask>
                  <div class="row-main">
                    <span class="row-title">{{ one.tool.name }}</span>
                    <span class="row-meta"
                      >{{ one.site.label }} · {{ country(one.site.country) }}</span
                    >
                    @if (!one.listed) {
                      <span class="small" data-customs>{{ i18n.t('abroadTools.customs') }}</span>
                    }
                  </div>
                  @if (one.listed) {
                    <button
                      type="button"
                      class="btn btn-primary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('abroadTools.start') + ': ' + one.tool.name"
                      (click)="start(one)"
                    >
                      {{ i18n.t('abroadTools.start') }}
                    </button>
                  }
                </li>
              }
            </ul>
          </section>
        }
        <section class="card" aria-labelledby="abroad-form">
          <h2 id="abroad-form">
            {{ i18n.t(editing() === null ? 'abroadTools.add' : 'abroadTools.changing') }}
          </h2>
          @if (earlier().length > 0) {
            <p>{{ i18n.t('abroadTools.earlier') }}</p>
            <ul class="rows">
              @for (part of earlier(); track $index) {
                <li class="row" data-earlier>
                  <span class="row-main">{{ partText(part) }}</span>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: partText(part) })"
                    (click)="dropPart(part)"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </li>
              }
            </ul>
          }
          <flie-register-form
            prefix="abroad"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>
        <section class="card" aria-labelledby="abroad-list">
          <h2 id="abroad-list">{{ i18n.t('abroadTools.list') }}</h2>
          <ul class="rows">
            @for (line of records(); track line.id) {
              <li class="row" data-line>
                <div class="row-main">
                  <span class="row-title">{{ label(line) }}</span>
                  <span class="row-meta">{{ details(line) }}</span>
                  <span class="small" data-state>{{ state(line) }}</span>
                  @if (moved(line); as day) {
                    <span class="notice small" role="note" data-moved>{{
                      i18n.t('abroadTools.moved', { day: date(day) })
                    }}</span>
                  }
                  @if (rest(line); as count) {
                    <span class="notice small" role="note" data-rest>{{
                      i18n.t('abroadTools.rest', { count })
                    }}</span>
                  }
                  @if (limit(line)) {
                    <span class="notice small" role="note" data-limit>{{
                      i18n.t('abroadTools.limit')
                    }}</span>
                  }
                </div>
                <div class="row-actions">
                  @if (!isClosed(line)) {
                    <button
                      type="button"
                      class="btn btn-primary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('abroadTools.back') + ': ' + label(line)"
                      (click)="back(line)"
                    >
                      {{ i18n.t('abroadTools.back') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: label(line) })"
                    (click)="edit(line)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: label(line) })"
                    (click)="remove(line, label(line))"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('abroadTools.none') }}</li>
            }
          </ul>
          @if (records().length > 0) {
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('abroadTools.download') }}
            </button>
          }
        </section>
        <p class="muted small">{{ i18n.t('abroadTools.law') }}</p>
      }
    </div>
  `,
})
export default class EquipmentAbroad extends RegisterPage<AbroadLine> {
  protected readonly path = '/equipment-abroad';
  private readonly tools = signal<readonly Tool[]>([]);
  private readonly sites = signal<readonly Worksite[]>([]);
  protected readonly abroad = computed(() =>
    toolsAbroad(this.tools(), this.sites(), this.records()),
  );
  /** The parts that came back before the return in the form. */
  protected readonly earlier = signal<readonly PartBack[]>([]);
  private readonly names = computed(
    () => new Intl.DisplayNames([this.i18n.locale()], { type: 'region' }),
  );
  protected readonly fields = computed((): FormField[] => [
    { name: 'number', label: 'abroadTools.number', type: 'number', min: 1, required: true },
    {
      name: 'toolId',
      label: 'abroadTools.tool',
      type: 'select',
      options: this.tools()
        .filter(({ ownership }) => ownership === 'own')
        .map(({ id, name, identifier }) => ({
          value: id,
          label: identifier === null ? name : `${name} (${identifier})`,
        })),
    },
    { name: 'name', label: 'abroadTools.name', type: 'text', max: 80, required: true },
    { name: 'identifier', label: 'abroadTools.identifier', type: 'text', max: 40 },
    {
      name: 'quantity',
      label: 'abroadTools.quantity',
      type: 'number',
      min: 1,
      max: 9999,
      required: true,
    },
    {
      name: 'valueCents',
      label: 'abroadTools.value',
      hint: 'abroadTools.valueHint',
      type: 'euro',
    },
    {
      name: 'leftOn',
      label: 'abroadTools.leftOn',
      type: 'date',
      max: this.today(),
      required: true,
    },
    {
      name: 'country',
      label: 'abroadTools.country',
      type: 'select',
      required: true,
      // Nothing chosen at first: a wrong country would stand in the list for VAT.
      options: [
        { value: '', label: this.i18n.t('office.empty') },
        ...OTHER_EU_COUNTRIES.map((code) => ({ value: code, label: this.country(code) })).sort(
          (a, b) => a.label.localeCompare(b.label),
        ),
      ],
    },
    {
      name: 'worksiteId',
      label: 'abroadTools.site',
      type: 'select',
      options: this.sites()
        .filter(({ country }) => OTHER_EU_COUNTRIES.includes(country))
        .map(({ id, label }) => ({ value: id, label })),
    },
    { name: 'recipient', label: 'abroadTools.recipient', type: 'text', max: 200, required: true },
    {
      name: 'vatNumber',
      label: 'abroadTools.vatNumber',
      hint: 'abroadTools.vatNumberHint',
      type: 'text',
      max: 20,
    },
    { name: 'document', label: 'abroadTools.document', type: 'text', max: 60 },
    { name: 'returnedOn', label: 'abroadTools.returnedOn', type: 'date', max: this.today() },
    {
      name: 'returnedQuantity',
      label: 'abroadTools.returnedQuantity',
      hint: 'abroadTools.returnedQuantityHint',
      type: 'number',
      min: 0,
      max: 9999,
    },
    {
      name: 'notReturned',
      label: 'abroadTools.notReturned',
      hint: 'abroadTools.notReturnedHint',
      type: 'text',
      max: 160,
    },
    {
      name: 'invoices',
      label: 'abroadTools.invoices',
      hint: 'abroadTools.invoicesHint',
      type: 'text',
      max: 160,
    },
  ]);

  protected override async prepare(): Promise<void> {
    const [{ records }, { worksites }] = await Promise.all([
      this.api.get<{ records: Tool[] }>('/tools'),
      this.api.get<{ worksites: Worksite[] }>('/worksites'),
    ]);
    this.tools.set(records);
    this.sites.set(worksites);
  }
  protected override async load(): Promise<void> {
    await super.load();
    // A new line starts with the next number.
    if (this.editing() === null) this.reset();
  }
  protected override reset(): void {
    super.reset();
    this.earlier.set([]);
    this.value.set({ number: nextNumber(this.records()), quantity: 1, leftOn: this.today() });
  }
  protected start({ tool, site }: ToolAbroad): void {
    this.message.set(null);
    this.editing.set(null);
    this.earlier.set([]);
    this.value.set({
      number: nextNumber(this.records()),
      toolId: tool.id,
      name: tool.name,
      identifier: tool.identifier,
      quantity: 1,
      valueCents: earlierValue(this.records(), tool.id),
      leftOn: tool.placedOn ?? this.today(),
      country: site.country,
      worksiteId: site.id,
      recipient: [this.company.name(), site.address || site.label].join(', ').slice(0, 200),
    });
    this.focusForm();
  }
  /** The form holds the last part; the ones before stand above it. */
  protected override values(line: AbroadLine): FieldValues {
    const parts = partsBack(line);
    const last = parts.at(-1);
    this.earlier.set(parts.slice(0, -1));
    return { ...super.values(line), returnedQuantity: last?.count ?? line.returnedQuantity };
  }
  protected override save(fields: FieldValues): Promise<void> {
    const earlier = this.earlier();
    if (earlier.length === 0) return super.save({ ...fields, earlierReturns: null });
    const { returnedOn, returnedQuantity, quantity } = fields;
    const count = (returnedQuantity ?? Number(quantity) - total(earlier)) as number;
    const last = typeof returnedOn === 'string' ? [{ on: returnedOn, count }] : [];
    return super.save({ ...fields, ...storedParts([...earlier, ...last]) });
  }
  protected dropPart(part: PartBack): void {
    this.earlier.update((parts) => parts.filter((one) => one !== part));
    this.focusForm();
  }
  protected partText({ on, count }: PartBack): string {
    return this.i18n.t('abroadTools.cameBack', { count, day: this.date(on) });
  }
  /** Opens the line with the rest back, on the day the tool was placed elsewhere. */
  protected back(line: AbroadLine): void {
    const parts = partsBack(line);
    const day = movedOn(line, this.tools(), this.today()) ?? this.today();
    const on = [day, ...parts.map((part) => part.on)].sort().at(-1) ?? day;
    const count = line.quantity - total(parts);
    this.edit({ ...line, ...storedParts([...parts, { on, count }]) });
  }

  protected country(code: string): string {
    return code === 'XI'
      ? this.i18n.t('abroadTools.northernIreland')
      : (this.names().of(code) ?? code);
  }
  protected isClosed(line: AbroadLine): boolean {
    return closed(line);
  }
  protected moved(line: AbroadLine): string | null {
    return movedOn(line, this.tools(), this.today());
  }
  protected readonly rest = rest;
  protected limit(line: AbroadLine): boolean {
    return nearLimit(line, this.today());
  }
  protected label(line: AbroadLine): string {
    return `${line.number}. ${line.name}`;
  }
  protected details(line: AbroadLine): string {
    return [
      [`${line.quantity} ×`, line.identifier ?? line.name].join(' '),
      `${this.country(line.country)}, ${line.recipient}`,
      line.valueCents === null
        ? this.i18n.t('abroadTools.noValue')
        : formatEuro(line.valueCents, this.i18n.locale()),
      this.i18n.t('abroadTools.left', { day: this.date(line.leftOn) }),
    ]
      .filter(Boolean)
      .join(' · ');
  }
  protected state(line: AbroadLine): string {
    const back =
      line.returnedOn === null
        ? this.i18n.t(line.notReturned === null ? 'abroadTools.stillThere' : 'abroadTools.stays')
        : partsBack(line)
            .map((part) => this.partText(part))
            .join(' · ');
    return line.notReturned === null ? back : `${back} · ${line.notReturned}`;
  }
  protected download(): void {
    downloadText('equipment-abroad.csv', 'text/csv', abroadCsv(this.records()));
  }
}
