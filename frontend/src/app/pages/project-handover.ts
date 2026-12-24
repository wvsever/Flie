import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project, WorkOrder, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { downloadCsv, HandoverText } from '../shared/handover-text';
import type { Snag } from '../shared/snags';
import { localToday } from '../shared/today';
import type { EnergyEvidence } from './energy-rules';
import { ProjectDocumentList } from './project-documents';
import { isDocumentId, type ProjectDocuments } from './project-document-rules';
import {
  documentLines,
  dossierChanges,
  dossierCsv,
  dossierLines,
  readDossierCsv,
  SECTIONS,
  sitesOf,
  type BookedMaterial,
  type DossierChange,
  type DossierLine,
} from './handover-rules';
import { HandoverSharing } from './handover-sharing';
import { LISTED, type ProjectCertificate } from './project-certificates';

interface Billable {
  readonly materials: readonly BookedMaterial[];
  readonly workOrders: readonly { readonly id: string; readonly signedVersion: number | null }[];
}
/** What `GET /projects/:id/billable` returns at most; the page says when a list is that long. */
const MOST_BOOKINGS = 500;
const MOST_ORDERS = 300;
/** Photo lists are read a few orders at a time. */
const AT_ONCE = 6;

/**
 * A project's handover dossier for administrators (BC40, ADR 0085): what Flie holds that belongs
 * in it, with what is not recorded named, as a file to download. A file downloaded earlier can be
 * compared on the device. Flie certifies nothing and does not say that a dossier is complete.
 */
@Component({
  selector: 'flie-project-handover',
  imports: [HandoverSharing, ProjectDocumentList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('handover.title') }}</h1>
        <p class="muted">{{ label() }}</p>
        <p class="muted">{{ i18n.t('handover.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (lines(); as lines) {
        @if (cut()) {
          <p class="notice">{{ i18n.t('handover.cut') }}</p>
        }
        <section class="card" aria-labelledby="handover-file">
          <h2 id="handover-file">{{ i18n.t('handover.file') }}</h2>
          <p>
            <button type="button" class="btn btn-primary" (click)="download(lines)">
              {{ i18n.t('handover.download') }}
            </button>
          </p>
          <div class="field">
            <label class="field-label" for="handover-earlier">{{
              i18n.t('handover.earlier')
            }}</label>
            <input
              id="handover-earlier"
              type="file"
              accept=".csv,text/csv"
              aria-describedby="handover-earlier-hint"
              (change)="compare($event, lines)"
            />
            <p id="handover-earlier-hint" class="small muted">
              {{ i18n.t('handover.earlierHint') }}
            </p>
          </div>
          <div aria-live="polite">
            @if (compareError(); as message) {
              <p class="notice notice-error">{{ message }}</p>
            }
            @if (changes(); as changes) {
              <p>
                <strong>{{ changesTitle(changes.length) }}</strong>
              </p>
              <ul class="rows">
                @for (
                  change of changes;
                  track change.kind + change.line.section + change.line.key
                ) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ text.name(change.line) }}</span>
                      <span class="row-meta">{{ text.change(change) }}</span>
                    </div>
                  </li>
                }
              </ul>
            }
          </div>
        </section>
        <flie-handover-sharing [projectId]="id()" [lines]="lines" [energy]="energy()" />
        @for (group of groups(); track group.section) {
          <section class="card" [attr.aria-label]="i18n.t(text.sectionKey(group.section))">
            <h2>{{ i18n.t(text.sectionKey(group.section)) }}</h2>
            <ul class="rows">
              @for (line of group.lines; track line.key) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ text.name(line) }}</span>
                    <span class="row-meta">{{ text.status(line) }}</span>
                  </div>
                </li>
              } @empty {
                @if (group.section !== 'documents') {
                  <li class="muted">{{ i18n.t('handover.none') }}</li>
                }
              }
            </ul>
            @if (group.section === 'documents') {
              <p class="small muted">{{ i18n.t('documents.hint') }}</p>
              <flie-project-documents
                [projectId]="id()"
                [stored]="documents()"
                (changed)="readDocuments()"
              />
            }
            @if (group.section === 'energy') {
              <p>
                <a [routerLink]="['/projects', id(), 'energy']">{{ i18n.t('energy.open') }}</a>
              </p>
            }
          </section>
        }
        <p class="small muted">{{ i18n.t('handover.notHeld') }}</p>
      } @else if (error() === null) {
        <p class="muted" role="status">{{ i18n.t('handover.loading') }}</p>
      }
    </div>
  `,
})
export class ProjectHandover implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly text = new HandoverText(this.i18n);
  protected readonly label = signal('');
  protected readonly lines = signal<readonly DossierLine[] | null>(null);
  /** Whether the company keeps energy evidence; the dossier leaves it out otherwise. */
  protected readonly energy = signal(false);
  protected readonly documents = signal<ProjectDocuments>({ documents: [], ready: false });
  protected readonly cut = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly compareError = signal<string | null>(null);
  protected readonly changes = signal<readonly DossierChange[] | null>(null);
  private readonly earlierDay = signal('');
  protected readonly groups = computed(() =>
    SECTIONS.filter((section) => section !== 'energy' || this.energy()).map((section) => ({
      section,
      // The list of documents below has the stored ones, each with its file.
      lines: (this.lines() ?? []).filter(
        (line) => line.section === section && !(section === 'documents' && isDocumentId(line.key)),
      ),
    })),
  );

  ngOnInit(): void {
    void this.load();
  }

  protected changesTitle(count: number): string {
    const day = this.text.day(this.earlierDay());
    return count === 0
      ? this.i18n.t('handover.same', { day })
      : this.i18n.t('handover.changes', { count, day });
  }

  /** Built on the device; nothing is sent. */
  protected download(lines: readonly DossierLine[]): void {
    const today = localToday(this.company.timeZone());
    const csv = dossierCsv(this.id(), today, lines);
    downloadCsv(csv, `flie-handover-${today}.csv`);
  }

  /** Reads the chosen file on the device and compares it with today's dossier. */
  protected async compare(event: Event, lines: readonly DossierLine[]): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.changes.set(null);
    this.compareError.set(null);
    if (file === undefined) return;
    const earlier = readDossierCsv(await file.text(), this.id());
    if (typeof earlier === 'string') {
      this.compareError.set(this.i18n.t(`handover.file.${earlier}`));
      return;
    }
    this.earlierDay.set(earlier.madeOn);
    this.changes.set(dossierChanges(earlier.lines, lines));
  }

  private async load(): Promise<void> {
    const project = `/projects/${this.id()}`;
    try {
      const [projects, sites, stored, billable, snags, energy, documents] = await Promise.all([
        this.api.get<{ projects: Project[] }>('/projects'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ certificates: ProjectCertificate[] }>(`${project}/certificates`),
        this.api.get<Billable>(`${project}/billable`),
        this.api.get<{ snags: Snag[] }>(`${project}/snags`),
        this.api.get<EnergyEvidence>(`${project}/energy-evidence`),
        this.api.get<ProjectDocuments>(`${project}/documents`),
      ]);
      this.label.set(projects.projects.find((one) => one.id === this.id())?.label ?? '');
      const lists = await Promise.all(
        sitesOf(sites.worksites, this.id()).map((site) =>
          this.api.get<{ workOrders: WorkOrder[] }>(`/worksites/${site.id}/work-orders`),
        ),
      );
      const workOrders = lists.flatMap((list) => list.workOrders);
      const photos = await this.photoCounts(workOrders);
      this.cut.set(
        billable.materials.length >= MOST_BOOKINGS || billable.workOrders.length >= MOST_ORDERS,
      );
      this.energy.set(energy.enabled);
      this.documents.set(documents);
      this.lines.set(
        dossierLines({
          certificates: stored.certificates,
          listed: LISTED,
          workOrders,
          signed: new Set(
            billable.workOrders
              .filter((order) => order.signedVersion !== null)
              .map((order) => order.id),
          ),
          photos,
          materials: billable.materials,
          energy: energy.enabled ? (energy.file?.parts ?? []) : [],
          documents: documents.documents,
          snags: snags.snags,
        }),
      );
    } catch (error: unknown) {
      // A dossier with a list missing would look complete, so none is shown.
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** After a document was added or removed: only its part of the dossier changes. */
  protected async readDocuments(): Promise<void> {
    try {
      const stored = await this.api.get<ProjectDocuments>(`/projects/${this.id()}/documents`);
      this.documents.set(stored);
      this.lines.update((lines) => {
        if (lines === null) return null;
        const others = lines.filter(({ section }) => section !== 'documents');
        const at = others.findIndex(({ section }) => section === 'snags');
        const before = at === -1 ? others : others.slice(0, at);
        return [...before, ...documentLines(stored.documents), ...others.slice(before.length)];
      });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  private async photoCounts(orders: readonly WorkOrder[]): Promise<Map<string, number>> {
    const counts = new Map<string, number>();
    for (let from = 0; from < orders.length; from += AT_ONCE)
      await Promise.all(
        orders.slice(from, from + AT_ONCE).map(async (order) => {
          const { photos } = await this.api.get<{ photos: unknown[] }>(
            `/work-orders/${order.id}/photos`,
          );
          counts.set(order.id, photos.length);
        }),
      );
    return counts;
  }
}
