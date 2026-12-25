import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  type OnInit,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { ReadyWelcome } from './ready-check-rules';

/** Refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'welcome-exists': 'welcome.exists',
  'colleague-inactive': 'welcome.colleagueInactive',
  'worker-erased': 'welcome.erased',
  'stale-version': 'welcome.stale',
  'not-an-agency': 'welcome.notAgency',
};

/**
 * A newcomer's welcome on the ready-to-start check (BC44, ADR 0065). Without a record, the
 * administrator or the site's supervisor picks the experienced colleague who accompanies the
 * newcomer, the day and ticks that the information and instructions were given; they become the
 * organiser named on the statement. With one, the dated statement can be printed or withdrawn.
 * For an agency engagement, an administrator records the workstation sheet's number and date,
 * never its content, and whether health surveillance applies (yes, no or unknown). Advice only:
 * nothing is held without it. The statement prepares FOD WASO's model; it does not replace it.
 */
@Component({
  selector: 'flie-ready-welcome',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .welcome-entry {
      border-left: 4px solid var(--warn);
      padding: 0.25rem 0 0.25rem 0.75rem;
      display: grid;
      gap: 0.25rem;
    }
    .welcome-entry.done {
      border-left-color: var(--ok);
    }
    .welcome-entry p,
    .welcome-entry h3 {
      margin: 0;
    }
    .welcome-entry h3 {
      font-size: inherit;
    }
    .welcome-statement {
      display: none;
    }
    @media print {
      body.printing-welcome * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-welcome:has(.welcome-statement.printing)
        :not(
          :has(.welcome-statement.printing),
          .welcome-statement.printing,
          .welcome-statement.printing *
        ) {
        display: none;
      }
      body.printing-welcome .welcome-statement.printing,
      body.printing-welcome .welcome-statement.printing * {
        visibility: visible;
      }
      body.printing-welcome .welcome-statement.printing {
        display: grid;
        gap: 0.75rem;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="welcome-entry small" [class.done]="done()">
      <h3>{{ i18n.t('welcome.for', { name: name() }) }}</h3>
      @if (entry().record; as record) {
        <p>
          {{
            i18n.t('welcome.recorded', {
              date: i18n.formatLocalDate(record.welcomedOn),
              organiser: record.organiserName,
              colleague: record.accompaniedByName || i18n.t('welcome.colleagueGone'),
            })
          }}
        </p>
        <p class="row-actions">
          <button type="button" class="btn btn-secondary" (click)="print()">
            {{ i18n.t('welcome.print') }}
          </button>
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="withdraw()">
            {{ i18n.t('welcome.withdraw') }}
          </button>
        </p>
        <article
          class="welcome-statement"
          [class.printing]="printing()"
          [attr.aria-label]="i18n.t('welcome.statementTitle')"
        >
          <h2>{{ i18n.t('welcome.statementTitle') }}</h2>
          <p>{{ company.name() }}</p>
          <p>
            {{
              i18n.t('welcome.statementBody', {
                organiser: record.organiserName,
                name: name(),
                date: i18n.formatLocalDate(record.welcomedOn),
                colleague: record.accompaniedByName || i18n.t('welcome.colleagueGone'),
              })
            }}
          </p>
          <p>
            {{ i18n.t('welcome.statementStart', { date: i18n.formatLocalDate(entry().startsOn) }) }}
          </p>
          @if (entry().sheet; as sheet) {
            <p>{{ sheetText(sheet) }}</p>
          }
          <p>
            {{
              i18n.t('welcome.statementRecorded', {
                date: i18n.formatLocalDate(record.recordedAt.slice(0, 10)),
              })
            }}
          </p>
          <p>{{ i18n.t('welcome.statementSign', { organiser: record.organiserName }) }}</p>
          <p class="small">{{ i18n.t('welcome.statementModel') }}</p>
        </article>
      } @else {
        <p>{{ i18n.t('welcome.missing') }}</p>
        @if (mentor() !== null) {
          <p data-mentor>
            {{ i18n.t(suggested() === '' ? 'welcome.mentorAway' : 'welcome.mentorPicked') }}
          </p>
        }
        <form class="form" (submit)="$event.preventDefault(); save()">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="'welcome-colleague-' + entry().engagementId">{{
                i18n.t('welcome.colleague')
              }}</label>
              <select
                [id]="'welcome-colleague-' + entry().engagementId"
                required
                (change)="colleague.set($any($event.target).value)"
              >
                <option value="" [selected]="colleague() === ''">
                  {{ i18n.t('welcome.pick') }}
                </option>
                @for (person of colleagues(); track person.id) {
                  <option [value]="person.id" [selected]="colleague() === person.id">
                    {{ person.name }}
                  </option>
                }
              </select>
            </div>
            <div class="field grow">
              <label class="field-label" [for]="'welcome-day-' + entry().engagementId">{{
                i18n.t('welcome.day')
              }}</label>
              <input
                [id]="'welcome-day-' + entry().engagementId"
                type="date"
                required
                [max]="today()"
                [value]="day()"
                (input)="day.set($any($event.target).value)"
              />
            </div>
          </div>
          <label class="choice">
            <input
              type="checkbox"
              [checked]="given()"
              (change)="given.set($any($event.target).checked)"
            />
            <span>{{ i18n.t('welcome.given') }}</span>
          </label>
          <p class="muted">{{ i18n.t('welcome.organiserHint') }}</p>
          <p class="row-actions">
            <button type="submit" class="btn" [disabled]="busy() || !complete()">
              {{ i18n.t('welcome.save') }}
            </button>
          </p>
        </form>
      }
      @if (entry().agency && entry().sheet !== undefined) {
        <form class="form" (submit)="$event.preventDefault(); saveSheet()">
          <p>{{ i18n.t('welcome.sheetHint') }}</p>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="'sheet-number-' + entry().engagementId">{{
                i18n.t('welcome.sheetNumber')
              }}</label>
              <input
                [id]="'sheet-number-' + entry().engagementId"
                maxlength="40"
                autocomplete="off"
                [value]="sheetNumber()"
                (input)="sheetNumber.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" [for]="'sheet-date-' + entry().engagementId">{{
                i18n.t('welcome.sheetDate')
              }}</label>
              <input
                [id]="'sheet-date-' + entry().engagementId"
                type="date"
                [value]="sheetDate()"
                (input)="sheetDate.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" [for]="'sheet-health-' + entry().engagementId">{{
                i18n.t('welcome.health')
              }}</label>
              <select
                [id]="'sheet-health-' + entry().engagementId"
                (change)="health.set($any($event.target).value)"
              >
                @for (value of healthValues; track value) {
                  <option [value]="value" [selected]="health() === value">
                    {{ i18n.t(healthKey(value)) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <p class="row-actions">
            <button type="submit" class="btn" [disabled]="busy()">
              {{ i18n.t('welcome.saveSheet') }}
            </button>
          </p>
        </form>
      }
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
    </div>
  `,
})
export class ReadyWelcomeEntry implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  readonly entry = input.required<ReadyWelcome>();
  readonly name = input.required<string>();
  /** The other people planned that day, the colleagues one can pick. */
  readonly planned = input.required<readonly { readonly id: string; readonly name: string }[]>();
  /** The mentor of an apprentice, picked beforehand when they are among the colleagues (BC75). */
  readonly mentor = input<string | null>(null);
  /** A record or sheet was saved or withdrawn: the check reads everything again. */
  readonly changed = output();

  protected readonly healthValues = ['unknown', 'yes', 'no'] as const;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly colleagues = computed(() =>
    this.planned().filter((person) => person.id !== this.entry().workerId),
  );
  protected readonly suggested = computed(
    () => this.colleagues().find((person) => person.id === this.mentor())?.id ?? '',
  );
  /** A mentor read later is picked only while nobody was chosen. */
  protected readonly colleague = linkedSignal<string, string>({
    source: this.suggested,
    computation: (suggested, previous) =>
      previous === undefined || previous.value === '' || previous.value === previous.source
        ? suggested
        : previous.value,
  });
  protected readonly day = signal(localToday(this.company.timeZone()));
  protected readonly given = signal(false);
  protected readonly sheetNumber = signal('');
  protected readonly sheetDate = signal('');
  protected readonly health = signal<'yes' | 'no' | 'unknown'>('unknown');
  protected readonly busy = signal(false);
  protected readonly printing = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly done = computed(() => {
    const entry = this.entry();
    return entry.record !== null && (!entry.agency || entry.sheet !== null);
  });
  protected readonly complete = computed(
    () => this.colleague() !== '' && this.day() !== '' && this.given(),
  );

  ngOnInit(): void {
    const sheet = this.entry().sheet;
    if (sheet !== undefined && sheet !== null) {
      this.sheetNumber.set(sheet.sheetNumber ?? '');
      this.sheetDate.set(sheet.sheetDate ?? '');
      this.health.set(sheet.healthSurveillance);
    }
  }

  protected healthKey(value: 'yes' | 'no' | 'unknown'): MessageKey {
    return `welcome.health.${value}`;
  }

  protected sheetText(sheet: NonNullable<ReadyWelcome['sheet']>): string {
    return this.i18n.t('welcome.statementSheet', {
      number: sheet.sheetNumber ?? '—',
      date: sheet.sheetDate === null ? '—' : this.i18n.formatLocalDate(sheet.sheetDate),
      health: this.i18n.t(this.healthKey(sheet.healthSurveillance)),
    });
  }

  protected async save(): Promise<void> {
    await this.run(() =>
      this.api.send('POST', '/welcome-records', {
        id: crypto.randomUUID(),
        engagementId: this.entry().engagementId,
        accompaniedByWorkerId: this.colleague(),
        welcomedOn: this.day(),
        informationGiven: this.given(),
      }),
    );
  }

  protected async withdraw(): Promise<void> {
    const record = this.entry().record;
    if (record === null || !confirm(this.i18n.t('welcome.confirmWithdraw', { name: this.name() })))
      return;
    await this.run(() =>
      this.api.send('DELETE', `/welcome-records/${record.id}`, { version: record.version }),
    );
  }

  protected async saveSheet(): Promise<void> {
    const sheet = this.entry().sheet;
    await this.run(() =>
      this.api.send('PUT', `/workstation-sheets/${this.entry().engagementId}`, {
        version: sheet?.version ?? 0,
        sheetNumber: this.sheetNumber(),
        sheetDate: this.sheetDate() === '' ? null : this.sheetDate(),
        healthSurveillance: this.health(),
      }),
    );
  }

  /** Shows only this statement while the browser's print dialog is open. */
  protected print(): void {
    this.printing.set(true);
    document.body.classList.add('printing-welcome');
    const done = (): void => {
      document.body.classList.remove('printing-welcome');
      this.printing.set(false);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    // Let the statement render as the one to print before the dialog opens.
    setTimeout(() => {
      window.print();
    });
  }

  private async run(request: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await request();
      this.changed.emit();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      const known = reason === null ? undefined : REFUSALS[reason];
      this.error.set(
        this.i18n.t(known ?? (error instanceof ApiError ? error.messageKey() : 'error.generic')),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
