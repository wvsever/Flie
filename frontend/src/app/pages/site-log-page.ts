import {
  computed,
  Directive,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import type { FieldOption } from '../shared/form-field';
import { PageRun, reasonKey } from '../shared/page-run';
import { localToday } from '../shared/today';
import { withWaiting, type LogPage, type LogRecord, type Shown } from './site-log-rules';

/**
 * What the pages about a site's logs share (BC43, BC84, BC87, BC88): the site as read last, also without
 * a signal; additions that wait in the phone's outbox and arrive once; and photos that follow the
 * record they belong to. Changes and removals need a connection.
 */
@Directive()
export abstract class SiteLogPage<P extends LogPage> implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly outbox = inject(Outbox);
  protected readonly api = inject(Api);
  protected readonly session = inject(Session);
  protected readonly queue = inject(PhotoQueue);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected abstract readonly part: 'pollution' | 'signs' | 'pumping' | 'public-events' | 'job';
  /** The paths this page adds to, each with the id it belongs to as its first group. */
  protected abstract readonly paths: readonly RegExp[];

  protected readonly data = signal<P | null>(null);
  protected readonly offline = signal(false);
  protected readonly run = new PageRun(this.i18n, () => this.refresh());
  protected readonly admin = computed(() => this.session.isAdmin());
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly onOnline = (): void => {
    this.again();
  };

  /** What the phone keeps of the page, to open it without a signal. */
  protected kept(page: P): P {
    return page;
  }
  /** Where the page is read, and the name the phone keeps it under. */
  protected source(): { readonly path: string; readonly name: string } {
    return {
      path: `/worksites/${this.id()}/${this.part}`,
      name: `site-log:${this.part}:${this.id()}`,
    };
  }
  /** The API paths of records at the server that a waiting photo may go to. */
  protected photoOwners: (page: P) => string[] = () => [];

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    // Opened directly, for example after a restart, nothing else has read what waits here.
    void Promise.all([this.queue.load(), this.outbox.load()]).then(() => {
      this.again();
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private readonly own = computed(() => this.outbox.actions().filter((one) => this.isHere(one)));
  /** What the server refused, to read and throw away. */
  protected readonly refused = computed(() =>
    this.own()
      .filter(({ state }) => state === 'rejected')
      .map((action) => ({
        id: action.id,
        text: this.i18n.t('siteLog.refused', {
          reason: this.i18n.t(
            reasonKey(action.reason) ?? new ApiError(409, action.reason, null).messageKey(),
          ),
        }),
      })),
  );

  /** An addition to this site, or to one of its records. */
  private isHere(action: OutboxAction): boolean {
    const page = this.data();
    const parent = this.paths.map((path) => path.exec(action.path)?.[1]).find((id) => id);
    if (parent === undefined) return false;
    return (
      parent === this.id() ||
      (page !== null && JSON.stringify(page).includes(parent)) ||
      this.outbox.actions().some(({ id, path }) => id === parent && path.includes(this.id()))
    );
  }

  /** Stored records with those still on this phone. */
  protected merged<T extends { readonly id: string }>(
    stored: readonly T[] | undefined,
    path: RegExp,
    extra: (parentId: string) => Partial<T> = () => ({}),
  ): Shown<T>[] {
    const user = this.session.user();
    return withWaiting(
      stored ?? [],
      [...this.outbox.confirmed(), ...this.own().filter(({ state }) => state === 'pending')],
      path,
      { id: user?.id ?? '', name: user?.displayName ?? '' },
      extra,
    );
  }

  /** Whether the person may take the record away; the server decides. */
  protected mayRemove(record: Shown<LogRecord>): boolean {
    return !record.waiting && (this.admin() || record.recordedBy === this.session.user()?.id);
  }

  /** Adds a record through the outbox: also without a signal, and once. */
  protected add(path: string, body: Readonly<Record<string, unknown>>): Promise<boolean> {
    return this.run.do(() => this.outbox.add(path, { id: crypto.randomUUID(), ...body }));
  }

  protected removeAt(path: string): void {
    if (!window.confirm(this.i18n.t('siteLog.confirmRemove'))) return;
    void this.run.do(() => this.api.send('DELETE', path), 'records.removed');
  }

  protected options(
    values: readonly string[],
    prefix: string,
    blank: MessageKey | null = null,
  ): FieldOption[] {
    return [
      ...(blank === null ? [] : [{ value: '', label: this.i18n.t(blank) }]),
      ...values.map((value) => ({
        value,
        label: this.i18n.t(`${prefix}.${value}` as MessageKey),
      })),
    ];
  }

  /** A day with its hour, when one was typed. */
  protected when(day: string, time: string | null | undefined): string {
    return `${this.i18n.formatLocalDate(day)}${time ? `, ${time}` : ''}`;
  }

  /** Reads the page again, and says so when the server refuses it. */
  protected again(): void {
    void this.run.refresh();
  }

  /** Sends what waits, then reads the site again and uploads the photos of records it knows. */
  private async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  private async load(attempts = 3): Promise<void> {
    const { path, name } = this.source();
    const included = this.outbox.confirmed();
    let page: P;
    try {
      page = await this.api.get<P>(path);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status !== 0) throw error;
      const cached = await this.cache.get<P>(name);
      if (cached !== undefined && this.data() === null) this.data.set(cached);
      this.offline.set(true);
      return;
    }
    this.data.set(page);
    this.offline.set(false);
    this.outbox.clearConfirmed(included);
    await this.cache.put(name, this.kept(page));
    const photos = await this.sendPhotos(page);
    if (photos === 'sent') await this.load(attempts);
    else if (photos === 'retry' && attempts > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.load(attempts - 1).catch(() => undefined),
        (4 - attempts) * 3000,
      );
    }
  }

  /** `retry` when a photo got no answer or was asked to wait; a refused one stays, to remove. */
  private async sendPhotos(page: P): Promise<'sent' | 'retry' | 'none'> {
    const owners = new Set(this.photoOwners(page));
    let sent = false;
    for (const item of this.queue.mine()) {
      if (item.owner === undefined || item.state !== 'waiting' || !owners.has(item.owner)) continue;
      if (await this.queue.upload(item.id)) sent = true;
      else if (this.queue.mine().some(({ id, state }) => id === item.id && state === 'waiting'))
        return 'retry';
    }
    return sent ? 'sent' : 'none';
  }
}
