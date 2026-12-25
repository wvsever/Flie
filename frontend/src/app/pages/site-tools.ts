import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { shiftDays } from '../shared/today';
import type { Tool } from './office-rules';

type SiteTool = Pick<
  Tool,
  'id' | 'kind' | 'name' | 'identifier' | 'placedOn' | 'hireEndsOn' | 'nextInspectionOn'
>;
interface SiteToolList {
  readonly siteLabel: string;
  readonly today: string;
  readonly tools: readonly SiteTool[];
}

/**
 * The tools and hired machines the office recorded at a site, for its supervisors (BC72, ADR
 * 0138): what should be there, since when, and the days that come up. Without the hire company,
 * costs or papers. Nothing is recorded here: the office keeps the register.
 */
@Component({
  selector: 'flie-site-tools',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteTools.title') }}</h1>
        @if (list(); as list) {
          <p class="muted">{{ list.siteLabel }}</p>
        }
        <p class="muted">{{ i18n.t('siteTools.hint') }}</p>
        @if (session.isAdmin()) {
          <p>
            <a routerLink="/tools">{{ i18n.t('tools.title') }}</a>
          </p>
        }
      </header>
      @if (failed(); as failed) {
        <p class="notice notice-error" role="alert">{{ i18n.t(failed) }}</p>
      }
      @if (list(); as list) {
        <section class="card">
          <ul class="rows">
            @for (tool of list.tools; track tool.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{
                    tool.identifier === null ? tool.name : tool.name + ' (' + tool.identifier + ')'
                  }}</span>
                  <span class="row-meta">{{ facts(tool) }}</span>
                  @for (key of marks(tool, list.today); track key) {
                    <span
                      ><span class="badge badge-warning">{{ i18n.t(key) }}</span></span
                    >
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('siteTools.none') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export default class SiteTools implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  /** The site, from the address. */
  readonly id = input.required<string>();
  protected readonly list = signal<SiteToolList | null>(null);
  protected readonly failed = signal<MessageKey | null>(null);

  ngOnInit(): void {
    this.api.get<SiteToolList>(`/worksites/${this.id()}/tools`).then(
      (list) => {
        this.list.set(list);
      },
      (error: unknown) => {
        this.failed.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
      },
    );
  }

  protected facts(tool: SiteTool): string {
    const day = (key: MessageKey, value: string | null): string[] =>
      value === null ? [] : [`${this.i18n.t(key)}: ${this.i18n.formatLocalDate(value)}`];
    return [
      this.i18n.t(`tools.kind.${tool.kind}`),
      ...day('tools.placedOn', tool.placedOn),
      ...day('tools.hireEndsOn', tool.hireEndsOn),
      ...day('tools.nextInspectionOn', tool.nextInspectionOn),
    ].join(' · ');
  }

  /** What comes up, with the same days ahead as the office's reminder: hire 7, inspection 30. */
  protected marks(tool: SiteTool, today: string): MessageKey[] {
    const marks: MessageKey[] = [];
    if (tool.hireEndsOn !== null && tool.hireEndsOn <= shiftDays(today, 7))
      marks.push(tool.hireEndsOn < today ? 'siteTools.hireEnded' : 'siteTools.hireEnds');
    if (tool.nextInspectionOn !== null && tool.nextInspectionOn <= shiftDays(today, 30))
      marks.push(
        tool.nextInspectionOn < today ? 'siteTools.inspectionPast' : 'siteTools.inspection',
      );
    return marks;
  }
}
