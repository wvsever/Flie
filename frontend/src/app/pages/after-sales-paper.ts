import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import { LetterMail } from './letter-mail';
import type { AfterSalesFile } from './after-sales-rules';

/**
 * Papers about one complaint (BC64, ADR 0130): a receipt for the customer, a report to sign after
 * the visit, and a letter that passes it on. None says who is liable; the office checks and sends,
 * by e-mail from here where the company chose that (ADR 0190).
 */
@Component({
  selector: 'flie-after-sales-paper',
  imports: [FormField, LetterMail, PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <flie-form-field
      name="paper"
      kind="select"
      [label]="i18n.t('afterSales.paper')"
      [options]="papers()"
      [value]="paper()"
      (valueChange)="paper.set($event)"
    />
    <flie-print-paper />
    <article class="paper-doc" [attr.aria-label]="title()">
      <p>{{ company.name() }}<br />{{ date(today()) }}</p>
      <h3>{{ title() }}</h3>
      @if (paper() === 'letter') {
        <p>
          {{
            i18n.t('afterSales.doc.to', {
              name: file().employerName ?? file().supplier ?? dots,
            })
          }}
        </p>
      } @else {
        <p>
          {{
            i18n.t('afterSales.doc.customer', {
              name: file().reportedBy ?? file().customerName ?? dots,
            })
          }}
        </p>
      }
      <p>
        {{ i18n.t('afterSales.doc.place', { place: place() }) }}<br />
        {{ i18n.t('afterSales.doc.reported', { date: date(file().reportedOn) }) }}
        @if (paper() === 'letter' && file().supplierReference !== null) {
          <br />{{
            i18n.t('afterSales.doc.reference', { reference: file().supplierReference ?? '' })
          }}
        }
      </p>
      <p class="paper-lines">{{ file().description }}</p>
      @switch (paper()) {
        @case ('receipt') {
          <p>{{ i18n.t('afterSales.doc.received') }}</p>
          <p>
            {{ i18n.t('afterSales.doc.next', { step: file().nextStep ?? dots, date: nextBy() }) }}
          </p>
        }
        @case ('report') {
          <p>{{ i18n.t('afterSales.doc.found', { text: dots }) }}</p>
          @for (repair of file().repairs; track repair.id) {
            <p class="paper-lines">
              {{
                i18n.t('afterSales.doc.done', { text: date(repair.doneOn) + ', ' + repair.note })
              }}
            </p>
          } @empty {
            <p>{{ i18n.t('afterSales.doc.done', { text: dots }) }}</p>
          }
          <p>{{ i18n.t('afterSales.doc.left', { text: dots }) }}</p>
          <p class="paper-sign">{{ i18n.t('afterSales.doc.signCustomer') }}</p>
          <p class="paper-sign">{{ i18n.t('afterSales.doc.signCompany') }}</p>
        }
        @default {
          <p>{{ i18n.t('afterSales.doc.passOn', { date: dots }) }}</p>
          <p class="paper-sign">{{ company.name() }}</p>
        }
      }
    </article>
    <flie-letter-mail
      kind="after-sales"
      [subjectId]="file().id"
      [title]="mailTitle()"
      [paragraphs]="mailText()"
      [writtenOn]="today()"
    />
  `,
})
export class AfterSalesPaper {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly file = input.required<AfterSalesFile>();
  readonly today = input.required<string>();
  protected readonly dots = '…………………………';
  protected readonly paper = signal('receipt');
  protected readonly papers = computed((): FieldOption[] =>
    (['receipt', 'report', 'letter'] as const).map((value) => ({
      value,
      label: this.i18n.t(`afterSales.paper.${value}`),
    })),
  );
  protected readonly title = computed(() =>
    this.i18n.t(`afterSales.paper.${this.paper()}` as MessageKey),
  );
  protected readonly place = computed(() => {
    const { siteLabel, siteAddress, place } = this.file();
    return [siteLabel ?? place, siteAddress].filter((part) => part).join(', ');
  });
  protected readonly nextBy = computed(() => {
    const { nextBy } = this.file();
    return nextBy === null ? this.dots : this.date(nextBy);
  });

  protected readonly mailTitle = computed(() => `${this.title()}: ${this.place()}`.slice(0, 200));
  /** The paper as text, without the lines for a signature. What is dotted, the office fills in. */
  protected readonly mailText = computed((): string[] => {
    const { i18n, dots } = this;
    const file = this.file();
    const paper = this.paper();
    const letter = paper === 'letter';
    const lines = (...parts: string[]): string => parts.filter((part) => part !== '').join('\n');
    const repairs = (file.repairs ?? []).map((repair) =>
      i18n.t('afterSales.doc.done', { text: `${this.date(repair.doneOn)}, ${repair.note}` }),
    );
    return [
      lines(this.company.name(), this.date(this.today())),
      letter
        ? i18n.t('afterSales.doc.to', { name: file.employerName ?? file.supplier ?? dots })
        : i18n.t('afterSales.doc.customer', { name: file.reportedBy ?? file.customerName ?? dots }),
      lines(
        i18n.t('afterSales.doc.place', { place: this.place() }),
        i18n.t('afterSales.doc.reported', { date: this.date(file.reportedOn) }),
        letter && file.supplierReference !== null
          ? i18n.t('afterSales.doc.reference', { reference: file.supplierReference })
          : '',
      ),
      file.description,
      ...(paper === 'receipt'
        ? [
            i18n.t('afterSales.doc.received'),
            i18n.t('afterSales.doc.next', { step: file.nextStep ?? dots, date: this.nextBy() }),
          ]
        : paper === 'report'
          ? [
              i18n.t('afterSales.doc.found', { text: dots }),
              ...(repairs.length === 0 ? [i18n.t('afterSales.doc.done', { text: dots })] : repairs),
              i18n.t('afterSales.doc.left', { text: dots }),
            ]
          : [i18n.t('afterSales.doc.passOn', { date: dots })]),
      this.company.name(),
    ];
  });

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }
}
