import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { REPAIR_OUTCOMES, type RepairOutcome } from './after-sales-rules';
import type { Appliance, ApplianceVisit } from './maintenance-rules';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SiteLogPhotos } from './site-log-photos';
import type { LogPage, Shown } from './site-log-rules';
import { VisitForm, type VisitFields } from './visit-form';

export type JobVisit = Pick<
  ApplianceVisit,
  'id' | 'doneOn' | 'kind' | 'refrigerant' | 'quantityGrams' | 'reason' | 'findings' | 'parts'
>;
export interface JobRepair {
  readonly id: string;
  readonly doneOn: string;
  readonly outcome: RepairOutcome;
  readonly note: string;
}
export interface JobPage extends LogPage {
  readonly title: string;
  readonly appliance:
    | (Omit<Appliance, 'worksiteId' | 'endedOn' | 'marketProof' | 'visits' | 'version'> & {
        readonly visits: readonly JobVisit[];
        readonly workerNumber: string | null;
        readonly companyNumber: string | null;
      })
    | null;
  readonly complaint: {
    readonly reportedOn: string;
    readonly description: string;
    readonly nextStep: string | null;
    readonly photos: readonly string[];
    readonly repairs: readonly JobRepair[];
  } | null;
}

const VISITS = /^\/work-orders\/([^/]+)\/job\/visits$/;
const REPAIRS = /^\/work-orders\/([^/]+)\/job\/repairs$/;
const PHOTOS = 10;
const EMPTY = { doneOn: '', outcome: 'repaired', note: '' };
type Draft = Readonly<typeof EMPTY>;

/**
 * What a technician needs on the spot for a work order of theirs (BC57, BC64, ADR 0176): the
 * appliance with its last visits, or the complaint with its photos, and a form for what was done.
 * Also without a signal. The office corrects, removes and decides.
 */
@Component({
  selector: 'flie-service-job',
  imports: [FormField, SiteLogHead, SiteLogPhotos, VisitForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="serviceJob.title"
        hint="serviceJob.hint"
        offText="serviceJob.off"
        [siteId]="null"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
      />
      @if (data()?.appliance; as appliance) {
        <section class="card" aria-labelledby="job-appliance">
          <h2 id="job-appliance">{{ appliance.label }}</h2>
          <p>{{ plate(appliance) }}</p>
          <h3>{{ i18n.t('maintenance.visits') }}</h3>
          <ul class="rows">
            @for (visit of visits(); track visit.id) {
              <li class="row" data-visit>
                <div class="row-main">
                  <span class="row-title">
                    {{ i18n.t(visitKey(visit)) }} · {{ when(visit.doneOn, null) }}
                  </span>
                  <span class="row-meta">{{ visitFacts(visit) }}</span>
                  @if (visit.waiting) {
                    <span class="row-meta">{{ i18n.t('siteCondition.waiting') }}</span>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('maintenance.visits.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="job-visit">
          <h2 id="job-visit">{{ i18n.t('serviceJob.visit') }}</h2>
          @if (form(); as form) {
            <flie-visit-form
              [appliance]="form"
              [workers]="null"
              [workerNumber]="form.workerNumber"
              [today]="today()"
              [busy]="run.busy()"
              (saved)="addVisit($event)"
            />
          }
        </section>
      }
      @if (data()?.complaint; as complaint) {
        <section class="card" aria-labelledby="job-complaint">
          <h2 id="job-complaint">{{ i18n.t('serviceJob.complaint') }}</h2>
          <p class="small muted">
            {{ i18n.t('serviceJob.reported', { date: when(complaint.reportedOn, null) }) }}
          </p>
          <p class="paper-lines">{{ complaint.description }}</p>
          @if (complaint.nextStep; as step) {
            <p>{{ i18n.t('serviceJob.nextStep', { step }) }}</p>
          }
          <h3>{{ i18n.t('afterSales.photos') }}</h3>
          <flie-site-log-photos
            [owner]="owner()"
            [name]="data()?.title ?? ''"
            [photos]="complaint.photos"
            [most]="most"
            [removable]="false"
            (changed)="again()"
          />
          <h3>{{ i18n.t('serviceJob.repairs') }}</h3>
          <ul class="rows">
            @for (repair of repairs(); track repair.id) {
              <li class="row" data-repair>
                <div class="row-main">
                  <span class="row-title">
                    {{ i18n.t(outcomeKey(repair)) }} · {{ when(repair.doneOn, null) }}
                  </span>
                  <span class="paper-lines">{{ repair.note }}</span>
                  @if (repair.waiting) {
                    <span class="row-meta">{{ i18n.t('siteCondition.waiting') }}</span>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('serviceJob.noRepairs') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="job-repair">
          <h2 id="job-repair">{{ i18n.t('serviceJob.repair') }}</h2>
          <form class="form" (submit)="saveRepair($event)">
            <flie-form-field
              name="repair-day"
              kind="date"
              [label]="i18n.t('serviceJob.day')"
              [required]="true"
              [max]="today()"
              [value]="draft().doneOn || today()"
              (valueChange)="set('doneOn', $event)"
            />
            <flie-form-field
              name="repair-outcome"
              kind="select"
              [label]="i18n.t('serviceJob.outcome')"
              [options]="options(outcomes, 'serviceJob.outcome')"
              [value]="draft().outcome"
              (valueChange)="set('outcome', $event)"
            />
            <flie-form-field
              name="repair-note"
              kind="area"
              [label]="i18n.t('serviceJob.note')"
              [hint]="i18n.t('serviceJob.noteHint')"
              [required]="true"
              [max]="1000"
              [value]="draft().note"
              (valueChange)="set('note', $event)"
            />
            <p>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="run.busy() || draft().note.trim() === ''"
              >
                {{ i18n.t('common.save') }}
              </button>
            </p>
          </form>
        </section>
      } @else if (photosLeft()) {
        <!-- Taken before the company stopped showing complaints: still sent, or shown as refused. -->
        <section class="card">
          <flie-site-log-photos
            [owner]="owner()"
            [name]="data()?.title ?? ''"
            [most]="0"
            (changed)="again()"
          />
        </section>
      }
      @if (data()?.enabled) {
        <p class="muted small">{{ i18n.t('serviceJob.office') }}</p>
      }
    </div>
  `,
})
export default class ServiceJob extends SiteLogPage<JobPage> {
  protected readonly part = 'job';
  protected readonly paths = [VISITS, REPAIRS];
  protected readonly outcomes = REPAIR_OUTCOMES;
  protected readonly most = PHOTOS;
  protected readonly draft = signal<Draft>(EMPTY);

  protected override source(): { readonly path: string; readonly name: string } {
    return { path: `/work-orders/${this.id()}/job`, name: `job:${this.id()}` };
  }
  protected readonly owner = computed(() => `/work-orders/${this.id()}/job`);
  protected override photoOwners = (): string[] => [this.owner()];
  protected readonly photosLeft = computed(
    () => this.data() !== null && this.queue.mine().some(({ owner }) => owner === this.owner()),
  );

  /** The latest first, with those still on this phone. */
  protected readonly visits = computed(() =>
    this.merged<JobVisit>(this.data()?.appliance?.visits, VISITS).sort((a, b) =>
      b.doneOn.localeCompare(a.doneOn),
    ),
  );
  protected readonly repairs = computed(() =>
    this.merged<JobRepair>(this.data()?.complaint?.repairs, REPAIRS).sort((a, b) =>
      b.doneOn.localeCompare(a.doneOn),
    ),
  );
  /** Stays the same object until a visit is added, so reading the page again keeps what is typed. */
  protected readonly form = computed(
    () => {
      const appliance = this.data()?.appliance ?? null;
      return appliance === null
        ? null
        : {
            kind: appliance.kind,
            refrigerant: appliance.refrigerant,
            workerNumber: appliance.workerNumber ?? '',
            visits: [{ companyNumber: appliance.companyNumber }],
            count: this.visits().length,
          };
    },
    { equal: (a, b) => JSON.stringify(a) === JSON.stringify(b) },
  );

  protected visitKey(visit: Shown<JobVisit>): MessageKey {
    return `maintenance.visit.kind.${visit.kind}`;
  }
  protected outcomeKey(repair: Shown<JobRepair>): MessageKey {
    return `serviceJob.outcome.${repair.outcome}`;
  }

  private amount(value: number | null, unit: string): string | null {
    return value === null
      ? null
      : `${(value / 1000).toLocaleString(this.i18n.locale())}\u00a0${unit}`;
  }

  protected plate(appliance: NonNullable<JobPage['appliance']>): string {
    return [
      this.i18n.t(`maintenance.kind.${appliance.kind}`),
      appliance.identifier,
      appliance.buildYear,
      appliance.fuel === null ? null : this.i18n.t(`maintenance.fuel.${appliance.fuel}`),
      this.amount(appliance.powerWatts, 'kW'),
      appliance.refrigerant,
      this.amount(appliance.chargeGrams, 'kg'),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected visitFacts(visit: Shown<JobVisit>): string {
    return (
      [
        visit.refrigerant,
        this.amount(visit.quantityGrams, 'kg'),
        visit.reason,
        visit.findings,
        visit.parts,
      ]
        // A visit the phone kept from an earlier version has no parts at all.
        .filter(Boolean)
        .join(' · ')
    );
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected addVisit(fields: VisitFields): void {
    void this.add(`${this.owner()}/visits`, fields);
  }

  protected async saveRepair(event: Event): Promise<void> {
    event.preventDefault();
    const { doneOn, outcome, note } = this.draft();
    const saved = await this.add(`${this.owner()}/repairs`, {
      doneOn: doneOn || this.today(),
      outcome,
      note: note.trim(),
    });
    if (saved) this.draft.set(EMPTY);
  }
}
