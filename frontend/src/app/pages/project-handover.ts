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
import type { MessageKey } from '../i18n/messages';
import type { Snag } from '../shared/snags';
import { localToday } from '../shared/today';
import {
  dossierChanges,
  dossierCsv,
  dossierLines,
  readDossierCsv,
  SECTIONS,
  sitesOf,
  type BookedMaterial,
  type DossierChange,
  type DossierLine,
  type Section,
} from './handover-rules';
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
  imports: [RouterLink],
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
                      <span class="row-title">{{ name(change.line) }}</span>
                      <span class="row-meta">{{ changeText(change) }}</span>
                    </div>
                  </li>
                }
              </ul>
            }
          </div>
        </section>
        @for (group of groups(); track group.section) {
          <section class="card" [attr.aria-label]="i18n.t(sectionKey(group.section))">
            <h2>{{ i18n.t(sectionKey(group.section)) }}</h2>
            <ul class="rows">
              @for (line of group.lines; track line.key) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ name(line) }}</span>
                    <span class="row-meta">{{ status(line) }}</span>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('handover.none') }}</li>
              }
            </ul>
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

  protected readonly label = signal('');
  protected readonly lines = signal<readonly DossierLine[] | null>(null);
  protected readonly cut = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly compareError = signal<string | null>(null);
  protected readonly changes = signal<readonly DossierChange[] | null>(null);
  private readonly earlierDay = signal('');
  protected readonly groups = computed(() =>
    SECTIONS.map((section) => ({
      section,
      lines: (this.lines() ?? []).filter((line) => line.section === section),
    })),
  );

  ngOnInit(): void {
    void this.load();
  }

  protected sectionKey(section: Section): MessageKey {
    return `handover.section.${section}`;
  }

  /** A listed certificate shows its name; everything else is as somebody wrote it. */
  protected name(line: DossierLine): string {
    if (line.section !== 'certificates') return line.name;
    const [, kind = '', label = ''] = /^([a-z-]+)(?:: ([^]*))?$/.exec(line.name) ?? [];
    const known = [...LISTED, 'warranty', 'other'].includes(kind);
    if (!known) return line.name;
    const text = this.i18n.t(`certificates.kind.${kind}` as MessageKey);
    return label === '' ? text : this.i18n.t('certificates.named', { kind: text, label });
  }

  protected status(line: DossierLine): string {
    switch (line.section) {
      case 'photos':
        return this.i18n.t('handover.photos', { count: line.detail });
      case 'materials':
        return `${line.detail.replace('.', this.decimal())} ${this.word('materials.unit', line.state)}`;
      case 'work':
        return `${this.word('workOrderState', line.state)} · ${this.day(line.detail)}`;
      case 'snags':
        return this.word('snags.state', line.state);
      default:
        return [this.word('handover.state', line.state), ...line.detail.split(' · ')]
          .filter((part) => part !== '')
          .map((part) => this.day(part))
          .join(' · ');
    }
  }

  protected changesTitle(count: number): string {
    const day = this.day(this.earlierDay());
    return count === 0
      ? this.i18n.t('handover.same', { day })
      : this.i18n.t('handover.changes', { count, day });
  }

  protected changeText(change: DossierChange): string {
    const now = this.status(change.line);
    if (change.kind === 'added') return this.i18n.t('handover.added', { now });
    if (change.before === null) return this.i18n.t('handover.gone', { before: now });
    const renamed = this.name(change.before) !== this.name(change.line);
    const before = this.status(change.before);
    return this.i18n.t('handover.changed', {
      before: renamed ? `${this.name(change.before)}, ${before}` : before,
      now,
    });
  }

  /** Built on the device; nothing is sent. */
  protected download(lines: readonly DossierLine[]): void {
    const today = localToday(this.company.timeZone());
    const csv = dossierCsv(this.id(), today, lines);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-handover-${today}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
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

  private decimal(): string {
    return (1.5).toLocaleString(this.i18n.locale()).charAt(1);
  }

  private day(value: string): string {
    return /^\d{4}-\d\d-\d\d$/.test(value) ? this.i18n.formatLocalDate(value) : value;
  }

  /** The words for a code; a code an edited file made up shows as it is. */
  private word(prefix: string, code: string): string {
    const key = `${prefix}.${code}`;
    const text = this.i18n.t(key as MessageKey);
    return text === key ? code : text;
  }

  private async load(): Promise<void> {
    const project = `/projects/${this.id()}`;
    try {
      const [projects, sites, stored, billable, snags] = await Promise.all([
        this.api.get<{ projects: Project[] }>('/projects'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ certificates: ProjectCertificate[] }>(`${project}/certificates`),
        this.api.get<Billable>(`${project}/billable`),
        this.api.get<{ snags: Snag[] }>(`${project}/snags`),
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
          snags: snags.snags,
        }),
      );
    } catch (error: unknown) {
      // A dossier with a list missing would look complete, so none is shown.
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
