import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatMoment } from '../shared/crew-messages';
import { quantityWithUnit } from '../shared/quantity-text';
import type { QuotationLine } from '../shared/quotations';

export interface QuotedWork {
  readonly title: string;
  readonly version: number;
  readonly acceptedAt: string;
  readonly lines: readonly Pick<
    QuotationLine,
    'kind' | 'description' | 'quantityThousandths' | 'unit' | 'prevention'
  >[];
}

/**
 * What the customer accepted for this site's project, without prices (ADR 0067 amendment), so the
 * site knows what was sold. Not shown while the company keeps this off, without an accepted
 * quotation, or when it cannot be read.
 */
@Component({
  selector: 'flie-site-quoted-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary {
      min-height: 2.75rem;
      padding-block: 0.625rem;
      cursor: pointer;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (quotations().length > 0) {
      <section class="card" aria-labelledby="quoted-work-heading">
        <h2 id="quoted-work-heading">{{ i18n.t('quotedWork.title') }}</h2>
        <p class="muted small">{{ i18n.t('quotedWork.hint') }}</p>
        @for (quotation of quotations(); track $index) {
          <details [open]="quotations().length === 1">
            <summary>
              {{ quotation.title }}
              <span class="muted small">
                {{
                  i18n.t('quotedWork.accepted', {
                    version: quotation.version,
                    date: accepted(quotation),
                  })
                }}
              </span>
            </summary>
            <ul class="rows">
              @for (line of quotation.lines; track $index) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ line.description }}</span>
                    <span class="row-meta">
                      {{ i18n.t(kind(line.kind)) }} ·
                      {{ quantity(line) }}
                      @if (line.prevention) {
                        · {{ i18n.t('quotedWork.prevention') }}
                      }
                    </span>
                  </div>
                </li>
              }
            </ul>
          </details>
        }
      </section>
    }
  `,
})
export class SiteQuotedWork implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  protected readonly quotations = signal<readonly QuotedWork[]>([]);

  ngOnInit(): void {
    this.api
      .get<{ quotations: QuotedWork[] }>(`/worksites/${this.siteId()}/quoted-work`)
      .then(({ quotations }) => {
        this.quotations.set(quotations);
      })
      .catch(() => undefined);
  }

  protected kind(kind: QuotationLine['kind']): `quotes.kind.${QuotationLine['kind']}` {
    return `quotes.kind.${kind}`;
  }

  protected quantity({ quantityThousandths, unit }: QuotedWork['lines'][number]): string {
    return quantityWithUnit(this.i18n, quantityThousandths, unit);
  }

  protected accepted({ acceptedAt }: QuotedWork): string {
    return formatMoment(acceptedAt, this.i18n.locale(), this.company.timeZone());
  }
}
