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
import type { Member, VehicleView, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { VehicleLetterPrint } from './vehicle-letter-print';
import {
  HOLDERS,
  letterDays,
  OUTCOMES,
  ownPlate,
  asksCompany,
  runsFromNotification,
  usualDriverAnswers,
  SENDERS,
  type Holder,
  type Outcome,
  type Sender,
  type VehicleLetter,
} from './vehicle-letter-rules';

interface Draft {
  vehicleId: string;
  factsOn: string;
  factsAt: string;
  sender: Sender;
  holder: Holder;
  sentOn: string;
  receivedOn: string;
  notifiedOn: string;
  reference: string;
  workerId: string;
  outcome: Outcome;
  answeredOn: string;
  closedOn: string;
}

interface Listed {
  readonly enabled: boolean;
  readonly days: number;
  readonly years: number;
  readonly letters: readonly VehicleLetter[];
}

const EMPTY: Draft = {
  vehicleId: '',
  factsOn: '',
  factsAt: '',
  sender: 'federal',
  holder: 'company',
  sentOn: '',
  receivedOn: '',
  notifiedOn: '',
  reference: '',
  workerId: '',
  outcome: 'open',
  answeredOn: '',
  closedOn: '',
};

const REFUSALS: ReadonlySet<string> = new Set([
  'switched-off',
  'stale-version',
  'too-many-records',
  'not-after-today',
  'before-facts',
  'before-sent',
  'before-answer',
  'past-period',
  'link-ended',
]);

/**
 * Letters about a traffic fine or parking on a company vehicle (BC60, ADR 0128), for
 * administrators, while the company records them. Shows whom the vehicle was assigned to that day,
 * the last day to answer and a draft that names the person the office confirmed. The offence,
 * speed, place, amount and payment have no field, there is no list or count per worker, and Flie
 * never says who drove or who must pay.
 */
@Component({
  selector: 'flie-vehicle-letters',
  imports: [RouterLink, VehicleLetterPrint],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('vehicleLetters.title') }}</h1>
        <p class="muted">{{ i18n.t('vehicleLetters.hint') }}</p>
        <p>
          <a routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (listed()?.enabled === false) {
        <p class="notice" role="note">
          {{ i18n.t('vehicleLetters.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (listed(); as listed) {
        @if (listed.enabled) {
          <p class="notice small" role="note">{{ i18n.t('vehicleLetters.never') }}</p>

          <section class="card" aria-labelledby="letter-form">
            <h2 id="letter-form">
              {{ i18n.t(editing() === null ? 'vehicleLetters.add' : 'vehicleLetters.change') }}
            </h2>
            <form class="form" (submit)="save($event)">
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="letter-vehicle">{{
                    i18n.t('vehicleLetters.vehicle')
                  }}</label>
                  <select
                    id="letter-vehicle"
                    required
                    (change)="set('vehicleId', $any($event.target).value)"
                  >
                    <option value="" [selected]="draft().vehicleId === ''">
                      {{ i18n.t('vehicleLetters.choose') }}
                    </option>
                    @for (vehicle of vehicles(); track vehicle.id) {
                      <option [value]="vehicle.id" [selected]="vehicle.id === draft().vehicleId">
                        {{ vehicleName(vehicle.id) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field grow">
                  <label class="field-label" for="letter-facts">{{
                    i18n.t('vehicleLetters.factsOn')
                  }}</label>
                  <input
                    id="letter-facts"
                    type="date"
                    required
                    [max]="today()"
                    [value]="draft().factsOn"
                    (input)="set('factsOn', $any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="letter-time">{{
                    i18n.t('vehicleLetters.factsAt')
                  }}</label>
                  <input
                    id="letter-time"
                    type="time"
                    [value]="draft().factsAt"
                    (input)="set('factsAt', $any($event.target).value.slice(0, 5))"
                  />
                </div>
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="letter-sender">{{
                    i18n.t('vehicleLetters.sender')
                  }}</label>
                  <select id="letter-sender" (change)="set('sender', $any($event.target).value)">
                    @for (sender of senders; track sender) {
                      <option [value]="sender" [selected]="sender === draft().sender">
                        {{ i18n.t(senderKey(sender)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field grow">
                  <label class="field-label" for="letter-holder">{{
                    i18n.t('vehicleLetters.holder')
                  }}</label>
                  <select id="letter-holder" (change)="set('holder', $any($event.target).value)">
                    @for (holder of holders; track holder) {
                      <option [value]="holder" [selected]="holder === draft().holder">
                        {{ i18n.t(holderKey(holder)) }}
                      </option>
                    }
                  </select>
                </div>
              </div>
              @if (draft().holder === 'lessor') {
                <p class="notice small" role="note">{{ i18n.t('vehicleLetters.lessor') }}</p>
              }
              @if (usualDriver()) {
                <p class="small" data-usual-driver>{{ i18n.t('vehicleLetters.usualDriver') }}</p>
              }
              <div class="form-row">
                @for (field of dayFields(); track field) {
                  <div class="field grow">
                    <label class="field-label" [for]="'letter-' + field">{{
                      i18n.t(dayKey(field))
                    }}</label>
                    <input
                      [id]="'letter-' + field"
                      type="date"
                      [min]="draft().factsOn"
                      [max]="today()"
                      [value]="draft()[field]"
                      (input)="set(field, $any($event.target).value)"
                    />
                  </div>
                }
                <div class="field grow">
                  <label class="field-label" for="letter-reference">{{
                    i18n.t('vehicleLetters.reference')
                  }}</label>
                  <input
                    id="letter-reference"
                    maxlength="60"
                    autocomplete="off"
                    spellcheck="false"
                    [value]="draft().reference"
                    (input)="set('reference', $any($event.target).value)"
                  />
                </div>
              </div>
              @if (editing()?.linkEndedOn) {
                <p class="muted small">{{ i18n.t('vehicleLetters.linkEnded') }}</p>
              } @else {
                <div class="field">
                  <label class="field-label" for="letter-worker">{{
                    i18n.t('vehicleLetters.worker')
                  }}</label>
                  <select
                    id="letter-worker"
                    aria-describedby="letter-worker-hint"
                    (change)="set('workerId', $any($event.target).value)"
                  >
                    <option value="" [selected]="draft().workerId === ''">
                      {{ i18n.t('vehicleLetters.nobody') }}
                    </option>
                    @for (worker of workers(); track worker.id) {
                      <option [value]="worker.id" [selected]="worker.id === draft().workerId">
                        {{ worker.displayName }}
                      </option>
                    }
                  </select>
                  <span id="letter-worker-hint" class="muted small">{{
                    i18n.t('vehicleLetters.workerHint')
                  }}</span>
                </div>
              }
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="letter-outcome">{{
                    i18n.t('vehicleLetters.outcome')
                  }}</label>
                  <select id="letter-outcome" (change)="set('outcome', $any($event.target).value)">
                    @for (outcome of outcomes; track outcome) {
                      <option [value]="outcome" [selected]="outcome === draft().outcome">
                        {{ i18n.t(outcomeKey(outcome)) }}
                      </option>
                    }
                  </select>
                </div>
                @if (draft().outcome !== 'open') {
                  <div class="field grow">
                    <label class="field-label" for="letter-answered">{{
                      i18n.t('vehicleLetters.answeredOn')
                    }}</label>
                    <input
                      id="letter-answered"
                      type="date"
                      required
                      [min]="draft().factsOn"
                      [max]="today()"
                      [value]="draft().answeredOn"
                      (input)="set('answeredOn', $any($event.target).value)"
                    />
                  </div>
                }
                @if (draft().outcome === 'contested') {
                  <div class="field grow">
                    <label class="field-label" for="letter-closed">{{
                      i18n.t('vehicleLetters.closedOn')
                    }}</label>
                    <input
                      id="letter-closed"
                      type="date"
                      [min]="draft().answeredOn"
                      [max]="today()"
                      [value]="draft().closedOn"
                      (input)="set('closedOn', $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              <div class="row-actions">
                <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
                  {{ i18n.t('vehicleLetters.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="reset()">
                    {{ i18n.t('common.cancel') }}
                  </button>
                }
              </div>
            </form>
          </section>

          <section class="card" aria-labelledby="letter-list">
            <h2 id="letter-list">{{ i18n.t('vehicleLetters.list') }}</h2>
            <p class="muted small">
              {{ i18n.t('vehicleLetters.kept', { days: listed.days, years: listed.years }) }}
            </p>
            <ul class="rows">
              @for (letter of listed.letters; track letter.id) {
                <li class="row" data-letter>
                  <div class="row-main">
                    <span class="row-title">
                      {{ label(letter) }}
                      <span class="badge" [attr.data-status]="status(letter).tone">{{
                        status(letter).text
                      }}</span>
                    </span>
                    <span class="row-meta">
                      {{ i18n.t(senderKey(letter.sender)) }}
                      @if (letter.reference !== null) {
                        · {{ letter.reference }}
                      }
                    </span>
                    @for (line of peopleLines(letter); track line) {
                      <span class="small">{{ line }}</span>
                    }
                    @if (letter.outcome === 'open') {
                      <span class="small">{{ i18n.t(whyKey(letter)) }}</span>
                    }
                    @if (payLine(letter); as line) {
                      <span class="small">{{ line }}</span>
                    }
                    @if (zone(letter)) {
                      <a class="small" routerLink="/vehicles">{{
                        i18n.t('vehicleLetters.zoneLink')
                      }}</a>
                    }
                    @if (paper() === letter.id) {
                      @if (letter.sender === 'federal') {
                        <p class="notice small" role="note">
                          {{ i18n.t('vehicleLetters.justonweb') }}
                        </p>
                      }
                      <p class="small">{{ i18n.t('vehicleLetters.payingForWorker') }}</p>
                      <p class="small">
                        <a
                          routerLink="/payroll/wage-deduction"
                          [queryParams]="{ reason: 'traffic', worker: letter.workerId }"
                          >{{ i18n.t('wageDeduction.openDamage') }}</a
                        >
                      </p>
                      <flie-vehicle-letter-print
                        [letter]="letter"
                        [vehicle]="vehicleName(letter.vehicleId)"
                        [name]="workerName(letter.workerId)"
                      />
                    }
                  </div>
                  <div class="row-actions">
                    @if (letter.outcome === 'open') {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [attr.aria-expanded]="paper() === letter.id"
                        [attr.aria-label]="action('vehicleLetters.draft', letter)"
                        (click)="toggle(letter.id)"
                      >
                        {{ i18n.t('vehicleLetters.draft') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="action('vehicleLetters.edit', letter)"
                      (click)="edit(letter)"
                    >
                      {{ i18n.t('vehicleLetters.edit') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="action('vehicleLetters.remove', letter)"
                      (click)="remove(letter)"
                    >
                      {{ i18n.t('vehicleLetters.remove') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('vehicleLetters.none') }}</li>
              }
            </ul>
          </section>

          <section class="card" aria-labelledby="letter-access">
            <h2 id="letter-access">{{ i18n.t('vehicleLetters.access') }}</h2>
            <p>{{ administrators().join(', ') }}</p>
            <button
              type="button"
              class="btn btn-secondary"
              [attr.aria-expanded]="paper() === 'access'"
              (click)="toggle('access')"
            >
              {{ i18n.t('vehicleLetters.accessPaper') }}
            </button>
            @if (paper() === 'access') {
              <flie-vehicle-letter-print [administrators]="administrators()" />
            }
          </section>
        }
      }
    </div>
  `,
})
export class VehicleLetters implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly senders = SENDERS;
  protected readonly holders = HOLDERS;
  protected readonly outcomes = OUTCOMES;

  /** Null until the server answered. */
  protected readonly listed = signal<Listed | null>(null);
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly administrators = signal<readonly string[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** The letter being changed; null while recording a new one. */
  protected readonly editing = signal<VehicleLetter | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** The one paper that is open, so printing never prints two: a letter's id, or the list. */
  protected readonly paper = signal<string | null>(null);
  /** The notification is asked only where a period runs from it, or when it was filled in. */
  protected readonly dayFields = computed(
    (): readonly ('sentOn' | 'receivedOn' | 'notifiedOn')[] =>
      runsFromNotification(this.draft()) || this.draft().notifiedOn !== ''
        ? ['sentOn', 'receivedOn', 'notifiedOn']
        : ['sentOn', 'receivedOn'],
  );
  protected readonly usualDriver = computed(() => usualDriverAnswers(this.draft()));
  protected readonly complete = computed(() => {
    const { vehicleId, factsOn, outcome, answeredOn } = this.draft();
    return vehicleId !== '' && factsOn !== '' && (outcome === 'open' || answeredOn !== '');
  });
  /** Kept until the letter is saved or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(async () => {
      const [vehicles, workers, members] = await Promise.all([
        this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ members: Member[] }>('/members'),
      ]);
      this.vehicles.set(vehicles.vehicles);
      this.workers.set(workers.workers);
      this.administrators.set(
        members.members
          .filter((member) => member.role === 'admin' && member.status === 'active')
          .map((member) => member.displayName),
      );
    });
  }

  protected set<K extends keyof Draft>(field: K, value: Draft[K]): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected edit(letter: VehicleLetter): void {
    this.message.set(null);
    this.editing.set(letter);
    this.draft.set({
      vehicleId: letter.vehicleId,
      factsOn: letter.factsOn,
      factsAt: letter.factsAt ?? '',
      sender: letter.sender,
      holder: letter.holder,
      sentOn: letter.sentOn ?? '',
      receivedOn: letter.receivedOn ?? '',
      notifiedOn: letter.notifiedOn ?? '',
      reference: letter.reference ?? '',
      workerId: letter.workerId ?? '',
      outcome: letter.outcome,
      answeredOn: letter.answeredOn ?? '',
      closedOn: letter.closedOn ?? '',
    });
    document.getElementById('letter-vehicle')?.focus();
  }

  protected reset(): void {
    this.editing.set(null);
    this.draft.set(EMPTY);
    this.sendId = crypto.randomUUID();
  }

  protected toggle(paper: string): void {
    this.paper.update((open) => (open === paper ? null : paper));
  }

  protected senderKey(sender: Sender): MessageKey {
    return `vehicleLetters.sender.${sender}`;
  }
  protected holderKey(holder: Holder): MessageKey {
    return `vehicleLetters.holder.${holder}`;
  }
  protected outcomeKey(outcome: Outcome): MessageKey {
    return `vehicleLetters.outcome.${outcome}`;
  }
  protected dayKey(field: 'sentOn' | 'receivedOn' | 'notifiedOn'): MessageKey {
    return `vehicleLetters.${field}`;
  }

  protected vehicleName(id: string): string {
    const vehicle = this.vehicles().find((known) => known.id === id);
    if (vehicle === undefined) return '—';
    return vehicle.plate === null ? vehicle.label : `${vehicle.label} (${vehicle.plate})`;
  }

  protected workerName(id: string | null): string | null {
    return this.workers().find((worker) => worker.id === id)?.displayName ?? null;
  }

  protected label(letter: VehicleLetter): string {
    const when = [this.i18n.formatLocalDate(letter.factsOn), letter.factsAt ?? ''].join(' ');
    return `${this.vehicleName(letter.vehicleId)}, ${when.trim()}`;
  }

  protected action(key: MessageKey, letter: VehicleLetter): string {
    return `${this.i18n.t(key)}: ${this.label(letter)}`;
  }

  /** Whom Flie's own records show with the vehicle that day, and whom the office confirmed. */
  protected peopleLines(letter: VehicleLetter): string[] {
    if (letter.linkEndedOn !== null) return [this.i18n.t('vehicleLetters.linkEnded')];
    const names = (source: 'assignment' | 'trip'): string =>
      letter.people
        .filter((person) => person.source === source)
        .map((person) => person.workerName)
        .join(', ');
    const assigned = names('assignment');
    const trips = names('trip');
    const confirmed = this.workerName(letter.workerId);
    return [
      assigned === '' ? '' : this.i18n.t('vehicleLetters.assignedTo', { names: assigned }),
      trips === '' ? '' : this.i18n.t('vehicleLetters.tripBy', { names: trips }),
      letter.people.length === 0 ? this.i18n.t('vehicleLetters.nobodyRecorded') : '',
      confirmed === null ? '' : this.i18n.t('vehicleLetters.confirmed', { name: confirmed }),
      letter.linkEndsOn === null
        ? ''
        : this.i18n.t('vehicleLetters.nameUntil', {
            date: this.i18n.formatLocalDate(letter.linkEndsOn),
          }),
    ].filter((line) => line !== '');
  }

  /** Where the answer stands: the last day while it is open, otherwise what the office did. */
  protected status(letter: VehicleLetter): { readonly text: string; readonly tone: string } {
    if (letter.outcome !== 'open')
      return {
        text: this.i18n.t(this.outcomeKey(letter.outcome)),
        tone: letter.outcome === 'contested' && letter.closedOn === null ? 'pending' : 'active',
      };
    const { answerBy } = letterDays(letter);
    if (answerBy === null) return { text: this.i18n.t('vehicleLetters.noDate'), tone: 'pending' };
    const date = this.i18n.formatLocalDate(answerBy);
    return answerBy < this.today()
      ? { text: this.i18n.t('vehicleLetters.passed', { date }), tone: 'expired' }
      : { text: this.i18n.t('vehicleLetters.answerBy', { date }), tone: 'pending' };
  }

  /** The rule behind the last day, or why there is none. */
  protected whyKey(letter: VehicleLetter): MessageKey {
    if (ownPlate(letter)) return 'vehicleLetters.why.own-name';
    const { missing } = letterDays(letter);
    if (missing !== null) return `vehicleLetters.missing.${missing}`;
    return asksCompany(letter)
      ? 'vehicleLetters.why.flemish-municipal-company'
      : `vehicleLetters.why.${letter.sender}`;
  }

  protected payLine(letter: VehicleLetter): string | null {
    const { payBy } = letterDays(letter);
    const running = letter.outcome === 'open' || letter.outcome === 'contested';
    return payBy === null || !running || letter.closedOn !== null
      ? null
      : this.i18n.t('vehicleLetters.payBy', { date: this.i18n.formatLocalDate(payBy) });
  }

  protected zone({ sender }: VehicleLetter): boolean {
    return sender === 'flemish-zone' || sender === 'brussels-zone';
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const editing = this.editing();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const fields = {
      vehicleId: draft.vehicleId,
      factsOn: draft.factsOn,
      factsAt: optional(draft.factsAt),
      sender: draft.sender,
      holder: draft.holder,
      sentOn: optional(draft.sentOn),
      receivedOn: optional(draft.receivedOn),
      notifiedOn: optional(draft.notifiedOn),
      reference: optional(draft.reference),
      workerId: optional(draft.workerId),
      outcome: draft.outcome,
      answeredOn: draft.outcome === 'open' ? null : optional(draft.answeredOn),
      closedOn: draft.outcome === 'contested' ? optional(draft.closedOn) : null,
    };
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', '/vehicle-letters', { id: this.sendId, ...fields });
      else
        await this.api.send('PUT', `/vehicle-letters/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.reset();
      this.message.set({ text: this.i18n.t('vehicleLetters.saved'), error: false });
    });
  }

  protected async remove(letter: VehicleLetter): Promise<void> {
    if (!window.confirm(this.i18n.t('vehicleLetters.confirmRemove', { name: this.label(letter) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/vehicle-letters/${letter.id}`);
      if (this.editing()?.id === letter.id) this.reset();
      this.message.set({ text: this.i18n.t('vehicleLetters.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.message.set({
        text: this.i18n.t(
          REFUSALS.has(reason)
            ? (`vehicleLetters.error.${reason}` as MessageKey)
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
        error: true,
      });
      if (reason === 'stale-version') await this.reload();
    } finally {
      this.busy.set(false);
    }
  }

  private async load(): Promise<void> {
    this.listed.set(await this.api.get<Listed>('/vehicle-letters'));
  }

  /** After a stale version: the stored letter replaces the form, so nothing old is sent again. */
  private async reload(): Promise<void> {
    const id = this.editing()?.id;
    try {
      await this.load();
    } catch {
      return; // The message above already says what to do.
    }
    const error = this.message();
    const current = this.listed()?.letters.find((letter) => letter.id === id);
    if (current === undefined) this.reset();
    else this.edit(current);
    this.message.set(error);
  }
}
