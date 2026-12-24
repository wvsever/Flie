import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import type { AfterSalesFile } from './after-sales-rules';

/**
 * Papers about one complaint (BC64, ADR 0130): a receipt for the customer, a report to sign after
 * the visit, and a letter that passes it on. None says who is liable; the office checks and sends.
 */
@Component({
  selector: 'flie-after-sales-paper',
  imports: [FormField, PrintPaper],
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
        <p>{{ i18n.t('afterSales.doc.customer', { name: file().reportedBy ?? dots }) }}</p>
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

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }
}
