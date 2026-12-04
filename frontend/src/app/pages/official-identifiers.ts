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
import type {
  Employer,
  OfficialIdentifiers as Identifiers,
  OfficialPlace,
  Worker,
  Worksite,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';
import { placeDraft } from './official-place';
import { counterpartyNamed, type WithholdingListing } from './withholding-check-rules';

/** The same checks as the server's, for a quick answer; the server's are the ones that count. */
export function nationalNumberLooksValid(typed: string): boolean {
  const digits = typed.replace(/[\s.\-/]/g, '');
  if (!/^\d{11}$/.test(digits)) return false;
  const body = Number(digits.slice(0, 9));
  const check = Number(digits.slice(9));
  return 97 - (body % 97) === check || 97 - ((2_000_000_000 + body) % 97) === check;
}

export function enterpriseNumberLooksValid(typed: string): boolean {
  const digits = typed.replace(/[\s.\-/]/g, '');
  return (
    /^[01]\d{9}$/.test(digits) && 97 - (Number(digits.slice(0, 8)) % 97) === Number(digits.slice(8))
  );
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'nationalNumber:check-digits': 'officialIds.badNationalNumber',
  'number:check-digits': 'officialIds.badEnterpriseNumber',
  'number:length': 'officialIds.badForeignVat',
  'postCode:post-code': 'officialIds.badPostCode',
  'latitude:coordinates': 'officialIds.badCoordinates',
  'official-id-key-missing': 'officialIds.noKey',
};

/**
 * The identifiers an official registration needs (BE2, ADR 0019), for administrators: workers'
 * national numbers, employers' official numbers and sites' places of work. A national number is
 * never shown back, only whether it is set and its last four digits. A site's place starts from
 * its address and position, and an employer's number from the chain of companies, so neither is
 * typed again (ADR 0019 amendment of 4 December 2026).
 */
@Component({
  selector: 'flie-official-identifiers',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .ids-cards {
      display: grid;
      gap: 1rem;
      align-items: start;
    }
    /* Laptops: the three kinds of identifier side by side, each list one line per entry. */
    @media (min-width: 1024px) {
      .page.ids-page {
        max-width: 96rem;
      }
      .ids-cards {
        grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
      }
      .ids-cards .row {
        padding: 0.5rem 0;
      }
      .ids-cards .row-main {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0 1rem;
      }
    }
  `,
  template: `
    <div class="page ids-page">
      <a class="back-link" routerLink="/official-attendance">← {{ i18n.t('officialDay.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('officialIds.title') }}</h1>
        <p class="muted">{{ i18n.t('officialIds.intro') }}</p>
      </header>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }

      <div class="ids-cards">
        <section class="card" aria-labelledby="ids-workers-heading">
          <h2 id="ids-workers-heading">{{ i18n.t('officialIds.workersTitle') }}</h2>
          <p class="muted small">{{ i18n.t('officialIds.workersHint') }}</p>
          @if (summary()?.canStoreNationalNumbers === false) {
            <p class="notice notice-error">{{ i18n.t('officialIds.noKey') }}</p>
          }
          <ul class="rows">
            @for (worker of activeWorkers(); track worker.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ worker.displayName }}</span>
                  <span class="row-meta" [attr.data-set]="lastFour(worker.id) !== null">
                    {{
                      lastFour(worker.id) === null
                        ? i18n.t('officialIds.notSet')
                        : i18n.t('officialIds.setEnding', { last4: lastFour(worker.id) ?? '' })
                    }}
                  </span>
                </div>
                @if (lastFour(worker.id) !== null) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('officialIds.removeNumberOf', { name: worker.displayName })
                      "
                      (click)="removeNationalNumber(worker.id)"
                    >
                      {{ i18n.t('officialIds.remove') }}
                    </button>
                  </div>
                }
              </li>
            }
          </ul>
          <form class="form" (submit)="saveNationalNumber($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="ids-worker">{{ i18n.t('sites.worker') }}</label>
                <select id="ids-worker" (change)="workerId.set($any($event.target).value)">
                  <option value="" [selected]="workerId() === ''" disabled>—</option>
                  @for (worker of activeWorkers(); track worker.id) {
                    <option [value]="worker.id" [selected]="worker.id === workerId()">
                      {{ worker.displayName }}
                    </option>
                  }
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="ids-national">{{
                  i18n.t('officialIds.nationalNumber')
                }}</label>
                <input
                  id="ids-national"
                  inputmode="numeric"
                  autocomplete="off"
                  spellcheck="false"
                  maxlength="20"
                  aria-describedby="ids-national-hint"
                  [value]="nationalNumber()"
                  (input)="nationalNumber.set($any($event.target).value)"
                />
                <span id="ids-national-hint" class="muted small">{{
                  i18n.t('officialIds.nationalHint')
                }}</span>
              </div>
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || workerId() === '' || nationalNumber().trim() === ''"
            >
              {{ i18n.t('common.save') }}
            </button>
          </form>
        </section>

        <section class="card" aria-labelledby="ids-employers-heading">
          <h2 id="ids-employers-heading">{{ i18n.t('officialIds.employersTitle') }}</h2>
          <ul class="rows">
            @for (employer of activeEmployers(); track employer.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ employer.displayName }}</span>
                  <span class="row-meta">{{ employerNumber(employer.id) }}</span>
                </div>
              </li>
            }
          </ul>
          <form class="form" (submit)="saveEmployerNumber($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="ids-employer">{{
                  i18n.t('workers.employer')
                }}</label>
                <select id="ids-employer" (change)="chooseEmployer($any($event.target).value)">
                  <option value="" [selected]="employerId() === ''" disabled>—</option>
                  @for (employer of activeEmployers(); track employer.id) {
                    <option [value]="employer.id" [selected]="employer.id === employerId()">
                      {{ employer.displayName }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="ids-employer-kind">{{
                  i18n.t('officialIds.numberKind')
                }}</label>
                <select
                  id="ids-employer-kind"
                  (change)="employerKind.set($any($event.target).value)"
                >
                  <option value="enterprise" [selected]="employerKind() === 'enterprise'">
                    {{ i18n.t('officialIds.enterprise') }}
                  </option>
                  <option value="foreign-vat" [selected]="employerKind() === 'foreign-vat'">
                    {{ i18n.t('officialIds.foreignVat') }}
                  </option>
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="ids-employer-number">{{
                  i18n.t('officialIds.number')
                }}</label>
                <input
                  id="ids-employer-number"
                  autocomplete="off"
                  spellcheck="false"
                  maxlength="30"
                  [value]="employerNumberText()"
                  (input)="employerNumberText.set($any($event.target).value)"
                />
              </div>
            </div>
            @if (numberFromChain()) {
              <p class="muted small" data-prefilled="employer">
                {{ i18n.t('officialIds.numberFromChain') }}
              </p>
            }
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || employerId() === '' || employerNumberText().trim() === ''"
            >
              {{ i18n.t('common.save') }}
            </button>
          </form>
        </section>

        <section class="card" aria-labelledby="ids-sites-heading">
          <h2 id="ids-sites-heading">{{ i18n.t('officialIds.sitesTitle') }}</h2>
          <p class="muted small">{{ i18n.t('officialIds.sitesHint') }}</p>
          <ul class="rows">
            @for (site of activeSites(); track site.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ site.label }}</span>
                  <span class="row-meta">{{ placeText(site.id) }}</span>
                </div>
              </li>
            }
          </ul>
          <form class="form" (submit)="savePlace($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="ids-site">{{ i18n.t('officialIds.site') }}</label>
                <select id="ids-site" (change)="chooseSite($any($event.target).value)">
                  <option value="" [selected]="siteId() === ''" disabled>—</option>
                  @for (site of activeSites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === siteId()">
                      {{ site.label }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="ids-place-kind">{{
                  i18n.t('officialIds.placeKind')
                }}</label>
                <select id="ids-place-kind" (change)="placeKind.set($any($event.target).value)">
                  <option value="address" [selected]="placeKind() === 'address'">
                    {{ i18n.t('officialIds.address') }}
                  </option>
                  <option value="coordinates" [selected]="placeKind() === 'coordinates'">
                    {{ i18n.t('officialIds.coordinates') }}
                  </option>
                </select>
              </div>
            </div>
            @if (placeKind() === 'address') {
              <div class="form-row">
                <div class="field">
                  <label class="field-label" for="ids-post">{{
                    i18n.t('officialIds.postCode')
                  }}</label>
                  <input
                    id="ids-post"
                    inputmode="numeric"
                    maxlength="4"
                    [value]="postCode()"
                    (input)="postCode.set($any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="ids-municipality">{{
                    i18n.t('officialIds.municipality')
                  }}</label>
                  <input
                    id="ids-municipality"
                    maxlength="100"
                    [value]="municipality()"
                    (input)="municipality.set($any($event.target).value)"
                  />
                </div>
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="ids-street">{{
                    i18n.t('officialIds.street')
                  }}</label>
                  <input
                    id="ids-street"
                    maxlength="150"
                    [value]="street()"
                    (input)="street.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="ids-house">{{
                    i18n.t('officialIds.houseNumber')
                  }}</label>
                  <input
                    id="ids-house"
                    maxlength="20"
                    [value]="houseNumber()"
                    (input)="houseNumber.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="ids-box">{{
                    i18n.t('officialIds.boxNumber')
                  }}</label>
                  <input
                    id="ids-box"
                    maxlength="20"
                    [value]="boxNumber()"
                    (input)="boxNumber.set($any($event.target).value)"
                  />
                </div>
              </div>
            } @else {
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="ids-lat">{{
                    i18n.t('officialIds.latitude')
                  }}</label>
                  <input
                    id="ids-lat"
                    type="number"
                    step="any"
                    inputmode="decimal"
                    [value]="latitude()"
                    (input)="latitude.set($any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="ids-lon">{{
                    i18n.t('officialIds.longitude')
                  }}</label>
                  <input
                    id="ids-lon"
                    type="number"
                    step="any"
                    inputmode="decimal"
                    [value]="longitude()"
                    (input)="longitude.set($any($event.target).value)"
                  />
                </div>
              </div>
            }
            @if (placePrefilled()) {
              <p class="muted small" data-prefilled="place">
                {{ i18n.t('officialIds.placePrefilled') }}
              </p>
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy() || siteId() === ''">
              {{ i18n.t('common.save') }}
            </button>
          </form>
        </section>
      </div>
    </div>
  `,
})
export class OfficialIdentifiers implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  protected readonly summary = signal<Identifiers | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  private readonly sites = signal<readonly Worksite[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly workerId = signal('');
  protected readonly nationalNumber = signal('');
  protected readonly employerId = signal('');
  protected readonly employerKind = signal<'enterprise' | 'foreign-vat'>('enterprise');
  protected readonly employerNumberText = signal('');
  protected readonly siteId = signal('');
  protected readonly placeKind = signal<'address' | 'coordinates'>('address');
  protected readonly postCode = signal('');
  protected readonly municipality = signal('');
  protected readonly street = signal('');
  protected readonly houseNumber = signal('');
  protected readonly boxNumber = signal('');
  protected readonly latitude = signal('');
  protected readonly longitude = signal('');
  /** The companies in the chains with their numbers, to offer an employer's number. */
  private readonly counterparties = signal<WithholdingListing['counterparties']>([]);
  protected readonly numberFromChain = signal(false);
  protected readonly placePrefilled = signal(false);

  protected readonly activeWorkers = computed(() => this.workers().filter((w) => w.active));
  protected readonly activeEmployers = computed(() =>
    this.employers().filter((e) => e.state === 'active'),
  );
  protected readonly activeSites = computed(() => this.sites().filter((s) => s.state === 'active'));

  ngOnInit(): void {
    void this.run(async () => {
      const [workers, employers, sites] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.workers.set(workers.workers);
      this.employers.set(employers.employers);
      this.sites.set(sites.worksites);
    });
    // Only to save typing: without it, the number is typed as before.
    void this.api
      .get<WithholdingListing>('/withholding-checks')
      .then((listing) => {
        this.counterparties.set(listing.counterparties);
      })
      .catch(() => undefined);
  }

  /** Chooses an employer; without a number yet, offers the one its chain line records. */
  protected chooseEmployer(employerId: string): void {
    this.employerId.set(employerId);
    this.numberFromChain.set(false);
    const recorded = this.summary()?.employers.some((e) => e.employerId === employerId) ?? false;
    const employer = this.employers().find((candidate) => candidate.id === employerId);
    if (recorded || employer === undefined) return;
    const match = counterpartyNamed(employer.displayName, this.counterparties());
    if (match === null) return;
    this.employerKind.set('enterprise');
    this.employerNumberText.set(formatCompanyNumber(match.companyNumber));
    this.numberFromChain.set(true);
  }

  /** Chooses a site and fills in its place: as recorded, or from its address and position. */
  protected chooseSite(siteId: string): void {
    this.siteId.set(siteId);
    const site = this.sites().find((candidate) => candidate.id === siteId);
    if (site === undefined) return;
    const recorded = this.summary()?.sites.find((s) => s.worksiteId === siteId)?.place ?? null;
    const draft = placeDraft(site, recorded);
    this.placeKind.set(draft.kind);
    this.postCode.set(draft.postCode);
    this.municipality.set(draft.municipality);
    this.street.set(draft.street);
    this.houseNumber.set(draft.houseNumber);
    this.boxNumber.set(draft.boxNumber);
    this.latitude.set(draft.latitude);
    this.longitude.set(draft.longitude);
    this.placePrefilled.set(recorded === null && (draft.street !== '' || draft.latitude !== ''));
  }

  private async load(): Promise<void> {
    this.summary.set(await this.api.get<Identifiers>('/official-identifiers'));
  }

  protected lastFour(workerId: string): string | null {
    return this.summary()?.workers.find((w) => w.workerId === workerId)?.last4 ?? null;
  }

  protected employerNumber(employerId: string): string {
    const found = this.summary()?.employers.find((e) => e.employerId === employerId);
    if (found === undefined) return this.i18n.t('officialIds.notSet');
    return `${this.i18n.t(found.kind === 'enterprise' ? 'officialIds.enterprise' : 'officialIds.foreignVat')} ${found.number}`;
  }

  protected placeText(siteId: string): string {
    const place: OfficialPlace | undefined = this.summary()?.sites.find(
      (s) => s.worksiteId === siteId,
    )?.place;
    if (place === undefined) return this.i18n.t('officialIds.notSet');
    if (place.kind === 'coordinates')
      return `${String(place.latitude)}, ${String(place.longitude)}`;
    const number = [place.houseNumber, place.boxNumber].filter((part) => part !== null).join(' ');
    return `${place.streetName} ${number}, ${place.postCode} ${place.municipalityName}`.replace(
      ' ,',
      ',',
    );
  }

  protected async saveNationalNumber(event: Event): Promise<void> {
    event.preventDefault();
    if (!nationalNumberLooksValid(this.nationalNumber())) {
      this.message.set({ text: this.i18n.t('officialIds.badNationalNumber'), error: true });
      return;
    }
    await this.run(async () => {
      const saved = await this.api.send<{ last4: string }>(
        'PUT',
        `/workers/${this.workerId()}/national-number`,
        { nationalNumber: this.nationalNumber() },
      );
      // The typed number is cleared at once; it is never kept on the page.
      this.nationalNumber.set('');
      this.message.set({
        text: this.i18n.t('officialIds.savedEnding', { last4: saved.last4 }),
        error: false,
      });
    });
  }

  protected async removeNationalNumber(workerId: string): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/workers/${workerId}/national-number`);
      this.message.set({ text: this.i18n.t('officialIds.removed'), error: false });
    });
  }

  protected async saveEmployerNumber(event: Event): Promise<void> {
    event.preventDefault();
    if (
      this.employerKind() === 'enterprise' &&
      !enterpriseNumberLooksValid(this.employerNumberText())
    ) {
      this.message.set({ text: this.i18n.t('officialIds.badEnterpriseNumber'), error: true });
      return;
    }
    await this.run(async () => {
      await this.api.send('PUT', `/employers/${this.employerId()}/official-number`, {
        kind: this.employerKind(),
        number: this.employerNumberText(),
      });
      this.employerNumberText.set('');
      this.numberFromChain.set(false);
      this.message.set({ text: this.i18n.t('officialIds.saved'), error: false });
    });
  }

  protected async savePlace(event: Event): Promise<void> {
    event.preventDefault();
    const body =
      this.placeKind() === 'coordinates'
        ? {
            kind: 'coordinates',
            latitude: Number(this.latitude()),
            longitude: Number(this.longitude()),
          }
        : {
            kind: 'address',
            postCode: this.postCode().trim(),
            municipalityName: this.municipality().trim(),
            streetName: this.street().trim(),
            houseNumber: this.houseNumber().trim() === '' ? null : this.houseNumber().trim(),
            boxNumber: this.boxNumber().trim() === '' ? null : this.boxNumber().trim(),
          };
    await this.run(async () => {
      await this.api.send('PUT', `/worksites/${this.siteId()}/official-place`, body);
      this.placePrefilled.set(false);
      this.message.set({ text: this.i18n.t('officialIds.saved'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    try {
      await action();
      await this.load();
    } catch (error: unknown) {
      const refusal =
        error instanceof ApiError
          ? (REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`] ?? REFUSALS[error.reason ?? ''])
          : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
