import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { afterPaint } from '../shared/focus';

/** What can still be open, with the page to settle it; none for what this page itself lists. */
const PAGES = {
  sites: null,
  'work-orders': null,
  snags: { path: '/open-snags', label: 'openSnags.title' },
  'purchase-requests': { path: '/purchases', label: 'purchases.title' },
  'purchase-orders': { path: '/purchases', label: 'purchases.title' },
  tools: { path: '/tools', label: 'tools.title' },
  receipts: { path: '/expense-receipts', label: 'expenseReceipts.title' },
  'draft-invoices': { path: '/invoices', label: 'invoices.title' },
  'held-amounts': { path: '/held-amounts', label: 'held.title' },
  'site-power': null,
} as const satisfies Readonly<Record<string, { path: string; label: MessageKey } | null>>;
type OpenEnd = keyof typeof PAGES;
interface OpenEnds {
  readonly open: readonly { readonly kind: OpenEnd; readonly count: number }[];
}

/**
 * Asks once more before a project or site is archived while something is still open there (BC40,
 * ADR 0216). With nothing open it archives at once. It refuses nothing, and says so when it could
 * not look.
 */
@Component({
  selector: 'flie-archive-check',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex: 1 1 100%;
      min-width: 0;
    }
    a {
      display: inline-block;
      min-height: 24px;
    }
  `,
  template: `
    @if (open(); as open) {
      <div
        class="notice"
        role="group"
        [attr.aria-label]="i18n.t('archiveCheck.title', { name: name() })"
      >
        <p>
          <strong #heading tabindex="-1">{{
            i18n.t('archiveCheck.title', { name: name() })
          }}</strong>
        </p>
        @if (open === 'failed') {
          <p>{{ i18n.t('archiveCheck.failed') }}</p>
        } @else {
          <ul>
            @for (one of open; track one.kind) {
              <li>
                {{ i18n.t(key(one.kind), { count: one.count }) }}
                @if (page(one.kind); as page) {
                  <a [routerLink]="page.path">{{ i18n.t(page.label) }}</a>
                }
              </li>
            }
          </ul>
          <p class="small">{{ i18n.t('archiveCheck.hint') }}</p>
        }
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">
            {{ i18n.t('common.cancel') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="confirmed.emit()">
            {{ i18n.t('archiveCheck.anyway') }}
          </button>
        </div>
      </div>
    }
  `,
})
export class ArchiveCheck implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly of = input.required<'projects' | 'worksites'>();
  readonly id = input.required<string>();
  readonly name = input.required<string>();
  readonly confirmed = output();
  readonly cancelled = output();
  private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');
  protected readonly open = signal<OpenEnds['open'] | 'failed' | null>(null);

  ngOnInit(): void {
    void this.look();
  }

  private async look(): Promise<void> {
    try {
      const { open } = await this.api.get<OpenEnds>(`/${this.of()}/${this.id()}/open-ends`);
      if (open.length === 0) {
        this.confirmed.emit();
        return;
      }
      this.open.set(open);
    } catch {
      this.open.set('failed');
    }
    afterPaint(() => this.heading()?.nativeElement.focus());
  }

  protected key(kind: OpenEnd): MessageKey {
    return `archiveCheck.${kind}`;
  }

  protected page(kind: OpenEnd): { readonly path: string; readonly label: MessageKey } | null {
    return kind === 'work-orders' && this.of() === 'worksites'
      ? { path: `/sites/${this.id()}`, label: 'workOrders.title' }
      : PAGES[kind];
  }
}
