import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import { ListSearch } from '../shared/list-search';
import { InvoicePrefills } from '../shared/payment-prefill';
import { amountText, parseAmountCents } from '../shared/quotations';
import { matchesSearch } from '../shared/site-search';
import { formatCompanyNumber } from './chain';
import { BankruptcyWarning } from './bankruptcy-warning';
import { ClaimWarning } from './claim-warning';
import { EInvoiceInbox, type OpenedDocument } from './e-invoice-inbox';
import { isDay } from './payment-advice-rules';
import { RecordFileList, type RecordFile, type SupplierInvoiceFiles } from './record-files';
import {
  INVOICE_FILE_MAX_BYTES,
  readInvoiceFile,
  type FileProblem,
  type MissingParticular,
  type SupplierInvoiceFile,
} from './supplier-invoice-file';
import { readCompanyNumber, type WithholdingListing } from './withholding-check-rules';
import { payNowCents, type ToPay } from './supplier-to-pay-rules';

interface SupplierInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly companyNumber: string;
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: string;
  readonly dueOn: string | null;
  readonly netCents: number;
  readonly vatCents: number;
  readonly projectId: string | null;
}

interface SupplierInvoiceListing {
  readonly invoices: readonly SupplierInvoice[];
  readonly truncated: boolean;
  readonly years: number;
  /** The Peppol provider whose inbox can be read, or null. */
  readonly provider: string | null;
  readonly providerLabel?: string | null;
  readonly providerTest?: boolean;
}

/**
 * Invoices received from suppliers (BC38, ADR 0080; administrators). The office opens the
 * structured invoice file it received, or types the facts; the file is read here and never sent.
 * Flie shows what the file leaves out as advice, records a document once, and stays without a
 * project until a person links one. The invoice itself can be added to it as a PDF or scan. From there Before a payment starts with its amounts. Flie
 * approves, books and pays nothing, and is not the company's archive.
 */
@Component({
  selector: 'flie-supplier-invoices',
  imports: [BankruptcyWarning, ClaimWarning, EInvoiceInbox, ListSearch, RecordFileList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('supplierInvoices.title') }}</h1>
        <p class="muted">{{ i18n.t('supplierInvoices.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices/to-pay">{{
            i18n.t('toPay.title')
          }}</a>
          ·
          <a routerLink="/withholding-checks/supplier-invoices/answers">{{
            i18n.t('contest.listTitle')
          }}</a>
        </p>
      </header>
      <p class="notice" role="note">{{ i18n.t('supplierInvoices.never') }}</p>
      @if (message(); as message) {
        <p
          id="supplier-invoices-message"
          tabindex="-1"
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }

      @if (listing()?.provider; as provider) {
        <flie-e-invoice-inbox
          [provider]="provider"
          [label]="listing()?.providerLabel ?? provider"
          [test]="listing()?.providerTest === true"
          [changed]="changes()"
          (opened)="receive($event)"
        />
      }

      <form
        class="card form"
        aria-labelledby="supplier-invoice-heading"
        (submit)="$event.preventDefault(); save()"
      >
        <h2 id="supplier-invoice-heading">{{ i18n.t('supplierInvoices.addTitle') }}</h2>
        <div class="field">
          <label class="field-label" for="supplier-invoice-file">{{
            i18n.t('supplierInvoices.file')
          }}</label>
          <input
            id="supplier-invoice-file"
            type="file"
            accept=".xml,application/xml,text/xml"
            aria-describedby="supplier-invoice-file-hint"
            (change)="open($any($event.target))"
          />
          <span id="supplier-invoice-file-hint" class="muted small">{{
            i18n.t('supplierInvoices.fileHint')
          }}</span>
        </div>
        <div aria-live="polite">
          @if (file(); as file) {
            <p class="small" data-addressed>
              {{
                i18n.t('supplierInvoices.addressedTo', {
                  name: file.customerName || '–',
                  number: file.customerNumber || '–',
                })
              }}
            </p>
            @if (file.missing.length > 0) {
              <p class="small notice" data-missing>
                {{ i18n.t('supplierInvoices.missing', { list: missingText(file.missing) }) }}
              </p>
            }
            @if (file.totalsDiffer) {
              <p class="small notice" data-totals>{{ i18n.t('supplierInvoices.totalsDiffer') }}</p>
            }
            @if (file.payableCents !== null) {
              <p class="small notice" data-payable>
                {{ i18n.t('supplierInvoices.payable', { amount: euro(file.payableCents) }) }}
              </p>
            }
          }
        </div>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="supplier-invoice-kind">{{
              i18n.t('supplierInvoices.kind')
            }}</label>
            <select id="supplier-invoice-kind" (change)="kind.set($any($event.target).value)">
              <option value="invoice" [selected]="kind() === 'invoice'">
                {{ i18n.t('supplierInvoices.kind.invoice') }}
              </option>
              <option value="credit-note" [selected]="kind() === 'credit-note'">
                {{ i18n.t('supplierInvoices.kind.credit-note') }}
              </option>
            </select>
          </div>
          @for (field of partyFields; track field.id) {
            <div class="field grow">
              <label class="field-label" [for]="'supplier-invoice-' + field.id">{{
                i18n.t(field.label)
              }}</label>
              <input
                [id]="'supplier-invoice-' + field.id"
                autocomplete="off"
                required
                [attr.maxlength]="field.max"
                [value]="texts()[field.id]"
                (input)="setText(field.id, $any($event.target).value)"
              />
            </div>
          }
        </div>
        <div class="form-row">
          @for (field of dayFields; track field.id) {
            <div class="field grow">
              <label class="field-label" [for]="'supplier-invoice-' + field.id">{{
                i18n.t(field.label)
              }}</label>
              <input
                [id]="'supplier-invoice-' + field.id"
                type="date"
                [required]="field.id === 'issuedOn'"
                [value]="texts()[field.id]"
                (input)="setText(field.id, $any($event.target).value)"
              />
            </div>
          }
          @for (field of amountFields; track field.id) {
            <div class="field grow">
              <label class="field-label" [for]="'supplier-invoice-' + field.id">{{
                i18n.t(field.label)
              }}</label>
              <input
                [id]="'supplier-invoice-' + field.id"
                inputmode="decimal"
                autocomplete="off"
                required
                [value]="texts()[field.id]"
                (input)="setText(field.id, $any($event.target).value)"
              />
            </div>
          }
        </div>
        <div class="field">
          <label class="field-label" for="supplier-invoice-project">{{
            i18n.t('supplierInvoices.project')
          }}</label>
          <select id="supplier-invoice-project" (change)="projectId.set($any($event.target).value)">
            <option value="" [selected]="projectId() === ''">
              {{ i18n.t('supplierInvoices.noProject') }}
            </option>
            @for (project of activeProjects(); track project.id) {
              <option [value]="project.id" [selected]="project.id === projectId()">
                {{ project.label }}
              </option>
            }
          </select>
        </div>
        <flie-bankruptcy-warning
          side="pay"
          [companyNumber]="typedNumber()"
          [name]="typedNumber() === null ? '' : texts().supplierName"
        />
        <flie-claim-warning [companyNumber]="typedNumber()" />
        <div class="row-actions">
          <button type="submit" class="btn btn-primary" [disabled]="busy() || body() === null">
            {{ i18n.t('supplierInvoices.save') }}
          </button>
        </div>
      </form>

      @if (listing(); as listing) {
        <section class="card" aria-labelledby="supplier-invoices-heading">
          <h2 id="supplier-invoices-heading">{{ i18n.t('supplierInvoices.listTitle') }}</h2>
          @if (listing.truncated) {
            <p class="notice" role="note">{{ i18n.t('supplierInvoices.truncated') }}</p>
          }
          @if (listing.invoices.length > 0 && files()?.ready === false) {
            <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
          }
          <flie-list-search
            fieldId="supplier-invoices-search"
            [hint]="i18n.t('supplierInvoices.searchHint')"
            [shown]="shown().length"
            [total]="listing.invoices.length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          <ul class="rows">
            @for (invoice of shown(); track invoice.id) {
              <li class="row" [attr.data-invoice]="invoice.number">
                <div class="row-main">
                  <span class="row-title"
                    >{{ invoice.supplierName }} · {{ i18n.t(kindKey(invoice.kind)) }}
                    {{ invoice.number }}</span
                  >
                  <span class="row-meta">
                    {{ i18n.formatLocalDate(invoice.issuedOn) }}
                    @if (invoice.dueOn; as due) {
                      · {{ i18n.t('supplierInvoices.due', { day: i18n.formatLocalDate(due) }) }}
                    }
                    ·
                    {{
                      i18n.t('supplierInvoices.amounts', {
                        net: euro(invoice.netCents),
                        vat: euro(invoice.vatCents),
                      })
                    }}
                    ·
                    {{
                      i18n.t('supplierInvoices.keptUntil', {
                        year: keptUntil(invoice.issuedOn, listing.years),
                      })
                    }}
                  </span>
                  <label class="small">
                    {{ i18n.t('supplierInvoices.project') }}
                    <select
                      [attr.aria-label]="
                        i18n.t('supplierInvoices.projectOf', { number: invoice.number })
                      "
                      [disabled]="busy()"
                      (change)="link(invoice, $any($event.target).value)"
                    >
                      <option value="" [selected]="invoice.projectId === null">
                        {{ i18n.t('supplierInvoices.noProject') }}
                      </option>
                      @for (project of projectsFor(invoice); track project.id) {
                        <option [value]="project.id" [selected]="project.id === invoice.projectId">
                          {{ project.label }}
                        </option>
                      }
                    </select>
                  </label>
                  @if (!known().has(invoice.companyNumber)) {
                    <span class="small">
                      {{ i18n.t('supplierInvoices.notKnown') }}
                      <a
                        routerLink="/withholding-checks"
                        [queryParams]="{
                          number: formatNumber(invoice.companyNumber),
                          name: invoice.supplierName,
                        }"
                        >{{ i18n.t('paymentAdvice.record', { name: invoice.supplierName }) }}</a
                      >
                    </span>
                  }
                  @if (files(); as stored) {
                    <flie-record-files
                      base="/supplier-invoices"
                      [record]="invoice.id"
                      [name]="invoice.supplierName + ' ' + invoice.number"
                      add="supplierInvoices.addFile"
                      [files]="filesOf(invoice, stored)"
                      [ready]="stored.ready"
                      (changed)="loadFiles()"
                    />
                  }
                </div>
                <div class="row-actions">
                  <a
                    class="btn btn-secondary"
                    [routerLink]="['/withholding-checks/supplier-invoices', invoice.id, 'order']"
                    [attr.aria-label]="i18n.t('invoiceOrder.openNamed', { number: invoice.number })"
                    >{{ i18n.t('invoiceOrder.open') }}</a
                  >
                  @if (invoice.kind === 'invoice') {
                    <a
                      class="btn btn-secondary"
                      [routerLink]="[
                        '/withholding-checks/supplier-invoices',
                        invoice.id,
                        'contest',
                      ]"
                      [attr.aria-label]="i18n.t('contest.startNamed', { number: invoice.number })"
                      >{{ i18n.t('contest.start') }}</a
                    >
                  }
                  @if (known().has(invoice.companyNumber)) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="
                        i18n.t('supplierInvoices.payNamed', { number: invoice.number })
                      "
                      (click)="pay(invoice)"
                    >
                      {{ i18n.t('supplierInvoices.pay') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('supplierInvoices.removeNamed', { number: invoice.number })
                    "
                    (click)="remove(invoice)"
                  >
                    {{ i18n.t('supplierInvoices.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              @if (listing.invoices.length === 0) {
                <li class="muted">{{ i18n.t('supplierInvoices.none') }}</li>
              }
            }
          </ul>
        </section>
      }
      <p class="small">
        <a routerLink="/withholding-checks">{{ i18n.t('paymentAdvice.back') }}</a>
      </p>
    </div>
  `,
})
export class SupplierInvoicesPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly prefills = inject(InvoicePrefills);

  protected readonly partyFields = [
    { id: 'supplierName', label: 'supplierInvoices.supplier', max: 160 },
    { id: 'companyNumber', label: 'supplierInvoices.companyNumber', max: 20 },
    { id: 'number', label: 'supplierInvoices.number', max: 60 },
  ] as const;
  protected readonly dayFields = [
    { id: 'issuedOn', label: 'supplierInvoices.issuedOn' },
    { id: 'dueOn', label: 'supplierInvoices.dueOn' },
  ] as const;
  protected readonly amountFields = [
    { id: 'net', label: 'supplierInvoices.net' },
    { id: 'vat', label: 'supplierInvoices.vat' },
  ] as const;

  protected readonly listing = signal<SupplierInvoiceListing | null>(null);
  /** The invoices themselves, added as files; null until they are read. */
  protected readonly files = signal<SupplierInvoiceFiles | null>(null);
  private readonly counterparties = signal<WithholdingListing | null>(null);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly file = signal<SupplierInvoiceFile | null>(null);
  protected readonly kind = signal<SupplierInvoice['kind']>('invoice');
  protected readonly texts = signal(NO_TEXTS);
  protected readonly projectId = signal('');
  /** Counts what was recorded or removed, for the provider's list. */
  protected readonly changes = signal(0);
  /** The provider's reference of the document in the form, when it came from there (ADR 0185). */
  private receivedReference: string | null = null;
  /** The id of the unsaved document, kept while a request may have arrived. */
  private pendingId: string | null = null;

  protected readonly activeProjects = computed(() =>
    (this.counterparties()?.projects ?? []).filter((project) => project.active),
  );
  /** The companies Before a payment can be opened for: in a chain, or checked before. */
  protected readonly known = computed(() => {
    const listing = this.counterparties();
    return new Set(
      [...(listing?.counterparties ?? []), ...(listing?.checks ?? [])].map(
        (company) => company.companyNumber,
      ),
    );
  });

  protected readonly query = signal('');
  protected readonly shown = computed(() => {
    const labels = new Map(
      (this.counterparties()?.projects ?? []).map((project) => [project.id, project.label]),
    );
    return (this.listing()?.invoices ?? []).filter((invoice) => {
      const amounts = [invoice.netCents, invoice.netCents + invoice.vatCents];
      return matchesSearch(this.query(), [
        invoice.supplierName,
        this.i18n.t(this.kindKey(invoice.kind)),
        invoice.number,
        invoice.companyNumber,
        formatCompanyNumber(invoice.companyNumber),
        invoice.projectId === null
          ? this.i18n.t('supplierInvoices.noProject')
          : labels.get(invoice.projectId),
        ...amounts.map(amountText),
        ...amounts.map((cents) => this.euro(cents)),
      ]);
    });
  });

  protected readonly typedNumber = computed(() => readCompanyNumber(this.texts().companyNumber));

  /** The facts as they would be sent, or null while one is missing or can't be read. */
  protected readonly body = computed(() => {
    const texts = this.texts();
    const companyNumber = readCompanyNumber(texts.companyNumber);
    const netCents = parseAmountCents(texts.net);
    const vatCents = parseAmountCents(texts.vat);
    if (
      companyNumber === null ||
      netCents === null ||
      vatCents === null ||
      texts.supplierName.trim() === '' ||
      texts.number.trim() === '' ||
      !isDay(texts.issuedOn) ||
      (texts.dueOn !== '' && !isDay(texts.dueOn))
    )
      return null;
    return {
      kind: this.kind(),
      companyNumber,
      supplierName: texts.supplierName.trim(),
      number: texts.number.trim(),
      issuedOn: texts.issuedOn,
      dueOn: texts.dueOn === '' ? null : texts.dueOn,
      netCents,
      vatCents,
      projectId: this.projectId() === '' ? null : this.projectId(),
    };
  });

  ngOnInit(): void {
    void this.load();
    void this.loadFiles();
  }

  protected setText(field: keyof typeof NO_TEXTS, value: string): void {
    this.texts.update((texts) => ({ ...texts, [field]: value }));
    this.pendingId = null;
  }

  /** Reads the chosen file into the form; nothing leaves the device until the office saves. */
  protected async open(input: HTMLInputElement): Promise<void> {
    const chosen = input.files?.[0];
    if (chosen === undefined) return;
    this.message.set(null);
    this.file.set(null);
    const read =
      chosen.size > INVOICE_FILE_MAX_BYTES
        ? { problem: 'too-large' as const }
        : readInvoiceFile(await chosen.text());
    // The same file can be chosen again after a correction.
    input.value = '';
    this.fill(read, null);
  }

  /** Reads a document of the provider's inbox into the form, as if it were opened as a file. */
  protected receive(document: OpenedDocument): void {
    this.message.set(null);
    this.file.set(null);
    this.fill(readInvoiceFile(document.xml), document.reference);
    window.document.getElementById('supplier-invoice-kind')?.focus();
  }

  private fill(read: ReturnType<typeof readInvoiceFile>, reference: string | null): void {
    if ('problem' in read) {
      this.message.set({ text: this.i18n.t(problemKey(read.problem)), error: true });
      return;
    }
    const { file } = read;
    this.pendingId = null;
    this.receivedReference = reference;
    this.file.set(file);
    this.kind.set(file.kind);
    this.projectId.set('');
    this.texts.set({
      supplierName: file.supplierName.slice(0, 160),
      companyNumber: file.companyNumber === null ? '' : formatCompanyNumber(file.companyNumber),
      number: file.number,
      issuedOn: file.issuedOn,
      dueOn: file.dueOn,
      net: file.netCents === null ? '' : amountText(file.netCents),
      vat: file.vatCents === null ? '' : amountText(file.vatCents),
    });
  }

  protected async save(): Promise<void> {
    const body = this.body();
    if (body === null || this.busy()) return;
    this.pendingId ??= crypto.randomUUID();
    const id = this.pendingId;
    await this.run(async () => {
      await this.api.send('POST', '/supplier-invoices', {
        id,
        ...body,
        ...(this.receivedReference === null ? {} : { receivedReference: this.receivedReference }),
      });
      this.pendingId = null;
      this.receivedReference = null;
      this.changes.update((count) => count + 1);
      this.file.set(null);
      this.kind.set('invoice');
      this.texts.set(NO_TEXTS);
      this.projectId.set('');
      // What was just saved must be in sight.
      this.query.set('');
      return this.i18n.t('supplierInvoices.saved', { number: body.number });
    });
  }

  protected async link(invoice: SupplierInvoice, projectId: string): Promise<void> {
    await this.run(async () => {
      await this.api.send('PUT', `/supplier-invoices/${invoice.id}/project`, {
        projectId: projectId === '' ? null : projectId,
      });
      return this.i18n.t('supplierInvoices.linked', { number: invoice.number });
    });
  }

  protected async remove(invoice: SupplierInvoice): Promise<void> {
    if (!window.confirm(this.i18n.t('supplierInvoices.confirm', { number: invoice.number })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/supplier-invoices/${invoice.id}`);
      this.changes.update((count) => count + 1);
      return this.i18n.t('supplierInvoices.removed', { number: invoice.number });
    });
  }

  /** Opens Before a payment with this document's amounts, for its company. */
  protected async pay(invoice: SupplierInvoice): Promise<void> {
    this.prefills.put(
      invoice.kind === 'invoice'
        ? { ...invoice, payCents: await this.stillToPay(invoice) }
        : invoice,
    );
    void this.router.navigate(['/withholding-checks/before-payment'], {
      queryParams: { number: invoice.companyNumber },
    });
  }

  /** What is left of it to pay now; null when that cannot be read, which stops nothing. */
  private async stillToPay({ id }: SupplierInvoice): Promise<number | null> {
    try {
      const { documents } = await this.api.get<ToPay>('/supplier-invoices-to-pay');
      const listed = documents.find((document) => document.id === id);
      return listed === undefined ? null : payNowCents(listed);
    } catch {
      return null;
    }
  }

  protected keptUntil(issuedOn: string, years: number): number {
    return Number(issuedOn.slice(0, 4)) + years;
  }

  /** The active projects, and the one it is linked to when that is archived. */
  protected projectsFor(invoice: SupplierInvoice): WithholdingListing['projects'] {
    return (this.counterparties()?.projects ?? []).filter(
      (project) => project.active || project.id === invoice.projectId,
    );
  }

  protected kindKey(kind: SupplierInvoice['kind']): MessageKey {
    return `supplierInvoices.kind.${kind}`;
  }

  protected missingText(missing: readonly MissingParticular[]): string {
    return missing.map((what) => this.i18n.t(`supplierInvoices.missing.${what}`)).join(', ');
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected formatNumber(companyNumber: string): string {
    return formatCompanyNumber(companyNumber);
  }

  protected filesOf(invoice: SupplierInvoice, stored: SupplierInvoiceFiles): readonly RecordFile[] {
    return stored.files.filter((file) => file.invoiceId === invoice.id);
  }

  /** The list stays usable when the files cannot be read. */
  protected async loadFiles(): Promise<void> {
    try {
      this.files.set(await this.api.get<SupplierInvoiceFiles>('/supplier-invoice-files'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async load(): Promise<void> {
    try {
      const [listing, counterparties] = await Promise.all([
        this.api.get<SupplierInvoiceListing>('/supplier-invoices'),
        this.api.get<WithholdingListing>('/withholding-checks'),
      ]);
      this.listing.set(listing);
      this.counterparties.set(counterparties);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('supplier-invoices-message'));
    this.busy.set(true);
    try {
      this.message.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError)
      key =
        error.reason === 'already-recorded'
          ? 'supplierInvoices.alreadyRecorded'
          : error.messageKey();
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}

const NO_TEXTS = {
  supplierName: '',
  companyNumber: '',
  number: '',
  issuedOn: '',
  dueOn: '',
  net: '',
  vat: '',
};

const problemKey = (problem: FileProblem): MessageKey => `supplierInvoices.problem.${problem}`;
