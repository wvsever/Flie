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
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { nextDay, type ContractFields, type MaintenanceContract } from './contract-rules';
import { MaintenanceContractDetail } from './maintenance-contract';
import { MaintenanceContractForm } from './maintenance-contract-form';
import type { Appliance } from './maintenance-rules';

interface ContractList {
  readonly enabled: boolean;
  readonly contracts: readonly MaintenanceContract[];
}

/**
 * Maintenance contracts and their renewal (BC76, ADR 0132), for administrators, while the company
 * keeps the maintenance register: which contract renews, and by when to remind the customer.
 */
@Component({
  selector: 'flie-maintenance-contracts',
  imports: [MaintenanceContractDetail, MaintenanceContractForm, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .row-title {
      text-align: start;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/maintenance">← {{ i18n.t('maintenance.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('contracts.title') }}</h1>
        <p class="muted">{{ i18n.t('contracts.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (list(); as list) {
        @if (!list.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('maintenance.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <section class="card" aria-labelledby="contracts-list">
            <h2 id="contracts-list">{{ i18n.t('contracts.list') }}</h2>
            <ul class="rows">
              @for (row of rows(); track row.contract.id) {
                <li class="row" [class.row-inactive]="row.contract.endedOn !== null">
                  <div class="row-main">
                    <button
                      type="button"
                      class="link-button row-title"
                      [attr.aria-expanded]="open() === row.contract.id"
                      (click)="open.set(open() === row.contract.id ? null : row.contract.id)"
                    >
                      {{ row.contract.siteLabel }}: {{ row.contract.label }}
                    </button>
                    <span class="row-meta">
                      {{ row.text }}
                      @if (row.passed) {
                        <span class="badge" data-status="expired">{{
                          i18n.t('maintenance.passed')
                        }}</span>
                      }
                    </span>
                    @if (open() === row.contract.id) {
                      <flie-maintenance-contract
                        [contract]="row.contract"
                        [sites]="sites()"
                        [appliances]="at(row.contract.worksiteId)"
                        [today]="today()"
                        [run]="run"
                        (gone)="open.set(null)"
                      />
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('contracts.none') }}</li>
              }
            </ul>
          </section>
          <section class="card" aria-labelledby="contracts-add">
            <h2 id="contracts-add">{{ i18n.t('contracts.add') }}</h2>
            <flie-maintenance-contract-form
              #adding
              [sites]="sites()"
              [today]="today()"
              [busy]="run.busy()"
              (changed)="renew()"
              (saved)="add($event)"
            />
          </section>
        }
      }
    </div>
  `,
})
export class MaintenanceContracts implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly adding = viewChild<MaintenanceContractForm>('adding');
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly list = signal<ContractList | null>(null);
  protected readonly sites = signal<readonly Worksite[]>([]);
  private readonly appliances = signal<readonly Appliance[]>([]);
  protected readonly open = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The contract whose next day comes first stands first; ended ones last. */
  protected readonly rows = computed(() =>
    (this.list()?.contracts ?? [])
      .map((contract) => {
        const next = nextDay(contract, this.today());
        const text =
          contract.endedOn !== null
            ? this.i18n.t('contracts.next.stopped', { date: this.date(contract.endedOn) })
            : next === null
              ? this.i18n.t('contracts.next.none')
              : this.i18n.t(`contracts.next.${next.kind}`, { date: this.date(next.on) });
        const passed = next !== null && next.on < this.today();
        const order = contract.endedOn !== null ? 'z' : (next?.on ?? 'y');
        return { contract, text, passed, order };
      })
      .sort((a, b) => (a.order < b.order ? -1 : a.order > b.order ? 1 : 0)),
  );
  /** Kept until the contract is added or the form edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(async () => {
      const [{ worksites }, { appliances }] = await Promise.all([
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ appliances: Appliance[] }>('/maintained-appliances'),
      ]);
      this.sites.set(worksites);
      this.appliances.set(appliances);
    });
  }

  private date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected at(worksiteId: string): Appliance[] {
    return this.appliances().filter(
      (appliance) => appliance.worksiteId === worksiteId && appliance.endedOn === null,
    );
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected async add(fields: ContractFields): Promise<void> {
    const added = await this.run.do(
      () => this.api.send('POST', '/maintenance-contracts', { id: this.sendId, ...fields }),
      'records.saved',
    );
    if (!added) return;
    this.renew();
    this.adding()?.reset();
  }

  private async load(): Promise<void> {
    this.list.set(await this.api.get<ContractList>('/maintenance-contracts'));
  }
}
