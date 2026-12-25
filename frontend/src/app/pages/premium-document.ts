import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import type { PremiumContent } from './premium-rules';

/**
 * A premium sheet as a document (BC17, ADR 0088): the one being filled in, or an issued statement
 * exactly as it was kept. A photo stays private on the server and loads with the administrator's
 * own session.
 */
@Component({
  selector: 'flie-premium-document',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .premium-doc dl {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0.25rem 1rem;
      margin: 0;
    }
    .premium-doc dd {
      margin: 0;
    }
    .premium-doc dt,
    .premium-doc dd,
    .premium-doc li,
    .premium-doc h3 {
      overflow-wrap: anywhere;
    }
    .premium-doc img {
      display: block;
      max-width: 100%;
      max-height: 20rem;
      margin-top: 0.75rem;
    }
    @media print {
      body.printing-premium * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-premium:has(.premium-doc.premium-printed)
        :not(
          :has(.premium-doc.premium-printed),
          .premium-doc.premium-printed,
          .premium-doc.premium-printed *
        ) {
        display: none;
      }
      body.printing-premium .premium-doc.premium-printed,
      body.printing-premium .premium-doc.premium-printed * {
        visibility: visible;
      }
      body.printing-premium .premium-doc.premium-printed {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-premium .premium-doc section {
        break-inside: avoid;
      }
    }
  `,
  template: `
    <article
      class="card premium-doc"
      [class.premium-printed]="printed()"
      [attr.aria-label]="content().title"
    >
      <h2>{{ content().title }}</h2>
      @for (section of content().sections; track $index) {
        <section>
          <h3>{{ section.heading }}</h3>
          @if (section.rows.length > 0) {
            <dl>
              @for (row of section.rows; track $index) {
                <dt class="muted">{{ row.label }}</dt>
                <dd>{{ row.value }}</dd>
              }
            </dl>
          }
          @if (section.texts.length > 0) {
            <ul>
              @for (text of section.texts; track $index) {
                <li>{{ text }}</li>
              }
            </ul>
          }
          @if (section.photo; as photo) {
            <img [src]="photoUrl(photo)" [alt]="section.heading" />
          }
        </section>
      }
    </article>
  `,
})
export class PremiumDocument {
  readonly content = input.required<PremiumContent>();
  /** Whether this is the document Print puts on paper. */
  readonly printed = input(false);

  protected photoUrl(photo: string): string {
    const [order = '', id = ''] = photo.split('/');
    return `/api/v1/work-orders/${order}/photos/${id}`;
  }
}
