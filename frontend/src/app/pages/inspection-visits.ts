import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { PageRun, RunMessage } from '../shared/page-run';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import { InspectionVisitForm } from './inspection-visit-form';
import {
  openLetterDay,
  visitState,
  type InspectionVisit,
  type InspectionVisitFields,
  type InspectionVisits,
  type ListedLine,
  type PlannedShift,
  type VisitLetter,
  type VisitLine,
  type VisitState,
} from './inspection-visit-rules';
import { dueText, itemText, letterLines, stopLines } from './inspection-visit-text';

const TONES: Readonly<Record<VisitState, string>> = {
  closed: 'active',
  done: 'active',
  open: 'pending',
  stopped: 'expired',
  overdue: 'expired',
};

/**
 * Visits by an inspectorate and what follows them (BC92, ADR 0159), for administrators, while the
 * company keeps them. Flie answers no inspectorate, removes no shift and never says that an order
 * to stop the work ended.
 */
@Component({
  selector: 'flie-inspection-visits',
  imports: [InspectionVisitForm, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .row-main {
      flex-basis: 20rem;
    }
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      padding: 0;
      list-style: none;
    }
    .thumbs li {
      display: grid;
      gap: 0.25rem;
    }
    .thumbs img {
      display: block;
      width: 96px;
      height: 96px;
      object-fit: cover;
      border-radius: 8px;
    }
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('sites.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('visitsBy.title') }}</h1>
        <p class="muted">{{ i18n.t('visitsBy.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (listed(); as listed) {
        @if (!listed.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('visitsBy.off') }}
            @if (listed.visits.length > 0) {
              {{ i18n.t('visitsBy.offLeft') }}
            }
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <p class="notice small" role="note">{{ i18n.t('visitsBy.never') }}</p>
        }
        @if (listed.enabled || listed.visits.length > 0) {
          <section class="card" aria-labelledby="visit-list">
            <h2 id="visit-list">{{ i18n.t('visitsBy.list') }}</h2>
            <ul class="rows">
              @for (visit of listed.visits; track visit.id) {
                <li class="row" data-visit>
                  <div class="row-main">
                    <span class="row-title">
                      {{ visit.siteLabel }}
                      <span class="badge" [attr.data-status]="status(visit).tone">{{
                        status(visit).text
                      }}</span>
                    </span>
                    <span class="row-meta">{{ meta(visit) }}</span>
                    @if (stopped(visit).length > 0) {
                      <ul class="notice small" data-stop>
                        @for (line of stopped(visit); track line) {
                          <li>{{ line }}</li>
                        }
                      </ul>
                    }
                    @if (visit.lines.length > 0) {
                      <ul class="small" data-lines>
                        @for (line of visit.lines; track line.id) {
                          <li>
                            {{ line.text }}: {{ due(line) }}
                            @if (placeOf(visit, line); as place) {
                              (<a [routerLink]="place.link" [fragment]="place.fragment">{{
                                place.label
                              }}</a
                              >)
                            }
                          </li>
                        }
                      </ul>
                    }
                    @for (letter of visit.letters; track letter.id) {
                      <ul class="small" data-letter>
                        @for (line of letterText(letter); track line) {
                          <li>{{ line }}</li>
                        }
                      </ul>
                    }
                    @if (visit.photos.length > 0) {
                      <ul class="thumbs">
                        @for (photo of visit.photos; track photo.id; let n = $index) {
                          <li>
                            <a [href]="url(visit, photo.id)" target="_blank" rel="noopener">
                              <img
                                [src]="url(visit, photo.id)"
                                [alt]="photoName(visit, photo.lineId, n)"
                                loading="lazy"
                              />
                            </a>
                            <button
                              type="button"
                              class="btn btn-secondary"
                              [disabled]="run.busy()"
                              [attr.aria-label]="
                                i18n.t('photos.remove') + ': ' + photoName(visit, photo.lineId, n)
                              "
                              (click)="removePhoto(visit, photo.id)"
                            >
                              {{ i18n.t('photos.remove') }}
                            </button>
                          </li>
                        }
                      </ul>
                    }
                    @if (shifts(); as shifts) {
                      @if (shifts.id === visit.id) {
                        <div data-shifts>
                          <h3>{{ i18n.t('visitsBy.shifts') }}</h3>
                          <ul class="small">
                            @for (shift of shifts.list; track $index) {
                              <li>{{ shiftText(shift) }}</li>
                            } @empty {
                              <li>{{ i18n.t('visitsBy.shiftsNone') }}</li>
                            }
                          </ul>
                          <p class="muted small">{{ i18n.t('visitsBy.shiftsHint') }}</p>
                        </div>
                      }
                    }
                  </div>
                  <div class="row-actions">
                    @if (listed.enabled) {
                      @if (visit.stop !== null && visit.stop.liftedOn === null) {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [disabled]="run.busy()"
                          [attr.aria-label]="named('visitsBy.shifts', visit)"
                          (click)="showShifts(visit)"
                        >
                          {{ i18n.t('visitsBy.shifts') }}
                        </button>
                      }
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="run.busy()"
                        [attr.aria-label]="named('visitsBy.edit', visit)"
                        (click)="edit(visit)"
                      >
                        {{ i18n.t('visitsBy.edit') }}
                      </button>
                      <label class="btn btn-secondary file-button">
                        {{ i18n.t('visitsBy.addPhoto') }}
                        <input
                          type="file"
                          accept="image/*"
                          [disabled]="run.busy()"
                          [attr.aria-label]="named('visitsBy.addPhoto', visit)"
                          (change)="addPhoto(visit, $event)"
                        />
                      </label>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="run.busy()"
                      [attr.aria-label]="named('records.remove', visit)"
                      (click)="remove(visit)"
                    >
                      {{ i18n.t('records.remove') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('visitsBy.none') }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('visitsBy.kept', { years: listed.years }) }}</p>
            <p class="muted small">{{ i18n.t('visitsBy.photoPrivacy') }}</p>
          </section>
        }
        @if (listed.enabled) {
          <section class="card" aria-labelledby="visit-form">
            <h2 id="visit-form" tabindex="-1">
              {{ i18n.t(editing() === null ? 'visitsBy.add' : 'visitsBy.change') }}
            </h2>
            <flie-inspection-visit-form
              [visit]="editing()"
              [sites]="sites()"
              [today]="today()"
              [busy]="run.busy()"
              (saved)="save($event)"
              (cancelled)="editing.set(null)"
            />
          </section>
          <p class="muted small">{{ i18n.t('visitsBy.law') }}</p>
        }
      }
    </div>
  `,
})
export class InspectionVisitsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly form = viewChild(InspectionVisitForm);

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly listed = signal<InspectionVisits | null>(null);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly editing = signal<InspectionVisit | null>(null);
  protected readonly shifts = signal<{ id: string; list: readonly PlannedShift[] } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The visit last sent and its id, so sending the same one again adds it once. */
  private sent: { readonly text: string; readonly id: string } | null = null;

  ngOnInit(): void {
    void this.run.do(async () => {
      const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
      this.sites.set(worksites);
    });
  }

  protected named(key: MessageKey, visit: InspectionVisit): string {
    const day = this.i18n.formatLocalDate(visit.visitedOn);
    return `${this.i18n.t(key)}: ${visit.siteLabel}, ${day}`;
  }

  protected status(visit: InspectionVisit): { readonly text: string; readonly tone: string } {
    const state = visitState(visit, this.today());
    const day = visit.closedOn === null ? '' : this.i18n.formatLocalDate(visit.closedOn);
    return { text: this.i18n.t(`visitsBy.status.${state}`, { day }), tone: TONES[state] };
  }

  protected meta(visit: InspectionVisit): string {
    return [
      this.i18n.formatLocalDate(visit.visitedOn),
      visit.authorityName ?? this.i18n.t(`visitsBy.authority.${visit.authority}`),
      visit.reference ?? '',
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected due(line: VisitLine): string {
    return dueText(line, this.today(), this.i18n);
  }
  protected letterText(letter: VisitLetter): readonly string[] {
    return letterLines(letter, this.i18n);
  }
  protected stopped(visit: InspectionVisit): readonly string[] {
    return stopLines(visit, this.today(), this.i18n);
  }

  protected placeOf(
    visit: InspectionVisit,
    line: ListedLine,
  ): { readonly link: string; readonly fragment?: string; readonly label: string } | null {
    if (line.place === null) return null;
    const site = `/sites/${visit.worksiteId}`;
    const links = {
      dossier: `${site}/inspection`,
      equipment: '/equipment-inspections',
      snags: site,
    };
    const link = links[line.place];
    if (line.itemId !== null && line.item !== null)
      return {
        link,
        fragment: `${line.place === 'snags' ? 'snag' : 'inspection'}-${line.itemId}`,
        label: itemText(line.item, this.i18n),
      };
    return { link, label: this.i18n.t(`visitsBy.place.${line.place}`) };
  }

  protected shiftText(shift: PlannedShift): string {
    return this.i18n.t('visitsBy.shiftLine', {
      day: this.i18n.formatLocalDate(shift.date),
      from: shift.startsAt,
      to: shift.endsAt,
      name: shift.workerName,
    });
  }

  protected url(visit: InspectionVisit, photoId: string): string {
    return `/api/v1/inspection-visits/${visit.id}/photos/${photoId}`;
  }

  protected photoName(visit: InspectionVisit, lineId: string | null, index: number): string {
    const name = this.i18n.t('visitsBy.photo', { number: index + 1 });
    const line = visit.lines.find(({ id }) => id === lineId);
    return line === undefined ? name : `${name}: ${line.text}`;
  }

  protected edit(visit: InspectionVisit): void {
    this.editing.set(visit);
    document.getElementById('visit-form')?.focus();
  }

  protected showShifts(visit: InspectionVisit): void {
    let list: readonly PlannedShift[] = [];
    void this.run
      .do(async () => {
        const path = `/inspection-visits/${visit.id}/shifts`;
        ({ shifts: list } = await this.api.get<{ shifts: PlannedShift[] }>(path));
      })
      .then((read) => {
        if (read) this.shifts.set({ id: visit.id, list });
      });
  }

  protected async save(fields: InspectionVisitFields): Promise<void> {
    const editing = this.editing();
    const text = JSON.stringify(fields);
    if (this.sent?.text !== text) this.sent = { text, id: crypto.randomUUID() };
    const { id } = this.sent;
    const saved = await this.run.do(
      () =>
        editing === null
          ? this.api.send('POST', '/inspection-visits', { id, ...fields })
          : this.api.send('PUT', `/inspection-visits/${editing.id}`, {
              ...fields,
              version: editing.version,
            }),
      'records.saved',
    );
    if (!saved) return;
    this.sent = null;
    this.editing.set(null);
    this.form()?.clear();
  }

  protected async addPhoto(visit: InspectionVisit, event: Event): Promise<void> {
    const field = event.target as HTMLInputElement;
    const picked = field.files?.[0];
    field.value = '';
    if (picked === undefined) return;
    let image: Blob;
    try {
      image = await resizeForUpload(picked);
    } catch {
      this.run.message.set({ text: this.i18n.t('photos.unreadable'), error: true });
      return;
    }
    await this.run.do(() =>
      this.api.send('PUT', this.photoPath(visit, crypto.randomUUID()), image),
    );
  }

  private photoPath(visit: InspectionVisit, photoId: string): string {
    return `/inspection-visits/${visit.id}/photos/${photoId}`;
  }

  protected removePhoto(visit: InspectionVisit, photoId: string): void {
    if (!window.confirm(this.i18n.t('visitsBy.confirmPhoto'))) return;
    void this.run.do(() => this.api.send('DELETE', this.photoPath(visit, photoId)));
  }

  protected remove(visit: InspectionVisit): void {
    const open = openLetterDay(visit, this.today());
    const question = this.i18n.t(
      open === null ? 'visitsBy.confirmRemove' : 'visitsBy.confirmOpen',
      { name: visit.siteLabel, day: open === null ? '' : this.i18n.formatLocalDate(open) },
    );
    if (!window.confirm(question)) return;
    void this.run.do(
      () => this.api.send('DELETE', `/inspection-visits/${visit.id}`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const listed = await this.api.get<InspectionVisits>('/inspection-visits');
    this.listed.set(listed);
    this.shifts.set(null);
    const id = this.editing()?.id;
    // The form fills in again only when somebody else saved another version.
    if (id !== undefined) this.editing.set(listed.visits.find((visit) => visit.id === id) ?? null);
  }
}
