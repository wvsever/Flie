import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { qrModules } from '../shared/site-qr';
import type { Tool } from './office-rules';
import { PrintButton } from './print-button';

/** The link a tool's label opens: the register at that tool, never a recorded action. */
export function toolCodeUrl(origin: string, toolId: string): string {
  return `${origin}/tools?tool=${encodeURIComponent(toolId)}`;
}

/** The dark modules of a QR code as one SVG path, so a sheet of labels stays light. */
export function qrPath(text: string): { readonly viewBox: string; readonly path: string } {
  const { size, dark } = qrModules(text);
  const side = String(size + 8);
  return {
    viewBox: `-4 -4 ${side} ${side}`,
    path: dark.map(([x, y]) => `M${String(x)} ${String(y)}h1v1h-1z`).join(''),
  };
}

/**
 * Labels with a scan code for the tools of one place (BC72, ADR 0138). A code holds only the
 * address of the tool in Flie: no owner, cost or person, and nothing opens without signing in.
 */
@Component({
  selector: 'flie-tool-labels',
  imports: [PrintButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .labels {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .labels li {
      padding: 0.5rem;
      border: 1px dashed var(--border);
      text-align: center;
      overflow-wrap: anywhere;
      break-inside: avoid;
    }
    svg {
      display: block;
      width: 3cm;
      height: 3cm;
      margin: 0 auto 0.25rem;
    }
  `,
  template: `
    <h3>{{ i18n.t('tools.labels.title') }}</h3>
    <p class="small muted">{{ i18n.t('tools.labels.hint') }}</p>
    <flie-print-button [sheet]="sheet" />
    <article
      #sheet
      class="print-sheet"
      tabindex="0"
      [attr.aria-label]="i18n.t('tools.labels.title')"
    >
      <ul class="labels">
        @for (label of labels(); track label.id) {
          <li>
            <svg
              role="img"
              [attr.aria-label]="i18n.t('tools.labels.code', { name: label.name })"
              [attr.viewBox]="label.viewBox"
              shape-rendering="crispEdges"
            >
              <rect x="-4" y="-4" width="100%" height="100%" fill="#fff" />
              <path [attr.d]="label.path" fill="#000" />
            </svg>
            <strong>{{ label.name }}</strong>
            @if (label.identifier !== null) {
              <br />{{ label.identifier }}
            }
          </li>
        }
      </ul>
    </article>
  `,
})
export class ToolLabels {
  protected readonly i18n = inject(I18n);
  readonly tools = input.required<readonly Tool[]>();
  protected readonly labels = computed(() =>
    this.tools().map(({ id, name, identifier }) => ({
      id,
      name,
      identifier,
      ...qrPath(toolCodeUrl(location.origin, id)),
    })),
  );
}
