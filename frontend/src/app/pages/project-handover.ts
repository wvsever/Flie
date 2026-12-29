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
import type { Project, Signature, SignatureList, WorkOrder, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FileBundle, type Bundle, type BundleFile } from '../shared/file-bundle';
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
import { signatureSvg } from './signature-file';
import { LISTED, type ProjectCertificate } from './project-certificates';

interface Billable {
  readonly materials: readonly BookedMaterial[];
  readonly workOrders: readonly { readonly id: string; readonly signedVersion: number | null }[];
}
/** What `GET /projects/:id/billable` returns at most; the page says when a list is that long. */
const MOST_BOOKINGS = 500;
const MOST_ORDERS = 300;
/** What can come along in the one download, each as the dossier's own section. */
const BUNDLED = ['documents', 'photos', 'signatures'] as const;
type Bundled = (typeof BUNDLED)[number];
/** Photo and signature lists are read a few orders at a time. */
const AT_ONCE = 6;

/**
 * A project's handover dossier for administrators (BC40, ADR 0085): what Flie holds that belongs
 * in it, with what is not recorded named, as a file to download, alone or with the documents,
 * photos and signatures (ADR 0195). A file downloaded earlier can be
 * compared on the device. Flie certifies nothing and does not say that a dossier is complete.
 */
@Component({
  selector: 'flie-project-handover',
  imports: [FileBundle, HandoverSharing, ProjectDocumentList, RouterLink],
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
          <h3>{{ i18n.t('handover.bundle') }}</h3>
          <p>{{ i18n.t('handover.bundleHint') }}</p>
          <fieldset class="field">
            <legend class="field-label">{{ i18n.t('handover.bundleWith') }}</legend>
            @for (part of bundled; track part) {
              <label class="choice">
                <input
                  type="checkbox"
                  [id]="'bundle-' + part"
                  [checked]="chosen().has(part)"
                  (change)="choose(part, $any($event.target).checked)"
                />
                {{ i18n.t(text.sectionKey(part)) }}
              </label>
            }
          </fieldset>
          <flie-file-bundle [fileName]="bundleName()" [gather]="gather" />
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
                [sites]="sites()"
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
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly documents = signal<ProjectDocuments>({ documents: [], ready: false });
  protected readonly cut = signal(false);
  protected readonly bundled = BUNDLED;
  protected readonly chosen = signal<ReadonlySet<Bundled>>(new Set(BUNDLED));
  protected readonly bundleName = computed(
    () => `flie-handover-${localToday(this.company.timeZone())}.zip`,
  );
  /** The accepted orders the customer signed, and each order's photos, as read with the page. */
  private signedOrders: readonly WorkOrder[] = [];
  private photoLists: readonly {
    readonly order: WorkOrder;
    readonly ids: readonly string[];
  }[] = [];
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

  protected choose(part: Bundled, on: boolean): void {
    this.chosen.update(
      (chosen) => new Set(BUNDLED.filter((one) => (one === part ? on : chosen.has(one)))),
    );
  }

  /** The dossier and the files that belong to it, as the page shows them. */
  protected readonly gather = async (): Promise<Bundle> => {
    const chosen = this.chosen();
    const folder = (order: WorkOrder): string => `${order.plannedOn} ${order.title}`;
    const files: BundleFile[] = [];
    if (chosen.has('documents'))
      for (const { id, title } of this.documents().documents)
        files.push({
          section: 'documents',
          name: title,
          url: `/api/v1/project-documents/${id}/file`,
        });
    if (chosen.has('photos'))
      for (const { order, ids } of this.photoLists)
        for (const [at, id] of ids.entries())
          files.push({
            section: 'photos',
            folder: folder(order),
            name: String(at + 1).padStart(2, '0'),
            url: `/api/v1/work-orders/${order.id}/photos/${id}`,
          });
    if (chosen.has('signatures'))
      for (const { order, one } of await this.signatures())
        files.push({
          section: 'signatures',
          name: folder(order),
          extension: 'svg',
          text: signatureSvg({
            title: order.title,
            signerName: one.signerName,
            signedOn: this.i18n.formatLocalDate(
              localToday(this.company.timeZone(), new Date(one.signedAt)),
            ),
            strokes: one.strokes,
          }),
        });
    const today = localToday(this.company.timeZone());
    return {
      csv: { name: 'dossier.csv', text: dossierCsv(this.id(), today, this.lines() ?? []) },
      files,
    };
  };

  /** What the customer signed of each accepted order: its last completion only. */
  private async signatures(): Promise<{ order: WorkOrder; one: Signature }[]> {
    const lists = await inTurns(this.signedOrders, async (order) => {
      const { signatures } = await this.api.get<SignatureList>(
        `/work-orders/${order.id}/signatures`,
      );
      return signatures.filter(({ current }) => current).map((one) => ({ order, one }));
    });
    return lists.flat();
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
      this.sites.set(sitesOf(sites.worksites, this.id()));
      const lists = await Promise.all(
        this.sites().map((site) =>
          this.api.get<{ workOrders: WorkOrder[] }>(`/worksites/${site.id}/work-orders`),
        ),
      );
      const workOrders = lists.flatMap((list) => list.workOrders);
      this.photoLists = await inTurns(workOrders, async (order) => {
        const { photos } = await this.api.get<{ photos: { id: string }[] }>(
          `/work-orders/${order.id}/photos`,
        );
        return { order, ids: photos.map(({ id }) => id) };
      });
      const signed = new Set(
        billable.workOrders.filter((order) => order.signedVersion !== null).map(({ id }) => id),
      );
      this.signedOrders = workOrders.filter(({ id }) => signed.has(id));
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
          signed,
          photos: new Map(this.photoLists.map(({ order, ids }) => [order.id, ids.length])),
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
}

/** Runs over a list a few at a time, and keeps its order. */
async function inTurns<T, R>(items: readonly T[], read: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  for (let from = 0; from < items.length; from += AT_ONCE)
    results.push(...(await Promise.all(items.slice(from, from + AT_ONCE).map(read))));
  return results;
}
