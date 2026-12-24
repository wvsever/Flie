import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Outbox } from '../offline/outbox';
import { RunMessage, type PageRun } from '../shared/page-run';
import type { LogPage } from './site-log-rules';

/**
 * The top of a page about a log of the site: its name, whether this is what the phone kept, what
 * the server refused, and that the company does not record this while the choice is off.
 */
@Component({
  selector: 'flie-site-log-head',
  imports: [RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (siteId(); as site) {
      <a class="back-link" [routerLink]="['/sites', site]">← {{ i18n.t('siteCondition.back') }}</a>
    } @else {
      <a class="back-link" routerLink="/">← {{ i18n.t('groundWorks.back') }}</a>
    }
    <header class="page-header">
      <h1>{{ i18n.t(heading()) }}</h1>
      @if (page(); as page) {
        <p class="muted">{{ page.siteLabel }} · {{ page.address || '—' }}</p>
      }
      <p class="muted">{{ i18n.t(hint()) }}</p>
    </header>
    @if (offline()) {
      <p class="notice small">{{ i18n.t('siteLog.offline') }}</p>
    }
    <flie-run-message [run]="run()" />
    @for (one of refused(); track one.id) {
      <p class="notice notice-error small" role="alert">
        {{ one.text }}
        <button type="button" class="link-button" (click)="outbox.discard(one.id)">
          {{ i18n.t('photos.remove') }}
        </button>
      </p>
    }
    @if (off()) {
      <p class="card" data-off>
        {{ i18n.t(offText()) }}
        @if (admin()) {
          <a routerLink="/settings/choices">{{ i18n.t('siteCondition.openSettings') }}</a>
        }
      </p>
    }
  `,
})
export class SiteLogHead {
  protected readonly i18n = inject(I18n);
  protected readonly outbox = inject(Outbox);
  /** Null on a page that opens from Today. */
  readonly siteId = input.required<string | null>();
  /** Not called `title`: the browser would show the key as a tooltip. */
  readonly heading = input.required<MessageKey>();
  readonly hint = input.required<MessageKey>();
  readonly page = input.required<LogPage | null>();
  readonly run = input.required<PageRun>();
  readonly offline = input(false);
  readonly refused = input<readonly { readonly id: string; readonly text: string }[]>([]);
  readonly admin = input(false);
  readonly offText = input<MessageKey>('siteCondition.off');
  protected readonly off = computed(() => this.page()?.enabled === false);
}
