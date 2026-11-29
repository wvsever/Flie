import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';
import qrcode from 'qrcode-generator';
import { I18n } from '../i18n/i18n.service';

/** Dark modules of a QR code for `text`, as [x, y] pairs, plus the module count. */
export function qrModules(text: string): { size: number; dark: [number, number][] } {
  const code = qrcode(0, 'M');
  code.addData(text);
  code.make();
  const size = code.getModuleCount();
  const dark: [number, number][] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) if (code.isDark(y, x)) dark.push([x, y]);
  return { size, dark };
}

/** The link a site code opens: Today with the site preselected, never a recorded action. */
export function siteCodeUrl(origin: string, siteId: string): string {
  return `${origin}/?site=${encodeURIComponent(siteId)}`;
}

/** A printable QR code for a site; rendered as SVG elements, never as injected HTML. */
@Component({
  selector: 'flie-site-qr',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Global on purpose: printing hides everything on the page except the code. Loaded only with the site page.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .site-qr svg {
      display: block;
      max-width: 100%;
      height: auto;
    }
    .qr-label {
      font-weight: 600;
      margin: 0 0 0.5rem;
    }
    .qr-link {
      overflow-wrap: anywhere;
    }

    @media print {
      /* One white page with only the code, wherever the page was scrolled. */
      html,
      body {
        height: 100vh;
        overflow: hidden;
        background: #fff !important;
      }
      body * {
        visibility: hidden;
      }
      .qr-print,
      .qr-print * {
        visibility: visible;
      }
      .qr-print {
        position: fixed;
        inset: 0;
        padding-top: 1cm;
        background: #fff;
        text-align: center;
      }
      .qr-label {
        font-size: 1.5rem;
      }
      .qr-print svg {
        margin: 0 auto;
        width: 12cm;
      }
    }
  `,
  template: `
    <section class="card site-qr" aria-labelledby="qr-heading">
      <h2 id="qr-heading">{{ i18n.t('sites.qrTitle') }}</h2>
      <p class="muted small no-print">{{ i18n.t('sites.qrHint') }}</p>
      <div class="qr-print">
        <p class="qr-label">{{ siteLabel() }}</p>
        <svg
          role="img"
          [attr.aria-label]="i18n.t('sites.qrAlt', { site: siteLabel() })"
          [attr.viewBox]="viewBox()"
          width="224"
          height="224"
          shape-rendering="crispEdges"
        >
          <rect
            [attr.x]="-4"
            [attr.y]="-4"
            [attr.width]="modules().size + 8"
            [attr.height]="modules().size + 8"
            fill="#fff"
          />
          @for (cell of modules().dark; track $index) {
            <rect [attr.x]="cell[0]" [attr.y]="cell[1]" width="1" height="1" fill="#000" />
          }
        </svg>
        <p class="small qr-link">{{ url() }}</p>
      </div>
      <p class="no-print">
        <button type="button" class="btn btn-secondary" (click)="print()">
          {{ i18n.t('sites.qrPrint') }}
        </button>
      </p>
    </section>
  `,
})
export class SiteQr {
  protected readonly i18n = inject(I18n);
  readonly siteId = input.required<string>();
  readonly siteLabel = input.required<string>();
  protected readonly url = computed(() => siteCodeUrl(location.origin, this.siteId()));
  protected readonly modules = computed(() => qrModules(this.url()));
  protected readonly viewBox = computed(() => {
    const size = this.modules().size;
    return `-4 -4 ${String(size + 8)} ${String(size + 8)}`;
  });

  protected print(): void {
    window.print();
  }
}
