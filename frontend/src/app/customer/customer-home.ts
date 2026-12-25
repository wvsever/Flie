import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '../api/api';
import { CustomerApi } from '../api/customers';
import type { CustomerPhoto, CustomerVisit, VisitSlot, VisitWindow } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { CustomerSession } from '../session/customer-session';
import { afterPaint } from '../shared/focus';
import { localToday } from '../shared/today';
import { formatVisitDate } from '../shared/visit-format';
import { CustomerDefects } from './customer-defects';
import { CustomerExtras } from './customer-extras';
import { CustomerHandover } from './customer-handover';
import { SharedPhotoGrid, type PhotoLoader } from './shared-photo-grid';

interface ProjectVisits {
  readonly id: string;
  readonly label: string;
  readonly visits: readonly CustomerVisit[];
  readonly photos: readonly CustomerPhoto[];
  readonly loadPhoto: PhotoLoader;
}

/**
 * What a customer sees (ADR 0029): their projects and, for each, the visits the office confirmed,
 * with what to prepare, the progress photos and handover file it shared, and extra work to approve.
 * Only what the server sends a customer is shown: never workers, hours, costs or addresses.
 */
@Component({
  selector: 'flie-customer-home',
  imports: [CustomerDefects, CustomerExtras, CustomerHandover, SharedPhotoGrid],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .visit {
      display: grid;
      gap: 0.5rem;
    }

    .visit h3 {
      margin: 0;
      font-size: 1.0625rem;
      overflow-wrap: anywhere;
    }

    .visit p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .visit-cancelled h3 {
      color: var(--muted);
      text-decoration: line-through;
    }

    .visit-prepare {
      padding: 0.75rem;
      border-radius: 8px;
      background: var(--surface-2);
    }

    textarea {
      width: 100%;
      padding: 0.5rem 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('customerArea.title') }}</h1>
        <p class="muted">{{ i18n.t('customerArea.intro', { company: company.name() }) }}</p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (loaded() && projects().length === 0) {
        <p class="muted">{{ i18n.t('customerArea.noProjects', { company: company.name() }) }}</p>
      }

      @for (project of projects(); track project.id) {
        <section class="stack" [attr.aria-labelledby]="'project-' + project.id">
          <h2 [id]="'project-' + project.id">{{ project.label }}</h2>
          <flie-customer-extras [projectId]="project.id" />
          @if (project.visits.length === 0) {
            <p class="muted">{{ i18n.t('customerArea.noVisits') }}</p>
          }
          @for (visit of project.visits; track visit.id) {
            <article
              class="card visit"
              [class.visit-cancelled]="visit.state === 'cancelled'"
              [attr.aria-labelledby]="'visit-' + visit.id"
            >
              <h3 [id]="'visit-' + visit.id">{{ slot(visit, true) }}</h3>
              <p>
                <span class="badge" [attr.data-status]="visit.state">{{
                  i18n.t(stateKey(visit))
                }}</span>
                <span class="muted"> · {{ visit.siteLabel }}</span>
              </p>
              @if (visit.movedFrom; as from) {
                <p>
                  {{
                    i18n.t('customerArea.movedFrom', {
                      from: slot(from, false),
                      to: slot(visit, false),
                    })
                  }}
                </p>
              }
              @if (visit.prepareNote && visit.state === 'confirmed') {
                <div class="visit-prepare">
                  <p>
                    <strong>{{ i18n.t('customerArea.prepare') }}</strong>
                  </p>
                  <p>{{ visit.prepareNote }}</p>
                </div>
              }
              @if (visit.myFlag; as flag) {
                <p [attr.role]="justSent() === visit.id ? 'status' : null">
                  {{
                    i18n.t('customerArea.flagged', {
                      date: i18n.formatDate(flag.createdAt, company.timeZone(), 'short'),
                    })
                  }}
                  “{{ flag.note }}”
                </p>
              } @else if (canFlag(visit)) {
                @if (flagging() === visit.id) {
                  <form class="form" (submit)="sendFlag($event, visit)">
                    <div class="field">
                      <label class="field-label" [for]="'flag-note-' + visit.id">{{
                        i18n.t('customerArea.flagNote')
                      }}</label>
                      <textarea
                        [id]="'flag-note-' + visit.id"
                        rows="3"
                        maxlength="500"
                        required
                        [attr.aria-describedby]="'flag-hint-' + visit.id"
                        [value]="flagNote()"
                        (input)="flagNote.set($any($event.target).value)"
                      ></textarea>
                      <p [id]="'flag-hint-' + visit.id" class="muted small">
                        {{ i18n.t('customerArea.flagHint') }}
                      </p>
                    </div>
                    <div class="form-row">
                      <button
                        type="submit"
                        class="btn btn-primary"
                        [disabled]="busy() || flagNote().trim() === ''"
                      >
                        {{ i18n.t('customerArea.flagSend') }}
                      </button>
                      <button type="button" class="btn btn-secondary" (click)="closeFlag(visit)">
                        {{ i18n.t('common.cancel') }}
                      </button>
                    </div>
                  </form>
                } @else {
                  <div>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [id]="'flag-open-' + visit.id"
                      [attr.aria-describedby]="'visit-' + visit.id"
                      [disabled]="busy()"
                      (click)="openFlag(visit)"
                    >
                      {{ i18n.t('customerArea.cantBeThere') }}
                    </button>
                  </div>
                }
              }
            </article>
          }
          <flie-customer-defects [projectId]="project.id" />
          <flie-customer-handover [projectId]="project.id" />
          <h3 [id]="'photos-' + project.id">{{ i18n.t('sharedPhotos.title') }}</h3>
          <flie-shared-photo-grid [photos]="project.photos" [load]="project.loadPhoto" />
        </section>
      }
    </div>
  `,
})
export class CustomerHome implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);
  private readonly session = inject(CustomerSession);
  private readonly router = inject(Router);

  protected readonly projects = signal<ProjectVisits[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly flagging = signal<string | null>(null);
  protected readonly flagNote = signal('');
  /** The visit whose flag was just sent, announced to screen readers. */
  protected readonly justSent = signal<string | null>(null);
  /** Kept until the flag is recorded, so a retry after a lost answer is the same request. */
  private flagId = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(() => this.load());
  }

  private async load(): Promise<void> {
    const projects = await this.api.customerProjects();
    const withVisits = await Promise.all(
      projects.map(async (project) => {
        const [visits, photos] = await Promise.all([
          this.api.customerVisits(project.id),
          this.api.customerPhotos(project.id),
        ]);
        const loadPhoto: PhotoLoader = (photoId) => this.api.customerPhoto(project.id, photoId);
        return { ...project, visits, photos, loadPhoto };
      }),
    );
    this.projects.set(withVisits);
    this.loaded.set(true);
  }

  protected slot(slot: VisitSlot, year: boolean): string {
    return this.i18n.t('customerArea.slot', {
      date: formatVisitDate(slot.date, this.i18n.locale(), { year }),
      window: this.i18n.t(this.windowKey(slot.window)),
    });
  }

  private windowKey(window: VisitWindow): MessageKey {
    return `customerArea.window.${window}`;
  }

  protected stateKey(visit: CustomerVisit): MessageKey {
    return `customerArea.state.${visit.state}`;
  }

  /** The server decides; this only hides the action where it cannot apply. */
  protected canFlag(visit: CustomerVisit): boolean {
    return visit.state === 'confirmed' && visit.myFlag === null && visit.date >= this.today();
  }

  protected openFlag(visit: CustomerVisit): void {
    this.flagNote.set('');
    this.flagId = crypto.randomUUID();
    this.flagging.set(visit.id);
    afterPaint(() => document.getElementById(`flag-note-${visit.id}`)?.focus());
  }

  protected closeFlag(visit: CustomerVisit): void {
    this.flagging.set(null);
    afterPaint(() => document.getElementById(`flag-open-${visit.id}`)?.focus());
  }

  protected async sendFlag(event: Event, visit: CustomerVisit): Promise<void> {
    event.preventDefault();
    const note = this.flagNote().trim();
    if (note === '') return;
    await this.run(async () => {
      const flag = await this.api.flagVisit(visit.id, { id: this.flagId, note });
      this.projects.update((projects) =>
        projects.map((project) => ({
          ...project,
          visits: project.visits.map((item) =>
            item.id === visit.id
              ? { ...item, myFlag: { note: flag.note, createdAt: flag.createdAt } }
              : item,
          ),
        })),
      );
      this.flagging.set(null);
      this.justSent.set(visit.id);
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 401) {
        // The session ended (signed out elsewhere, or deactivated): sign in again.
        this.session.forget();
        await this.router.navigate(['/sign-in']);
        return;
      }
      this.error.set(this.i18n.t(this.errorKey(error)));
      if (error instanceof ApiError && (error.status === 409 || error.status === 404)) {
        this.flagging.set(null);
        await this.load().catch(() => undefined);
      }
    } finally {
      this.busy.set(false);
    }
  }

  private errorKey(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    if (error.status === 409) return 'customerArea.flagAlready';
    if (error.status === 404) return 'customerArea.gone';
    return error.messageKey();
  }
}
