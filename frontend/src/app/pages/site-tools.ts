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
interface SiteInspection {
  readonly id: string;
  readonly kind: 'lifting' | 'scaffold' | 'fall-protection' | 'electrical' | 'other';
  readonly equipment: string;
  readonly identifier: string | null;
  readonly inspectedOn: string;
  readonly result: 'clear' | 'remarks' | 'out-of-use';
  readonly nextOn: string | null;
}
interface SiteToolList {
  readonly siteLabel: string;
  readonly today: string;
  readonly tools: readonly SiteTool[];
  /** Own equipment on the list for VAT, on a site abroad (BC122, ADR 0249); absent from an older server. */
  readonly abroad?: readonly SiteAbroad[];
}
interface SiteAbroad {
  readonly id: string;
  readonly number: number;
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly leftOn: string;
  readonly returnedOn: string | null;
}

/**
 * The tools and hired machines the office recorded at a site, for its supervisors (BC72, ADR
 * 0138): what should be there, since when, and the days that come up. Without the hire company,
 * costs or papers. Below it what the latest inspection reports say, while the company keeps that
 * register (BC37, ADR 0111). Nothing is recorded here: the office keeps both.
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
        @if (list.abroad?.length) {
          <section class="card" aria-labelledby="site-abroad">
            <h2 id="site-abroad">{{ i18n.t('siteTools.abroad') }}</h2>
            <p class="muted small">{{ i18n.t('siteTools.abroadHint') }}</p>
            <ul class="rows">
              @for (one of list.abroad; track one.id) {
                <li class="row" data-abroad>
                  <div class="row-main">
                    <span class="row-title">{{ one.number }}. {{ one.name }}</span>
                    <span class="row-meta">{{ sent(one) }}</span>
                  </div>
                </li>
              }
            </ul>
          </section>
        }
        @if (inspections().length > 0) {
          <section class="card" aria-labelledby="site-inspections">
            <h2 id="site-inspections">{{ i18n.t('siteTools.inspections') }}</h2>
            <p class="muted small">{{ i18n.t('siteTools.inspectionsHint') }}</p>
            <ul class="rows">
              @for (one of inspections(); track one.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{
                      one.identifier === null
                        ? one.equipment
                        : one.equipment + ' (' + one.identifier + ')'
                    }}</span>
                    <span class="row-meta">{{ inspected(one) }}</span>
                    <span>
                      <span class="badge" [class.badge-warning]="one.result !== 'clear'">{{
                        i18n.t(resultKey(one))
                      }}</span>
                      @if (nextMark(one.nextOn, list.today); as key) {
                        <span class="badge badge-warning">{{ i18n.t(key) }}</span>
                      }
                    </span>
                  </div>
                </li>
              }
            </ul>
          </section>
        }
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
  protected readonly inspections = signal<readonly SiteInspection[]>([]);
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
    this.api
      .get<{ inspections: readonly SiteInspection[] }>(
        `/worksites/${this.id()}/equipment-inspections`,
      )
      .then(
        ({ inspections }) => {
          this.inspections.set(inspections);
        },
        (error: unknown) => {
          this.failed.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
        },
      );
  }

  protected resultKey(one: SiteInspection): MessageKey {
    return `equipment.result.${one.result}`;
  }

  protected inspected(one: SiteInspection): string {
    const days = [
      `${this.i18n.t('equipment.inspectedOn')}: ${this.i18n.formatLocalDate(one.inspectedOn)}`,
      ...(one.nextOn === null
        ? []
        : [`${this.i18n.t('tools.nextInspectionOn')}: ${this.i18n.formatLocalDate(one.nextOn)}`]),
    ];
    return [this.i18n.t(`equipment.kind.${one.kind}`), ...days].join(' · ');
  }

  protected sent(one: SiteAbroad): string {
    return [
      [`${one.quantity} ×`, one.identifier ?? one.name].join(' '),
      this.i18n.t('abroadTools.left', { day: this.i18n.formatLocalDate(one.leftOn) }),
      one.returnedOn === null
        ? null
        : this.i18n.t('siteTools.abroadBack', { day: this.i18n.formatLocalDate(one.returnedOn) }),
    ]
      .filter(Boolean)
      .join(' · ');
  }

  /** Thirty days ahead, as the office's own reminder. */
  protected nextMark(nextOn: string | null, today: string): MessageKey | null {
    if (nextOn === null || nextOn > shiftDays(today, 30)) return null;
    return nextOn < today ? 'siteTools.inspectionPast' : 'siteTools.inspection';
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
    const inspection = this.nextMark(tool.nextInspectionOn, today);
    if (inspection !== null) marks.push(inspection);
    return marks;
  }
}
