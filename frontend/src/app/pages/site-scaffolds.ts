import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormField } from '../shared/form-field';
import {
  newestFirst,
  scaffoldState,
  type ScaffoldInspection,
  type ScaffoldPage,
  type ScaffoldResult,
} from './risky-work-rules';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';

const INSPECTIONS = /^\/worksites\/([^/]+)\/scaffold-inspections$/;

/**
 * The scaffold inspections of a site (BC102, ADR 0237): when somebody competent looked and what
 * they found, also without a signal. The result has no answer filled in beforehand; Flie never says
 * that a scaffold is safe, and holds no work.
 */
@Component({
  selector: 'flie-site-scaffolds',
  imports: [FormField, SiteLogHead],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .results {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="scaffold.title"
        hint="scaffold.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data(); as page) {
        @if (page.enabled) {
          @if (state(); as state) {
            <p class="notice" role="note" [attr.data-state]="state.code">{{ state.text }}</p>
          }
          <section class="card" aria-labelledby="scaffold-form">
            <h2 id="scaffold-form">{{ i18n.t('scaffold.add') }}</h2>
            <form class="form" (submit)="$event.preventDefault()">
              <flie-form-field
                name="scaffold-day"
                kind="date"
                [label]="i18n.t('scaffold.day')"
                [required]="true"
                [max]="today()"
                [value]="day() || today()"
                (valueChange)="day.set($event)"
              />
              <flie-form-field
                name="scaffold-remark"
                kind="area"
                [label]="i18n.t('scaffold.remark')"
                [hint]="i18n.t('scaffold.remarkHint')"
                [max]="500"
                [value]="remark()"
                (valueChange)="remark.set($event)"
              />
              <div class="results" role="group" [attr.aria-label]="i18n.t('scaffold.result')">
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="run.busy()"
                  (click)="record('in-order')"
                >
                  {{ i18n.t('scaffold.result.in-order') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy() || remark().trim() === ''"
                  (click)="record('remark')"
                >
                  {{ i18n.t('scaffold.result.remark') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy() || remark().trim() === ''"
                  (click)="record('do-not-use')"
                >
                  {{ i18n.t('scaffold.result.do-not-use') }}
                </button>
              </div>
            </form>
          </section>
          <section class="card" aria-labelledby="scaffold-list">
            <h2 id="scaffold-list">{{ i18n.t('scaffold.list') }}</h2>
            <ul class="rows">
              @for (one of inspections(); track one.id) {
                <li class="row" data-inspection>
                  <div class="row-main">
                    <span class="row-title">
                      {{ i18n.formatLocalDate(one.inspectedOn) }} ·
                      {{ i18n.t(resultKey(one.result)) }}
                    </span>
                    @if (one.remark) {
                      <span>{{ one.remark }}</span>
                    }
                    <span class="small muted">
                      {{ i18n.t('siteCondition.takenBy', { name: one.recordedByName }) }}
                      @if (one.waiting) {
                        · {{ i18n.t('siteCondition.waiting') }}
                      }
                    </span>
                  </div>
                  @if (mayRemove(one)) {
                    <button
                      type="button"
                      class="link-button"
                      [attr.aria-label]="
                        i18n.t('photos.remove') + ': ' + i18n.formatLocalDate(one.inspectedOn)
                      "
                      (click)="removeAt('/scaffold-inspections/' + one.id)"
                    >
                      {{ i18n.t('photos.remove') }}
                    </button>
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('scaffold.none') }}</li>
              }
            </ul>
          </section>
          <p class="muted small">{{ i18n.t('scaffold.law') }}</p>
        }
      }
    </div>
  `,
})
export default class SiteScaffolds extends SiteLogPage<ScaffoldPage> {
  protected readonly part = 'scaffold-inspections';
  protected readonly paths = [INSPECTIONS];
  protected readonly day = signal('');
  protected readonly remark = signal('');

  protected readonly inspections = computed(() =>
    newestFirst(this.merged<ScaffoldInspection>(this.data()?.inspections, INSPECTIONS)),
  );
  protected readonly state = computed(() => {
    const page = this.data();
    if (page === null) return null;
    // Without a signal the phone keeps no earlier inspection, so it cannot say what is missing.
    if (this.offline() && this.inspections().length === 0) return null;
    const code = scaffoldState(this.inspections()[0], page.stoppedOn);
    return code === null
      ? null
      : {
          code,
          text: this.i18n.t(`scaffold.state.${code}`, {
            day: page.stoppedOn === null ? '' : this.i18n.formatLocalDate(page.stoppedOn),
          }),
        };
  });

  /** What was found stays out of the phone's memory: it is kept encrypted at the server. */
  protected override kept(page: ScaffoldPage): ScaffoldPage {
    return { ...page, inspections: [] };
  }

  protected resultKey(result: ScaffoldResult): `scaffold.result.${ScaffoldResult}` {
    return `scaffold.result.${result}`;
  }

  protected async record(result: ScaffoldResult): Promise<void> {
    const remark = this.remark().trim();
    const done = await this.add(`/worksites/${this.id()}/scaffold-inspections`, {
      inspectedOn: this.day() || this.today(),
      result,
      remark: remark === '' ? null : remark,
    });
    if (!done) return;
    this.day.set('');
    this.remark.set('');
  }
}
