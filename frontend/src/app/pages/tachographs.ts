import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Session } from '../session/session.service';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { DriverCards } from './driver-cards';
import {
  dueState,
  nextDownload,
  nextInspection,
  type TachographLine,
  type TachographList,
} from './tachograph-rules';

const DRAFT = { needed: '', downloadedOn: '', inspectedOn: '' };
interface DayLine {
  readonly text: string;
  readonly due: boolean;
}

/**
 * Tachographs (BC119, ADR 0248): per vehicle the office's own answer whether one must be used, and
 * the days it was last downloaded and inspected, with the next ones. Supervisors read it. Below it,
 * for administrators, the drivers' cards. No driving time is kept and no trip is blocked.
 */
@Component({
  selector: 'flie-tachographs',
  imports: [DriverCards, FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('tacho.title') }}</h1>
        <p class="muted">{{ i18n.t('tacho.hint') }}</p>
        @if (session.isAdmin()) {
          <p>
            <a routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a>
          </p>
        }
      </header>
      <flie-run-message [run]="run" />
      @if (list(); as list) {
        <section class="card" aria-labelledby="tacho-vehicles">
          <h2 id="tacho-vehicles">{{ i18n.t('tacho.vehicles') }}</h2>
          <ul class="rows">
            @for (line of list.vehicles; track line.vehicleId) {
              <li class="row" [attr.data-vehicle]="line.vehicleId">
                <div class="row-main">
                  <span class="row-title">{{ name(line) }}</span>
                  @if (line.tachograph === null) {
                    <span class="row-meta">{{ i18n.t('tacho.unanswered') }}</span>
                  } @else if (!line.tachograph.needed) {
                    <span class="row-meta">{{ i18n.t('tacho.notNeeded') }}</span>
                  } @else {
                    @for (day of days(line, list.today); track $index) {
                      <span class="small" [class.notice]="day.due" data-day>{{ day.text }}</span>
                    }
                  }
                  @if (open() === line.vehicleId) {
                    <form class="form" (submit)="save($event, line)">
                      <flie-form-field
                        name="tacho-needed"
                        kind="select"
                        [label]="i18n.t('tacho.needed')"
                        [hint]="i18n.t('tacho.neededHint')"
                        [required]="true"
                        [options]="answers()"
                        [value]="draft().needed"
                        (valueChange)="set('needed', $event)"
                      />
                      @if (draft().needed === 'yes') {
                        <flie-form-field
                          name="tacho-downloaded"
                          kind="date"
                          [label]="i18n.t('tacho.downloadedOn')"
                          [max]="list.today"
                          [value]="draft().downloadedOn"
                          (valueChange)="set('downloadedOn', $event)"
                        />
                        <flie-form-field
                          name="tacho-inspected"
                          kind="date"
                          [label]="i18n.t('tacho.inspectedOn')"
                          [hint]="i18n.t('tacho.inspectedHint')"
                          [max]="list.today"
                          [value]="draft().inspectedOn"
                          (valueChange)="set('inspectedOn', $event)"
                        />
                      }
                      <p>
                        <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                          {{ i18n.t('common.save') }}
                        </button>
                        <button type="button" class="btn btn-secondary" (click)="open.set(null)">
                          {{ i18n.t('common.cancel') }}
                        </button>
                      </p>
                    </form>
                  }
                </div>
                @if (session.isAdmin() && open() !== line.vehicleId) {
                  <div class="row-actions">
                    @if (line.tachograph?.needed) {
                      <button
                        type="button"
                        class="btn btn-primary"
                        [disabled]="run.busy()"
                        [attr.aria-label]="i18n.t('tacho.downloadedToday') + ': ' + name(line)"
                        (click)="downloaded(line, list.today)"
                      >
                        {{ i18n.t('tacho.downloadedToday') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + name(line)"
                      (click)="edit(line)"
                    >
                      {{ i18n.t('siteCondition.change') }}
                    </button>
                  </div>
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('tacho.none') }}</li>
            }
          </ul>
        </section>
        @if (session.isAdmin()) {
          <flie-driver-cards />
        }
        <p class="small">{{ i18n.t('tacho.also') }}</p>
        <p class="muted small">{{ i18n.t('tacho.law') }}</p>
      }
    </div>
  `,
})
export default class Tachographs implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  protected readonly list = signal<TachographList | null>(null);
  protected readonly run = new PageRun(this.i18n, async () => {
    this.list.set(await this.api.get<TachographList>('/vehicle-tachographs'));
  });
  protected readonly open = signal<string | null>(null);
  protected readonly draft = signal(DRAFT);

  ngOnInit(): void {
    void this.run.refresh();
  }

  protected name({ label, plate }: TachographLine): string {
    return plate === null ? label : `${label} (${plate})`;
  }
  protected answers(): { value: string; label: string }[] {
    return [
      { value: '', label: this.i18n.t('tacho.choose') },
      { value: 'yes', label: this.i18n.t('tacho.isNeeded') },
      { value: 'no', label: this.i18n.t('tacho.notNeeded') },
    ];
  }

  protected days(line: TachographLine, today: string): DayLine[] {
    const day = (
      last: string | null,
      kind: 'download' | 'inspection',
      next: (day: string) => string,
    ): DayLine => {
      if (last === null) return { text: this.i18n.t(`tacho.no-${kind}`), due: true };
      const state = dueState(next(last), kind, today);
      return {
        text: this.i18n.t(`tacho.${kind}-${state === 'past' ? 'past' : 'next'}` as MessageKey, {
          last: this.i18n.formatLocalDate(last),
          next: this.i18n.formatLocalDate(next(last)),
        }),
        due: state !== 'later',
      };
    };
    return [
      day(line.tachograph?.downloadedOn ?? null, 'download', nextDownload),
      day(line.tachograph?.inspectedOn ?? null, 'inspection', nextInspection),
    ];
  }

  protected set(field: keyof typeof DRAFT, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected edit({ vehicleId, tachograph }: TachographLine): void {
    this.open.set(vehicleId);
    this.draft.set({
      needed: tachograph === null ? '' : tachograph.needed ? 'yes' : 'no',
      downloadedOn: tachograph?.downloadedOn ?? '',
      inspectedOn: tachograph?.inspectedOn ?? '',
    });
  }

  private async store(
    line: TachographLine,
    fields: { needed: boolean; downloadedOn: string | null; inspectedOn: string | null },
  ): Promise<void> {
    const done = await this.run.do(
      () =>
        this.api.send('PUT', `/vehicles/${line.vehicleId}/tachograph`, {
          ...fields,
          version: line.tachograph?.version ?? 0,
        }),
      'records.saved',
    );
    if (done) this.open.set(null);
  }
  protected async save(event: Event, line: TachographLine): Promise<void> {
    event.preventDefault();
    const { needed, downloadedOn, inspectedOn } = this.draft();
    if (needed === '') return;
    await this.store(line, {
      needed: needed === 'yes',
      downloadedOn: downloadedOn || null,
      inspectedOn: inspectedOn || null,
    });
  }
  protected downloaded(line: TachographLine, today: string): void {
    void this.store(line, {
      needed: true,
      downloadedOn: today,
      inspectedOn: line.tachograph?.inspectedOn ?? null,
    });
  }
}
