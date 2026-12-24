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
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import { ApplianceForm, type ApplianceFields } from './appliance-form';
import { maintenanceTasks, type Appliance, type MaintenanceTask } from './maintenance-rules';

export interface MaintenanceRegister {
  readonly enabled: boolean;
  readonly appliances: readonly Appliance[];
}
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'maintenance.off',
  'too-many-records': 'maintenance.error.full',
  'not-after-today': 'maintenance.error.future',
  'has-visits': 'maintenance.error.kind',
};
export function maintenanceError(error: unknown): MessageKey {
  return error instanceof ApiError
    ? (REFUSALS[error.reason ?? ''] ?? error.messageKey())
    : 'error.generic';
}

/**
 * Boilers and cooling the company keeps in service for customers (BC57, ADR 0116), for
 * administrators, while the company keeps the register: what is to do, by when, and each
 * appliance. The days are advice worked out here; nothing is blocked, sent or certified.
 */
@Component({
  selector: 'flie-maintenance',
  imports: [ApplianceForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('maintenance.title') }}</h1>
        <p class="muted">{{ i18n.t('maintenance.hint') }}</p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ i18n.t(message.key) }}
        </p>
      }
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('maintenance.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (enabled()) {
        <p>
          <a routerLink="/maintenance/contracts">{{ i18n.t('contracts.title') }}</a>
        </p>
        <section class="card" aria-labelledby="maintenance-todo">
          <h2 id="maintenance-todo">{{ i18n.t('maintenance.todo') }}</h2>
          <ul class="rows">
            @for (task of tasks(); track task.appliance.id + task.kind + (task.visit?.id ?? '')) {
              <li class="row">
                <div class="row-main">
                  <a class="row-title" [routerLink]="['/maintenance', task.appliance.id]">{{
                    task.appliance.label
                  }}</a>
                  <span class="row-meta">
                    {{ line(task) }}
                    @if (task.by !== null && task.by < today()) {
                      <span class="badge" data-status="expired">{{
                        i18n.t('maintenance.passed')
                      }}</span>
                    }
                  </span>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('maintenance.todo.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="maintenance-list">
          <h2 id="maintenance-list">{{ i18n.t('maintenance.list') }}</h2>
          <ul class="rows">
            @for (appliance of appliances(); track appliance.id) {
              <li class="row" [class.row-inactive]="appliance.endedOn !== null">
                <div class="row-main">
                  <a class="row-title" [routerLink]="['/maintenance', appliance.id]">{{
                    appliance.label
                  }}</a>
                  <span class="row-meta">{{ details(appliance) }}</span>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('maintenance.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="maintenance-add">
          <h2 id="maintenance-add">{{ i18n.t('maintenance.add') }}</h2>
          <flie-appliance-form
            [sites]="sites()"
            [today]="today()"
            [busy]="busy()"
            (changed)="renew()"
            (saved)="add($event)"
          />
        </section>
      }
    </div>
  `,
})
export class Maintenance implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly form = viewChild(ApplianceForm);

  /** Null until the server answered. */
  protected readonly enabled = signal<boolean | null>(null);
  protected readonly appliances = signal<readonly Appliance[]>([]);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ key: MessageKey; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly tasks = computed(() => {
    const regions = new Map(this.sites().map((site) => [site.id, site.region]));
    return maintenanceTasks(this.appliances(), (id) => regions.get(id) ?? null);
  });
  /** Kept until the appliance is added or edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(async () => {
      this.sites.set((await this.api.get<{ worksites: Worksite[] }>('/worksites')).worksites);
    });
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  private site(appliance: Appliance): string {
    return this.sites().find((site) => site.id === appliance.worksiteId)?.label ?? '';
  }

  protected line(task: MaintenanceTask): string {
    return [
      this.i18n.t(`maintenance.task.${task.kind}`),
      task.by === null
        ? ''
        : this.i18n.t('maintenance.by', { date: this.i18n.formatLocalDate(task.by) }),
      this.site(task.appliance),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected details(appliance: Appliance): string {
    return [
      this.i18n.t(`maintenance.kind.${appliance.kind}`),
      this.site(appliance),
      appliance.endedOn === null
        ? ''
        : this.i18n.t('maintenance.ended', {
            date: this.i18n.formatLocalDate(appliance.endedOn),
          }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected async add(fields: ApplianceFields): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', '/maintained-appliances', { id: this.sendId, ...fields });
      this.renew();
      this.form()?.reset();
      this.message.set({ key: 'maintenance.saved', error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      const register = await this.api.get<MaintenanceRegister>('/maintained-appliances');
      this.appliances.set(register.appliances);
      this.enabled.set(register.enabled);
    } catch (error: unknown) {
      this.message.set({ key: maintenanceError(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }
}
