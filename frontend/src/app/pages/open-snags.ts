import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewEncapsulation,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { ListSearch } from '../shared/list-search';
import { PageRun, RunMessage } from '../shared/page-run';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { matchesSearch } from '../shared/site-search';
import { Session } from '../session/session.service';
import {
  bySite,
  forCompany,
  isLate,
  responsibleCompanies,
  sitesSnagLetter,
  type Snag,
} from '../shared/snags';
import { LetterMail } from './letter-mail';
import { localToday } from '../shared/today';

type OpenSnag = Pick<
  Snag,
  | 'id'
  | 'worksiteId'
  | 'siteLabel'
  | 'location'
  | 'description'
  | 'responsibleEmployerId'
  | 'responsibleName'
  | 'fixBy'
  | 'state'
>;

/** `GET /open-snags`. */
export interface OpenSnags {
  readonly snags: readonly OpenSnag[];
  /** There are more than the list holds. */
  readonly more: boolean;
  readonly ownCompanyId: string | null;
}

/** The list as this phone last read it, for a place without a signal. */
interface KeptSnags {
  readonly readAt: string;
  readonly page: OpenSnags;
}
const KEPT = 'open-snags';
const AGAIN_MS = 2000;

/** What the page shows: everything, what still has to be fixed, what is late or what to accept. */
const PARTS = ['all', 'open', 'late', 'fixed'] as const;
type Part = (typeof PARTS)[number];
/** The company filter's value for a snag that names nobody. */
const NOBODY = 'nobody';

/**
 * What is still to be fixed or accepted on every active site (BC19, ADR 0040), for administrators
 * and for supervisors on the sites they lead today. One company's snags on all sites stand
 * together, for a call or a visit, also on paper. Changes are made on the site's own list. Without a signal it shows the list as this
 * phone last read it.
 */
@Component({
  selector: 'flie-open-snags',
  imports: [RouterLink, RunMessage, ListSearch, LetterMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: PRINT_AREA_STYLES,
  template: `
    <div class="page">
      <p>
        <a routerLink="/sites">{{ i18n.t('costs.back') }}</a>
      </p>
      <h1>{{ i18n.t('openSnags.title') }}</h1>
      <p class="small muted">{{ i18n.t('openSnags.hint') }}</p>
      <flie-run-message [run]="run" />
      @if (readAt(); as readAt) {
        <p class="notice small" role="note" data-kept>
          {{ i18n.t('openSnags.offline', moment(readAt)) }}
        </p>
      }
      @if (page(); as page) {
        @if (page.more) {
          <p class="notice small" role="note">
            {{ i18n.t('openSnags.more', { count: page.snags.length }) }}
          </p>
        }
        @if (page.snags.length > 0) {
          <div class="form-row">
            <div class="field">
              <label class="field-label" for="open-snags-company">{{
                i18n.t('snags.responsible')
              }}</label>
              <select id="open-snags-company" (change)="chooseCompany($any($event.target).value)">
                <option value="" [selected]="company() === ''">
                  {{ i18n.t('snags.printAll') }}
                </option>
                @for (party of companies(); track party.id) {
                  <option [value]="party.id" [selected]="company() === party.id">
                    {{ party.name }}
                  </option>
                }
                <option [value]="nobody" [selected]="company() === nobody">
                  {{ i18n.t('snags.nobody') }}
                </option>
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="open-snags-part">{{ i18n.t('snags.state') }}</label>
              <select id="open-snags-part" (change)="part.set($any($event.target).value)">
                @for (option of parts; track option) {
                  <option [value]="option" [selected]="part() === option">
                    {{ i18n.t(partKey(option)) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <flie-list-search
            fieldId="open-snags-search"
            [hint]="i18n.t('openSnags.searchHint')"
            [shown]="rows().length"
            [total]="chosen().length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          @if (rows().length > 0) {
            <p class="row-actions">
              <button type="button" class="btn btn-secondary" (click)="print(paper)">
                {{ i18n.t('openSnags.print') }}
              </button>
              @if (mailable(); as to) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-expanded]="mailing() !== null"
                  (click)="mail(to)"
                >
                  {{ i18n.t('snags.mail', { company: to.name }) }}
                </button>
              }
            </p>
          }
          @if (mailing(); as mailing) {
            <flie-letter-mail
              kind="company-snags"
              whenOff="snags.mailOff"
              [subjectId]="mailing.companyId"
              [title]="mailing.title"
              [paragraphs]="mailing.paragraphs"
              [writtenOn]="mailing.writtenOn"
            />
          }
        }
        @for (group of groups(); track group.snags[0]?.worksiteId) {
          <section class="card" [attr.aria-label]="group.siteLabel" data-site>
            <h2>
              <a [routerLink]="['/sites', group.snags[0]?.worksiteId]">{{ group.siteLabel }}</a>
            </h2>
            <ul class="rows">
              @for (snag of group.snags; track snag.id) {
                <li class="row" data-snag>
                  <div class="row-main">
                    <a [routerLink]="['/sites', snag.worksiteId]" [fragment]="'snag-' + snag.id">{{
                      snag.location
                    }}</a>
                    <span>{{ snag.description }}</span>
                    <span class="row-meta">
                      {{ snag.responsibleName ?? i18n.t('snags.nobody') }} ·
                      {{ i18n.t(partKey(snag.state === 'open' ? 'open' : 'fixed')) }}
                      @if (snag.state === 'open' && snag.fixBy && !late(snag)) {
                        ·
                        {{ i18n.t('snags.readyBy', { date: i18n.formatLocalDate(snag.fixBy) }) }}
                      }
                    </span>
                    @if (late(snag)) {
                      <span class="small notice-error" data-late>{{
                        i18n.t('snags.late', { date: i18n.formatLocalDate(snag.fixBy ?? '') })
                      }}</span>
                    }
                  </div>
                </li>
              }
            </ul>
          </section>
        } @empty {
          <p>{{ i18n.t(page.snags.length === 0 ? 'openSnags.none' : 'openSnags.noMatch') }}</p>
        }
        <!-- Only on paper: exactly what the choices and the search leave on the page. -->
        <article class="print-area" #paper>
          <h1>{{ profile.name() }} · {{ i18n.t('openSnags.title') }}</h1>
          <p>
            {{ i18n.t('snags.responsible') }}: {{ companyName() }} · {{ i18n.t(partKey(part())) }}
          </p>
          @if (query().trim(); as query) {
            <p>{{ i18n.t('openSnags.printedSearch', { query }) }}</p>
          }
          @if (page.more) {
            <p>{{ i18n.t('openSnags.more', { count: page.snags.length }) }}</p>
          }
          @if (readAt(); as readAt) {
            <p>{{ i18n.t('openSnags.offline', moment(readAt)) }}</p>
          }
          <p>{{ i18n.t('snags.printedOn', { date: i18n.formatLocalDate(today()) }) }}</p>
          @for (group of groups(); track group.snags[0]?.worksiteId) {
            <h2>{{ group.siteLabel }}</h2>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>{{ i18n.t('snags.location') }}</th>
                  <th>{{ i18n.t('snags.description') }}</th>
                  @if (company() === '') {
                    <th>{{ i18n.t('snags.responsible') }}</th>
                  }
                  <th>{{ i18n.t('snags.state') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (snag of group.snags; track snag.id; let n = $index) {
                  <tr>
                    <td>{{ n + 1 }}</td>
                    <td>{{ snag.location }}</td>
                    <td>{{ snag.description }}</td>
                    @if (company() === '') {
                      <td>{{ snag.responsibleName ?? i18n.t('snags.nobody') }}</td>
                    }
                    <td>
                      {{ i18n.t(partKey(snag.state === 'open' ? 'open' : 'fixed')) }}
                      @if (snag.state === 'open' && snag.fixBy) {
                        ({{ i18n.t('snags.readyBy', { date: i18n.formatLocalDate(snag.fixBy) }) }})
                      }
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          }
        </article>
      }
    </div>
  `,
})
export default class OpenSnagsPage {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly cache = inject(AccountCache);
  protected readonly profile = inject(CompanyProfile);
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<OpenSnags | null>(null);
  /** When the kept list on screen was read; null for one the server just gave. */
  protected readonly readAt = signal<string | null>(null);
  protected readonly parts = PARTS;
  protected readonly nobody = NOBODY;
  protected readonly company = signal('');
  protected readonly part = signal<Part>('all');
  protected readonly query = signal('');
  protected readonly companies = computed(() => responsibleCompanies(this.page()?.snags ?? []));
  /** What the two choices leave, before the search. */
  protected readonly chosen = computed(() => {
    const all = this.page()?.snags ?? [];
    const company = this.company();
    const part = this.part();
    const whose =
      company === NOBODY
        ? all.filter((snag) => snag.responsibleEmployerId === null)
        : forCompany(all, company);
    return whose.filter(
      (snag) => part === 'all' || (part === 'late' ? this.late(snag) : snag.state === part),
    );
  });
  protected readonly rows = computed(() =>
    this.chosen().filter((snag) =>
      matchesSearch(this.query(), [
        snag.siteLabel,
        snag.location,
        snag.description,
        snag.responsibleName,
      ]),
    ),
  );
  protected readonly groups = computed(() => bySite(this.rows()));

  /** Whose snags the page shows, as the choice reads. */
  protected readonly companyName = computed(() => {
    const id = this.company();
    if (id === '') return this.i18n.t('snags.printAll');
    return this.companies().find((party) => party.id === id)?.name ?? this.i18n.t('snags.nobody');
  });

  /**
   * The company an administrator can e-mail all its open snags to, whatever the other choices show;
   * never the own company, nor from a list that was cut off or is kept on the phone.
   */
  protected readonly mailable = computed(() => {
    const page = this.page();
    const id = this.company();
    if (!this.session.isAdmin() || page === null || page.more || id === page.ownCompanyId)
      return null;
    if (this.readAt() !== null) return null;
    const party = this.companies().find((each) => each.id === id);
    const open = forCompany(page.snags, id).filter((snag) => snag.state === 'open');
    return party === undefined || open.length === 0 ? null : { ...party, open };
  });
  /** The letter being written, as the list was when it was opened. */
  protected readonly mailing = signal<
    (ReturnType<typeof sitesSnagLetter> & { companyId: string; writtenOn: string }) | null
  >(null);

  constructor() {
    window.addEventListener('online', this.back);
    inject(DestroyRef).onDestroy(() => {
      this.gone = true;
      clearTimeout(this.again);
      window.removeEventListener('online', this.back);
    });
    void this.run.do(() => Promise.resolve());
  }

  protected late(snag: OpenSnag): boolean {
    return isLate(snag, this.today());
  }

  protected today(): string {
    return localToday(this.profile.timeZone());
  }

  /** The day and time of a kept list, in the company's time zone. */
  protected moment(at: string): { date: string; time: string } {
    const timeZone = this.profile.timeZone();
    return {
      date: this.i18n.formatLocalDate(localToday(timeZone, new Date(at))),
      time: new Date(at).toLocaleTimeString(this.i18n.locale(), { timeZone, timeStyle: 'short' }),
    };
  }

  /** Whether the page shows a kept list, or none. */
  private old(): boolean {
    return this.readAt() !== null || this.page() === null;
  }

  private gone = false;
  private again: ReturnType<typeof setTimeout> | undefined;
  /**
   * The signal came back: reads the list again, and once more a little later when that failed,
   * because a browser says so a moment before its network answers.
   */
  private readonly back = (): void => {
    clearTimeout(this.again);
    if (!this.old()) return;
    void this.run.refresh().then(() => {
      if (this.old() && !this.gone)
        this.again = setTimeout(() => void this.run.refresh(), AGAIN_MS);
    });
  };

  protected chooseCompany(id: string): void {
    this.mailing.set(null);
    this.company.set(id);
  }

  protected mail(to: NonNullable<ReturnType<typeof this.mailable>>): void {
    this.mailing.update((shown) =>
      shown === null
        ? {
            ...sitesSnagLetter(this.i18n, to.open, to.name, this.profile.name()),
            companyId: to.id,
            writtenOn: this.today(),
          }
        : null,
    );
  }

  protected print(paper: HTMLElement): void {
    printArea(paper);
  }

  protected partKey(part: Part): `openSnags.part.${Part}` {
    return `openSnags.part.${part}`;
  }

  private async load(): Promise<void> {
    try {
      const page = await this.api.get<OpenSnags>('/open-snags');
      this.readAt.set(null);
      this.page.set(page);
      await this.cache.put(KEPT, { readAt: new Date().toISOString(), page } satisfies KeptSnags);
    } catch (error: unknown) {
      if (!(error instanceof ApiError)) throw error;
      // Somebody who may no longer read it keeps no copy either.
      if (error.status === 403 || error.status === 404) {
        this.page.set(null);
        await this.cache.drop(KEPT);
      }
      const kept = error.status === 0 ? await this.cache.get<KeptSnags>(KEPT) : undefined;
      if (kept === undefined) throw error;
      this.mailing.set(null);
      this.readAt.set(kept.readAt);
      this.page.set(kept.page);
    }
  }
}
