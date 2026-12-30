import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import { SiteLogPhotos } from './site-log-photos';
import type { Shown } from './site-log-rules';
import {
  GHENT_PLATES_FORM,
  inGhent,
  signHours,
  signsLate,
  signsPlaceBy,
  signsUpBy,
  type Moment,
  type ParkingSigns,
  type StreetPage,
} from './street-rules';

const SIGNS = {
  permitId: '',
  startsOn: '',
  startsTime: '07:00',
  hoursBefore: '',
  upOn: '',
  upTime: '',
  removedOn: '',
};
type Draft = typeof SIGNS;

/** The signs that keep parking places free, on the page of a site's street permits (BC123). */
@Component({
  selector: 'flie-site-parking',
  imports: [FormField, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="street-parking">
      <h2 id="street-parking">{{ i18n.t('parking.title') }}</h2>
      <p class="muted small">{{ i18n.t('parking.hint') }}</p>
      @if (cityPlaces()) {
        <p class="notice small" role="note" data-city>{{ i18n.t('parking.cityPlaces') }}</p>
      }
      @if (ghent()) {
        <p class="small">
          <a [href]="platesForm" target="_blank" rel="noopener">{{ i18n.t('parking.plates') }}</a>.
          {{ i18n.t('parking.platesWhen') }}
        </p>
      }
      <ul class="rows">
        @for (one of signs(); track one.id) {
          <li class="row" data-parking>
            <div class="row-main">
              <span class="row-title">{{ title(one) }}</span>
              <span class="row-meta" data-by>{{ byText(one) }}</span>
              @if (placeText(one); as text) {
                <span class="small" data-place>{{ text }}</span>
              }
              <span class="small">{{ upText(one) }}</span>
              @if (late(one)) {
                <span class="notice small" role="note" data-late>{{
                  i18n.t('parking.late', { hours: hours(one) })
                }}</span>
              }
              @if (one.waiting) {
                <span class="small">{{ i18n.t('siteCondition.waiting') }}</span>
              }
              <flie-site-log-photos
                [owner]="'/street-records/' + one.id"
                [name]="title(one)"
                [photos]="one.photos ?? []"
                (changed)="photosChanged.emit()"
              />
            </div>
            @if (!one.waiting) {
              <div class="row-actions">
                @if (one.upOn === null) {
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="run().busy()"
                    [attr.aria-label]="i18n.t('parking.upNow') + ': ' + title(one)"
                    (click)="upNow(one)"
                  >
                    {{ i18n.t('parking.upNow') }}
                  </button>
                } @else if (one.removedOn === null) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run().busy()"
                    [attr.aria-label]="i18n.t('parking.goneToday') + ': ' + title(one)"
                    (click)="change(one, { removedOn: today() })"
                  >
                    {{ i18n.t('parking.goneToday') }}
                  </button>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + title(one)"
                  (click)="edit(one)"
                >
                  {{ i18n.t('siteCondition.change') }}
                </button>
                @if (session.isAdmin() || one.recordedBy === session.user()?.id) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('photos.remove') + ': ' + title(one)"
                    (click)="removed.emit(one.id)"
                  >
                    {{ i18n.t('photos.remove') }}
                  </button>
                }
              </div>
            }
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('parking.none') }}</li>
        }
      </ul>
      <h3 id="parking-form">
        {{ i18n.t(editing() === null ? 'parking.add' : 'parking.change') }}
      </h3>
      <form class="form" (submit)="save($event)">
        <flie-form-field
          name="parking-permit"
          kind="select"
          [label]="i18n.t('street.permit')"
          [options]="permitOptions()"
          [required]="true"
          [value]="draft().permitId"
          (valueChange)="choosePermit($event)"
        />
        <div class="form-row">
          <flie-form-field
            name="parking-start"
            kind="date"
            [label]="i18n.t('parking.startsOn')"
            [required]="true"
            [value]="draft().startsOn"
            (valueChange)="set('startsOn', $event)"
          />
          <flie-form-field
            name="parking-start-time"
            kind="time"
            [label]="i18n.t('parking.startsTime')"
            [required]="true"
            [value]="draft().startsTime"
            (valueChange)="set('startsTime', $event)"
          />
        </div>
        <flie-form-field
          name="parking-hours"
          kind="number"
          [min]="1"
          [max]="720"
          [label]="i18n.t('parking.hoursBefore')"
          [hint]="i18n.t(ghent() ? 'parking.hoursGhent' : 'parking.hoursHint')"
          [value]="draft().hoursBefore"
          (valueChange)="set('hoursBefore', $event)"
        />
        <div class="form-row">
          <flie-form-field
            name="parking-up"
            kind="date"
            [label]="i18n.t('parking.upOn')"
            [max]="today()"
            [required]="draft().upTime !== ''"
            [value]="draft().upOn"
            (valueChange)="set('upOn', $event)"
          />
          <flie-form-field
            name="parking-up-time"
            kind="time"
            [label]="i18n.t('parking.upTime')"
            [required]="draft().upOn !== ''"
            [value]="draft().upTime"
            (valueChange)="set('upTime', $event)"
          />
        </div>
        <flie-form-field
          name="parking-gone"
          kind="date"
          [label]="i18n.t('parking.removedOn')"
          [max]="today()"
          [value]="draft().removedOn"
          (valueChange)="set('removedOn', $event)"
        />
        <p>
          <button type="submit" class="btn btn-primary" [disabled]="run().busy()">
            {{ i18n.t('common.save') }}
          </button>
          @if (editing() !== null) {
            <button type="button" class="btn btn-secondary" (click)="reset()">
              {{ i18n.t('common.cancel') }}
            </button>
          }
        </p>
      </form>
      <p class="muted small">{{ i18n.t('parking.law') }}</p>
    </section>
  `,
})
export class SiteParking {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  protected readonly platesForm = GHENT_PLATES_FORM;
  readonly page = input.required<StreetPage>();
  readonly signs = input.required<readonly Shown<ParkingSigns>[]>();
  readonly run = input.required<PageRun>();
  readonly today = input.required<string>();
  /** A permit for which Ghent puts up new no-parking signs itself. */
  readonly cityPlaces = input.required<boolean>();
  readonly permitOptions = input.required<readonly FieldOption[]>();
  readonly added = output<Readonly<Record<string, unknown>>>();
  readonly changed = output<{
    readonly id: string;
    readonly body: Readonly<Record<string, unknown>>;
  }>();
  readonly removed = output<string>();
  readonly photosChanged = output();

  protected readonly draft = signal<Draft>(SIGNS);
  protected readonly editing = signal<ParkingSigns | null>(null);
  protected readonly ghent = computed(() => inGhent(this.page()));

  /** With the weekday, as the crew counts in days of the week. */
  private moment({ day, time }: Moment): string {
    const date = new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${day}T00:00:00Z`));
    return `${date}, ${time}`;
  }
  protected title(one: ParkingSigns): string {
    return this.i18n.t('parking.from', {
      start: this.moment({ day: one.startsOn, time: one.startsTime }),
    });
  }
  protected hours(one: ParkingSigns): number {
    return signHours(this.page(), one) ?? 0;
  }
  protected byText(one: ParkingSigns): string {
    const by = signsUpBy(this.page(), one);
    return by === null
      ? this.i18n.t('parking.noHours')
      : this.i18n.t('parking.by', { moment: this.moment(by) });
  }
  /** In Ghent, while they are not up: the last moment within the hours for placing signs. */
  protected placeText(one: ParkingSigns): string {
    const by = signsUpBy(this.page(), one);
    return by === null || one.upOn !== null || !this.ghent()
      ? ''
      : this.i18n.t('parking.placeBy', { moment: this.moment(signsPlaceBy(this.page(), by)) });
  }
  protected upText(one: ParkingSigns): string {
    if (one.upOn === null) return this.i18n.t('parking.notUp');
    const up = this.i18n.t('parking.up', {
      moment: this.moment({ day: one.upOn, time: one.upTime ?? '' }),
    });
    return one.removedOn === null
      ? up
      : `${up} · ${this.i18n.t('parking.gone', { day: this.i18n.formatLocalDate(one.removedOn) })}`;
  }
  protected late(one: ParkingSigns): boolean {
    return signsLate(signsUpBy(this.page(), one), one, this.today());
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected choosePermit(permitId: string): void {
    const permit = this.page().permits.find(({ id }) => id === permitId);
    this.draft.update((draft) => ({
      ...draft,
      permitId,
      startsOn: permit?.validFrom ?? draft.startsOn,
    }));
  }
  protected edit(one: ParkingSigns): void {
    this.editing.set(one);
    this.draft.set({
      permitId: one.permitId,
      startsOn: one.startsOn,
      startsTime: one.startsTime,
      hoursBefore: one.hoursBefore === null ? '' : String(one.hoursBefore),
      upOn: one.upOn ?? '',
      upTime: one.upTime ?? '',
      removedOn: one.removedOn ?? '',
    });
    document.getElementById('parking-form')?.scrollIntoView();
  }
  protected reset(): void {
    this.editing.set(null);
    this.draft.set(SIGNS);
  }

  protected change(one: ParkingSigns, change: Partial<ParkingSigns>): void {
    const { permitId, startsOn, startsTime, hoursBefore, upOn, upTime, removedOn } = one;
    this.changed.emit({
      id: one.id,
      body: {
        ...{ permitId, startsOn, startsTime, hoursBefore, upOn, upTime, removedOn },
        ...change,
        version: one.version,
      },
    });
  }
  /** The hour by this phone's clock, as the person stands beside the signs. */
  protected upNow(one: ParkingSigns): void {
    this.change(one, { upOn: this.today(), upTime: new Date().toTimeString().slice(0, 5) });
  }
  protected save(event: Event): void {
    event.preventDefault();
    const { hoursBefore, ...draft } = this.draft();
    const body = {
      ...Object.fromEntries(Object.entries(draft).map(([field, value]) => [field, value || null])),
      hoursBefore: hoursBefore === '' ? null : Number(hoursBefore),
    };
    const editing = this.editing();
    if (editing === null) this.added.emit(body);
    else this.changed.emit({ id: editing.id, body: { ...body, version: editing.version } });
    this.reset();
  }
}
