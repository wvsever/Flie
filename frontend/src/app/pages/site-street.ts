import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import type { Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SiteParking } from './site-parking';
import { StreetBoard } from './street-board';
import { StreetLetterPaper } from './street-letter-paper';
import {
  cityPlacesSigns,
  EXECUTION_PERMITS,
  inGhent,
  letterRule,
  type NeighbourLetter,
  type StreetPage,
  type StreetPermit,
} from './street-rules';

const PARKING = /^\/worksites\/([^/]+)\/parking-signs$/;

const LETTER = {
  permitId: '',
  startsOn: '',
  endsOn: '',
  work: '',
  hindrance: '',
  fullClosure: 'no',
  streetWorks: 'no',
  executionPermit: '',
  workerId: '',
  contactName: '',
  contactPhone: '',
  deliveredOn: '',
};
type LetterDraft = typeof LETTER;

/**
 * Beside a site's street permits: the letter to the neighbours with the last day to deliver it
 * (BC103, ADR 0245), for the office, and the signs that keep parking places free (BC123, ADR 0246),
 * also for the site's supervisors. Two company choices. Flie sends no letter, reports no plate and
 * blocks nothing; what is recorded is encrypted, and the phone keeps only the permits.
 */
@Component({
  selector: 'flie-site-street',
  imports: [FormField, SiteLogHead, SiteParking, StreetBoard, StreetLetterPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="street.title"
        hint="street.hint"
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
            @if (ghent()) {
              <p class="muted small" data-ghent>{{ i18n.t('street.ghentRead') }}</p>
            }
            @if (page.letterOn && !offline()) {
              <section class="card" aria-labelledby="street-letters">
                <h2 id="street-letters">{{ i18n.t('street.letters') }}</h2>
                <ul class="rows">
                  @for (letter of page.letters; track letter.id) {
                    <li class="row" data-letter>
                      <div class="row-main">
                        <span class="row-title">{{ letterTitle(letter) }}</span>
                        <span class="row-meta">{{ letter.work }}</span>
                        <span class="small" data-rule>{{ ruleText(letter) }}</span>
                        <span class="small" data-delivered>{{ deliveredText(letter) }}</span>
                        @if (missing(letter); as text) {
                          <span class="small" data-missing>{{ text }}</span>
                        }
                        @if (moved(letter); as planned) {
                          <span class="notice small" role="note" data-moved>{{
                            i18n.t('street.moved', {
                              told: i18n.formatLocalDate(letter.startsOn),
                              planned: i18n.formatLocalDate(planned),
                            })
                          }}</span>
                        }
                      </div>
                      <div class="row-actions">
                        @if (letter.deliveredOn === null) {
                          <button
                            type="button"
                            class="btn btn-primary"
                            [disabled]="run.busy()"
                            [attr.aria-label]="
                              i18n.t('street.deliveredToday') + ': ' + letterTitle(letter)
                            "
                            (click)="delivered(letter)"
                          >
                            {{ i18n.t('street.deliveredToday') }}
                          </button>
                        }
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="
                            i18n.t('siteCondition.change') + ': ' + letterTitle(letter)
                          "
                          (click)="edit(letter)"
                        >
                          {{ i18n.t('siteCondition.change') }}
                        </button>
                        @if (moved(letter); as planned) {
                          <button
                            type="button"
                            class="btn btn-secondary"
                            (click)="renew(letter, planned)"
                          >
                            {{ i18n.t('street.newLetter') }}
                          </button>
                        }
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="i18n.t('photos.remove') + ': ' + letterTitle(letter)"
                          (click)="removeAt('/street-records/' + letter.id)"
                        >
                          {{ i18n.t('photos.remove') }}
                        </button>
                      </div>
                      <flie-street-letter-paper
                        [letter]="letter"
                        [address]="page.address || page.siteLabel"
                        [region]="page.region"
                      />
                      <flie-street-board [letter]="letter" [place]="page" />
                    </li>
                  } @empty {
                    <li class="muted">{{ i18n.t('street.noLetter') }}</li>
                  }
                </ul>
                <h3 id="street-letter-form">
                  {{ i18n.t(editing() === null ? 'street.addLetter' : 'street.changeLetter') }}
                </h3>
                <form class="form" (submit)="saveLetter($event)">
                  <flie-form-field
                    name="letter-permit"
                    kind="select"
                    [label]="i18n.t('street.permit')"
                    [options]="permitOptions()"
                    [required]="true"
                    [value]="draft().permitId"
                    (valueChange)="choosePermit($event)"
                  />
                  <div class="form-row">
                    <flie-form-field
                      name="letter-start"
                      kind="date"
                      [label]="i18n.t('street.startsOn')"
                      [required]="true"
                      [value]="draft().startsOn"
                      (valueChange)="set('startsOn', $event)"
                    />
                    <flie-form-field
                      name="letter-end"
                      kind="date"
                      [label]="i18n.t('street.endsOn')"
                      [min]="draft().startsOn"
                      [value]="draft().endsOn"
                      (valueChange)="set('endsOn', $event)"
                    />
                  </div>
                  <flie-form-field
                    name="letter-work"
                    kind="area"
                    [label]="i18n.t('street.work')"
                    [required]="true"
                    [max]="500"
                    [value]="draft().work"
                    (valueChange)="set('work', $event)"
                  />
                  <flie-form-field
                    name="letter-hindrance"
                    kind="area"
                    [label]="i18n.t('street.hindrance')"
                    [hint]="i18n.t('street.hindranceHint')"
                    [max]="500"
                    [value]="draft().hindrance"
                    (valueChange)="set('hindrance', $event)"
                  />
                  <flie-form-field
                    name="letter-closure"
                    kind="select"
                    [label]="i18n.t('street.fullClosure')"
                    [options]="options(['no', 'yes'], 'street.closure')"
                    [value]="draft().fullClosure"
                    (valueChange)="set('fullClosure', $event)"
                  />
                  @if (ghent()) {
                    <flie-form-field
                      name="letter-works"
                      kind="select"
                      [label]="i18n.t('street.streetWorks')"
                      [options]="options(['no', 'yes'], 'street.closure')"
                      [value]="draft().streetWorks"
                      (valueChange)="set('streetWorks', $event)"
                    />
                  }
                  @if (page.region === 'brussels') {
                    <flie-form-field
                      name="letter-execution"
                      kind="select"
                      [label]="i18n.t('street.executionPermit')"
                      [options]="options(executions, 'street.execution', 'records.unknown')"
                      [value]="draft().executionPermit"
                      (valueChange)="set('executionPermit', $event)"
                    />
                  }
                  <flie-form-field
                    name="letter-worker"
                    kind="select"
                    [label]="i18n.t('signs.worker')"
                    [options]="workerOptions()"
                    [value]="draft().workerId"
                    (valueChange)="chooseWorker($event)"
                  />
                  <flie-form-field
                    name="letter-contact"
                    [label]="i18n.t('street.contact')"
                    [required]="true"
                    [max]="120"
                    [value]="draft().contactName"
                    (valueChange)="set('contactName', $event)"
                  />
                  <flie-form-field
                    name="letter-phone"
                    [label]="i18n.t('signs.phone')"
                    [hint]="i18n.t('street.phoneHint')"
                    [required]="true"
                    [max]="40"
                    [value]="draft().contactPhone"
                    (valueChange)="set('contactPhone', $event)"
                  />
                  <flie-form-field
                    name="letter-delivered"
                    kind="date"
                    [label]="i18n.t('street.deliveredOn')"
                    [hint]="i18n.t('street.deliveredHint')"
                    [max]="today()"
                    [value]="draft().deliveredOn"
                    (valueChange)="set('deliveredOn', $event)"
                  />
                  @if (draft().startsOn !== '') {
                    <p class="small" data-draft-rule>{{ ruleText(asLetter()) }}</p>
                  }
                  <p>
                    <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                      {{ i18n.t('common.save') }}
                    </button>
                    @if (editing() !== null) {
                      <button type="button" class="btn btn-secondary" (click)="reset()">
                        {{ i18n.t('common.cancel') }}
                      </button>
                    }
                  </p>
                </form>
                <p class="muted small">{{ i18n.t('street.letterLaw') }}</p>
              </section>
            }
            @if (page.parkingOn) {
              <flie-site-parking
                [page]="page"
                [signs]="parking()"
                [run]="run"
                [today]="today()"
                [cityPlaces]="cityPlaces()"
                [permitOptions]="permitOptions()"
                (added)="addParking($event)"
                (changed)="changeParking($event)"
                (removed)="removeAt('/street-records/' + $event)"
                (photosChanged)="again()"
              />
            }
          }
          <section class="card" aria-labelledby="street-keep">
            <h2 id="street-keep">{{ i18n.t('signs.keep') }}</h2>
            <p class="small">{{ i18n.t('street.keepText', { days: page.keptDays }) }}</p>
            @if (admin()) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run.busy()"
                (click)="removeAt('/worksites/' + id() + '/street')"
              >
                {{ i18n.t('street.removeAll') }}
              </button>
            }
          </section>
        }
      }
    </div>
  `,
})
export default class SiteStreet extends SiteLogPage<StreetPage> implements OnInit {
  protected readonly part = 'street';
  protected readonly paths = [PARKING];
  protected readonly executions = EXECUTION_PERMITS;

  protected readonly draft = signal<LetterDraft>(LETTER);
  protected readonly editing = signal<NeighbourLetter | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);

  protected readonly parking = computed(() => this.merged(this.data()?.parking, PARKING));
  protected readonly ghent = computed(() => {
    const page = this.data();
    return page !== null && inGhent(page);
  });
  /** A permit that starts in 2027 or later, for which Ghent puts up new signs itself. */
  protected readonly cityPlaces = computed(() => {
    const page = this.data();
    return page?.permits.some(({ validFrom }) => cityPlacesSigns(page, validFrom)) === true;
  });
  protected readonly permitOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('street.choosePermit') },
    ...(this.data()?.permits ?? []).map((permit) => ({
      value: permit.id,
      label: this.permitLine(permit),
    })),
  ]);
  protected readonly workerOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('street.notCrew') },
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
  protected override kept(page: StreetPage): StreetPage {
    return { ...page, letters: [], parking: [] };
  }
  protected override photoOwners = (page: StreetPage): string[] =>
    page.parking.map(({ id }) => `/street-records/${id}`);

  private permitLine(permit: StreetPermit): string {
    return [
      this.i18n.t(`sitePermits.kind.${permit.kind}` as MessageKey),
      permit.label,
      permit.reference,
      `${this.i18n.formatLocalDate(permit.validFrom)} – ${this.i18n.formatLocalDate(permit.validUntil)}`,
    ]
      .filter(Boolean)
      .join(' · ');
  }

  protected letterTitle(letter: NeighbourLetter): string {
    return this.i18n.t('street.letterFor', { start: this.i18n.formatLocalDate(letter.startsOn) });
  }
  /** What was read for this place, with the last day where it gives one. */
  protected ruleText(
    letter: Pick<NeighbourLetter, 'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit'>,
  ): string {
    const page = this.data();
    if (page === null) return '';
    const { rule, lastOn } = letterRule(page, letter);
    return this.i18n.t(`street.rule.${rule}`, {
      day: lastOn === null ? '' : this.i18n.formatLocalDate(lastOn),
    });
  }
  /** What the place's rule asks in the letter and this one does not say. */
  protected missing(letter: NeighbourLetter): string {
    if (this.data()?.region === 'brussels') return this.i18n.t('street.missing.brussels');
    return this.ghent() && letter.endsOn === null ? this.i18n.t('street.missing.ghent') : '';
  }
  protected deliveredText(letter: NeighbourLetter): string {
    const page = this.data();
    const { lastOn } = page === null ? { lastOn: null } : letterRule(page, letter);
    if (letter.deliveredOn === null)
      return this.i18n.t(
        lastOn !== null && lastOn < this.today()
          ? 'street.notDeliveredLate'
          : 'street.notDelivered',
      );
    return this.i18n.t(
      lastOn !== null && letter.deliveredOn > lastOn
        ? 'street.deliveredLate'
        : 'street.deliveredText',
      { day: this.i18n.formatLocalDate(letter.deliveredOn) },
    );
  }
  /** The planned start, when a delivered letter names another one and none was delivered for it. */
  protected moved(letter: NeighbourLetter): string | null {
    const page = this.data();
    const permit = page?.permits.find(({ id }) => id === letter.permitId);
    if (page === null || permit === undefined || letter.deliveredOn === null) return null;
    const planned = permit.plannedOn ?? permit.validFrom;
    return planned < this.today() ||
      page.letters.some(
        (one) => one.permitId === permit.id && one.deliveredOn !== null && one.startsOn === planned,
      )
      ? null
      : planned;
  }

  protected set(field: keyof LetterDraft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  /** Starts from the permit: its first planned day, or its own first day. */
  protected choosePermit(permitId: string): void {
    const permit = this.data()?.permits.find(({ id }) => id === permitId);
    this.draft.update((draft) => ({
      ...draft,
      permitId,
      startsOn: permit?.plannedOn ?? permit?.validFrom ?? draft.startsOn,
      endsOn: permit?.validUntil ?? draft.endsOn,
    }));
  }
  protected chooseWorker(workerId: string): void {
    const name = this.workers().find(({ id }) => id === workerId)?.displayName;
    this.draft.update((draft) => ({
      ...draft,
      workerId,
      contactName: name ?? draft.contactName,
    }));
  }
  private fields(letter: NeighbourLetter): LetterDraft {
    return {
      permitId: letter.permitId,
      startsOn: letter.startsOn,
      endsOn: letter.endsOn ?? '',
      work: letter.work,
      hindrance: letter.hindrance ?? '',
      fullClosure: letter.fullClosure ? 'yes' : 'no',
      streetWorks: letter.streetWorks ? 'yes' : 'no',
      executionPermit: letter.executionPermit ?? '',
      workerId: letter.workerId ?? '',
      contactName: letter.contactName,
      contactPhone: letter.contactPhone,
      deliveredOn: letter.deliveredOn ?? '',
    };
  }
  protected edit(letter: NeighbourLetter): void {
    this.editing.set(letter);
    this.draft.set(this.fields(letter));
    this.toForm();
  }
  /** The same letter for the start that is planned now, as a new one. */
  protected renew(letter: NeighbourLetter, startsOn: string): void {
    this.editing.set(null);
    const fields = this.fields(letter);
    const endsOn = fields.endsOn !== '' && fields.endsOn < startsOn ? '' : fields.endsOn;
    this.draft.set({ ...fields, startsOn, endsOn, deliveredOn: '' });
    this.toForm();
  }
  private toForm(): void {
    document.getElementById('street-letter-form')?.scrollIntoView();
  }
  protected reset(): void {
    this.editing.set(null);
    this.draft.set(LETTER);
  }
  protected asLetter(): Pick<
    NeighbourLetter,
    'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit'
  > {
    const { startsOn, fullClosure, streetWorks, executionPermit } = this.draft();
    return {
      startsOn,
      fullClosure: fullClosure === 'yes',
      streetWorks: streetWorks === 'yes',
      executionPermit:
        executionPermit === 'needed' || executionPermit === 'exempt' ? executionPermit : null,
    };
  }

  private body(draft: LetterDraft): Record<string, unknown> {
    return {
      ...Object.fromEntries(
        Object.entries(draft).map(([field, value]) => [field, value.trim() || null]),
      ),
      fullClosure: draft.fullClosure === 'yes',
      streetWorks: draft.streetWorks === 'yes',
    };
  }
  protected async saveLetter(event: Event): Promise<void> {
    event.preventDefault();
    const editing = this.editing();
    const body = this.body(this.draft());
    const done = await this.run.do(
      () =>
        editing === null
          ? this.api.send('POST', `/worksites/${this.id()}/neighbour-letters`, {
              id: crypto.randomUUID(),
              ...body,
            })
          : this.api.send('PUT', `/neighbour-letters/${editing.id}`, {
              ...body,
              version: editing.version,
            }),
      'records.saved',
    );
    if (done) this.reset();
  }
  protected delivered(letter: NeighbourLetter): void {
    void this.run.do(
      () =>
        this.api.send('PUT', `/neighbour-letters/${letter.id}`, {
          ...this.body({ ...this.fields(letter), deliveredOn: this.today() }),
          version: letter.version,
        }),
      'records.saved',
    );
  }

  protected addParking(body: Readonly<Record<string, unknown>>): void {
    void this.add(`/worksites/${this.id()}/parking-signs`, body);
  }
  protected changeParking(change: {
    readonly id: string;
    readonly body: Readonly<Record<string, unknown>>;
  }): void {
    void this.run.do(
      () => this.api.send('PUT', `/parking-signs/${change.id}`, change.body),
      'records.saved',
    );
  }
}
