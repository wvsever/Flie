import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SiteRegion } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import {
  COLLECTOR_ROLES,
  PROCESSINGS,
  TRANSPORT_MODES,
  WASTE_DOCUMENTS,
  WASTE_STREAMS,
  emptyFields,
  invoicesWithoutRemoval,
  knownParty,
  partyNames,
  registerCsv,
  wasteNotes,
  type RegisterField,
  type WasteInvoice,
  type WasteRemoval,
} from './waste-rules';

type DraftField = Exclude<keyof WasteRemoval, 'id' | 'hasPhoto' | 'version'>;
type Draft = Record<DraftField, string>;

interface TextField {
  readonly field: DraftField;
  readonly max: number;
}
interface ChoiceField {
  readonly field: 'transportMode' | 'processing' | 'documentKind' | 'collectorRole';
  readonly values: readonly string[];
}

interface Answer {
  readonly enabled: boolean;
  readonly removals: readonly WasteRemoval[];
  readonly invoices?: readonly WasteInvoice[];
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'waste.refused.off',
  'site-archived': 'waste.refused.archived',
  'too-many-records': 'waste.refused.tooMany',
  'not-after-today': 'waste.refused.future',
  format: 'waste.refused.code',
  range: 'waste.refused.weight',
  'stale-version': 'waste.refused.stale',
  'storage-budget': 'products.refused.budget',
  'no-photo-storage': 'waste.refused.noStorage',
  'demo-disabled': 'waste.refused.demo',
};

/**
 * What waste left a site, one line per container or van load, with its receipt (BC52, ADR 0115),
 * while the company keeps the register in Flie. The office and the site's supervisor record a
 * line and fill in the receipt when it comes; the card names what is not recorded and builds the
 * register file on the device. No official form is made or sent, and nothing is refused for a gap.
 */
@Component({
  selector: 'flie-site-waste-removals',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (answer()?.enabled) {
      <section class="card" aria-labelledby="waste-removals-heading">
        <h2 id="waste-removals-heading">{{ i18n.t('waste.title') }}</h2>
        <p class="small muted">{{ i18n.t('waste.hint') }}</p>
        @if (missing() > 0) {
          <p class="notice small" role="note">
            {{ i18n.t('waste.missingReceipts', { count: missing() }) }}
          </p>
        }
        @if (openInvoices().length > 0) {
          <p class="small">{{ i18n.t('waste.openInvoices') }}</p>
          <ul class="small">
            @for (invoice of openInvoices(); track invoice.id) {
              <li>{{ invoiceText(invoice) }}</li>
            }
          </ul>
        }
        <ul class="rows">
          @for (removal of removals(); track removal.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ name(removal) }}
                  @if (removal.documentKind === null) {
                    <span class="badge" data-status="pending">{{ i18n.t('waste.noReceipt') }}</span>
                  }
                </span>
                <span class="row-meta">{{ details(removal) }}</span>
                @if (region() === 'flanders' && empty(removal); as empty) {
                  <span class="row-meta">{{ i18n.t('waste.empty', { fields: empty }) }}</span>
                }
                @for (note of notes(removal); track note) {
                  <span class="row-meta">{{ i18n.t(note) }}</span>
                }
                @if (removal.hasPhoto) {
                  <a
                    class="small"
                    [href]="'/api/v1/waste-removals/' + removal.id + '/photo'"
                    target="_blank"
                    rel="noopener"
                    [attr.aria-label]="i18n.t('waste.photoOf', { name: name(removal) })"
                    >{{ i18n.t('waste.photo') }}</a
                  >
                }
                <label class="small">
                  {{ i18n.t(removal.hasPhoto ? 'waste.replacePhoto' : 'waste.addPhoto') }}
                  <input
                    type="file"
                    accept="image/*"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('waste.photoFor', { name: name(removal) })"
                    (change)="upload(removal, $any($event.target))"
                  />
                </label>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('waste.changeOne', { name: name(removal) })"
                  (click)="edit(removal)"
                >
                  {{ i18n.t('waste.change') }}
                </button>
                @if (canManage()) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('waste.removeOne', { name: name(removal) })"
                    (click)="remove(removal)"
                  >
                    {{ i18n.t('waste.remove') }}
                  </button>
                }
              </div>
            </li>
          } @empty {
            <li class="small muted">{{ i18n.t('waste.none') }}</li>
          }
        </ul>

        @if (siteActive() || editing() !== null) {
          <details [open]="formOpen()" (toggle)="formOpen.set($any($event.target).open)">
            <summary id="waste-form">
              {{ i18n.t(editing() === null ? 'waste.add' : 'waste.editing') }}
            </summary>
            <form class="form" (submit)="save($event)">
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="waste-removedOn">{{
                    i18n.t('waste.field.removedOn')
                  }}</label>
                  <input
                    id="waste-removedOn"
                    type="date"
                    required
                    [max]="today()"
                    [value]="draft().removedOn"
                    (input)="set('removedOn', $any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="waste-stream">{{
                    i18n.t('waste.field.stream')
                  }}</label>
                  <select id="waste-stream" (change)="set('stream', $any($event.target).value)">
                    @for (stream of streams; track stream) {
                      <option [value]="stream" [selected]="stream === draft().stream">
                        {{ i18n.t(valueKey('stream', stream)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field grow">
                  <label class="field-label" for="waste-kilograms">{{
                    i18n.t('waste.kilograms')
                  }}</label>
                  <input
                    id="waste-kilograms"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    max="1000000"
                    step="1"
                    [value]="draft().kilograms"
                    (input)="set('kilograms', $any($event.target).value)"
                  />
                </div>
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="waste-carrier">{{
                    i18n.t('waste.carrier')
                  }}</label>
                  <select id="waste-carrier" (change)="set('carrier', $any($event.target).value)">
                    @for (carrier of carriers; track carrier) {
                      <option [value]="carrier" [selected]="carrier === draft().carrier">
                        {{ i18n.t(valueKey('carrier', carrier)) }}
                      </option>
                    }
                  </select>
                </div>
                @for (choice of mainChoices; track choice.field) {
                  <div class="field grow">
                    <label class="field-label" [attr.for]="'waste-' + choice.field">{{
                      i18n.t(fieldKey(choice.field))
                    }}</label>
                    <select
                      [id]="'waste-' + choice.field"
                      (change)="set(choice.field, $any($event.target).value)"
                    >
                      <option value="" [selected]="draft()[choice.field] === ''">
                        {{ i18n.t('waste.notRecorded') }}
                      </option>
                      @for (value of choice.values; track value) {
                        <option [value]="value" [selected]="value === draft()[choice.field]">
                          {{ i18n.t(valueKey(choice.field, value)) }}
                        </option>
                      }
                    </select>
                  </div>
                }
              </div>
              @for (group of groups(); track group.key) {
                <fieldset>
                  <legend class="field-label">{{ i18n.t(group.key) }}</legend>
                  @for (field of group.fields; track field.field) {
                    <div class="field">
                      <label class="field-label" [attr.for]="'waste-' + field.field">{{
                        i18n.t(fieldKey(field.field))
                      }}</label>
                      <input
                        [id]="'waste-' + field.field"
                        [attr.maxlength]="field.max"
                        [attr.list]="listOf(field.field)"
                        [value]="draft()[field.field]"
                        (input)="set(field.field, $any($event.target).value)"
                        (change)="fill(field.field)"
                      />
                    </div>
                  }
                </fieldset>
              }
              <datalist id="waste-collectors">
                @for (party of names('collector'); track party) {
                  <option [value]="party"></option>
                }
              </datalist>
              <datalist id="waste-destinations">
                @for (party of names('destination'); track party) {
                  <option [value]="party"></option>
                }
              </datalist>
              @if (draft().carrier === 'collector') {
                <div class="field">
                  <label class="field-label" for="waste-collectorRole">{{
                    i18n.t('waste.field.collectorRole')
                  }}</label>
                  <select
                    id="waste-collectorRole"
                    (change)="set('collectorRole', $any($event.target).value)"
                  >
                    <option value="" [selected]="draft().collectorRole === ''">
                      {{ i18n.t('waste.notRecorded') }}
                    </option>
                    @for (role of roles; track role) {
                      <option [value]="role" [selected]="role === draft().collectorRole">
                        {{ i18n.t(valueKey('collectorRole', role)) }}
                      </option>
                    }
                  </select>
                </div>
              }
              @if (canManage() && (answer()?.invoices?.length ?? 0) > 0) {
                <div class="field">
                  <label class="field-label" for="waste-invoice">{{
                    i18n.t('waste.invoice')
                  }}</label>
                  <select
                    id="waste-invoice"
                    (change)="set('supplierInvoiceId', $any($event.target).value)"
                  >
                    <option value="" [selected]="draft().supplierInvoiceId === ''">
                      {{ i18n.t('common.none') }}
                    </option>
                    @for (invoice of answer()?.invoices; track invoice.id) {
                      <option
                        [value]="invoice.id"
                        [selected]="invoice.id === draft().supplierInvoiceId"
                      >
                        {{ invoiceText(invoice) }}
                      </option>
                    }
                  </select>
                </div>
              }
              <p class="small muted">{{ i18n.t('waste.noNames') }}</p>
              <div class="row-actions">
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || draft().removedOn === ''"
                >
                  {{ i18n.t(editing() === null ? 'waste.save' : 'common.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="reset()">
                    {{ i18n.t('common.cancel') }}
                  </button>
                }
              </div>
            </form>
          </details>
        }

        @if (canManage()) {
          <details (toggle)="openInvoiceForm($event)">
            <summary>{{ i18n.t('waste.invoices') }}</summary>
            <p class="small muted">{{ i18n.t('waste.invoicesHint') }}</p>
            <ul class="rows">
              @for (invoice of answer()?.invoices; track invoice.id) {
                <li class="row">
                  <span class="row-main">{{ invoiceText(invoice) }}</span>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('waste.unlinkOne', { invoice: invoiceText(invoice) })"
                    (click)="setInvoice(invoice.id, false)"
                  >
                    {{ i18n.t('waste.unlink') }}
                  </button>
                </li>
              }
            </ul>
            @if (linkable().length > 0) {
              <div class="field">
                <label class="field-label" for="waste-link">{{ i18n.t('waste.link') }}</label>
                <select id="waste-link" (change)="invoiceId.set($any($event.target).value)">
                  <option value="" [selected]="invoiceId() === ''">—</option>
                  @for (invoice of linkable(); track invoice.id) {
                    <option [value]="invoice.id" [selected]="invoice.id === invoiceId()">
                      {{ invoiceText(invoice) }}
                    </option>
                  }
                </select>
              </div>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy() || invoiceId() === ''"
                (click)="setInvoice(invoiceId(), true)"
              >
                {{ i18n.t('waste.linkButton') }}
              </button>
            }
          </details>
        }

        @if (removals().length > 0) {
          <details>
            <summary>{{ i18n.t('waste.register') }}</summary>
            <p class="small muted">{{ i18n.t('waste.registerHint') }}</p>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="waste-from">{{ i18n.t('waste.from') }}</label>
                <input
                  id="waste-from"
                  type="date"
                  [value]="from()"
                  (input)="from.set($any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="waste-to">{{ i18n.t('waste.to') }}</label>
                <input
                  id="waste-to"
                  type="date"
                  [value]="to()"
                  (input)="to.set($any($event.target).value)"
                />
              </div>
            </div>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="inPeriod().length === 0"
              (click)="download()"
            >
              {{ i18n.t('waste.download', { count: inPeriod().length }) }}
            </button>
          </details>
        }
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
      </section>
    } @else if (message(); as message) {
      <p class="notice notice-error" role="alert">{{ message.text }}</p>
    }
  `,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
      display: grid;
      gap: 0.75rem;
    }
  `,
})
export class SiteWasteRemovals {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  readonly siteLabel = input.required<string>();
  readonly region = input<SiteRegion | null>(null);
  /** Administrators also remove a line and link received invoices. */
  readonly canManage = input(false);
  readonly siteActive = input(true);
  /** Whether the company keeps the register, so the page can link to this card. */
  readonly shown = output<boolean>();

  protected readonly streams = WASTE_STREAMS;
  protected readonly carriers = ['collector', 'own'] as const;
  protected readonly roles = COLLECTOR_ROLES;
  protected readonly mainChoices: readonly ChoiceField[] = [
    { field: 'transportMode', values: TRANSPORT_MODES },
    { field: 'processing', values: PROCESSINGS },
    { field: 'documentKind', values: WASTE_DOCUMENTS },
  ];
  protected readonly answer = signal<Answer | null>(null);
  protected readonly removals = computed(() => this.answer()?.removals ?? []);
  protected readonly missing = computed(
    () => this.removals().filter((removal) => removal.documentKind === null).length,
  );
  protected readonly openInvoices = computed(() =>
    invoicesWithoutRemoval(this.answer()?.invoices ?? [], this.removals()),
  );
  private readonly received = signal<readonly WasteInvoice[]>([]);
  protected readonly linkable = computed(() => {
    const linked = new Set(this.answer()?.invoices?.map(({ id }) => id));
    return this.received().filter((invoice) => !linked.has(invoice.id));
  });
  protected readonly invoiceId = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly editing = signal<WasteRemoval | null>(null);
  protected readonly formOpen = signal(false);
  protected readonly draft = signal<Draft>(this.blank());
  protected readonly from = signal(`${localToday(this.company.timeZone()).slice(0, 4)}-01-01`);
  protected readonly to = signal(localToday(this.company.timeZone()));
  protected readonly inPeriod = computed(() =>
    this.removals().filter(
      (removal) =>
        (this.from() === '' || removal.removedOn >= this.from()) &&
        (this.to() === '' || removal.removedOn <= this.to()),
    ),
  );
  protected readonly groups = computed((): { key: MessageKey; fields: readonly TextField[] }[] => [
    {
      key: 'waste.group.what',
      fields: [
        { field: 'description', max: 120 },
        { field: 'wasteCode', max: 9 },
      ],
    },
    ...(this.draft().carrier === 'collector'
      ? [
          {
            key: 'waste.group.collector' as const,
            fields: [
              { field: 'collectorName', max: 80 },
              { field: 'collectorAddress', max: 160 },
              { field: 'collectorNumber', max: 20 },
            ] as const,
          },
        ]
      : []),
    {
      key: 'waste.group.destination',
      fields: [
        { field: 'destinationName', max: 80 },
        { field: 'destinationAddress', max: 160 },
        { field: 'destinationNumber', max: 20 },
      ],
    },
    {
      key: 'waste.group.paper',
      fields: [
        { field: 'documentNumber', max: 60 },
        { field: 'paperPlace', max: 60 },
      ],
    },
  ]);
  /** Kept until the line is saved or edited, so sending the same line again adds it once. */
  private sendId: string = crypto.randomUUID();

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
  }

  private blank(): Draft {
    return {
      removedOn: localToday(this.company.timeZone()),
      stream: 'rubble',
      description: '',
      wasteCode: '',
      kilograms: '',
      carrier: 'collector',
      transportMode: '',
      collectorRole: '',
      collectorName: '',
      collectorAddress: '',
      collectorNumber: '',
      destinationName: '',
      destinationAddress: '',
      destinationNumber: '',
      processing: '',
      documentKind: '',
      documentNumber: '',
      paperPlace: '',
      supplierInvoiceId: '',
    };
  }

  protected set(field: DraftField, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  /** A name used before brings its address and number, where those are still empty. */
  protected fill(field: DraftField): void {
    if (field !== 'collectorName' && field !== 'destinationName') return;
    const party = field === 'collectorName' ? 'collector' : 'destination';
    const known = knownParty(this.removals(), party, this.draft()[field]);
    if (known === undefined) return;
    this.draft.update((draft) => {
      const next = { ...draft };
      for (const detail of [
        `${party}Address`,
        `${party}Number`,
        ...(party === 'collector' ? (['collectorRole'] as const) : []),
      ] as const)
        if (next[detail] === '') next[detail] = known[detail] ?? '';
      return next;
    });
  }

  protected listOf(field: DraftField): string | null {
    if (field === 'collectorName') return 'waste-collectors';
    return field === 'destinationName' ? 'waste-destinations' : null;
  }

  protected names(party: 'collector' | 'destination'): string[] {
    return partyNames(this.removals(), party);
  }

  protected fieldKey(field: DraftField): MessageKey {
    return `waste.field.${field}` as MessageKey;
  }

  protected valueKey(field: DraftField, value: string): MessageKey {
    return `waste.${field}.${value}` as MessageKey;
  }

  protected name(removal: WasteRemoval): string {
    return this.i18n.t('waste.name', {
      stream: this.i18n.t(this.valueKey('stream', removal.stream)),
      date: this.i18n.formatLocalDate(removal.removedOn),
    });
  }

  protected details(removal: WasteRemoval): string {
    return [
      removal.kilograms === null
        ? null
        : `${new Intl.NumberFormat(this.i18n.locale()).format(removal.kilograms)} kg`,
      removal.description,
      removal.carrier === 'own' ? this.i18n.t('waste.carrier.own') : removal.collectorName,
      removal.destinationName,
      removal.documentKind === null ? null : this.documentText(removal),
      removal.paperPlace === null
        ? null
        : this.i18n.t('waste.keptAt', { place: removal.paperPlace }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  private documentText(removal: WasteRemoval): string {
    if (removal.documentKind === null) return this.i18n.t('waste.notRecorded');
    const kind = this.i18n.t(this.valueKey('documentKind', removal.documentKind));
    return removal.documentNumber === null ? kind : `${kind} ${removal.documentNumber}`;
  }

  /** The empty columns of the Flemish register, in one sentence part; '' when none is. */
  protected empty(removal: WasteRemoval): string {
    const fields = emptyFields(removal);
    return new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      fields.map((field) => this.i18n.t(`waste.column.${field}`)),
    );
  }

  protected notes(removal: WasteRemoval): MessageKey[] {
    return wasteNotes(removal, this.region())
      .filter((note) => note !== 'no-receipt')
      .map((note) => `waste.note.${note}` as MessageKey);
  }

  protected invoiceText(invoice: WasteInvoice): string {
    return `${invoice.supplierName} ${invoice.number} · ${this.i18n.formatLocalDate(invoice.issuedOn)}`;
  }

  protected edit(removal: WasteRemoval): void {
    this.editing.set(removal);
    const draft = this.blank();
    for (const field of Object.keys(draft) as DraftField[])
      draft[field] = String(removal[field] ?? '');
    this.draft.set(draft);
    this.formOpen.set(true);
    document.getElementById('waste-form')?.focus();
  }

  protected reset(): void {
    this.sendId = crypto.randomUUID();
    this.editing.set(null);
    this.draft.set(this.blank());
    this.formOpen.set(false);
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const fields = Object.fromEntries(
      Object.entries(draft).map(([field, value]) => [
        field,
        value.trim() === '' ? null : field === 'kilograms' ? Number(value) : value.trim(),
      ]),
    );
    if (fields['documentKind'] === null && fields['documentNumber'] !== null) {
      this.message.set({ text: this.i18n.t('waste.refused.document'), error: true });
      return;
    }
    const editing = this.editing();
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', `/worksites/${this.siteId()}/waste-removals`, {
          id: this.sendId,
          ...fields,
        });
      else
        await this.api.send('PUT', `/waste-removals/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.reset();
      return 'waste.saved';
    });
  }

  protected async upload(removal: WasteRemoval, input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    await this.run(async () => {
      let image: Blob;
      try {
        image = await resizeForUpload(file);
      } catch {
        throw new ApiError(422, 'type', 'image');
      }
      await this.api.send('PUT', `/waste-removals/${removal.id}/photo`, image);
      return 'waste.photoSaved';
    });
  }

  protected async remove(removal: WasteRemoval): Promise<void> {
    if (!window.confirm(this.i18n.t('waste.confirmRemove', { name: this.name(removal) }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/waste-removals/${removal.id}`);
      if (this.editing()?.id === removal.id) this.reset();
      return 'waste.removed';
    });
  }

  protected openInvoiceForm(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.received().length > 0) return;
    void this.run(async () => {
      this.received.set(
        (await this.api.get<{ invoices: WasteInvoice[] }>('/supplier-invoices')).invoices,
      );
      return null;
    });
  }

  protected async setInvoice(id: string, linked: boolean): Promise<void> {
    await this.run(async () => {
      await this.api.send(
        linked ? 'PUT' : 'DELETE',
        `/worksites/${this.siteId()}/waste-invoices/${id}`,
      );
      this.invoiceId.set('');
      return linked ? 'waste.linked' : 'waste.unlinked';
    });
  }

  /** Builds the register on the device and hands it to the browser as a download. */
  protected download(): void {
    const csv = registerCsv(this.inPeriod(), this.siteLabel(), {
      column: (field) => this.i18n.t(`waste.column.${field}`),
      value: (field, value) => this.registerValue(field, value),
      document: (removal) => this.documentText(removal),
      notRecorded: this.i18n.t('waste.notRecorded'),
      own: this.i18n.t('waste.carrier.own'),
    });
    // The mark lets a spreadsheet read the accents.
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-waste-${this.from()}-${this.to()}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
  }

  private registerValue(field: RegisterField, value: string): string {
    return ['stream', 'transportMode', 'processing', 'collectorRole'].includes(field)
      ? this.i18n.t(this.valueKey(field, value))
      : value;
  }

  private async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      if (done !== null) this.message.set({ text: this.i18n.t(done), error: false });
      await this.load(this.siteId());
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private async load(siteId: string): Promise<void> {
    try {
      const answer = await this.api.get<Answer>(`/worksites/${siteId}/waste-removals`);
      if (siteId !== this.siteId()) return;
      this.answer.set(answer);
      this.shown.emit(answer.enabled);
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (error instanceof ApiError && (error.status === 403 || error.status === 404)) return;
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    const refusal =
      error instanceof ApiError
        ? error.field === 'image'
          ? 'waste.refused.photo'
          : REFUSALS[error.reason ?? '']
        : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
