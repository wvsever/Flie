import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox } from '../offline/outbox';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { FormField, type FieldOption } from '../shared/form-field';
import { Icon } from '../shared/icon';
import { PageRun, reasonKey, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { ROUND_REASONS } from './site-log-rules';

interface SignSite {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly madeToday: boolean;
}
interface SignSites {
  readonly today: string;
  readonly sites: readonly SignSite[];
}
const DRAFT = { reason: 'daily', remark: '' };
const roundsPath = (site: string): string => `/worksites/${site}/sign-rounds`;

/**
 * The check of the signs on the worker's own site of today (BC87, ADR 0151, second amendment of 26
 * December 2026), while the company lets workers record it. It works without a signal once the
 * phone has read today's sites. Nothing is filled in beforehand, and no colleague is named.
 */
@Component({
  selector: 'flie-my-sign-rounds',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, Icon, RunMessage],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (sites().length > 0 || refused().length > 0) {
      <section class="card" aria-labelledby="my-signs-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="sites" /></span>
          <h2 id="my-signs-heading">{{ i18n.t('mySigns.title') }}</h2>
        </div>
        <p class="muted small">{{ i18n.t('mySigns.hint') }}</p>
        <flie-run-message [run]="run" />
        @for (one of refused(); track one.id) {
          <p class="notice notice-error small" role="alert">
            {{ one.text }}
            <button type="button" class="link-button" (click)="outbox.discard(one.id)">
              {{ i18n.t('photos.remove') }}
            </button>
          </p>
        }
        @for (site of sites(); track site.worksiteId) {
          <form
            class="form"
            [attr.aria-label]="site.siteLabel"
            [attr.data-site]="site.worksiteId"
            (submit)="$event.preventDefault()"
          >
            <h3>{{ site.siteLabel }}</h3>
            <p role="status">
              {{ i18n.t(site.made ? 'signs.madeToday' : 'signs.noneToday') }}
              @if (site.waiting) {
                {{ i18n.t('mySigns.waiting') }}
              }
            </p>
            <flie-form-field
              [name]="'sign-reason-' + site.worksiteId"
              kind="select"
              [label]="i18n.t('signs.reason')"
              [options]="reasons()"
              [value]="draft(site).reason"
              (valueChange)="set(site, { reason: $event })"
            />
            <flie-form-field
              [name]="'sign-remark-' + site.worksiteId"
              kind="area"
              [label]="i18n.t('signs.remark')"
              [hint]="i18n.t('signs.remarkHint')"
              [max]="500"
              [value]="draft(site).remark"
              (valueChange)="set(site, { remark: $event })"
            />
            <p>
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="run.busy()"
                [attr.aria-label]="answer('signs.inOrder', site)"
                (click)="save(site, true)"
              >
                {{ i18n.t('signs.inOrder') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run.busy() || draft(site).remark.trim() === ''"
                [attr.aria-label]="answer('signs.notInOrder', site)"
                (click)="save(site, false)"
              >
                {{ i18n.t('signs.notInOrder') }}
              </button>
            </p>
          </form>
        }
      </section>
    }
  `,
})
export class MySignRounds implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly outbox = inject(Outbox);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly answered = signal<SignSites | null>(null);
  private readonly drafts = signal<Readonly<Record<string, typeof DRAFT>>>({});
  /** Rounds made on this screen: another reader of the outbox may forget them once sent. */
  private readonly made = signal<readonly { readonly id: string; readonly site: string }[]>([]);
  protected readonly run = new PageRun(this.i18n, () => this.refresh());
  private readonly onOnline = (): void => {
    void this.run.refresh();
  };

  /** Rounds on this phone, whichever site they are about; only workers' rounds pass here. */
  private readonly own = computed(() =>
    this.outbox.actions().filter(({ path }) => path.endsWith('/sign-rounds')),
  );
  protected readonly sites = computed(() =>
    (this.answered()?.sites ?? []).map((site) => {
      const here = this.own().filter(
        ({ path, body }) =>
          path === roundsPath(site.worksiteId) && body['madeOn'] === this.answered()?.today,
      );
      const waiting = here.some(({ state }) => state === 'pending');
      const refused = new Set(here.filter(({ state }) => state === 'rejected').map(({ id }) => id));
      const sent = this.made().some((one) => one.site === site.worksiteId && !refused.has(one.id));
      return { ...site, waiting, made: site.madeToday || waiting || sent };
    }),
  );
  protected readonly refused = computed(() =>
    this.own()
      .filter(({ state }) => state === 'rejected')
      .map(({ id, reason }) => ({
        id,
        text: this.i18n.t('siteLog.refused', {
          reason: this.i18n.t(reasonKey(reason) ?? new ApiError(409, reason, null).messageKey()),
        }),
      })),
  );
  protected readonly reasons = computed((): FieldOption[] =>
    ROUND_REASONS.map((value) => ({ value, label: this.i18n.t(`signs.reason.${value}`) })),
  );

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.outbox.load().then(() => this.run.refresh());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
  }

  protected draft(site: SignSite): typeof DRAFT {
    return this.drafts()[site.worksiteId] ?? DRAFT;
  }
  protected set(site: SignSite, change: Partial<typeof DRAFT>): void {
    this.drafts.update((all) => ({
      ...all,
      [site.worksiteId]: { ...this.draft(site), ...change },
    }));
  }
  protected answer(key: MessageKey, site: SignSite): string {
    return this.i18n.t('mySigns.at', { answer: this.i18n.t(key), site: site.siteLabel });
  }

  /** For today, with the hour by this phone's clock, as the person made the round now. */
  protected async save(site: SignSite, inOrder: boolean): Promise<void> {
    const { reason, remark } = this.draft(site);
    const id = crypto.randomUUID();
    const done = await this.run.do(async () => {
      await this.outbox.add(roundsPath(site.worksiteId), {
        id,
        madeOn: this.today(),
        madeTime: new Date().toTimeString().slice(0, 5),
        reason,
        inOrder,
        remark: remark.trim() || null,
      });
      this.made.update((all) => [...all, { id, site: site.worksiteId }]);
    });
    if (done) this.set(site, DRAFT);
  }

  private today(): string {
    return localToday(this.company.timeZone());
  }

  /** Sends what waits, then reads the sites; without a signal, those this phone read today. */
  private async refresh(): Promise<void> {
    await this.outbox.sync();
    try {
      const answer = await this.api.get<SignSites>('/me/sign-rounds');
      if (answer.today !== this.answered()?.today) this.made.set([]);
      this.answered.set(answer);
      await this.cache.put('my-sign-rounds', answer);
    } catch (error: unknown) {
      // Refused: the card stays as it is.
      if (!(error instanceof ApiError) || error.status !== 0) return;
      const kept = this.answered() ?? (await this.cache.get<SignSites>('my-sign-rounds')) ?? null;
      this.answered.set(kept?.today === this.today() ? kept : null);
    }
  }
}
