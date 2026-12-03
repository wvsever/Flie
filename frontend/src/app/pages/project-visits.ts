import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CustomerApi } from '../api/customers';
import {
  VISIT_WINDOWS,
  type StaffVisit,
  type StaffVisitFlag,
  type VisitAction,
  type VisitSlot,
  type VisitWindow,
  type Worksite,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { formatVisitDate } from '../shared/visit-format';
import { ProjectLinks } from './project-links';

type Panel = { readonly visitId: string; readonly kind: 'move' | 'note' } | null;

/**
 * Customer visits of a project (ADR 0029): what a customer sees once the office confirms them.
 * Administrators manage them; a supervisor of the project's site reads them.
 */
@Component({
  selector: 'flie-project-visits',
  imports: [ProjectLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    textarea {
      width: 100%;
      padding: 0.5rem 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
    }

    .visit {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }

    .visit:first-child {
      border-top: 0;
    }

    .visit p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .visit-flag {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem;
      border-radius: 8px;
      background: var(--danger-soft);
    }

    .visit-flag p {
      color: var(--text);
    }

    .visit-state {
      margin: 0;
      padding: 0;
      border: 0;
    }
  `,
  template: `
    <section class="card" aria-labelledby="visits-heading">
      <h2 id="visits-heading">{{ i18n.t('visits.title') }}</h2>
      <p class="muted small">{{ i18n.t('visits.intro') }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (loaded() && visits().length === 0) {
        <p class="muted">{{ i18n.t('visits.none') }}</p>
      }
      <ul class="rows">
        @for (visit of visits(); track visit.id) {
          <li
            class="visit"
            [class.row-inactive]="visit.state === 'done' || visit.state === 'cancelled'"
          >
            <div class="row-main">
              <span class="row-title">{{ slot(visit) }}</span>
              <span class="row-meta">
                <span class="badge" [attr.data-status]="visit.state">{{
                  i18n.t(stateKey(visit))
                }}</span>
                · {{ visit.siteLabel }}
                @if (visit.state === 'planned') {
                  · {{ i18n.t('visits.notShown') }}
                }
              </span>
            </div>
            @if (visit.movedFrom; as from) {
              <p class="muted small">{{ i18n.t('visits.movedFrom', { slot: slot(from) }) }}</p>
            }
            @if (visit.prepareNote) {
              <p>
                <strong>{{ i18n.t('visits.prepare') }}:</strong> {{ visit.prepareNote }}
              </p>
            }
            @for (flag of openFlags(visit); track flag.id) {
              <div class="visit-flag">
                <p>
                  <strong>{{ i18n.t('visits.flag', { name: flag.customerName }) }}</strong>
                  · {{ i18n.formatDate(flag.createdAt, company.timeZone(), 'short') }}
                </p>
                <p>{{ flag.note }}</p>
                @if (canManage()) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="resolve(flag)"
                    >
                      {{ i18n.t('visits.resolve') }}
                    </button>
                  </div>
                }
              </div>
            }

            @if (canManage() && (visit.state === 'planned' || visit.state === 'confirmed')) {
              @if (panel()?.visitId === visit.id && panel()?.kind === 'move') {
                <form class="form" (submit)="move($event, visit)">
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" [for]="'move-date-' + visit.id">{{
                        i18n.t('visits.newDate')
                      }}</label>
                      <input
                        [id]="'move-date-' + visit.id"
                        type="date"
                        required
                        [value]="moveDate()"
                        (input)="moveDate.set($any($event.target).value)"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'move-window-' + visit.id">{{
                        i18n.t('visits.window')
                      }}</label>
                      <select
                        [id]="'move-window-' + visit.id"
                        (change)="moveWindow.set($any($event.target).value)"
                      >
                        @for (window of windows; track window) {
                          <option [value]="window" [selected]="window === moveWindow()">
                            {{ i18n.t(windowKey(window)) }}
                          </option>
                        }
                      </select>
                    </div>
                  </div>
                  <div class="form-row">
                    <button
                      type="submit"
                      class="btn btn-primary"
                      [disabled]="
                        busy() ||
                        moveDate() === '' ||
                        (moveDate() === visit.date && moveWindow() === visit.window)
                      "
                    >
                      {{ i18n.t('visits.move') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="panel.set(null)">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </div>
                </form>
              } @else if (panel()?.visitId === visit.id && panel()?.kind === 'note') {
                <form class="form" (submit)="saveNote($event, visit)">
                  <div class="field">
                    <label class="field-label" [for]="'note-' + visit.id">{{
                      i18n.t('visits.note')
                    }}</label>
                    <textarea
                      [id]="'note-' + visit.id"
                      rows="2"
                      maxlength="500"
                      [value]="noteText()"
                      (input)="noteText.set($any($event.target).value)"
                    ></textarea>
                  </div>
                  <div class="form-row">
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('common.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="panel.set(null)">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </div>
                </form>
              } @else {
                <div class="row-actions">
                  @if (visit.state === 'planned') {
                    <button
                      type="button"
                      class="btn btn-primary"
                      [disabled]="busy()"
                      (click)="act(visit, { type: 'confirm' })"
                    >
                      {{ i18n.t('visits.confirm') }}
                    </button>
                  }
                  @if (visit.state === 'confirmed') {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="act(visit, { type: 'done' })"
                    >
                      {{ i18n.t('visits.done') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('visits.moveFor', { slot: slot(visit) })"
                    (click)="openMove(visit)"
                  >
                    {{ i18n.t('visits.move') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('visits.editNoteFor', { slot: slot(visit) })"
                    (click)="openNote(visit)"
                  >
                    {{ i18n.t('visits.editNote') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-danger"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('visits.cancelFor', { slot: slot(visit) })"
                    (click)="cancel(visit)"
                  >
                    {{ i18n.t('visits.cancel') }}
                  </button>
                </div>
              }
            }
          </li>
        }
      </ul>

      @if (canManage() && siteActive()) {
        <form class="form" (submit)="add($event)" aria-labelledby="visit-add-heading">
          <h3 id="visit-add-heading">{{ i18n.t('visits.add') }}</h3>
          @if (projectSites().length > 1) {
            <div class="field">
              <label class="field-label" for="visit-site">{{ i18n.t('visits.site') }}</label>
              <select id="visit-site" (change)="addSite.set($any($event.target).value)">
                @for (site of projectSites(); track site.id) {
                  <option [value]="site.id" [selected]="site.id === addSite()">
                    {{ site.label }}
                  </option>
                }
              </select>
            </div>
          }
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="visit-date">{{ i18n.t('visits.date') }}</label>
              <input
                id="visit-date"
                type="date"
                required
                [min]="today()"
                [value]="addDate()"
                (input)="addDate.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="visit-window">{{ i18n.t('visits.window') }}</label>
              <select id="visit-window" (change)="addWindow.set($any($event.target).value)">
                @for (window of windows; track window) {
                  <option [value]="window" [selected]="window === addWindow()">
                    {{ i18n.t(windowKey(window)) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="visit-note">{{ i18n.t('visits.note') }}</label>
            <textarea
              id="visit-note"
              rows="2"
              maxlength="500"
              aria-describedby="visit-note-hint"
              [value]="addNote()"
              (input)="addNote.set($any($event.target).value)"
            ></textarea>
            <p id="visit-note-hint" class="muted small">{{ i18n.t('visits.noteHint') }}</p>
          </div>
          <fieldset class="visit-state">
            <legend class="field-label">{{ i18n.t('visits.showCustomer') }}</legend>
            <label class="choice">
              <input
                type="radio"
                name="visit-state"
                value="planned"
                [checked]="addState() === 'planned'"
                (change)="addState.set('planned')"
              />
              {{ i18n.t('visits.addPlanned') }}
            </label>
            <label class="choice">
              <input
                type="radio"
                name="visit-state"
                value="confirmed"
                [checked]="addState() === 'confirmed'"
                (change)="addState.set('confirmed')"
              />
              {{ i18n.t('visits.addConfirmed') }}
            </label>
          </fieldset>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || addDate() === '' || addSite() === ''"
          >
            {{ i18n.t('visits.addButton') }}
          </button>
        </form>
      }

      @if (canManage()) {
        <flie-project-links [projectId]="projectId()" [projectActive]="siteActive()" />
      }
    </section>
  `,
})
export class ProjectVisits {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly customerApi = inject(CustomerApi);

  readonly projectId = input.required<string>();
  /** The site whose page shows the section; new visits default to it. */
  readonly siteId = input.required<string>();
  /** Administrators manage visits; supervisors only read them. */
  readonly canManage = input(false);
  readonly siteActive = input(true);

  protected readonly windows = VISIT_WINDOWS;
  protected readonly visits = signal<StaffVisit[]>([]);
  protected readonly sites = signal<Worksite[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The project's active sites a visit can be on; the current site when the list is not known. */
  protected readonly projectSites = computed(() =>
    this.sites().filter((site) => site.projectId === this.projectId() && site.state === 'active'),
  );

  protected readonly panel = signal<Panel>(null);
  protected readonly moveDate = signal('');
  protected readonly moveWindow = signal<VisitWindow>('morning');
  protected readonly noteText = signal('');

  protected readonly addSite = signal('');
  protected readonly addDate = signal('');
  protected readonly addWindow = signal<VisitWindow>('morning');
  protected readonly addNote = signal('');
  protected readonly addState = signal<'planned' | 'confirmed'>('planned');
  private addId = crypto.randomUUID();

  constructor() {
    effect(() => {
      const projectId = this.projectId();
      const siteId = this.siteId();
      untracked(() => {
        this.addSite.set(siteId);
        void this.run(() => this.load(projectId));
      });
    });
  }

  private async load(projectId: string = this.projectId()): Promise<void> {
    const [visits, sites] = await Promise.all([
      this.customerApi.projectVisits(projectId),
      this.canManage()
        ? this.api.get<{ worksites: Worksite[] }>('/worksites')
        : Promise.resolve({ worksites: [] }),
    ]);
    this.visits.set(visits);
    this.sites.set(sites.worksites);
    this.loaded.set(true);
  }

  protected slot(slot: VisitSlot): string {
    return this.i18n.t('visits.slot', {
      date: formatVisitDate(slot.date, this.i18n.locale(), { year: false }),
      window: this.i18n.t(this.windowKey(slot.window)),
    });
  }

  protected windowKey(window: VisitWindow): `visits.window.${VisitWindow}` {
    return `visits.window.${window}`;
  }

  protected stateKey(visit: StaffVisit): `visits.state.${StaffVisit['state']}` {
    return `visits.state.${visit.state}`;
  }

  protected openFlags(visit: StaffVisit): readonly StaffVisitFlag[] {
    return visit.flags.filter((flag) => flag.resolvedAt === null);
  }

  protected openMove(visit: StaffVisit): void {
    this.moveDate.set(visit.date);
    this.moveWindow.set(visit.window);
    this.panel.set({ visitId: visit.id, kind: 'move' });
  }

  protected openNote(visit: StaffVisit): void {
    this.noteText.set(visit.prepareNote ?? '');
    this.panel.set({ visitId: visit.id, kind: 'note' });
  }

  protected async move(event: Event, visit: StaffVisit): Promise<void> {
    event.preventDefault();
    await this.act(visit, { type: 'move', date: this.moveDate(), window: this.moveWindow() });
  }

  protected async saveNote(event: Event, visit: StaffVisit): Promise<void> {
    event.preventDefault();
    const note = this.noteText().trim();
    await this.act(visit, { type: 'editNote', prepareNote: note === '' ? null : note });
  }

  protected async cancel(visit: StaffVisit): Promise<void> {
    if (!window.confirm(this.i18n.t('visits.confirmCancel', { slot: this.slot(visit) }))) return;
    await this.act(visit, { type: 'cancel' });
  }

  protected async act(visit: StaffVisit, action: VisitAction): Promise<void> {
    await this.run(async () => {
      const updated = await this.customerApi.visitAction(visit.id, {
        mutationId: crypto.randomUUID(),
        expectedVersion: visit.version,
        action,
      });
      this.visits.update((list) => list.map((item) => (item.id === updated.id ? updated : item)));
      this.panel.set(null);
    });
  }

  protected async resolve(flag: StaffVisitFlag): Promise<void> {
    await this.run(async () => {
      await this.customerApi.resolveFlag(flag.id, crypto.randomUUID());
      await this.load();
    });
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const note = this.addNote().trim();
    await this.run(async () => {
      await this.customerApi.createVisit(this.projectId(), {
        id: this.addId,
        worksiteId: this.addSite(),
        date: this.addDate(),
        window: this.addWindow(),
        prepareNote: note === '' ? null : note,
        state: this.addState(),
      });
      this.addId = crypto.randomUUID();
      this.addDate.set('');
      this.addNote.set('');
      await this.load();
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(
        this.i18n.t(
          error instanceof ApiError
            ? error.status === 404
              ? 'visits.gone'
              : error.messageKey()
            : 'error.generic',
        ),
      );
      if (error instanceof ApiError && (error.status === 409 || error.status === 404))
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}
