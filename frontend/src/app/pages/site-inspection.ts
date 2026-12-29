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
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatWorked } from '../shared/site-diary';
import { localToday, shiftDays } from '../shared/today';
import {
  DOSSIER_DAYS,
  evidence,
  INSPECTORS,
  OUTSIDE,
  type EvidenceLine,
  type InspectionDossier,
  type Inspector,
} from './inspection-rules';

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  order: 'inspection.error.order',
  'too-long': 'inspection.error.tooLong',
  'not-after-today': 'inspection.error.future',
};

/** That a dossier was made; its contents are not stored. */
interface MadeDossier {
  readonly madeAt: string;
  readonly inspector: Inspector;
  readonly from: string;
  readonly to: string;
  readonly people: number;
  readonly byName: string | null;
}

/**
 * An inspection dossier for one site and period (BC37, from BC7, ADR 0110), for administrators.
 * The server returns only what the chosen kind of inspector's dossier holds and audits that it was
 * made; this page words the evidence, says what is not recorded and prints it. Nothing is sent,
 * and it never says that a dossier is complete.
 */
@Component({
  selector: 'flie-site-inspection',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print styles hide the app around the dossier, so they reach outside this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .inspection-table {
      overflow-x: auto;
    }
    .inspection-table table {
      width: 100%;
      border-collapse: collapse;
    }
    .inspection-table caption {
      text-align: left;
    }
    .inspection-table th,
    .inspection-table td {
      padding: 0.375rem 0.5rem;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid var(--muted);
    }
    @media print {
      body.printing-inspection * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-inspection:has(.inspection-print)
        :not(:has(.inspection-print), .inspection-print, .inspection-print *) {
        display: none;
      }
      body.printing-inspection .inspection-print,
      body.printing-inspection .inspection-print * {
        visibility: visible;
      }
      body.printing-inspection .inspection-print {
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('diary.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('inspection.title') }}</h1>
        <p class="muted">{{ label() }}</p>
        <p class="muted">{{ i18n.t('inspection.intro') }}</p>
      </header>

      <form class="card form" (submit)="make($event)">
        <div class="field">
          <label class="field-label" for="inspection-kind">{{ i18n.t('inspection.for') }}</label>
          <select
            id="inspection-kind"
            aria-describedby="inspection-kind-hint"
            (change)="change(inspector, $any($event.target).value)"
          >
            @for (kind of inspectors; track kind) {
              <option [value]="kind" [selected]="kind === inspector()">
                {{ i18n.t(kindKey(kind)) }}
              </option>
            }
          </select>
          <span id="inspection-kind-hint" class="small muted">{{ i18n.t(scopeKey()) }}</span>
        </div>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="inspection-from">{{ i18n.t('inspection.from') }}</label>
            <input
              id="inspection-from"
              type="date"
              required
              [max]="today()"
              [value]="from()"
              (input)="change(from, $any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="inspection-to">{{ i18n.t('inspection.to') }}</label>
            <input
              id="inspection-to"
              type="date"
              required
              [max]="today()"
              [value]="to()"
              (input)="change(to, $any($event.target).value)"
            />
          </div>
        </div>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="busy() || from() === '' || to() === ''"
        >
          {{ i18n.t('inspection.make') }}
        </button>
        <p class="small muted">{{ i18n.t('inspection.audited', { days: longest }) }}</p>
      </form>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (dossier(); as dossier) {
        <p>
          <button type="button" class="btn" (click)="print()">
            {{ i18n.t('inspection.print') }}
          </button>
        </p>
        <article class="inspection-print stack" aria-labelledby="inspection-heading">
          <section class="card">
            <h2 id="inspection-heading">{{ i18n.t(kindKey(dossier.inspector)) }}</h2>
            <p>
              <strong>{{ dossier.site.label }}</strong><br />{{ dossier.site.address || '—' }}
            </p>
            <p>{{ period(dossier) }}</p>
            <p class="small">
              {{ i18n.t('inspection.madeAt', { company: company.name(), when: moment(dossier) }) }}
            </p>
            <p class="small">{{ i18n.t('inspection.notComplete') }}</p>
          </section>

          <section class="card" aria-labelledby="inspection-open">
            <h2 id="inspection-open">{{ i18n.t('inspection.open') }}</h2>
            <ul class="rows">
              @for (line of open(); track $index) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ name(line) }}</span>
                    <span class="row-meta">{{ status(line) }}</span>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('inspection.noneOpen') }}</li>
              }
            </ul>
          </section>

          <section class="card" aria-labelledby="inspection-recorded">
            <h2 id="inspection-recorded">{{ i18n.t('inspection.recorded') }}</h2>
            <ul class="rows">
              @for (line of recorded(); track $index) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ name(line) }}</span>
                    <span class="row-meta">{{ details(line) }}</span>
                    @if (line.item === 'declaration') {
                      <!-- PC 124 agreement of 4 December 2014, art. 4 (ADR 0030, ADR 0110). -->
                      <span class="row-meta" data-copy-on-site>{{
                        i18n.t('inspection.copyOnSite')
                      }}</span>
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('inspection.noneRecorded') }}</li>
              }
            </ul>
          </section>

          @if (dossier.social !== null) {
            <section class="card" aria-labelledby="inspection-time">
              <h2 id="inspection-time">{{ i18n.t('inspection.time') }}</h2>
              <p class="small">{{ i18n.t('inspection.timeHint') }}</p>
              @if (sessions().length > 0) {
                <!-- Scrolls sideways on a phone, so the keyboard reaches it too. -->
                <div
                  class="inspection-table"
                  tabindex="0"
                  role="group"
                  aria-labelledby="inspection-time"
                >
                  <table class="small">
                    <thead>
                      <tr>
                        <th scope="col">{{ i18n.t('inspection.col.day') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.person') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.start') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.stop') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.worked') }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (session of sessions(); track $index) {
                        <tr>
                          <td>{{ session.day }}</td>
                          <td>{{ session.name }}</td>
                          <td>{{ session.start }}</td>
                          <td>{{ session.stop }}</td>
                          <td>{{ session.worked }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }
            </section>
          }

          @if (dossier.social?.registrations; as sent) {
            <section class="card" aria-labelledby="inspection-registrations">
              <h2 id="inspection-registrations">{{ i18n.t('inspection.registrations') }}</h2>
              <p class="small">
                {{
                  i18n.t(
                    sent.length === 0
                      ? 'inspection.registrationsNone'
                      : 'inspection.registrationsHint'
                  )
                }}
              </p>
              @if (sent.length > 0) {
                <div
                  class="inspection-table"
                  tabindex="0"
                  role="group"
                  aria-labelledby="inspection-registrations"
                >
                  <table class="small">
                    <thead>
                      <tr>
                        <th scope="col">{{ i18n.t('inspection.col.day') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.person') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.registration') }}</th>
                        <th scope="col">{{ i18n.t('inspection.col.answer') }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (line of registrations(); track $index) {
                        <tr>
                          <td>{{ line.day }}</td>
                          <td>{{ line.name }}</td>
                          <td>{{ line.what }}</td>
                          <td>{{ line.answer }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }
            </section>
          }

          <section class="card" aria-labelledby="inspection-outside">
            <h2 id="inspection-outside">{{ i18n.t('inspection.outside') }}</h2>
            <p class="small">{{ i18n.t('inspection.outsideHint') }}</p>
            <ul>
              @for (item of outside(); track item) {
                <li>{{ i18n.t(item) }}</li>
              }
            </ul>
          </section>
        </article>
      }

      @if (earlier(); as earlier) {
        <section class="card" aria-labelledby="inspection-earlier">
          <h2 id="inspection-earlier">{{ i18n.t('inspection.earlier') }}</h2>
          <p class="small muted">{{ i18n.t('inspection.earlierHint') }}</p>
          <ul class="rows">
            @for (one of earlier; track $index) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title"
                    >{{ i18n.t(kindKey(one.inspector)) }} · {{ period(one) }}</span
                  >
                  <span class="row-meta">{{ madeBy(one) }}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="i18n.t('inspection.againFor', { what: again(one) })"
                  (click)="fill(one)"
                >
                  {{ i18n.t('inspection.again') }}
                </button>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('inspection.noneEarlier') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class SiteInspection implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly inspectors = INSPECTORS;
  protected readonly longest = DOSSIER_DAYS;
  protected readonly label = signal('');
  protected readonly inspector = signal<Inspector>('social');
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly from = signal('');
  protected readonly to = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly dossier = signal<InspectionDossier | null>(null);
  /** Null until read; a failed read leaves the list out. */
  protected readonly earlier = signal<readonly MadeDossier[] | null>(null);
  private readonly lines = computed(() => {
    const dossier = this.dossier();
    return dossier === null ? [] : evidence(dossier);
  });
  protected readonly open = computed(() => this.lines().filter((l) => l.state !== 'recorded'));
  protected readonly recorded = computed(() => this.lines().filter((l) => l.state === 'recorded'));
  protected readonly outside = computed(() =>
    OUTSIDE[this.dossier()?.inspector ?? 'social']
      .filter((item) => item !== 'equipment' || (this.dossier()?.equipment ?? null) === null)
      .map((item) => `inspection.outside.${item}` as MessageKey),
  );
  /** What Flie sent to the official service, with its answer in words. */
  protected readonly registrations = computed(() => {
    const dossier = this.dossier();
    return (dossier?.social?.registrations ?? []).map((one) => ({
      day: this.i18n.formatLocalDate(one.registrationDate),
      name: dossier?.people.find((person) => person.workerId === one.workerId)?.name ?? '',
      what: [
        one.provider === 'ciao' ? 'CIaO' : 'Checkinatwork',
        this.i18n.t(`inspection.action.${one.action}`),
        // A daily presence has no hour of its own.
        ...(one.action === 'presence' ? [] : [this.clock(one.occurredAt)]),
      ].join(' · '),
      answer: this.i18n.t(`official.state.${one.state}`, {
        reference: one.receiptReference ?? '',
        codes: one.problems.join(', '),
      }),
    }));
  });
  protected readonly sessions = computed(() => {
    const dossier = this.dossier();
    const timeZone = this.company.timeZone();
    return (dossier?.social?.sessions ?? []).map((session) => ({
      day: this.i18n.formatLocalDate(localToday(timeZone, new Date(session.startedAt))),
      name: dossier?.people.find((person) => person.workerId === session.workerId)?.name ?? '',
      start: this.clock(session.startedAt),
      stop:
        session.endedAt === null
          ? this.i18n.t('inspection.notStopped')
          : this.clock(session.endedAt),
      worked: formatWorked(session.workedMs),
    }));
  });

  ngOnInit(): void {
    this.to.set(this.today());
    this.from.set(shiftDays(this.today(), -6));
    void this.load();
    void this.loadEarlier();
  }

  private async loadEarlier(): Promise<void> {
    try {
      const path = `/worksites/${this.id()}/inspection-dossiers`;
      this.earlier.set((await this.api.get<{ dossiers: MadeDossier[] }>(path)).dossiers);
    } catch {
      this.earlier.set(null);
    }
  }

  private async load(): Promise<void> {
    try {
      this.label.set((await this.api.get<Worksite>(`/worksites/${this.id()}`)).label);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  /** A changed choice takes the dossier off the page, so what is shown is what was asked. */
  protected change(field: { set(value: string): void }, value: string): void {
    field.set(value);
    this.dossier.set(null);
  }

  private clock(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected kindKey(kind: Inspector): MessageKey {
    return `inspection.kind.${kind}`;
  }

  protected scopeKey(): MessageKey {
    return `inspection.scope.${this.inspector()}`;
  }

  protected async make(event: Event): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    this.error.set(null);
    this.dossier.set(null);
    try {
      this.dossier.set(
        await this.api.send<InspectionDossier>(
          'POST',
          `/worksites/${this.id()}/inspection-dossiers`,
          { inspector: this.inspector(), from: this.from(), to: this.to() },
        ),
      );
      void this.loadEarlier();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  /** Puts an earlier one's choices in the form; nothing is made until the person asks. */
  protected fill(one: MadeDossier): void {
    this.inspector.set(one.inspector);
    this.from.set(one.from);
    this.to.set(one.to);
    this.dossier.set(null);
    document.getElementById('inspection-kind')?.focus();
  }

  protected again(one: MadeDossier): string {
    return `${this.i18n.t(this.kindKey(one.inspector))}, ${this.period(one)}`;
  }

  protected madeBy(one: MadeDossier): string {
    const when = this.moment(one);
    const made =
      one.byName === null
        ? this.i18n.t('inspection.made', { when })
        : this.i18n.t('inspection.madeBy', { when, name: one.byName });
    return `${made} · ${this.i18n.t('inspection.people', { count: one.people })}`;
  }

  protected period(dossier: Pick<InspectionDossier, 'from' | 'to'>): string {
    return this.i18n.t('common.fromTo', {
      from: this.i18n.formatLocalDate(dossier.from),
      to: this.i18n.formatLocalDate(dossier.to),
    });
  }

  protected moment(dossier: Pick<InspectionDossier, 'madeAt'>): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(dossier.madeAt));
  }

  protected name(line: EvidenceLine): string {
    const item = this.i18n.t(
      (line.item.startsWith('safety.')
        ? `safety.kind.${line.item.slice('safety.'.length)}`
        : line.item.startsWith('prevention.')
          ? `prevention.kind.${line.item.slice('prevention.'.length)}`
          : ['limosa', 'a1', 'work-permit', 'accident-insurance', 'liability-insurance'].includes(
                line.item,
              )
            ? `dossier.kind.${line.item}`
            : `inspection.item.${line.item}`) as MessageKey,
    );
    return line.who === null ? item : `${line.who}: ${item}`;
  }

  protected status(line: EvidenceLine): string {
    const key =
      line.item === 'registration'
        ? 'inspection.registration.unconfirmed'
        : line.item === 'time' && line.state !== 'recorded'
          ? `inspection.time.${line.state}`
          : `inspection.state.${line.state}`;
    const details = this.details(line);
    const state = this.i18n.t(key as MessageKey);
    return details === '' ? state : `${state} · ${details}`;
  }

  protected details(line: EvidenceLine): string {
    return [
      ...(line.exempt === true ? [this.i18n.t('inspection.exempt')] : []),
      ...(line.result === undefined ? [] : [this.i18n.t(`equipment.result.${line.result}`)]),
      ...line.detail,
      ...line.days.map((days) =>
        days.until === days.from
          ? this.i18n.formatLocalDate(days.from)
          : days.until === null
            ? this.i18n.t('common.from', { date: this.i18n.formatLocalDate(days.from) })
            : this.i18n.t('common.fromTo', {
                from: this.i18n.formatLocalDate(days.from),
                to: this.i18n.formatLocalDate(days.until),
              }),
      ),
    ].join(' · ');
  }

  protected print(): void {
    document.body.classList.add('printing-inspection');
    const done = (): void => {
      document.body.classList.remove('printing-inspection');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  private fail(error: unknown): void {
    const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
    this.error.set(
      this.i18n.t(refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic')),
    );
  }
}
