import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import type { Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import { shiftDays } from '../shared/today';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SiteLogPhotos } from './site-log-photos';
import {
  CALLERS,
  permitOn,
  ROUND_REASONS,
  sheetDays,
  signLaws,
  type SignCall,
  type SignContact,
  type SignPage,
  type SignPermit,
  type SignRound,
} from './site-log-rules';

const ROUNDS = /^\/worksites\/([^/]+)\/sign-rounds$/;
const CALLS = /^\/worksites\/([^/]+)\/sign-calls$/;

const ROUND = { reason: 'daily', remark: '' };
const CONTACT = { workerId: '', name: '', phone: '', firm: '' };
const CALL = {
  receivedOn: '',
  receivedTime: '',
  caller: '',
  remark: '',
  onSiteOn: '',
  onSiteTime: '',
  repairedOn: '',
  repairedTime: '',
};

/**
 * The signs around our work (BC87, ADR 0151), on a site with a street permit: who answers, the
 * rounds, the calls and one sheet to print. Nothing is filled in beforehand and no location is
 * asked. What it says is kept encrypted at the server; the phone keeps only the permits, and a
 * round until it is sent. Flie never says that the signs comply.
 */
@Component({
  selector: 'flie-site-signs',
  imports: [FormField, PrintPaper, SiteLogHead, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        title="signs.title"
        hint="signs.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data(); as page) {
        @if (page.enabled) {
          @if (page.permits.length === 0) {
            <p class="card" data-no-permit>{{ i18n.t('signs.error.noPermit') }}</p>
          } @else {
            <section class="card" aria-labelledby="signs-round">
              <h2 id="signs-round">{{ i18n.t('signs.round') }}</h2>
              @if (covered()) {
                <p [attr.data-asked]="madeToday() ? 'done' : 'open'">
                  {{ i18n.t(madeToday() ? 'signs.madeToday' : 'signs.noneToday') }}
                </p>
              } @else {
                <p data-asked="no">{{ i18n.t('signs.noPermitToday') }}</p>
              }
              <form class="form" (submit)="$event.preventDefault()">
                <flie-form-field
                  name="reason"
                  kind="select"
                  [label]="i18n.t('signs.reason')"
                  [options]="options(reasons, 'signs.reason')"
                  [value]="round().reason"
                  (valueChange)="round.set({ reason: $event, remark: round().remark })"
                />
                <flie-form-field
                  name="round-remark"
                  kind="area"
                  [label]="i18n.t('signs.remark')"
                  [hint]="i18n.t('signs.remarkHint')"
                  [max]="500"
                  [value]="round().remark"
                  (valueChange)="round.set({ reason: round().reason, remark: $event })"
                />
                <p>
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="run.busy()"
                    (click)="saveRound(true)"
                  >
                    {{ i18n.t('signs.inOrder') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run.busy() || round().remark.trim() === ''"
                    (click)="saveRound(false)"
                  >
                    {{ i18n.t('signs.notInOrder') }}
                  </button>
                </p>
              </form>
              <ul class="small" role="note" data-laws>
                @for (law of laws(); track law) {
                  <li>{{ i18n.t(lawKey(law)) }}</li>
                }
              </ul>
            </section>

            <section class="card" aria-labelledby="signs-contacts">
              <h2 id="signs-contacts">{{ i18n.t('signs.contacts') }}</h2>
              <ul class="rows">
                @for (contact of page.contacts; track contact.id) {
                  <li class="row" data-contact>
                    <div class="row-main">
                      <span class="row-title">{{ contact.name }}</span>
                      <span class="row-meta"
                        >{{ contact.phone }}{{ contact.firm ? ' · ' + contact.firm : '' }}</span
                      >
                    </div>
                    @if (admin()) {
                      <div class="row-actions">
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + contact.name"
                          (click)="editContact(contact)"
                        >
                          {{ i18n.t('siteCondition.change') }}
                        </button>
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="i18n.t('photos.remove') + ': ' + contact.name"
                          (click)="removeAt('/sign-records/' + contact.id)"
                        >
                          {{ i18n.t('photos.remove') }}
                        </button>
                      </div>
                    }
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('signs.noContact') }}</li>
                }
              </ul>
              @if (admin()) {
                <form class="form" (submit)="saveContact($event)">
                  <flie-form-field
                    name="contact-worker"
                    kind="select"
                    [label]="i18n.t('signs.worker')"
                    [options]="workerOptions()"
                    [value]="contact().workerId"
                    (valueChange)="chooseWorker($event)"
                  />
                  <flie-form-field
                    name="contact-name"
                    [label]="i18n.t('signs.name')"
                    [required]="true"
                    [max]="120"
                    [value]="contact().name"
                    (valueChange)="setContact('name', $event)"
                  />
                  <flie-form-field
                    name="contact-phone"
                    [label]="i18n.t('signs.phone')"
                    [hint]="i18n.t('signs.phoneHint')"
                    [required]="true"
                    [max]="40"
                    [value]="contact().phone"
                    (valueChange)="setContact('phone', $event)"
                  />
                  <flie-form-field
                    name="contact-firm"
                    [label]="i18n.t('signs.firm')"
                    [max]="120"
                    [value]="contact().firm"
                    (valueChange)="setContact('firm', $event)"
                  />
                  <p>
                    <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                      {{ i18n.t(editing() === null ? 'signs.addContact' : 'common.save') }}
                    </button>
                    @if (editing() !== null) {
                      <button type="button" class="btn btn-secondary" (click)="resetContact()">
                        {{ i18n.t('common.cancel') }}
                      </button>
                    }
                  </p>
                </form>
              }
            </section>

            <section class="card" aria-labelledby="signs-rounds">
              <h2 id="signs-rounds">{{ i18n.t('signs.rounds') }}</h2>
              <ul class="rows">
                @for (one of rounds(); track one.id) {
                  <li class="row" data-round>
                    <div class="row-main">
                      <span class="row-title">
                        {{ when(one.madeOn, one.madeTime) }} ·
                        {{ i18n.t(one.inOrder ? 'signs.inOrder' : 'signs.notInOrder') }}
                      </span>
                      <span class="row-meta">
                        {{ i18n.t(reasonKey(one)) }} · {{ one.recordedByName }}
                        @if (one.waiting) {
                          · {{ i18n.t('siteCondition.waiting') }}
                        }
                      </span>
                      @if (one.remark) {
                        <span>{{ one.remark }}</span>
                      }
                      <flie-site-log-photos
                        [owner]="'/sign-records/' + one.id"
                        [name]="when(one.madeOn, one.madeTime)"
                        [photos]="one.photos ?? []"
                        (changed)="again()"
                      />
                    </div>
                    @if (mayRemove(one)) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [attr.aria-label]="
                          i18n.t('photos.remove') + ': ' + when(one.madeOn, one.madeTime)
                        "
                        (click)="removeAt('/sign-records/' + one.id)"
                      >
                        {{ i18n.t('photos.remove') }}
                      </button>
                    }
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('signs.noRounds') }}</li>
                }
              </ul>
            </section>

            <section class="card" aria-labelledby="signs-calls">
              <h2 id="signs-calls">{{ i18n.t('signs.calls') }}</h2>
              <ul class="rows">
                @for (one of calls(); track one.id) {
                  <li class="row" data-call>
                    <div class="row-main">
                      <span class="row-title">{{ callLine(one) }}</span>
                      @if (one.remark) {
                        <span>{{ one.remark }}</span>
                      }
                    </div>
                    @if (!one.waiting) {
                      <div class="row-actions">
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + callLine(one)"
                          (click)="editCall(one)"
                        >
                          {{ i18n.t('siteCondition.change') }}
                        </button>
                        @if (mayRemove(one)) {
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [attr.aria-label]="i18n.t('photos.remove') + ': ' + callLine(one)"
                            (click)="removeAt('/sign-records/' + one.id)"
                          >
                            {{ i18n.t('photos.remove') }}
                          </button>
                        }
                      </div>
                    }
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('signs.noCalls') }}</li>
                }
              </ul>
              <form class="form" (submit)="saveCall($event)">
                @for (moment of moments; track moment) {
                  <div class="form-row">
                    <flie-form-field
                      [name]="'call-' + moment"
                      kind="date"
                      [label]="i18n.t(momentKey(moment))"
                      [required]="moment === 'received'"
                      [max]="today()"
                      [value]="callDay(moment)"
                      (valueChange)="setCall($any(moment + 'On'), $event)"
                    />
                    <flie-form-field
                      [name]="'call-' + moment + '-time'"
                      kind="time"
                      [label]="i18n.t('siteLog.time')"
                      [value]="callTime(moment)"
                      (valueChange)="setCall($any(moment + 'Time'), $event)"
                    />
                  </div>
                }
                <flie-form-field
                  name="caller"
                  kind="select"
                  [label]="i18n.t('signs.caller')"
                  [options]="options(callers, 'signs.caller', 'records.unknown')"
                  [value]="call().caller"
                  (valueChange)="setCall('caller', $event)"
                />
                <flie-form-field
                  name="call-remark"
                  kind="area"
                  [label]="i18n.t('signs.callRemark')"
                  [hint]="i18n.t('signs.callRemarkHint')"
                  [max]="500"
                  [value]="call().remark"
                  (valueChange)="setCall('remark', $event)"
                />
                <p>
                  <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                    {{ i18n.t(changing() === null ? 'signs.addCall' : 'common.save') }}
                  </button>
                  @if (changing() !== null) {
                    <button type="button" class="btn btn-secondary" (click)="resetCall()">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  }
                </p>
              </form>
            </section>

            <section class="card" aria-labelledby="signs-sheet">
              <h2 id="signs-sheet">{{ i18n.t('signs.sheet') }}</h2>
              <p class="muted small">{{ i18n.t('signs.sheetHint') }}</p>
              <div class="form-row">
                <flie-form-field
                  name="sheet-from"
                  kind="date"
                  [label]="i18n.t('siteCondition.access.fromOn')"
                  [max]="today()"
                  [value]="from()"
                  (valueChange)="sheetFrom.set($event)"
                />
                <flie-form-field
                  name="sheet-until"
                  kind="date"
                  [label]="i18n.t('siteCondition.access.untilOn')"
                  [max]="today()"
                  [value]="until()"
                  (valueChange)="sheetUntil.set($event)"
                />
              </div>
              <flie-print-paper />
              <article class="paper-doc" [attr.aria-label]="i18n.t('signs.sheet')">
                <h3>{{ i18n.t('signs.sheetTitle') }}</h3>
                <p>{{ page.siteLabel }}<br />{{ page.address }}</p>
                <ul>
                  @for (permit of page.permits; track $index) {
                    <li>{{ permitLine(permit) }}</li>
                  }
                </ul>
                <p>{{ i18n.t('signs.contacts') }}</p>
                <ul>
                  @for (contact of page.contacts; track contact.id) {
                    <li>
                      {{ contact.name }}, {{ contact.phone
                      }}{{ contact.firm ? ', ' + contact.firm : '' }}
                    </li>
                  } @empty {
                    <li>………………………………</li>
                  }
                </ul>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('signs.day') }}</th>
                      <th scope="col">{{ i18n.t('signs.round') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of sheet(); track row.day) {
                      <tr [attr.data-day]="row.day">
                        <th scope="row">{{ i18n.formatLocalDate(row.day) }}</th>
                        <td>
                          @for (line of row.lines; track $index) {
                            <div>{{ line }}</div>
                          }
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </article>
            </section>
          }
          <section class="card" aria-labelledby="signs-keep">
            <h2 id="signs-keep">{{ i18n.t('signs.keep') }}</h2>
            <p class="small">{{ i18n.t('signs.keepText', { years: page.years }) }}</p>
            @if (admin()) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run.busy()"
                (click)="removeAt('/worksites/' + id() + '/signs')"
              >
                {{ i18n.t('signs.removeAll') }}
              </button>
            }
          </section>
        }
      }
    </div>
  `,
})
export default class SiteSigns extends SiteLogPage<SignPage> implements OnInit {
  protected readonly part = 'signs';
  protected readonly paths = [ROUNDS, CALLS];
  protected readonly reasons = ROUND_REASONS;
  protected readonly callers = CALLERS;
  protected readonly moments = ['received', 'onSite', 'repaired'] as const;

  protected readonly round = signal(ROUND);
  protected readonly contact = signal(CONTACT);
  protected readonly editing = signal<SignContact | null>(null);
  protected readonly call = signal(CALL);
  protected readonly changing = signal<SignCall | null>(null);
  protected readonly sheetFrom = signal('');
  protected readonly sheetUntil = signal('');
  private readonly workers = signal<readonly Worker[]>([]);

  protected readonly rounds = computed(() =>
    this.merged<SignRound>(this.data()?.rounds, ROUNDS).sort((a, b) =>
      (b.madeOn + (b.madeTime ?? '')).localeCompare(a.madeOn + (a.madeTime ?? '')),
    ),
  );
  protected readonly calls = computed(() =>
    this.merged<SignCall>(this.data()?.calls, CALLS).sort((a, b) =>
      b.receivedOn.localeCompare(a.receivedOn),
    ),
  );
  protected readonly covered = computed(
    () => permitOn(this.data()?.permits ?? [], this.today()) !== undefined,
  );
  protected readonly madeToday = computed(() =>
    this.rounds().some(({ madeOn }) => madeOn === this.today()),
  );
  protected readonly laws = computed(() => signLaws(this.data()?.region ?? null, this.today()));
  protected readonly until = computed(() => this.sheetUntil() || this.today());
  protected readonly from = computed(() => this.sheetFrom() || shiftDays(this.until(), -27));
  /** A day without a round stays empty: nothing is filled in for it. */
  protected readonly sheet = computed(() =>
    sheetDays(this.data()?.permits ?? [], this.from(), this.until(), this.today()).map((day) => ({
      day,
      lines: this.rounds()
        .filter(({ madeOn }) => madeOn === day)
        .reverse()
        .map((one) =>
          [
            one.madeTime,
            this.i18n.t(this.reasonKey(one)),
            one.inOrder ? this.i18n.t('signs.inOrder') : null,
            one.remark,
            one.recordedByName,
          ]
            .filter(Boolean)
            .join(' · '),
        ),
    })),
  );
  protected readonly workerOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('signs.outside') },
    ...this.workers()
      .filter(({ active }) => active)
      .map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);

  override ngOnInit(): void {
    super.ngOnInit();
    if (this.admin())
      void this.api.get<{ workers: Worker[] }>('/workers').then(
        ({ workers }) => {
          this.workers.set(workers);
        },
        () => undefined,
      );
  }

  /** What is encrypted at the server is not left readable on the phone. */
  protected override kept(page: SignPage): SignPage {
    return { ...page, contacts: [], rounds: [], calls: [] };
  }
  protected override photoOwners(page: SignPage): string[] {
    return page.rounds.map(({ id }) => `/sign-records/${id}`);
  }

  protected lawKey(law: string): MessageKey {
    return `signs.law.${law}` as MessageKey;
  }
  protected reasonKey(round: SignRound): MessageKey {
    return `signs.reason.${round.reason}`;
  }
  protected momentKey(moment: 'received' | 'onSite' | 'repaired'): MessageKey {
    return `signs.call.${moment}`;
  }
  protected permitLine(permit: SignPermit): string {
    return [
      this.i18n.t(`sitePermits.kind.${permit.kind}` as MessageKey),
      permit.label,
      permit.reference,
      `${this.i18n.formatLocalDate(permit.validFrom)} – ${this.i18n.formatLocalDate(permit.validUntil)}`,
    ]
      .filter(Boolean)
      .join(' · ');
  }
  protected callLine(call: SignCall): string {
    const moment = (key: MessageKey, day: string | null, time: string | null): string | null =>
      day ? `${this.i18n.t(key)}: ${this.when(day, time)}` : null;
    return [
      moment('signs.call.received', call.receivedOn, call.receivedTime),
      call.caller ? this.i18n.t(`signs.caller.${call.caller}`) : null,
      moment('signs.call.onSite', call.onSiteOn, call.onSiteTime),
      moment('signs.call.repaired', call.repairedOn, call.repairedTime),
    ]
      .filter(Boolean)
      .join(' · ');
  }

  /** The hour by this phone's clock, as the person made the round now. */
  private clock(): string {
    return new Date().toTimeString().slice(0, 5);
  }

  protected async saveRound(inOrder: boolean): Promise<void> {
    const { reason, remark } = this.round();
    const done = await this.add(`/worksites/${this.id()}/sign-rounds`, {
      madeOn: this.today(),
      madeTime: this.clock(),
      reason,
      inOrder,
      remark: remark.trim() || null,
    });
    if (done) this.round.set(ROUND);
  }

  protected setContact(field: keyof typeof CONTACT, value: string): void {
    this.contact.update((draft) => ({ ...draft, [field]: value }));
  }
  protected chooseWorker(workerId: string): void {
    const name = this.workers().find(({ id }) => id === workerId)?.displayName;
    this.contact.update((draft) => ({ ...draft, workerId, name: name ?? draft.name }));
  }
  protected editContact(contact: SignContact): void {
    this.editing.set(contact);
    this.contact.set({
      workerId: contact.workerId ?? '',
      name: contact.name,
      phone: contact.phone,
      firm: contact.firm ?? '',
    });
  }
  protected resetContact(): void {
    this.editing.set(null);
    this.contact.set(CONTACT);
  }
  protected async saveContact(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.contact();
    const editing = this.editing();
    const body = {
      workerId: draft.workerId || null,
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      firm: draft.firm.trim() || null,
    };
    const done = await this.run.do(
      () =>
        editing === null
          ? this.api.send('POST', `/worksites/${this.id()}/sign-contacts`, {
              id: crypto.randomUUID(),
              ...body,
            })
          : this.api.send('PUT', `/sign-contacts/${editing.id}`, {
              ...body,
              version: editing.version,
            }),
      'records.saved',
    );
    if (done) this.resetContact();
  }

  protected setCall(field: keyof typeof CALL, value: string): void {
    this.call.update((draft) => ({ ...draft, [field]: value }));
  }
  protected callDay(moment: 'received' | 'onSite' | 'repaired'): string {
    const value = this.call()[`${moment}On`];
    return moment === 'received' ? value || this.today() : value;
  }
  protected callTime(moment: 'received' | 'onSite' | 'repaired'): string {
    return this.call()[`${moment}Time`];
  }
  protected editCall(call: SignCall): void {
    this.changing.set(call);
    this.call.set({
      receivedOn: call.receivedOn,
      receivedTime: call.receivedTime ?? '',
      caller: call.caller ?? '',
      remark: call.remark ?? '',
      onSiteOn: call.onSiteOn ?? '',
      onSiteTime: call.onSiteTime ?? '',
      repairedOn: call.repairedOn ?? '',
      repairedTime: call.repairedTime ?? '',
    });
  }
  protected resetCall(): void {
    this.changing.set(null);
    this.call.set(CALL);
  }
  protected async saveCall(event: Event): Promise<void> {
    event.preventDefault();
    const changing = this.changing();
    const body = Object.fromEntries(
      Object.entries({ ...this.call(), receivedOn: this.callDay('received') }).map(
        ([field, value]) => [field, value.trim() || null],
      ),
    );
    const done =
      changing === null
        ? await this.add(`/worksites/${this.id()}/sign-calls`, body)
        : await this.run.do(
            () =>
              this.api.send('PUT', `/sign-calls/${changing.id}`, {
                ...body,
                version: changing.version,
              }),
            'records.saved',
          );
    if (done) this.resetCall();
  }
}
