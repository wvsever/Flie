import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { afterPaint } from '../shared/focus';
import { localToday } from '../shared/today';
import { ApplianceForm, type ApplianceFields } from './appliance-form';
import { ApplianceLetter } from './appliance-letter';
import { maintenanceError, type MaintenanceRegister } from './maintenance';
import {
  leakAdvice,
  leakLoss,
  lossAdvice,
  maintenanceTasks,
  marketProofAsked,
  missingOnCopy,
  reportBy,
  regionNote,
  serviceAdvice,
  type Appliance,
  type ApplianceVisit,
  type CopyField,
} from './maintenance-rules';
import { RecordFileList, type RecordFile, type VisitFiles } from './record-files';
import { VisitForm, type VisitFields } from './visit-form';

const COPY_LABELS: Readonly<Record<CopyField, MessageKey>> = {
  refrigerant: 'maintenance.refrigerant',
  quantity: 'maintenance.visit.quantity',
  charge: 'maintenance.charge',
  co2e: 'maintenance.co2e',
  reason: 'maintenance.visit.reason',
  technician: 'maintenance.visit.worker',
  workerNumber: 'maintenance.visit.workerNumber',
  companyNumber: 'maintenance.visit.companyNumber',
  findings: 'maintenance.visit.findings',
  gasSource: 'maintenance.visit.gasSource',
};
interface Fact {
  readonly label: MessageKey;
  /** Null for a fact the copy should hold and that is not recorded. */
  readonly value: string | null;
}

/**
 * One appliance in service (BC57, ADR 0116): its facts, the days that follow from the saved rules,
 * and its visits, with a work order in one tap and the owner's copy to print. The copy marks what
 * is not recorded. It is no certificate, and the page never says that an appliance is in order.
 */
@Component({
  selector: 'flie-appliance-detail',
  imports: [ApplianceForm, ApplianceLetter, RecordFileList, RouterLink, VisitForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .appliance-copy {
      display: none;
    }
    @media print {
      body.printing-appliance * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-appliance:has(.appliance-copy)
        :not(:has(.appliance-copy), .appliance-copy, .appliance-copy *) {
        display: none;
      }
      body.printing-appliance .appliance-copy,
      body.printing-appliance .appliance-copy * {
        visibility: visible;
      }
      body.printing-appliance .appliance-copy {
        display: block;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/maintenance">← {{ i18n.t('maintenance.back') }}</a>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
          @if (message.site) {
            <a [routerLink]="['/sites', message.site]">{{ i18n.t('maintenance.openSite') }}</a>
          }
        </p>
      }
      @if (register(); as register) {
        @if (!register.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('maintenance.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else if (appliance() === null) {
          <p class="notice" role="note">{{ i18n.t('maintenance.gone') }}</p>
        }
      }
      @if (appliance(); as appliance) {
        <header class="page-header">
          <h1>{{ appliance.label }}</h1>
          <p class="muted">{{ subtitle(appliance) }}</p>
        </header>
        @if (appliance.endedOn === null) {
          <section class="card" aria-labelledby="appliance-next">
            <h2 id="appliance-next">{{ i18n.t('maintenance.next') }}</h2>
            @for (line of advice(); track line) {
              <p>{{ line }}</p>
            }
            @if (appliance.kind !== 'boiler') {
              <p class="muted small">{{ i18n.t('maintenance.leak.source') }}</p>
              @for (line of loss(); track line) {
                <p>{{ line }}</p>
              }
              @if (loss().length > 0) {
                <p class="muted small">{{ i18n.t('maintenance.loss.source') }}</p>
              }
            } @else if (region() === 'flanders') {
              <p class="muted small">{{ i18n.t('maintenance.service.source') }}</p>
            }
            @if (addition(); as note) {
              <p>{{ i18n.t(note) }}</p>
            }
            <form class="form-row" (submit)="plan($event, appliance)">
              <div class="field">
                <label class="field-label" for="appliance-plan">{{
                  i18n.t('maintenance.plan')
                }}</label>
                <input
                  id="appliance-plan"
                  type="date"
                  required
                  [min]="today()"
                  [value]="planDay()"
                  (input)="chosenDay.set($any($event.target).value)"
                />
              </div>
              <button type="submit" class="btn btn-secondary" [disabled]="busy()">
                {{ i18n.t('maintenance.plan') }}
              </button>
            </form>
          </section>
        }
        @if (marketProof(appliance); as line) {
          <p class="notice" role="note">{{ line }}</p>
        }
        @if (appliance.endedOn === null) {
          <flie-appliance-letter
            [appliance]="appliance"
            [task]="task()"
            [address]="address()"
            [today]="today()"
          />
        }
        <section class="card" aria-labelledby="appliance-visits">
          <h2 id="appliance-visits">{{ i18n.t('maintenance.visits') }}</h2>
          @if (!files().ready) {
            <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
          }
          <ul class="rows">
            @for (visit of appliance.visits; track visit.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ visitName(visit) }}</span>
                  <span class="row-meta">{{ visitDetails(visit) }}</span>
                  @if (due(appliance, visit); as by) {
                    <p class="small">
                      {{
                        i18n.t(
                          region() === 'brussels'
                            ? 'maintenance.visit.reportByBrussels'
                            : 'maintenance.visit.reportBy',
                          { date: day(by) }
                        )
                      }}
                      @if (by < today()) {
                        <span class="badge" data-status="expired">{{
                          i18n.t('maintenance.passed')
                        }}</span>
                      }
                    </p>
                  }
                  @if (visit.reportedOn; as reportedOn) {
                    <p class="small">
                      {{ i18n.t('maintenance.visit.reported', { date: day(reportedOn) }) }}
                    </p>
                  }
                  @if (appliance.kind !== 'boiler' && missing(appliance, visit); as missing) {
                    <p class="small muted">
                      {{ i18n.t('maintenance.visit.copyMissing', { fields: missing }) }}
                    </p>
                  }
                  <flie-record-files
                    base="/appliance-visits"
                    [record]="visit.id"
                    [name]="visitName(visit)"
                    add="maintenance.visit.addCertificate"
                    [files]="filesOf(visit)"
                    [ready]="files().ready"
                    (changed)="refresh()"
                  />
                </div>
                <div class="row-actions">
                  @if (due(appliance, visit)) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="report(visit, today())"
                    >
                      {{ i18n.t('maintenance.visit.markReported') }}
                    </button>
                  } @else if (visit.reportedOn !== null) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="report(visit, null)"
                    >
                      {{ i18n.t('maintenance.visit.undoReported') }}
                    </button>
                  }
                  @if (appliance.kind !== 'boiler') {
                    <button type="button" class="btn btn-secondary" (click)="print(visit)">
                      {{ i18n.t('maintenance.visit.copy') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('maintenance.removeVisit', {
                        name: i18n.t(visitKey(visit)),
                        date: day(visit.doneOn),
                      })
                    "
                    (click)="removeVisit(visit)"
                  >
                    {{ i18n.t('maintenance.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('maintenance.visits.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="appliance-visit-add">
          <h2 id="appliance-visit-add">{{ i18n.t('maintenance.visit.add') }}</h2>
          <flie-visit-form
            [appliance]="appliance"
            [workers]="workers()"
            [today]="today()"
            [busy]="busy()"
            (changed)="renew()"
            (saved)="addVisit(appliance, $event)"
          />
        </section>
        <section class="card" aria-labelledby="appliance-facts">
          <h2 id="appliance-facts">{{ i18n.t('maintenance.facts') }}</h2>
          <details>
            <summary>{{ i18n.t('maintenance.edit') }}</summary>
            <flie-appliance-form
              [appliance]="appliance"
              [sites]="sites()"
              [today]="today()"
              [busy]="busy()"
              (saved)="update(appliance, $event)"
            />
            <p>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="remove(appliance)"
              >
                {{ i18n.t('maintenance.removeAppliance') }}
              </button>
            </p>
          </details>
        </section>
        @if (printed(); as visit) {
          <article class="appliance-copy">
            <h2>{{ i18n.t('maintenance.copy.title') }}</h2>
            <dl>
              @for (fact of copy(appliance, visit); track fact.label) {
                <dt>{{ i18n.t(fact.label) }}</dt>
                <dd>{{ fact.value ?? '………… (' + i18n.t('maintenance.copy.missing') + ')' }}</dd>
              }
            </dl>
            <p>{{ i18n.t('maintenance.copy.note') }}</p>
          </article>
        }
      }
    </div>
  `,
})
export class ApplianceDetail implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly router = inject(Router);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly register = signal<MaintenanceRegister | null>(null);
  protected readonly appliance = computed(
    () => this.register()?.appliances.find((one) => one.id === this.id()) ?? null,
  );
  /** The certificates themselves, by visit. */
  protected readonly files = signal<VisitFiles>({ files: [], ready: true });
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean; site?: string } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly printed = signal<ApplianceVisit | null>(null);
  protected readonly chosenDay = signal('');
  protected readonly region = computed(
    () => this.sites().find((site) => site.id === this.appliance()?.worksiteId)?.region ?? null,
  );
  protected readonly address = computed(
    () => this.sites().find((site) => site.id === this.appliance()?.worksiteId)?.address ?? '',
  );
  protected readonly task = computed(() => {
    const appliance = this.appliance();
    return appliance === null
      ? undefined
      : maintenanceTasks([appliance], () => this.region()).find((one) => one.kind !== 'report');
  });
  /** The day chosen, or the next day the rules give, never one in the past. */
  protected readonly planDay = computed(() => {
    const by = this.task()?.by ?? '';
    return this.chosenDay() || (by > this.today() ? by : this.today());
  });
  /** Kept until the visit is recorded or edited, so sending it again records it once. */
  private sendId: string = crypto.randomUUID();
  /** Kept until the order is made, for the same reason. */
  private orderId: string = crypto.randomUUID();

  /** The leak loss of the latest calendar years, with the limits it passes, as sentences. */
  protected readonly loss = computed((): string[] => {
    const appliance = this.appliance();
    const region = this.region();
    const advice = appliance === null ? null : lossAdvice(appliance, region);
    if (appliance === null || advice === null) return [];
    return [
      ...advice.years.map((loss) =>
        loss.percent === null
          ? this.i18n.t('maintenance.loss.noCharge', { year: loss.year })
          : this.i18n.t(loss.partial ? 'maintenance.loss.atLeast' : 'maintenance.loss.year', {
              year: loss.year,
              percent: this.percent(loss.percent),
              added: this.kilos(loss.addedGrams),
              charge: this.kilos(appliance.chargeGrams ?? 0),
            }),
      ),
      ...advice.warnings.map(({ kind, years }) =>
        this.i18n.t(
          region === 'brussels' && (kind === 'over5' || kind === 'twice')
            ? `maintenance.loss.${kind}Brussels`
            : `maintenance.loss.${kind}`,
          { years: years.join(' + ') },
        ),
      ),
    ];
  });

  /** What the site's region adds, in words only: no day is counted from it. */
  protected readonly addition = computed(() => {
    const appliance = this.appliance();
    const note = appliance === null ? null : regionNote(appliance.kind, this.region());
    return note === null ? null : (`maintenance.${note}` as const);
  });

  /** What the saved rules say, as sentences. */
  protected readonly advice = computed((): string[] => {
    const appliance = this.appliance();
    if (appliance === null) return [];
    if (appliance.kind === 'boiler') {
      const advice = serviceAdvice(appliance, this.region());
      if (advice.kind === 'no-visit')
        return [this.i18n.t('maintenance.service.no-visit', { months: advice.months })];
      if (advice.kind !== 'due') return [this.i18n.t(`maintenance.service.${advice.kind}`)];
      const { months, due, latest, fromInspection } = advice;
      return [
        latest === null
          ? this.i18n.t('maintenance.service.dueBrussels', { months, due: this.day(due) })
          : this.i18n.t('maintenance.service.due', {
              months,
              due: this.day(due),
              latest: this.day(latest),
            }),
        ...(fromInspection ? [this.i18n.t('maintenance.service.fromInspection')] : []),
      ];
    }
    const advice = leakAdvice(appliance);
    if (advice.kind !== 'due') return [this.i18n.t(`maintenance.leak.${advice.kind}`)];
    const { months, due, recheckBy } = advice;
    return [
      ...(recheckBy === null
        ? []
        : [this.i18n.t('maintenance.leak.recheck', { date: this.day(recheckBy) })]),
      due === null
        ? this.i18n.t('maintenance.leak.no-visit', { months })
        : this.i18n.t('maintenance.leak.due', { months, due: this.day(due) }),
    ];
  });

  ngOnInit(): void {
    void this.run(async () => {
      const [sites, workers] = await Promise.all([
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ workers: Worker[] }>('/workers'),
      ]);
      this.sites.set(sites.worksites);
      this.workers.set(workers.workers);
    });
  }

  protected day(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  private siteLabel(appliance: Appliance): string {
    return this.sites().find((site) => site.id === appliance.worksiteId)?.label ?? '';
  }

  /** Where the proof is, or that it is still open for a device placed after an end date (BC98). */
  protected marketProof(appliance: Appliance): string | null {
    if (appliance.marketProof !== null)
      return this.i18n.t('maintenance.marketProof.kept', { where: appliance.marketProof });
    const asked = marketProofAsked(appliance);
    return asked === null
      ? null
      : this.i18n.t('maintenance.marketProof.open', {
          date: this.day(asked.placedOn),
          from: this.day(asked.from),
        });
  }

  protected subtitle(appliance: Appliance): string {
    const amount = (value: number, unit: string): string =>
      `${(value / 1000).toLocaleString(this.i18n.locale())} ${unit}`;
    return [
      this.i18n.t(`maintenance.kind.${appliance.kind}`),
      this.siteLabel(appliance),
      appliance.fuel === null ? '' : this.i18n.t(`maintenance.fuel.${appliance.fuel}`),
      appliance.powerWatts === null ? '' : amount(appliance.powerWatts, 'kW'),
      appliance.refrigerant ?? '',
      appliance.chargeGrams === null ? '' : amount(appliance.chargeGrams, 'kg'),
      appliance.identifier ?? '',
      appliance.endedOn === null
        ? ''
        : this.i18n.t('maintenance.ended', { date: this.day(appliance.endedOn) }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  /** Grams as kilograms or kilograms as tonnes, without the unit its label names. */
  private thousands(value: number | null): string | null {
    return value === null ? null : (value / 1000).toLocaleString(this.i18n.locale());
  }

  private kilos(grams: number): string {
    return `${(grams / 1000).toLocaleString(this.i18n.locale())} kg`;
  }

  /** One decimal, rounded up so that a loss just above a limit never reads as the limit. */
  private percent(value: number): string {
    return `${(Math.ceil(value * 10 - 1e-9) / 10).toLocaleString(this.i18n.locale())}%`;
  }

  protected visitKey(visit: ApplianceVisit): MessageKey {
    return `maintenance.visit.kind.${visit.kind}`;
  }

  protected visitName(visit: ApplianceVisit): string {
    return `${this.i18n.t(this.visitKey(visit))}, ${this.day(visit.doneOn)}`;
  }

  private quantity(visit: ApplianceVisit): string | null {
    return visit.quantityGrams === null ? null : this.kilos(visit.quantityGrams);
  }

  protected filesOf(visit: ApplianceVisit): RecordFile[] {
    return this.files().files.filter(({ visitId }) => visitId === visit.id);
  }

  protected visitDetails(visit: ApplianceVisit): string {
    return [
      visit.workerName,
      visit.refrigerant,
      this.quantity(visit),
      visit.reason,
      visit.findings,
      visit.parts,
      visit.reference === null
        ? null
        : this.i18n.t('safetyRecords.referenceShown', { reference: visit.reference }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected due(appliance: Appliance, visit: ApplianceVisit): string | null {
    return reportBy(appliance, visit, this.region());
  }

  protected missing(appliance: Appliance, visit: ApplianceVisit): string {
    return missingOnCopy(visit, appliance)
      .map((field) => this.i18n.t(COPY_LABELS[field]))
      .join(', ');
  }

  /** The owner's copy: what is recorded, and a marked gap for what the rule names and is not. */
  protected copy(appliance: Appliance, visit: ApplianceVisit): Fact[] {
    const missing = new Set<MessageKey>(
      missingOnCopy(visit, appliance).map((field) => COPY_LABELS[field]),
    );
    const origin = visit.gasOrigin;
    // Worked out after each top-up, for the year so far; left to fill in when a fact is missing.
    const region = this.region();
    const loss =
      visit.kind === 'refrigerant-added' && (region === 'flanders' || region === 'brussels')
        ? leakLoss(appliance, visit.doneOn.slice(0, 4), visit.doneOn)
        : null;
    if (loss !== null) missing.add('maintenance.copy.loss');
    const facts: Fact[] = [
      { label: 'maintenance.copy.company', value: this.company.name() },
      { label: 'maintenance.visit.companyNumber', value: visit.companyNumber },
      { label: 'maintenance.facts', value: `${appliance.label}, ${this.siteLabel(appliance)}` },
      { label: 'maintenance.identifier', value: appliance.identifier },
      { label: 'maintenance.visit.kind', value: this.i18n.t(this.visitKey(visit)) },
      { label: 'maintenance.visit.doneOn', value: this.day(visit.doneOn) },
      { label: 'maintenance.refrigerant', value: visit.refrigerant },
      { label: 'maintenance.visit.quantity', value: this.quantity(visit) },
      ...(visit.kind === 'installed'
        ? [
            { label: 'maintenance.charge' as const, value: this.thousands(appliance.chargeGrams) },
            { label: 'maintenance.co2e' as const, value: this.thousands(appliance.co2eKg) },
          ]
        : []),
      {
        label: 'maintenance.copy.loss',
        value:
          loss === null || loss.percent === null || loss.partial
            ? null
            : this.percent(loss.percent),
      },
      { label: 'maintenance.visit.reason', value: visit.reason },
      {
        label: 'maintenance.visit.gasOrigin',
        value: origin === null ? null : this.i18n.t(`maintenance.visit.gasOrigin.${origin}`),
      },
      { label: 'maintenance.visit.gasSource', value: visit.gasSource },
      { label: 'maintenance.visit.findings', value: visit.findings },
      { label: 'maintenance.visit.worker', value: visit.workerName },
      { label: 'maintenance.visit.workerNumber', value: visit.workerNumber },
    ];
    return facts.filter((fact) => fact.value !== null || missing.has(fact.label));
  }

  protected print(visit: ApplianceVisit): void {
    this.printed.set(visit);
    // Printed once the copy is on the page.
    afterPaint(() => {
      document.body.classList.add('printing-appliance');
      const done = (): void => {
        document.body.classList.remove('printing-appliance');
        window.removeEventListener('afterprint', done);
      };
      window.addEventListener('afterprint', done);
      window.print();
    });
  }

  protected async plan(event: Event, appliance: Appliance): Promise<void> {
    event.preventDefault();
    const plannedOn = this.planDay();
    const kind = this.task()?.kind;
    const task =
      kind === 'service' || kind === 'leak-check' || kind === 'recheck'
        ? kind
        : appliance.kind === 'boiler'
          ? 'service'
          : 'leak-check';
    await this.run(async () => {
      await this.api.send('POST', `/worksites/${appliance.worksiteId}/work-orders`, {
        id: this.orderId,
        title: this.i18n
          .t('maintenance.plan.title', {
            task: this.i18n.t(`maintenance.task.${task}`),
            name: appliance.label,
          })
          .slice(0, 120),
        plannedOn,
      });
      // Noted on the order, so its technician can open the appliance (ADR 0176).
      await this.api.send(
        'PUT',
        `/maintained-appliances/${appliance.id}/work-orders/${this.orderId}`,
      );
      this.orderId = crypto.randomUUID();
      this.message.set({
        text: this.i18n.t('maintenance.planned', { date: this.day(plannedOn) }),
        error: false,
        site: appliance.worksiteId,
      });
    });
  }

  protected async addVisit(appliance: Appliance, fields: VisitFields): Promise<void> {
    await this.change('maintenance.visit.saved', async () => {
      await this.api.send('POST', `/maintained-appliances/${appliance.id}/visits`, {
        id: this.sendId,
        ...fields,
      });
      this.renew();
    });
  }

  protected async report(visit: ApplianceVisit, reportedOn: string | null): Promise<void> {
    await this.change('maintenance.saved', () =>
      this.api.send('PUT', `/appliance-visits/${visit.id}/report`, { reportedOn }),
    );
  }

  protected async removeVisit(visit: ApplianceVisit): Promise<void> {
    if (!window.confirm(this.i18n.t('maintenance.confirmRemoveVisit'))) return;
    await this.change('maintenance.saved', () =>
      this.api.send('DELETE', `/appliance-visits/${visit.id}`),
    );
  }

  protected async update(appliance: Appliance, fields: ApplianceFields): Promise<void> {
    await this.change('maintenance.saved', () =>
      this.api.send('PUT', `/maintained-appliances/${appliance.id}`, {
        ...fields,
        version: appliance.version,
      }),
    );
  }

  protected async remove(appliance: Appliance): Promise<void> {
    const question = this.i18n.t('maintenance.confirmRemove', { name: appliance.label });
    if (!window.confirm(question)) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/maintained-appliances/${appliance.id}`);
      await this.router.navigateByUrl('/maintenance');
    });
  }

  private change(saved: MessageKey, action: () => Promise<unknown>): Promise<void> {
    return this.run(async () => {
      await action();
      this.message.set({ text: this.i18n.t(saved), error: false });
    });
  }

  /** After a file was added or removed; its own line says how that went. */
  protected refresh(): void {
    void this.run(() => Promise.resolve());
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      const [register, files] = await Promise.all([
        this.api.get<MaintenanceRegister>('/maintained-appliances'),
        this.api.get<VisitFiles>('/appliance-visit-files'),
      ]);
      this.register.set(register);
      this.files.set(files);
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(maintenanceError(error)), error: true });
    } finally {
      this.busy.set(false);
    }
  }
}
