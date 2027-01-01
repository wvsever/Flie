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
import type { Employer, Engagement, Member, Worker, WorkerCategory } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { EndDate } from '../shared/end-date';
import { holdFocus } from '../shared/focus';
import { ListSearch } from '../shared/list-search';
import { matchesSearch } from '../shared/site-search';
import { formatCompanyNumber } from './chain';
import { EraseWorker } from './erase-worker';
import { WorkerWelcome, welcomeEngagement } from './worker-welcome';
import { counterpartyNamed, type WithholdingListing } from './withholding-check-rules';
import { localToday } from '../shared/today';

@Component({
  selector: 'flie-workers',
  imports: [EndDate, EraseWorker, ListSearch, RouterLink, WorkerWelcome],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* On a phone a worker's actions no longer fit beside each other: one column of equal
       buttons instead of a ragged stack. */
    @media (max-width: 767px) {
      .worker-actions {
        display: grid;
        width: 100%;
      }
      .worker-actions > flie-end-date,
      .worker-actions > flie-erase-worker {
        display: grid;
      }
    }
  `,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('workers.title') }}</h1>
        <p class="muted">{{ i18n.t('workers.hint') }}</p>
        <p>
          <a routerLink="/worker-items">{{ i18n.t('workerItems.title') }}</a>
        </p>
        <p>
          <a routerLink="/workers/nine-points">{{ i18n.t('ninePoints.list') }}</a>
        </p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (notice(); as notice) {
        <p class="notice" role="status">{{ notice }}</p>
      }

      <div class="col col-side col-sticky">
        <section class="card" aria-labelledby="new-worker-heading">
          <h2 id="new-worker-heading">{{ i18n.t('workers.newWorker') }}</h2>
          <form class="form" (submit)="createWorker($event)">
            <div class="field">
              <label class="field-label" for="worker-name">{{ i18n.t('workers.name') }}</label>
              <input
                id="worker-name"
                required
                maxlength="120"
                autocomplete="off"
                [value]="name()"
                (input)="name.set($any($event.target).value)"
              />
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="worker-employer">{{
                  i18n.t('workers.employer')
                }}</label>
                <select id="worker-employer" (change)="employerId.set($any($event.target).value)">
                  @for (employer of activeEmployers(); track employer.id) {
                    <option [value]="employer.id" [selected]="employer.id === employerId()">
                      {{ employer.displayName }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="worker-start">{{
                  i18n.t('workers.startsOn')
                }}</label>
                <input
                  id="worker-start"
                  type="date"
                  required
                  [value]="startsOn()"
                  (input)="startsOn.set($any($event.target).value)"
                />
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="worker-login">{{ i18n.t('workers.login') }}</label>
              <select id="worker-login" (change)="userId.set($any($event.target).value)">
                <option value="" [selected]="userId() === ''">
                  {{ i18n.t('workers.noLogin') }}
                </option>
                @for (member of unlinkedMembers(); track member.id) {
                  <option [value]="member.id" [selected]="member.id === userId()">
                    {{ member.displayName }}
                  </option>
                }
              </select>
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || name().trim() === '' || employerId() === ''"
            >
              {{ i18n.t('common.add') }}
            </button>
          </form>
        </section>
      </div>

      <div class="col col-main">
        <section class="card" aria-labelledby="workers-heading">
          <h2 id="workers-heading">{{ i18n.t('workers.list') }}</h2>
          <p class="small muted">{{ i18n.t('workers.categoryHint') }}</p>
          <flie-list-search
            fieldId="workers-search"
            [hint]="i18n.t('workers.searchHint')"
            [shown]="shownWorkers().length"
            [total]="workers().length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          <ul class="rows">
            @for (worker of shownWorkers(); track worker.id) {
              <li class="row" [class.row-inactive]="!worker.active">
                <div class="row-main">
                  <span class="row-title">{{ worker.displayName }}</span>
                  <span class="row-meta">
                    {{ engagementText(worker) }} ·
                    <span class="badge">{{
                      worker.userId === null
                        ? i18n.t('workers.noLogin')
                        : i18n.t('workers.hasLogin')
                    }}</span>
                    @if (worker.erased) {
                      ·
                      <span class="badge" data-status="deactivated">{{
                        i18n.t('workers.erased')
                      }}</span>
                    } @else if (!worker.active) {
                      ·
                      <span class="badge" data-status="deactivated">{{
                        i18n.t('workers.inactive')
                      }}</span>
                    }
                  </span>
                </div>
                @if (!worker.erased && shownEngagement(worker); as engagement) {
                  <!-- Manual or not, per engagement (BC29, ADR 0050 amendment): administrators only. -->
                  <div class="field worker-category">
                    <label class="field-label small" [for]="'category-' + engagement.id">{{
                      i18n.t('workers.category')
                    }}</label>
                    <select
                      [id]="'category-' + engagement.id"
                      data-testid="worker-category"
                      [attr.aria-label]="
                        i18n.t('workers.categoryFor', { name: worker.displayName })
                      "
                      [disabled]="busy()"
                      (change)="setCategory(worker, engagement, $any($event.target).value)"
                    >
                      @for (option of categories; track option) {
                        <option
                          [value]="option"
                          [selected]="option === (engagement.workerCategory ?? 'unknown')"
                        >
                          {{ categoryLabel(option) }}
                        </option>
                      }
                    </select>
                  </div>
                }
                @if (!worker.erased) {
                  <div class="row-actions worker-actions">
                    <a
                      class="btn btn-secondary"
                      [href]="'/api/v1/privacy/export?workerId=' + worker.id"
                      download
                      [attr.aria-label]="
                        i18n.t('workers.exportDataFor', { name: worker.displayName })
                      "
                    >
                      {{ i18n.t('workers.exportData') }}
                    </a>
                    @if (openEngagement(worker); as engagement) {
                      <flie-end-date
                        [label]="i18n.t('workers.endEngagement') + ': ' + worker.displayName"
                        [buttonText]="i18n.t('workers.endEngagement')"
                        [min]="engagement.startsOn"
                        [defaultDate]="today()"
                        [disabled]="busy()"
                        (endConfirmed)="endEngagement(engagement, $event)"
                      />
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="setActive(worker, !worker.active)"
                    >
                      {{
                        worker.active ? i18n.t('workers.deactivate') : i18n.t('workers.reactivate')
                      }}
                    </button>
                    @if (!worker.active) {
                      <flie-erase-worker
                        [workerId]="worker.id"
                        [name]="worker.displayName"
                        (erased)="afterErase($event)"
                      />
                    }
                  </div>
                }
                @if (!worker.erased && leavingEngagement(worker); as engagement) {
                  <!-- Dates and loose ends when a worker leaves (BC53, ADR 0095). -->
                  <a
                    [routerLink]="['/workers/leaving', engagement.id]"
                    [attr.aria-label]="i18n.t('leaving.linkFor', { name: worker.displayName })"
                    >{{ i18n.t('leaving.link') }}</a
                  >
                }
                @if (!worker.erased && outsideEngagement(worker); as engagement) {
                  <!-- The nine points for a self-employed person in the crew (BC85, ADR 0160). -->
                  <a
                    [routerLink]="['/workers/nine-points', engagement.id]"
                    [attr.aria-label]="i18n.t('ninePoints.linkFor', { name: worker.displayName })"
                    >{{ i18n.t('ninePoints.link') }}</a
                  >
                }
                @if (!worker.erased && welcomeEngagementOf(worker); as engagement) {
                  <!-- A newcomer's welcome and workstation sheet (BC44, ADR 0065). -->
                  <flie-worker-welcome
                    [engagementId]="engagement.id"
                    [name]="worker.displayName"
                    [colleagues]="colleagues()"
                  />
                }
              </li>
            }
          </ul>
        </section>

        <section class="card" aria-labelledby="employers-heading">
          <h2 id="employers-heading">{{ i18n.t('workers.employers') }}</h2>
          <form class="form-row" (submit)="createEmployer($event)">
            <div class="field grow">
              <label class="field-label" for="employer-name">{{
                i18n.t('workers.employerName')
              }}</label>
              <input
                id="employer-name"
                required
                maxlength="120"
                list="chain-companies"
                [value]="employerName()"
                (input)="employerName.set($any($event.target).value)"
              />
              <datalist id="chain-companies">
                @for (company of newCompanies(); track company.companyNumber) {
                  <option [value]="company.name"></option>
                }
              </datalist>
              @if (chainNumber(); as number) {
                <label class="small">
                  <input
                    type="checkbox"
                    data-chain-number
                    [checked]="useChainNumber()"
                    (change)="useChainNumber.set($any($event.target).checked)"
                  />
                  {{ i18n.t('workers.numberFromChain', { number: formatNumber(number) }) }}
                </label>
              }
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || employerName().trim() === ''"
            >
              {{ i18n.t('workers.newEmployer') }}
            </button>
          </form>
          <ul class="rows">
            @for (employer of employers(); track employer.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ employer.displayName }}</span>
                  @if (employer.ownCompany) {
                    <span class="row-meta">{{ i18n.t('workers.ownCompany') }}</span>
                  }
                </div>
              </li>
            }
          </ul>
        </section>
      </div>
    </div>
  `,
})
export class Workers implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly workers = signal<Worker[]>([]);
  protected readonly employers = signal<Employer[]>([]);
  protected readonly members = signal<Member[]>([]);
  protected readonly activeEmployers = computed(() =>
    this.employers().filter((employer) => employer.state === 'active'),
  );
  protected readonly unlinkedMembers = computed(() => {
    const linked = new Set(this.workers().map((worker) => worker.userId));
    return this.members().filter((member) => member.status === 'active' && !linked.has(member.id));
  });
  /** Who may have accompanied a newcomer (BC44): the server refuses anyone inactive. */
  protected readonly colleagues = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .map((worker) => ({ id: worker.id, name: worker.displayName })),
  );
  protected readonly query = signal('');
  protected readonly shownWorkers = computed(() =>
    this.workers().filter((worker) =>
      matchesSearch(this.query(), [worker.displayName, this.engagementText(worker)]),
    ),
  );
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);
  protected readonly name = signal('');
  protected readonly employerId = signal('');
  protected readonly startsOn = signal('');
  protected readonly userId = signal('');
  protected readonly employerName = signal('');
  /** Companies in the chains with their numbers, offered when an employer is created. */
  private readonly counterparties = signal<WithholdingListing['counterparties']>([]);
  /** Those not yet an employer, by name. */
  protected readonly newCompanies = computed(() => {
    const employers = this.employers().map((employer) => ({ name: employer.displayName }));
    return this.counterparties().filter(
      (company) => counterpartyNamed(company.name, employers) === null,
    );
  });
  /** The chain's number for the employer being created, if its name matches one company. */
  protected readonly chainNumber = computed(
    () => counterpartyNamed(this.employerName(), this.counterparties())?.companyNumber ?? null,
  );
  protected readonly useChainNumber = signal(true);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  ngOnInit(): void {
    this.startsOn.set(this.today());
    void this.run(() => this.load());
    // Only to save typing (ADR 0019 amendment of 4 December 2026); without it, as before.
    void this.api
      .get<WithholdingListing>('/withholding-checks')
      .then((listing) => {
        this.counterparties.set(listing.counterparties);
      })
      .catch(() => undefined);
  }

  protected formatNumber(digits: string): string {
    return formatCompanyNumber(digits);
  }

  private async load(): Promise<void> {
    const [workers, employers, members] = await Promise.all([
      this.api.get<{ workers: Worker[] }>('/workers'),
      this.api.get<{ employers: Employer[] }>('/employers'),
      this.api.get<{ members: Member[] }>('/members'),
    ]);
    this.workers.set(workers.workers);
    this.employers.set(employers.employers);
    this.members.set(members.members);
    if (this.employerId() === '')
      this.employerId.set(employers.employers.find((e) => e.ownCompany)?.id ?? '');
  }

  protected openEngagement(worker: Worker): Engagement | null {
    return worker.engagements.find((engagement) => engagement.endsOn === null) ?? null;
  }

  /** The latest engagement with the own company, once it has a last day. */
  protected leavingEngagement(worker: Worker): Engagement | null {
    const latest = worker.engagements.at(-1);
    const own = this.employers().some((one) => one.ownCompany && one.id === latest?.employerId);
    return own && latest !== undefined && latest.endsOn !== null ? latest : null;
  }

  /** The shown engagement when it is with another company that is not an agency. */
  protected outsideEngagement(worker: Worker): Engagement | null {
    const shown = this.shownEngagement(worker);
    const employer = this.employers().find((one) => one.id === shown?.employerId);
    return employer === undefined || employer.ownCompany || employer.temporaryAgency ? null : shown;
  }

  protected welcomeEngagementOf(worker: Worker): Engagement | null {
    return welcomeEngagement(worker.engagements, this.today());
  }

  protected readonly categories: readonly WorkerCategory[] = ['unknown', 'manual', 'other'];

  protected categoryLabel(option: WorkerCategory): string {
    return this.i18n.t(`workers.category.${option}`);
  }

  /** The engagement whose category is shown: the open one, or else the latest. */
  protected shownEngagement(worker: Worker): Engagement | null {
    return this.openEngagement(worker) ?? worker.engagements.at(-1) ?? null;
  }

  protected async setCategory(
    worker: Worker,
    engagement: Engagement,
    value: WorkerCategory,
  ): Promise<void> {
    await this.run(async () => {
      await this.api.send('PUT', `/engagements/${engagement.id}/worker-category`, {
        workerCategory: value,
        version: engagement.version,
      });
      await this.load();
    });
    if (this.error() === null)
      this.notice.set(this.i18n.t('workers.categorySaved', { name: worker.displayName }));
  }

  protected engagementText(worker: Worker): string {
    const latest = worker.engagements.at(-1);
    if (latest === undefined) return this.i18n.t('common.none');
    const employer =
      this.employers().find((candidate) => candidate.id === latest.employerId)?.displayName ?? '—';
    const from = this.i18n.formatLocalDate(latest.startsOn);
    return latest.endsOn === null
      ? this.i18n.t('workers.engagement', { employer, from })
      : this.i18n.t('workers.engagementEnded', {
          employer,
          from,
          to: this.i18n.formatLocalDate(latest.endsOn),
        });
  }

  protected async createWorker(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('POST', '/workers', {
        displayName: this.name().trim(),
        employerId: this.employerId(),
        startsOn: this.startsOn(),
        userId: this.userId() === '' ? null : this.userId(),
      });
      this.name.set('');
      this.query.set('');
      this.userId.set('');
      await this.load();
    });
  }

  protected async createEmployer(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      const number = this.useChainNumber() ? this.chainNumber() : null;
      const employer = await this.api.send<Employer>('POST', '/employers', {
        displayName: this.employerName().trim(),
      });
      // The number the chain already records, so it is not typed again for official attendance.
      if (number !== null)
        await this.api.send('PUT', `/employers/${employer.id}/official-number`, {
          kind: 'enterprise',
          number,
        });
      this.employerName.set('');
      this.useChainNumber.set(true);
      await this.load();
    });
  }

  protected async setActive(worker: Worker, active: boolean): Promise<void> {
    await this.run(async () => {
      await this.api.send('PATCH', `/workers/${worker.id}`, { active, version: worker.version });
      await this.load();
    });
  }

  protected async endEngagement(engagement: Engagement, endsOn: string): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', `/engagements/${engagement.id}/end`, {
        endsOn,
        version: engagement.version,
      });
      await this.load();
    });
  }

  protected async afterErase(label: string): Promise<void> {
    await this.run(() => this.load());
    this.notice.set(this.i18n.t('workers.eraseDone', { label }));
  }

  private async run(action: () => Promise<void>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('worker-name'));
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
      if (error instanceof ApiError && error.status === 409)
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
      restore();
    }
  }
}
