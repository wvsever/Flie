import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Employer } from '../api/models';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, RegisterPage, type Stored } from './people-register-page';
import { dueState, nextCardDownload, type DriverCard } from './tachograph-rules';

const BLANK = { engagementId: '', endsOn: '', downloadedOn: '' };

/**
 * The days of drivers' tachograph cards (BC119, ADR 0248), for administrators, once the company
 * switched it on: when a card ends and when it was last downloaded. Stored encrypted, one line per
 * engagement; no card number and no driving time.
 */
@Component({
  selector: 'flie-driver-cards',
  imports: [RegisterActions, RouterLink, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="driver-cards">
      <h2 id="driver-cards">{{ i18n.t('driverCards.title') }}</h2>
      @if (notice(); as notice) {
        <p
          id="register-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (enabled() === false) {
        <p data-off>
          {{ i18n.t('officeRecords.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (enabled()) {
        <ul class="rows">
          @for (row of rows(); track row.card.id) {
            <li class="row" [attr.data-card]="row.card.workerId">
              <div class="row-main">
                <span class="row-title">{{ row.name }}</span>
                <span class="small" [class.notice]="row.downloadDue" data-day>{{
                  row.download
                }}</span>
                @if (row.end !== null) {
                  <span class="small" [class.notice]="row.endDue">{{ row.end }}</span>
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('tacho.downloadedToday') + ': ' + row.name"
                  (click)="downloaded(row.card)"
                >
                  {{ i18n.t('tacho.downloadedToday') }}
                </button>
              </div>
              <flie-register-actions
                [what]="row.name"
                [busy]="busy()"
                (edit)="edit(row.card)"
                (removed)="remove(row.card)"
              />
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('driverCards.none') }}</li>
          }
        </ul>
        <h3 id="driver-card-form">
          {{ i18n.t(editing() === null ? 'driverCards.add' : 'driverCards.change') }}
        </h3>
        <form class="form" (submit)="$event.preventDefault(); save()">
          <flie-select-field
            fieldId="card-engagement"
            [label]="i18n.t('workerContracts.engagement')"
            [options]="drivers()"
            [required]="true"
            [value]="draft().engagementId"
            (valueChange)="set({ engagementId: $event })"
          />
          <flie-text-field
            fieldId="card-downloaded"
            type="date"
            [label]="i18n.t('tacho.downloadedOn')"
            [max]="today()"
            [value]="draft().downloadedOn"
            (valueChange)="set({ downloadedOn: $event })"
          />
          <flie-text-field
            fieldId="card-ends"
            type="date"
            [label]="i18n.t('driverCards.endsOn')"
            [value]="draft().endsOn"
            (valueChange)="set({ endsOn: $event })"
          />
          <div class="row-actions">
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('officeRecords.save') }}
            </button>
            @if (editing() !== null) {
              <button type="button" class="btn btn-secondary" (click)="cancel()">
                {{ i18n.t('officeRecords.cancel') }}
              </button>
            }
          </div>
        </form>
      }
    </section>
  `,
})
export class DriverCards extends RegisterPage<DriverCard> implements OnInit {
  protected readonly path = '/driver-cards';
  protected readonly draft = signal(BLANK);
  private readonly own = signal<ReadonlySet<string>>(new Set());

  /** The company's own engagements that have not ended and have no card yet, and the one in the form. */
  protected readonly drivers = computed((): SelectOption[] => {
    const used = new Set(this.records().map(({ engagementId }) => engagementId));
    const inForm = this.editing()?.engagementId;
    return [
      { value: '', label: this.i18n.t('workerContracts.choose') },
      ...this.workers()
        .filter(({ erased }) => !erased)
        .flatMap(({ displayName, engagements }) =>
          engagements
            .filter(
              ({ id, employerId, endsOn }) =>
                id === inForm ||
                (this.own().has(employerId) &&
                  !used.has(id) &&
                  (endsOn === null || endsOn >= this.today())),
            )
            .map(({ id }) => ({ value: id, label: displayName })),
        )
        .sort((a, b) => a.label.localeCompare(b.label)),
    ];
  });
  protected readonly rows = computed(() => {
    const today = this.today();
    return this.records().map((card) => {
      const next = card.downloadedOn === null ? null : nextCardDownload(card.downloadedOn);
      const state = next === null ? 'past' : dueState(next, 'download', today);
      return {
        card,
        name: this.name(card.workerId),
        download:
          card.downloadedOn === null || next === null
            ? this.i18n.t('tacho.no-download')
            : this.i18n.t(state === 'past' ? 'tacho.download-past' : 'tacho.download-next', {
                last: this.date(card.downloadedOn),
                next: this.date(next),
              }),
        downloadDue: state !== 'later',
        end:
          card.endsOn === null
            ? null
            : this.i18n.t(card.endsOn < today ? 'driverCards.ended' : 'driverCards.ends', {
                day: this.date(card.endsOn),
              }),
        endDue: card.endsOn !== null && dueState(card.endsOn, 'cardEnd', today) !== 'later',
      };
    });
  });

  ngOnInit(): void {
    this.start();
    void this.api
      .get<{ employers: Employer[] }>('/employers')
      .then(({ employers }) => {
        this.own.set(new Set(employers.filter((one) => one.ownCompany).map((one) => one.id)));
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }
  protected set(change: Partial<typeof BLANK>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }
  private fill(card: Stored<DriverCard>): void {
    this.editing.set(card);
    this.draft.set({
      engagementId: card.engagementId,
      endsOn: card.endsOn ?? '',
      downloadedOn: card.downloadedOn ?? '',
    });
  }
  protected edit(card: Stored<DriverCard>): void {
    this.fill(card);
    document.getElementById('driver-card-form')?.scrollIntoView();
  }
  protected async downloaded(card: Stored<DriverCard>): Promise<void> {
    const { workerId, engagementId, endsOn } = card;
    this.fill(card);
    await this.store({ workerId, engagementId, endsOn, downloadedOn: this.today() });
  }
  protected async save(): Promise<void> {
    const { engagementId, endsOn, downloadedOn } = this.draft();
    const worker = this.workers().find(({ engagements }) =>
      engagements.some(({ id }) => id === engagementId),
    );
    if (worker === undefined) return;
    await this.store({
      workerId: worker.id,
      engagementId,
      endsOn: endsOn || null,
      downloadedOn: downloadedOn || null,
    });
  }
}
