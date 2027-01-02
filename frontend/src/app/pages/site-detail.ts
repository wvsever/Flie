import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import {
  SITE_ROLES,
  type Assignment,
  type SiteRole,
  type Worker,
  type Worksite,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { keepSite, knownSites } from '../offline/known-sites';
import { Session } from '../session/session.service';
import { EndDate } from '../shared/end-date';
import { SiteQr } from '../shared/site-qr';
import { OfficialLink } from './official-link';
import { ProjectVisits } from './project-visits';
import { SnagLinks } from './snag-links';
import { SiteCrewMessages } from './site-crew-messages';
import { SiteDeclarations } from './site-declarations';
import { SiteDossierCard } from './site-dossier';
import { SiteRegionalRules } from './site-regional-rules';
import { RULE_CARDS, RULE_CARD_NAMES } from './site-rule-card';
import { SitePublicContractCard } from './site-public-contract';
import { SiteRegionCard } from './site-region';
import { SiteSafetyCard } from './site-safety';
import { SiteCoordinationCard } from './site-coordination';
import { SiteInspectionRepairs } from './site-inspection-repairs';
import { SiteDocuments } from './site-documents';
import { SiteProducts } from './site-products';
import { SiteQuotedWork } from './site-quoted-work';
import { SiteSafetyRecords } from './site-safety-records';
import { SiteWasteRemovals } from './site-waste-removals';
import { SiteWorksDeclarationCard } from './site-works-declaration';
import { SiteZoneCard } from './site-zone';
import { SiteConditionLink } from './site-condition-link';
import { SiteOffline } from './site-offline';
import { SiteLogLinks } from './site-log-links';
import { SiteSnags } from './site-snags';
import { SitePermits } from './site-permits';
import { SiteWorkOrders } from './work-orders';
import { localToday } from '../shared/today';

@Component({
  selector: 'flie-site-detail',
  imports: [
    RouterLink,
    EndDate,
    OfficialLink,
    ProjectVisits,
    SnagLinks,
    SiteDeclarations,
    SiteDossierCard,
    SiteRegionalRules,
    SitePublicContractCard,
    SiteWorksDeclarationCard,
    SiteCrewMessages,
    SiteQr,
    SiteRegionCard,
    SiteSafetyCard,
    SiteInspectionRepairs,
    SiteDocuments,
    SiteProducts,
    SiteQuotedWork,
    SiteSafetyRecords,
    SiteWasteRemovals,
    SiteCoordinationCard,
    SiteZoneCard,
    SiteConditionLink,
    SiteLogLinks,
    SiteOffline,
    SiteSnags,
    SiteWorkOrders,
    SitePermits,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* A long page on a phone: one tap to each card, wrapping chips that scroll with the page. */
    .jump-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      margin-top: 0.75rem;
    }
    .jump-links .btn {
      min-height: 36px;
      padding: 0.25rem 0.75rem;
      font-size: 0.875rem;
    }
  `,
  template: `
    <div class="page page-split">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('sites.back') }}</a>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (offlineSite(); as site) {
        <div class="col col-main"><flie-site-offline [site]="site" /></div>
      }
      @if (site(); as site) {
        <header class="page-header">
          <h1>{{ site.label }}</h1>
          <p class="muted">{{ site.address || '—' }}</p>
          <p>
            <a class="btn" [routerLink]="['/sites', site.id, 'diary']">{{
              i18n.t('sites.diary')
            }}</a>
            @if (admin()) {
              <a class="btn" [routerLink]="['/sites', site.id, 'inspection']">{{
                i18n.t('inspection.title')
              }}</a>
            }
            <a class="btn" [routerLink]="['/sites', site.id, 'weather-stop']">{{
              i18n.t('sites.weatherStop')
            }}</a>
            <a class="btn" routerLink="/shortcomings" [queryParams]="{ site: site.id }">{{
              i18n.t('shortcoming.title')
            }}</a>
            @if (site.projectId !== null) {
              <a class="btn" [routerLink]="['/projects', site.projectId, 'stop']">{{
                i18n.t('stop.title')
              }}</a>
            }
          </p>
          <nav class="jump-links" [attr.aria-label]="i18n.t('sites.jumpTo')">
            @for (jump of jumps(); track jump.id) {
              <button type="button" class="btn btn-secondary" (click)="jumpTo(jump.id)">
                {{ i18n.t(jump.label) }}
              </button>
            }
          </nav>
          @if (site.state === 'archived') {
            <p>
              <span class="badge" data-status="archived">{{ i18n.recordState('archived') }}</span>
            </p>
          }
        </header>

        <!-- Laptops: the crew and its work in the main column, the site's settings beside it. -->
        <div class="col col-main">
          <section class="card" aria-labelledby="crew-heading">
            <h2 id="crew-heading">{{ i18n.t('sites.crew') }}</h2>
            @if (assignments().length === 0) {
              <p class="muted">{{ i18n.t('sites.noCrew') }}</p>
            }
            <ul class="rows">
              @for (assignment of assignments(); track assignment.id) {
                <li class="row" [class.row-inactive]="isEnded(assignment)">
                  <div class="row-main">
                    <span class="row-title">{{ assignment.workerName }}</span>
                    <span class="row-meta">
                      <span class="badge">{{ i18n.siteRole(assignment.siteRole) }}</span>
                      · {{ period(assignment) }}
                    </span>
                  </div>
                  @if (admin() && !isEnded(assignment)) {
                    <div class="row-actions">
                      <flie-end-date
                        [label]="i18n.t('sites.endAssignment', { name: assignment.workerName })"
                        [buttonText]="i18n.t('sites.endShort')"
                        [min]="assignment.startsOn"
                        [defaultDate]="today()"
                        [disabled]="busy()"
                        (endConfirmed)="endAssignment(assignment, $event)"
                      />
                    </div>
                  }
                </li>
              }
            </ul>
          </section>

          <flie-site-crew-messages
            [siteId]="site.id"
            [siteActive]="site.state === 'active'"
            [older]="admin()"
          />

          <flie-site-safety
            [siteId]="site.id"
            [canManage]="admin() && site.state === 'active'"
            [open]="site.state === 'active'"
          />

          <flie-site-safety-records
            [siteId]="site.id"
            [canManage]="admin()"
            [siteActive]="site.state === 'active'"
          />

          <flie-site-inspection-repairs [siteId]="site.id" />

          <flie-site-documents [siteId]="site.id" />

          <flie-site-products
            [siteId]="site.id"
            [canManage]="admin()"
            [siteActive]="site.state === 'active'"
          />

          <flie-site-coordination
            [siteId]="site.id"
            [address]="site.address"
            [projectId]="site.projectId"
            [canManage]="admin() && site.state === 'active'"
          />

          @if (site.state === 'active') {
            <flie-site-works-declaration [siteId]="site.id" [projectId]="site.projectId" />
          }

          <flie-site-public-contract [siteId]="site.id" [projectId]="site.projectId" />

          <flie-site-regional-rules [site]="site" (shownRules)="regionalRules.set($event)" />

          <flie-site-waste-removals
            [siteId]="site.id"
            [siteLabel]="site.label"
            [region]="site.region"
            [canManage]="admin()"
            [siteActive]="site.state === 'active'"
            (shown)="wasteRegister.set($event)"
          />

          <flie-site-dossier [siteId]="site.id" />

          <flie-site-work-orders
            [siteId]="site.id"
            [assignments]="assignments()"
            [canManage]="admin()"
            [siteActive]="site.state === 'active'"
            [photosShareable]="admin() && site.projectId !== null"
          />

          <flie-site-quoted-work [siteId]="site.id" />

          <flie-site-condition-link [siteId]="site.id" />

          <flie-site-log-links [siteId]="site.id" [country]="site.country" [region]="site.region" />

          <flie-site-snags
            [siteId]="site.id"
            [siteLabel]="site.label"
            [projectId]="site.projectId"
            [siteActive]="site.state === 'active'"
            [admin]="admin()"
          />

          @if (admin()) {
            <flie-snag-links [siteId]="site.id" [siteActive]="site.state === 'active'" />
          }

          @if (site.projectId; as projectId) {
            <flie-project-visits
              [projectId]="projectId"
              [siteId]="site.id"
              [canManage]="admin()"
              [siteActive]="site.state === 'active'"
            />
          }

          <flie-site-permits
            [siteId]="site.id"
            [canManage]="admin()"
            [siteActive]="site.state === 'active'"
            [region]="site.region"
          />
        </div>

        @if (admin() && site.state === 'active') {
          <div class="col col-side">
            <section class="card" aria-labelledby="assign-heading">
              <h2 id="assign-heading">{{ i18n.t('sites.assign') }}</h2>
              <form class="form" (submit)="assign($event)">
                <div class="field">
                  <label class="field-label" for="assign-worker">{{
                    i18n.t('sites.worker')
                  }}</label>
                  <select
                    id="assign-worker"
                    required
                    (change)="workerId.set($any($event.target).value)"
                  >
                    <option value="" [selected]="workerId() === ''" disabled>—</option>
                    @for (worker of activeWorkers(); track worker.id) {
                      <option [value]="worker.id" [selected]="worker.id === workerId()">
                        {{ worker.displayName }}
                      </option>
                    }
                  </select>
                </div>
                <div class="form-row">
                  <div class="field">
                    <label class="field-label" for="assign-role">{{
                      i18n.t('sites.siteRole')
                    }}</label>
                    <select id="assign-role" (change)="siteRole.set($any($event.target).value)">
                      @for (role of siteRoles; track role) {
                        <option [value]="role" [selected]="role === siteRole()">
                          {{ i18n.siteRole(role) }}
                        </option>
                      }
                    </select>
                  </div>
                  <div class="field grow">
                    <label class="field-label" for="assign-start">{{
                      i18n.t('sites.startsOn')
                    }}</label>
                    <input
                      id="assign-start"
                      type="date"
                      required
                      [value]="startsOn()"
                      (input)="startsOn.set($any($event.target).value)"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || workerId() === '' || startsOn() === ''"
                >
                  {{ i18n.t('common.add') }}
                </button>
              </form>
            </section>
            <flie-site-region [site]="site" (saved)="replaceSite($event)" />
            <flie-site-zone [site]="site" />
            <flie-site-declarations [siteId]="site.id" [projectId]="site.projectId" />
            <flie-official-link [site]="site" (saved)="replaceSite($event)" />
            <flie-site-qr [siteId]="site.id" [siteLabel]="site.label" />
          </div>
        }
      }
    </div>
  `,
})
export class SiteDetail implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);
  private readonly cache = inject(AccountCache);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly admin = computed(() => this.session.isAdmin());

  /** The regional rules shown, as their card reports them once the server answered. */
  protected readonly regionalRules = signal<readonly string[]>([]);
  /** Whether the company keeps waste removals here, as their card reports (BC52). */
  protected readonly wasteRegister = signal(false);

  /** The cards of this page, in order, each by its heading's id; a card not shown is skipped. */
  protected readonly jumps = computed(() => {
    const site = this.site();
    if (site === null) return [];
    const jumps: { id: string; label: MessageKey }[] = [
      { id: 'crew-heading', label: 'sites.crew' },
      { id: 'site-messages-heading', label: 'crewMessages.siteTitle' },
      { id: 'site-safety-heading', label: 'siteSafety.title' },
      { id: 'safety-records-heading', label: 'safetyRecords.title' },
      { id: 'site-products-heading', label: 'siteProducts.title' },
      { id: 'site-coordination-heading', label: 'coordination.title' },
      ...(this.regionalRules().includes('asbestos')
        ? [{ id: 'site-asbestos-heading', label: 'siteAsbestos.jump' as const }]
        : []),
      ...(this.regionalRules().includes('dust')
        ? [{ id: 'site-dust-heading', label: 'siteDust.title' as const }]
        : []),
      ...(this.regionalRules().includes('dewatering')
        ? [{ id: 'site-water-heading', label: 'siteWater.title' as const }]
        : []),
      ...(this.regionalRules().some((rule) => rule.endsWith('-soil'))
        ? [{ id: 'site-soil-heading', label: 'siteSoil.jump' as const }]
        : []),
      ...(this.regionalRules().includes('flemish-crusher')
        ? [{ id: 'site-crusher-heading', label: 'siteCrusher.jump' as const }]
        : []),
      ...(this.regionalRules().some((rule) => rule.endsWith('-waste'))
        ? [{ id: 'site-waste-heading', label: 'siteWaste.jump' as const }]
        : []),
      ...(this.regionalRules().includes('finds')
        ? [{ id: 'site-finds-heading', label: 'siteFinds.jump' as const }]
        : []),
      ...RULE_CARD_NAMES.filter((rule) => this.regionalRules().includes(rule)).map((rule) => ({
        id: `site-${rule}-heading`,
        label: `${RULE_CARDS[rule].name}.title` as const,
      })),
      ...(this.wasteRegister()
        ? [{ id: 'waste-removals-heading', label: 'waste.title' as const }]
        : []),
      { id: 'site-dossier-heading', label: 'siteDossier.title' },
      { id: 'site-wo-heading', label: 'workOrders.title' },
      { id: `snags-heading-${site.id}`, label: 'snags.title' },
    ];
    if (site.projectId !== null) jumps.push({ id: 'visits-heading', label: 'visits.title' });
    jumps.push({ id: 'permits-heading', label: 'sitePermits.title' });
    if (this.admin() && site.state === 'active') {
      jumps.push({ id: 'assign-heading', label: 'sites.assign' });
    }
    return jumps;
  });

  /** Scrolls to a card and moves focus to its heading, so a screen reader continues there. */
  protected jumpTo(id: string): void {
    const heading = document.getElementById(id);
    if (heading === null) return;
    heading.setAttribute('tabindex', '-1');
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  }
  protected readonly site = signal<Worksite | null>(null);
  /** The site as this phone knows it, while the page cannot be read (ADR 0175). */
  protected readonly offlineSite = signal<Worksite | null>(null);
  protected readonly assignments = signal<Assignment[]>([]);
  protected readonly workers = signal<Worker[]>([]);
  protected readonly activeWorkers = computed(() =>
    this.workers().filter((worker) => worker.active),
  );
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly siteRoles = SITE_ROLES;
  protected readonly workerId = signal('');
  protected readonly siteRole = signal<SiteRole>('crew');
  protected readonly startsOn = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  private readonly onOnline = (): void => {
    if (this.offlineSite() !== null) void this.run(() => this.load());
  };

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    this.startsOn.set(this.today());
    void this.run(() => this.load());
  }

  private async load(): Promise<void> {
    let answers;
    try {
      answers = await this.read();
    } catch (error: unknown) {
      const known =
        error instanceof ApiError && error.status === 0 && this.site() === null
          ? (await knownSites(this.cache)).find(({ id }) => id === this.id())
          : undefined;
      if (known === undefined) throw error;
      this.offlineSite.set(known);
      return;
    }
    const [site, crew, workers] = answers;
    this.offlineSite.set(null);
    this.site.set(site);
    void keepSite(this.cache, site);
    this.assignments.set(crew.assignments);
    this.workers.set(workers.workers);
  }

  private read(): Promise<[Worksite, { assignments: Assignment[] }, { workers: Worker[] }]> {
    return Promise.all([
      this.api.get<Worksite>(`/worksites/${this.id()}`),
      this.api.get<{ assignments: Assignment[] }>(`/worksites/${this.id()}/assignments`),
      this.admin()
        ? this.api.get<{ workers: Worker[] }>('/workers')
        : Promise.resolve({ workers: [] }),
    ]);
  }

  protected replaceSite(site: Worksite): void {
    this.site.set(site);
  }

  protected isEnded(assignment: Assignment): boolean {
    return assignment.endsOn !== null && assignment.endsOn < this.today();
  }

  protected period(assignment: Assignment): string {
    const from = this.i18n.formatLocalDate(assignment.startsOn);
    return assignment.endsOn === null
      ? this.i18n.t('common.from', { date: from })
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(assignment.endsOn) });
  }

  protected async assign(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('POST', `/worksites/${this.id()}/assignments`, {
        workerId: this.workerId(),
        siteRole: this.siteRole(),
        startsOn: this.startsOn(),
      });
      this.workerId.set('');
      await this.load();
    });
  }

  protected async endAssignment(assignment: Assignment, endsOn: string): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', `/assignments/${assignment.id}/end`, {
        endsOn,
        version: assignment.version,
      });
      await this.load();
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      const notFound = error instanceof ApiError && error.status === 404;
      this.error.set(
        notFound
          ? this.i18n.t('notFound.title')
          : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
