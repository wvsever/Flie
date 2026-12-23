import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ChainParty } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { ANNEX_ITEMS, annexItems, CONTACT_ITEMS, type AnnexItem } from './prior-notice-items';
import type { SiteCoordination } from './site-coordination-rules';

/**
 * The prior notice's twelve items (annex II of the royal decree of 25 January 2001) for the
 * office to copy (BC23, ADR 0046 amendment on annex II), from the facts recorded on the card,
 * the site's address and the project's chain, read when an administrator asks. Nothing is
 * stored, sent or filed; what Flie does not know says so.
 */
@Component({
  selector: 'flie-prior-notice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ol {
      padding-left: 1.75rem;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.25rem;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <div class="row-actions">
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="show()">
        {{ i18n.t('coordination.annex.button') }}
      </button>
    </div>
    @if (error(); as error) {
      <p class="notice notice-error small" role="alert">{{ error }}</p>
    }
    @if (lines(); as lines) {
      <h3>{{ i18n.t('coordination.annex.title') }}</h3>
      <p class="small">{{ i18n.t('coordination.annex.hint') }}</p>
      <ol class="small" data-annex>
        @for (line of lines; track line.item) {
          <li>
            {{ line.label }}:
            @if (line.value !== null) {
              <strong>{{ line.value }}</strong>&ngsp;
            }
            @if (line.note !== null) {
              <span class="muted">{{ line.note }}</span>
            }
          </li>
        }
      </ol>
      <div class="row-actions">
        <button type="button" class="btn btn-secondary" (click)="copy()">
          {{ i18n.t('coordination.annex.copy') }}
        </button>
      </div>
      <p class="small" role="status">{{ copied() }}</p>
    }
  `,
})
export class PriorNotice {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly facts = input.required<SiteCoordination>();
  readonly address = input('');
  readonly projectId = input<string | null>(null);

  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly copied = signal('');
  /** The project's chain once asked for; null while the items are not shown. */
  private readonly chain = signal<readonly ChainParty[] | null>(null);
  /** Follows what is stored, so a saved correction shows without asking again. */
  protected readonly lines = computed(() => {
    const chain = this.chain();
    if (chain === null) return null;
    const values = annexItems(this.facts(), this.address(), chain, {
      date: (day) => this.i18n.formatLocalDate(day),
      days: (count) => this.i18n.t('coordination.annex.days', { count }),
    });
    return ANNEX_ITEMS.map((item) => ({
      item,
      label: this.i18n.t(`coordination.annex.${item}`),
      value: values[item],
      note: this.note(item, values[item]),
    }));
  });

  private note(item: AnnexItem, value: string | null): string | null {
    if (value === null) return this.i18n.t('coordination.annex.missing');
    if (item === 'management') return this.i18n.t('coordination.annex.checkManagement');
    return CONTACT_ITEMS.includes(item) ? this.i18n.t('coordination.annex.addContact') : null;
  }

  protected async show(): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    this.copied.set('');
    const projectId = this.projectId();
    try {
      const { parties } =
        projectId === null
          ? { parties: [] }
          : await this.api.get<{ parties: ChainParty[] }>(`/projects/${projectId}/chain`);
      this.chain.set(parties);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  /** The twelve lines as plain text; a missing item keeps its line, marked as missing. */
  protected async copy(): Promise<void> {
    const text = (this.lines() ?? [])
      .map(({ label, value, note }, index) =>
        [`${String(index + 1)}. ${label}:`, value, note].filter((part) => part !== null).join(' '),
      )
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(this.i18n.t('coordination.annex.copied'));
    } catch {
      // The clipboard can be blocked; the list itself can still be selected.
      this.copied.set(this.i18n.t('coordination.annex.copyFailed'));
    }
  }
}
