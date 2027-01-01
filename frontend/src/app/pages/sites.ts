import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project, RecordState, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { keepSites, knownSites } from '../offline/known-sites';
import { Session } from '../session/session.service';
import { ListSearch } from '../shared/list-search';
import { matchesSearch } from '../shared/site-search';
import { ProjectCertificates } from './project-certificates';
import { ProjectPublicContract } from './project-public-contract';
import { ArchiveCheck } from './archive-check';
import { ProjectChain } from './project-chain';
import { ProjectScope } from './project-scope';
import { SitePermitReminder } from './site-permit-reminder';

/** Administrators manage projects and sites; supervisors see the sites they supervise today. */
@Component({
  selector: 'flie-sites',
  imports: [
    ArchiveCheck,
    ListSearch,
    RouterLink,
    ProjectCertificates,
    ProjectChain,
    ProjectPublicContract,
    ProjectScope,
    SitePermitReminder,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* Links that wrap on a phone stay large enough to touch apart. */
    .page-header a {
      display: inline-block;
      min-height: 1.75rem;
      margin-inline-end: 0.75rem;
    }
    /* A project's links sit under each other, so each is a full touch target. */
    .row-main > a.small {
      padding: 0.375rem 0;
    }
  `,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('sites.title') }}</h1>
        @if (!admin()) {
          <p class="muted">{{ i18n.t('sites.supervisedOnly') }}</p>
        }
        <a routerLink="/open-snags">{{ i18n.t('openSnags.title') }}</a>
        @if (choices().maintenanceRegister) {
          <a routerLink="/maintenance">{{ i18n.t('maintenance.title') }}</a>
        }
        @if (choices().afterSales) {
          <a routerLink="/after-sales">{{ i18n.t('afterSales.title') }}</a>
        }
        @if (choices().inspectionVisits) {
          <a routerLink="/inspection-visits">{{ i18n.t('visitsBy.title') }}</a>
        }
        @if (admin()) {
          <a routerLink="/held-amounts">{{ i18n.t('held.title') }}</a>
          <a routerLink="/project-costs">{{ i18n.t('costList.title') }}</a>
        }
      </header>

      <!-- Supervisors: the permits ending soon on their own sites (administrators see it on the
           Overview). -->
      @if (!admin()) {
        <flie-site-permit-reminder />
      }

      @if (offline()) {
        <p class="notice small" data-offline>{{ i18n.t('sites.offline') }}</p>
      }
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (admin()) {
        <div class="col col-side col-sticky">
          <section class="card" aria-labelledby="new-site-heading">
            <h2 id="new-site-heading">{{ i18n.t('sites.newSite') }}</h2>
            <form class="form" (submit)="createSite($event)">
              <div class="field">
                <label class="field-label" for="site-label">{{ i18n.t('sites.siteName') }}</label>
                <input
                  id="site-label"
                  required
                  maxlength="120"
                  [value]="siteLabel()"
                  (input)="siteLabel.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="site-address">{{ i18n.t('sites.address') }}</label>
                <input
                  id="site-address"
                  maxlength="300"
                  autocomplete="off"
                  [value]="siteAddress()"
                  (input)="siteAddress.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="site-project">{{ i18n.t('sites.project') }}</label>
                <select id="site-project" (change)="siteProject.set($any($event.target).value)">
                  <option value="" [selected]="siteProject() === ''">
                    {{ i18n.t('sites.noProject') }}
                  </option>
                  @for (project of activeProjects(); track project.id) {
                    <option [value]="project.id" [selected]="project.id === siteProject()">
                      {{ project.label }}
                    </option>
                  }
                </select>
              </div>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="busy() || siteLabel().trim() === ''"
              >
                {{ i18n.t('common.add') }}
              </button>
            </form>
          </section>
        </div>
      }

      <div class="col col-main">
        <section class="card" aria-labelledby="sites-heading">
          <h2 id="sites-heading">{{ i18n.t('sites.sites') }}</h2>
          @if (loaded() && worksites().length === 0 && !admin()) {
            <p class="muted">{{ i18n.t('sites.noneSupervised') }}</p>
          }
          <flie-list-search
            fieldId="sites-search"
            [hint]="i18n.t('sites.searchHint')"
            [shown]="shownSites().length"
            [total]="worksites().length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          <ul class="rows">
            @for (site of shownSites(); track site.id) {
              <li class="row" [class.row-inactive]="site.state === 'archived'">
                <div class="row-main">
                  <a class="row-title" [routerLink]="['/sites', site.id]">{{ site.label }}</a>
                  <span class="row-meta">
                    {{ site.address || '—' }}
                    @if (projectLabel(site); as label) {
                      · {{ label }}
                    }
                    @if (site.state === 'archived') {
                      ·
                      <span class="badge" data-status="archived">{{
                        i18n.recordState('archived')
                      }}</span>
                    }
                  </span>
                </div>
                @if (admin()) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="
                        site.state === 'active'
                          ? checking.set(site.id)
                          : setSiteState(site, 'active')
                      "
                    >
                      {{
                        site.state === 'active'
                          ? i18n.t('common.archive')
                          : i18n.t('common.restore')
                      }}
                    </button>
                  </div>
                  @if (checking() === site.id) {
                    <flie-archive-check
                      of="worksites"
                      [id]="site.id"
                      [name]="site.label"
                      (cancelled)="checking.set(null)"
                      (confirmed)="setSiteState(site, 'archived')"
                    />
                  }
                }
              </li>
            }
          </ul>
          @if (admin()) {
            <p class="muted small">{{ i18n.t('sites.archived') }}</p>
          }
        </section>

        @if (admin()) {
          <section class="card" aria-labelledby="projects-heading">
            <h2 id="projects-heading">{{ i18n.t('sites.projects') }}</h2>
            <form class="form-row" (submit)="createProject($event)">
              <div class="field grow">
                <label class="field-label" for="project-label">{{
                  i18n.t('sites.projectName')
                }}</label>
                <input
                  id="project-label"
                  required
                  maxlength="120"
                  [value]="projectLabelInput()"
                  (input)="projectLabelInput.set($any($event.target).value)"
                />
              </div>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="busy() || projectLabelInput().trim() === ''"
              >
                {{ i18n.t('sites.newProject') }}
              </button>
            </form>
            <ul class="rows">
              @for (project of projects(); track project.id) {
                <li class="row" [class.row-inactive]="project.state === 'archived'">
                  <div class="row-main">
                    <span class="row-title"
                      >{{ project.label }}
                      <span class="badge" [attr.data-status]="project.state">{{
                        i18n.recordState(project.state)
                      }}</span></span
                    >
                    @if (project.state === 'active') {
                      <flie-project-scope
                        #scope
                        [project]="project"
                        (saved)="replaceProject($event)"
                      />
                      <flie-project-chain
                        [project]="project"
                        [flemishSites]="flemishSites().get(project.id) ?? []"
                        (chainRead)="scope.useChain($event)"
                      />
                      <flie-project-certificates [project]="project" />
                      <a class="small" [routerLink]="['/projects', project.id, 'handover']">{{
                        i18n.t('handover.open')
                      }}</a>
                      <a class="small" [routerLink]="['/projects', project.id, 'acceptance']">{{
                        i18n.t('acceptance.title')
                      }}</a>
                      <a class="small" [routerLink]="['/projects', project.id, 'costs']">{{
                        i18n.t('costs.title')
                      }}</a>
                      <a class="small" [routerLink]="['/projects', project.id, 'term']">{{
                        i18n.t('projectTerm.title')
                      }}</a>
                      <a class="small" [routerLink]="['/projects', project.id, 'stop']">{{
                        i18n.t('stop.title')
                      }}</a>
                      @if (choices().energyEvidence) {
                        <a class="small" [routerLink]="['/projects', project.id, 'energy']">{{
                          i18n.t('energy.open')
                        }}</a>
                        @if (flemishSites().has(project.id)) {
                          <a
                            class="small"
                            [routerLink]="['/projects', project.id, 'roof-premium']"
                            >{{ i18n.t('roofPremium.open') }}</a
                          >
                        }
                      }
                      <flie-project-public-contract [project]="project" />
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="
                        project.state === 'active'
                          ? checking.set(project.id)
                          : setProjectState(project, 'active')
                      "
                    >
                      {{
                        project.state === 'active'
                          ? i18n.t('common.archive')
                          : i18n.t('common.restore')
                      }}
                    </button>
                  </div>
                  @if (checking() === project.id) {
                    <flie-archive-check
                      of="projects"
                      [id]="project.id"
                      [name]="project.label"
                      (cancelled)="checking.set(null)"
                      (confirmed)="setProjectState(project, 'archived')"
                    />
                  }
                </li>
              }
            </ul>
          </section>
        }
      </div>
    </div>
  `,
})
export class Sites implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly cache = inject(AccountCache);

  protected readonly admin = computed(() => this.session.isAdmin());
  protected readonly worksites = signal<Worksite[]>([]);
  protected readonly projects = signal<Project[]>([]);
  protected readonly query = signal('');
  protected readonly shownSites = computed(() =>
    this.worksites().filter((site) =>
      matchesSearch(this.query(), [site.label, site.address, this.projectLabel(site)]),
    ),
  );
  protected readonly activeProjects = computed(() =>
    this.projects().filter((project) => project.state === 'active'),
  );
  /** The registers the company switched on; their links are left out while this is not known. */
  protected readonly choices = signal<{
    readonly maintenanceRegister?: boolean;
    readonly energyEvidence?: boolean;
    readonly afterSales?: boolean;
    readonly inspectionVisits?: boolean;
  }>({});
  protected readonly loaded = signal(false);
  /** Whether the list is what this phone read last (ADR 0175). */
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  /** The project or site about to be archived, while what is open there is shown. */
  protected readonly checking = signal<string | null>(null);
  protected readonly siteLabel = signal('');
  protected readonly siteAddress = signal('');
  protected readonly siteProject = signal('');
  protected readonly projectLabelInput = signal('');

  ngOnInit(): void {
    void this.run(() => this.load());
    if (this.admin())
      this.api.get<ReturnType<typeof this.choices>>('/company-choices').then(
        (choices) => {
          this.choices.set(choices);
        },
        () => undefined,
      );
  }

  private async load(): Promise<void> {
    const sites = this.api.get<{ worksites: Worksite[] }>('/worksites');
    const projects = this.admin()
      ? this.api.get<{ projects: Project[] }>('/projects')
      : Promise.resolve({ projects: [] });
    let lists;
    try {
      lists = await Promise.all([sites, projects]);
    } catch (error: unknown) {
      const kept =
        error instanceof ApiError && error.status === 0 ? await knownSites(this.cache) : [];
      if (kept.length === 0 || this.loaded()) throw error;
      this.worksites.set([...kept]);
      this.offline.set(true);
      return;
    }
    const [siteList, projectList] = lists;
    this.worksites.set(siteList.worksites);
    this.offline.set(false);
    void keepSites(this.cache, siteList.worksites);
    this.projects.set(projectList.projects);
    this.loaded.set(true);
  }

  /** Per project, its active sites recorded as in Flanders (ADR 0031 amendment). */
  protected readonly flemishSites = computed(() => {
    const byProject = new Map<string, string[]>();
    for (const site of this.worksites()) {
      if (site.projectId === null || site.region !== 'flanders' || site.state !== 'active')
        continue;
      byProject.set(site.projectId, [...(byProject.get(site.projectId) ?? []), site.label]);
    }
    return byProject;
  });

  protected projectLabel(site: Worksite): string | null {
    return this.projects().find((project) => project.id === site.projectId)?.label ?? null;
  }

  protected async createSite(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('POST', '/worksites', {
        label: this.siteLabel().trim(),
        address: this.siteAddress().trim(),
        projectId: this.siteProject() === '' ? null : this.siteProject(),
      });
      this.siteLabel.set('');
      this.query.set('');
      this.siteAddress.set('');
      await this.load();
    });
  }

  protected async createProject(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('POST', '/projects', { label: this.projectLabelInput().trim() });
      this.projectLabelInput.set('');
      await this.load();
    });
  }

  protected async setSiteState(site: Worksite, state: RecordState): Promise<void> {
    this.checking.set(null);
    await this.run(async () => {
      await this.api.send('PATCH', `/worksites/${site.id}`, { state, version: site.version });
      await this.load();
    });
  }

  protected replaceProject(project: Project): void {
    this.projects.update((list) =>
      list.map((candidate) => (candidate.id === project.id ? project : candidate)),
    );
  }

  protected async setProjectState(project: Project, state: RecordState): Promise<void> {
    this.checking.set(null);
    await this.run(async () => {
      await this.api.send('PATCH', `/projects/${project.id}`, { state, version: project.version });
      await this.load();
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
      if (error instanceof ApiError && error.status === 409)
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}
