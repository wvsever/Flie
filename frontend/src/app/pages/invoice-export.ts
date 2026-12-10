import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Api, ApiError, PERSONA_VERSION_HEADER } from '../api/api';
import type { InvoiceFile, InvoicePage } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { checkInvoice, invoicesCsv, type CheckedInvoice } from '../shared/invoice-export';
import { localToday } from '../shared/today';
import { zipBlob, type ZipEntry } from '../shared/zip';
import type { CompanyChoices } from './company-choices';

/** The most file bytes one export holds in this device's memory; a longer period is split. */
export const EXPORT_MAX_BYTES = 500_000_000;
/** Files fetched at the same time: enough to keep a connection busy, few enough to stay polite. */
const PARALLEL_FETCHES = 4;

interface Outcome {
  readonly name: string;
  readonly count: number;
  readonly files: number;
  readonly problems: readonly CheckedInvoice[];
  /** Every invoice in the export, by day and id, as the index lists them. */
  readonly invoices: readonly InvoiceFile[];
}

/**
 * Invoices for a period (ADR 0045 amendment), for an inspector's request (VAT Code art. 60 § 2:
 * "on every request and without undue delay"). Administrators only. The server lists the approved
 * receipts paid in the period with the SHA-256 recorded when each file was sent; this page fetches
 * every file, checks it against that hash and builds the zip on the device: the files exactly as
 * stored, and index.csv. A file that does not match, or is missing, is named in the index and on
 * screen; nothing is left out. It works whether or not Flie is the company's invoice archive.
 */
@Component({
  selector: 'flie-invoice-export',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .problems {
      padding-inline-start: 1.25rem;
    }
    .table-scroll {
      overflow-x: auto;
    }
    table {
      border-collapse: collapse;
      width: 100%;
    }
    th,
    td {
      text-align: start;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--border, #d0d5dd);
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('invoiceExport.title') }}</h1>
        <p class="muted">{{ i18n.t('invoiceExport.intro') }}</p>
        <p>
          <a routerLink="/settings/choices">{{ i18n.t('invoiceExport.back') }}</a>
        </p>
      </header>

      <section class="card" aria-labelledby="invoice-export-archive">
        <h2 id="invoice-export-archive">{{ i18n.t('invoiceExport.archiveTitle') }}</h2>
        @if (archive(); as archive) {
          <p data-archive>
            {{ i18n.t(archive === 'on' ? 'invoiceExport.archiveOn' : 'invoiceExport.archiveOff') }}
          </p>
        }
        <p class="muted small">{{ i18n.t('invoiceExport.archiveNote') }}</p>
      </section>

      <section class="card" aria-labelledby="invoice-export-period">
        <h2 id="invoice-export-period">{{ i18n.t('invoiceExport.periodTitle') }}</h2>
        <form class="form" (submit)="build($event)">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="invoice-from">{{
                i18n.t('invoiceExport.from')
              }}</label>
              <input
                id="invoice-from"
                type="date"
                required
                [value]="from()"
                (input)="from.set(value($event))"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="invoice-to">{{ i18n.t('invoiceExport.to') }}</label>
              <input
                id="invoice-to"
                type="date"
                required
                [min]="from()"
                [value]="to()"
                (input)="to.set(value($event))"
              />
            </div>
          </div>
          <p class="muted small">{{ i18n.t('invoiceExport.periodHint') }}</p>
          <div class="row-actions">
            <button id="invoice-export" type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('invoiceExport.build') }}
            </button>
          </div>
        </form>
        <p role="status" aria-live="polite" class="small">
          @if (progress(); as progress) {
            {{ i18n.t('invoiceExport.working', progress) }}
          }
        </p>
        @if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
        @if (outcome(); as outcome) {
          <p class="notice" data-outcome>
            {{
              i18n.t('invoiceExport.done', {
                name: outcome.name,
                count: outcome.count,
                files: outcome.files,
              })
            }}
          </p>
          @if (outcome.problems.length === 0) {
            <p data-all-match>{{ i18n.t('invoiceExport.allMatch') }}</p>
          } @else {
            <div class="notice notice-error" role="alert" data-problems>
              <p>
                <strong>{{
                  i18n.t('invoiceExport.problemsTitle', { count: outcome.problems.length })
                }}</strong>
              </p>
              <p>{{ i18n.t('invoiceExport.problemsIntro') }}</p>
              <ul class="problems">
                @for (item of outcome.problems; track item.invoice.id) {
                  <li>
                    {{ i18n.formatLocalDate(item.invoice.spentOn) }} ·
                    {{ item.invoice.submitterName }} · {{ euro(item.invoice.amountCents) }} ·
                    @if (item.invoice.supplierName) {
                      {{ item.invoice.supplierName }} ·
                    }
                    @if (item.invoice.invoiceNumber) {
                      {{ item.invoice.invoiceNumber }} ·
                    }
                    {{ i18n.t(problemKey(item)) }}
                    <span class="muted small">({{ item.invoice.id }})</span>
                  </li>
                }
              </ul>
            </div>
          }
          <!-- A wide table scrolls inside its box, never the page; keyboard users can scroll it too. -->
          <div
            class="table-scroll"
            tabindex="0"
            role="region"
            [attr.aria-label]="i18n.t('invoiceExport.listTitle')"
          >
            <table data-invoice-list>
              <caption class="small">
                {{
                  i18n.t('invoiceExport.listTitle')
                }}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('invoiceExport.paidOn') }}</th>
                  <th scope="col">{{ i18n.t('invoiceExport.paidBy') }}</th>
                  <th scope="col">{{ i18n.t('invoiceExport.amount') }}</th>
                  <th scope="col">{{ i18n.t('invoiceExport.supplier') }}</th>
                  <th scope="col">{{ i18n.t('invoiceExport.invoiceNumber') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (invoice of outcome.invoices; track invoice.id) {
                  <tr>
                    <td>{{ i18n.formatLocalDate(invoice.spentOn) }}</td>
                    <td>{{ invoice.submitterName }}</td>
                    <td>{{ euro(invoice.amountCents) }}</td>
                    <td>{{ invoice.supplierName ?? '' }}</td>
                    <td>{{ invoice.invoiceNumber ?? '' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    </div>
  `,
})
export class InvoiceExportPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly http = inject(HttpClient);
  private readonly company = inject(CompanyProfile);

  protected readonly from = signal(`${localToday(this.company.timeZone()).slice(0, 4)}-01-01`);
  protected readonly to = signal(localToday(this.company.timeZone()));
  protected readonly busy = signal(false);
  protected readonly progress = signal<{ done: number; total: number } | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly outcome = signal<Outcome | null>(null);
  protected readonly archive = signal<'on' | 'off' | null>(null);

  ngOnInit(): void {
    void this.api
      .get<CompanyChoices>('/company-choices')
      .then((choices) => {
        this.archive.set(choices.invoiceArchive ? 'on' : 'off');
      })
      .catch(() => undefined);
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected problemKey(item: CheckedInvoice): MessageKey {
    return `invoiceExport.problem.${item.problem ?? 'hash-mismatch'}`;
  }

  async build(event?: Event): Promise<void> {
    event?.preventDefault();
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    this.outcome.set(null);
    this.progress.set(null);
    const from = this.from();
    const to = this.to();
    try {
      const invoices = await this.list(from, to);
      if (invoices === null) return;
      const files = new Map<string, Uint8Array>();
      const checked = await this.checkAll(invoices, files);
      const now = new Date();
      const entries: ZipEntry[] = [
        { name: 'index.csv', data: new TextEncoder().encode(invoicesCsv(checked)), modified: now },
      ];
      for (const item of checked) {
        const bytes = files.get(item.invoice.id);
        if (item.fileName !== null && bytes !== undefined)
          entries.push({ name: item.fileName, data: bytes, modified: now });
      }
      const name = `flie-invoices-${from}-${to}.zip`;
      this.save(zipBlob(entries), name);
      this.outcome.set({
        name,
        count: checked.length,
        files: entries.length - 1,
        problems: checked.filter((item) => item.problem !== null),
        invoices: checked
          .map((item) => item.invoice)
          .sort((a, b) => a.spentOn.localeCompare(b.spentOn) || a.id.localeCompare(b.id)),
      });
    } catch (error: unknown) {
      this.error.set(this.failure(error));
    } finally {
      this.busy.set(false);
      this.progress.set(null);
    }
  }

  /** Every page of the period; null, with the reason shown, when there is nothing to build. */
  private async list(from: string, to: string): Promise<InvoiceFile[] | null> {
    const base = `/expense-receipts/invoices?from=${from}&to=${to}`;
    let page = await this.api.get<InvoicePage>(base);
    if (page.count === 0) {
      this.error.set(this.i18n.t('invoiceExport.empty'));
      return null;
    }
    if (page.bytes > EXPORT_MAX_BYTES) {
      const mb = (bytes: number): number => Math.ceil(bytes / 1_000_000);
      this.error.set(
        this.i18n.t('invoiceExport.tooLarge', { size: mb(page.bytes), max: mb(EXPORT_MAX_BYTES) }),
      );
      return null;
    }
    const invoices = [...page.invoices];
    while (page.next !== null) {
      page = await this.api.get<InvoicePage>(
        `${base}&afterDay=${page.next.afterDay}&afterId=${page.next.afterId}`,
      );
      invoices.push(...page.invoices);
    }
    return invoices;
  }

  /** Fetches and checks every file, a few at a time, keeping the bytes for the zip. */
  private async checkAll(
    invoices: readonly InvoiceFile[],
    files: Map<string, Uint8Array>,
  ): Promise<CheckedInvoice[]> {
    const checked: CheckedInvoice[] = new Array<CheckedInvoice>(invoices.length);
    let next = 0;
    let done = 0;
    this.progress.set({ done, total: invoices.length });
    const worker = async (): Promise<void> => {
      while (next < invoices.length) {
        const index = next++;
        const invoice = invoices[index];
        if (invoice === undefined) continue;
        const bytes = invoice.hasFile ? await this.file(invoice.id) : null;
        if (bytes !== null) files.set(invoice.id, bytes);
        checked[index] = await checkInvoice(invoice, bytes);
        done += 1;
        this.progress.set({ done, total: invoices.length });
      }
    };
    await Promise.all(Array.from({ length: PARALLEL_FETCHES }, worker));
    return checked;
  }

  /** The file exactly as stored; null when storage no longer has it. */
  private async file(id: string): Promise<Uint8Array | null> {
    const persona = this.api.personaVersion;
    try {
      const buffer = await firstValueFrom(
        this.http.get(`/api/v1/expense-receipts/${id}/image`, {
          responseType: 'arraybuffer',
          headers: persona === null ? {} : { [PERSONA_VERSION_HEADER]: String(persona) },
        }),
      );
      return new Uint8Array(buffer);
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && error.status === 404) return null;
      throw error;
    }
  }

  private save(blob: Blob, name: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  private failure(error: unknown): string {
    if (error instanceof ApiError) return this.i18n.t(error.messageKey());
    if (error instanceof HttpErrorResponse && error.status === 0)
      return this.i18n.t('invoiceExport.offline');
    return this.i18n.t('invoiceExport.failed');
  }
}
