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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  csvDevices,
  deviceGaps,
  fluviusCsv,
  isOpen,
  isReady,
  kilo,
  noticeGroups,
  type Device,
  type InstallerNotices,
  type NoticeDevice,
  type NoticeGroup,
  type NoticeList,
} from './installer-notices-rules';
import { periodLabel } from './installer-notices-reminder';

const LINKS = {
  fluvius: 'https://partner.fluvius.be/nl/installateurs/installaties-in-bulk-melden',
  veka: 'https://www.vlaanderen.be/informatie-voor-verwarmingsprofessionals/meldingsplicht-voor-installateurs-van-stookolieketels',
  sibelga: 'https://www.sibelga.be/en/connections-meters',
} as const;
type LinkedList = keyof typeof LINKS;

/**
 * Notices to send (BC56, ADR 0122): per month what goes to Fluvius, per quarter what goes to the
 * Flemish energy agency, the Brussels jobs to tell Sibelga about and the Walloon customers who
 * declare themselves, with what is still missing. The office sends each list through the
 * official channel and records the day here. Flie sends nothing and calls no list late.
 */
@Component({
  selector: 'flie-installer-notices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    form {
      margin-top: 1rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('notices.title') }}</h1>
        <p class="muted">{{ i18n.t('notices.hint') }}</p>
      </header>
      @if (message(); as m) {
        <p class="notice" [class.notice-error]="m.error" [attr.role]="m.error ? 'alert' : 'status'">
          {{ m.text }}
        </p>
      }
      @if (data(); as d) {
        @if (!d.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('installed.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <p class="small muted">{{ i18n.t('notices.elsewhere', { years: d.years }) }}</p>
          @for (group of groups(); track group.key) {
            <section class="card" [attr.aria-labelledby]="'notice-' + group.key" data-notice-list>
              <h2 [id]="'notice-' + group.key">{{ title(group) }}</h2>
              @if (!ready(group)) {
                <p class="small">{{ i18n.t('notices.noDay') }}</p>
              } @else if (group.open === 0) {
                <p class="small">{{ i18n.t('notices.allSent') }}</p>
              } @else {
                <p class="small">
                  {{
                    i18n.t(
                      group.ended || group.list === 'sibelga' ? 'notices.open' : 'notices.running',
                      { count: group.open }
                    )
                  }}
                </p>
              }
              <ul class="rows">
                @for (row of rows(group); track row.device.id) {
                  <li class="row">
                    <div>
                      @if (ready(group) && row.open) {
                        <label class="choice">
                          <input
                            type="checkbox"
                            [checked]="!left().has(row.device.id)"
                            (change)="toggle(row.device.id)"
                          />
                          <span
                            ><strong>{{ i18n.t(deviceKey(row.device.device)) }}</strong> ·
                            {{ row.device.address || row.device.worksiteLabel }}</span
                          >
                        </label>
                      } @else {
                        <p>
                          <strong>{{ i18n.t(deviceKey(row.device.device)) }}</strong>
                          · {{ row.device.address || row.device.worksiteLabel }}
                        </p>
                      }
                      <p class="small muted">{{ row.facts }}</p>
                      @if (row.gaps !== '') {
                        <p class="small" data-gaps>
                          {{ i18n.t('installed.missing', { list: row.gaps }) }}
                        </p>
                      }
                      @if (row.device.changedAfterSent) {
                        <span class="badge" data-status="pending">{{
                          i18n.t('installed.changedAfterSent')
                        }}</span>
                      } @else if (row.device.sentOn; as sent) {
                        <span class="badge">{{
                          i18n.t('installed.sent', { date: i18n.formatLocalDate(sent) })
                        }}</span>
                        @if (row.device.sentReference; as reference) {
                          <span class="small"> {{ reference }}</span>
                        }
                      }
                    </div>
                    <a
                      class="small"
                      [routerLink]="['/work-orders', row.device.workOrderId, 'installed-devices']"
                      >{{ row.device.title }}</a
                    >
                  </li>
                }
              </ul>
              @if (ready(group)) {
                <p class="small">{{ i18n.t(explanation(group.list)) }}</p>
                @if (group.list === 'fluvius' && inFile(group) > 0) {
                  <p class="small">{{ i18n.t('notices.fileHint') }}</p>
                }
                <div class="row-actions">
                  <button type="button" class="btn btn-secondary" (click)="copy(group)">
                    {{ i18n.t('notices.copy') }}
                  </button>
                  @if (group.list === 'fluvius' && inFile(group) > 0) {
                    <button type="button" class="btn btn-secondary" (click)="download(group)">
                      {{ i18n.t('notices.download', { count: inFile(group) }) }}
                    </button>
                  }
                  @if (linked(group.list); as list) {
                    <a [href]="links[list]" target="_blank" rel="noopener noreferrer">{{
                      i18n.t(linkKeys[list])
                    }}</a>
                  }
                </div>
                @if (group.open > 0) {
                  <form class="form-row" (submit)="$event.preventDefault(); markSent(group)">
                    <div class="field">
                      <label class="field-label" [for]="'sent-' + group.key">{{
                        i18n.t(group.list === 'wallonia' ? 'notices.declaredOn' : 'notices.sentOn')
                      }}</label>
                      <input
                        [id]="'sent-' + group.key"
                        type="date"
                        required
                        [max]="today()"
                        [value]="sentOn()"
                        (input)="sentOn.set($any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" [for]="'reference-' + group.key">{{
                        i18n.t('notices.reference')
                      }}</label>
                      <input
                        [id]="'reference-' + group.key"
                        autocomplete="off"
                        maxlength="80"
                        #reference
                        (input)="references.set(group.key, reference.value)"
                      />
                    </div>
                    <button
                      type="submit"
                      class="btn btn-primary"
                      [disabled]="busy() || sentOn() === '' || chosen(group).length === 0"
                    >
                      {{ i18n.t('notices.markSent', { count: chosen(group).length }) }}
                    </button>
                  </form>
                }
              }
            </section>
          } @empty {
            <p class="muted">{{ i18n.t('notices.none') }}</p>
          }
        }
      }
    </div>
  `,
})
export default class InstallerNoticesPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly ready = isReady;
  protected readonly links = LINKS;
  protected readonly linkKeys: Readonly<Record<LinkedList, MessageKey>> = {
    fluvius: 'notices.linkFluvius',
    veka: 'notices.linkVeka',
    sibelga: 'notices.linkSibelga',
  };
  protected readonly data = signal<InstallerNotices | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly sentOn = signal('');
  protected readonly references = new Map<string, string>();
  /** Devices the office ticks off a list before marking it; all others are included. */
  protected readonly left = signal<ReadonlySet<string>>(new Set());
  protected readonly groups = computed(() =>
    noticeGroups(this.data()?.devices ?? [], this.today()),
  );

  ngOnInit(): void {
    this.sentOn.set(this.today());
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.data.set(await this.api.get<InstallerNotices>('/installer-notices'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected title(group: NoticeGroup): string {
    return this.i18n.t(`notices.list.${group.list}`, {
      period:
        group.period === null
          ? this.i18n.t('notices.period.none')
          : periodLabel(this.i18n, group.period),
    });
  }

  protected explanation(list: NoticeList): MessageKey {
    return `notices.${list}`;
  }

  /** Wallonia has several network operators, so no page to open. */
  protected linked(list: NoticeList): LinkedList | null {
    return list === 'wallonia' ? null : list;
  }

  protected rows(
    group: NoticeGroup,
  ): { device: NoticeDevice; open: boolean; facts: string; gaps: string }[] {
    return group.devices.map((device) => ({
      device,
      open: isOpen(device),
      facts: this.facts(device).join(' · '),
      gaps: deviceGaps(device)
        .map((key) => this.i18n.t(key))
        .join(', '),
    }));
  }

  /** What is recorded of the list's facts; an oil boiler's list asks the address and day only. */
  private facts(device: NoticeDevice): string[] {
    const day = (key: MessageKey, date: string | null): string | null =>
      date === null ? null : `${this.i18n.t(key)}: ${this.i18n.formatLocalDate(date)}`;
    const amount = (units: number | null, unit: string): string | null =>
      units === null ? null : `${kilo(units)} ${unit}`;
    const customer = [device.customerFirstName, device.customerName]
      .filter((part) => part !== null)
      .join(' ');
    return [
      device.ean === null ? null : `EAN ${device.ean}`,
      device.placement === null ? null : this.i18n.t(`installed.placement.${device.placement}`),
      day('installed.installedOn', device.installedOn),
      day('installed.inServiceOn', device.inServiceOn),
      amount(device.inverterVa, 'kVA'),
      amount(device.panelsWp, 'kWp'),
      amount(device.capacityWh, 'kWh'),
      amount(device.powerW, 'kW'),
      customer === '' ? null : customer,
      device.customerVat,
      device.customerEmail,
      device.customerPhone,
      day('installed.inspectedOn', device.inspectedOn),
    ].filter((part) => part !== null);
  }

  protected deviceKey(device: Device): MessageKey {
    return `installed.device.${device}`;
  }

  protected toggle(id: string): void {
    this.left.update((left) => {
      const next = new Set(left);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected chosen(group: NoticeGroup): NoticeDevice[] {
    return group.devices.filter((device) => isOpen(device) && !this.left().has(device.id));
  }

  protected inFile(group: NoticeGroup): number {
    return csvDevices(this.chosen(group)).length;
  }

  /** The ticked devices as lines of text, to paste in the official channel or a mail. */
  protected async copy(group: NoticeGroup): Promise<void> {
    const chosen = this.chosen(group);
    const lines = (chosen.length > 0 ? chosen : group.devices).map((device) =>
      [
        this.i18n.t(this.deviceKey(device.device)),
        device.address || device.worksiteLabel,
        ...this.facts(device),
      ].join('\t'),
    );
    const head = `${this.title(group)}\n${this.i18n.t('notices.installer', { name: this.company.name() })}`;
    try {
      await navigator.clipboard.writeText([head, ...lines].join('\n'));
      this.message.set({ text: this.i18n.t('notices.copied'), error: false });
    } catch {
      // The clipboard can be blocked; the list itself can still be selected.
      this.message.set({ text: this.i18n.t('notices.copyFailed'), error: true });
    }
  }

  /** Built on this device; nothing is sent anywhere. */
  protected download(group: NoticeGroup): void {
    const csv = fluviusCsv(this.chosen(group));
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-fluvius-${group.period ?? ''}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
  }

  protected async markSent(group: NoticeGroup): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const reference = (this.references.get(group.key) ?? '').trim();
      const { marked } = await this.api.send<{ marked: number }>(
        'POST',
        '/installer-notices/sent',
        {
          sentOn: this.sentOn(),
          reference: reference === '' ? null : reference,
          devices: this.chosen(group).map(({ id, version }) => ({ id, version })),
        },
      );
      await this.load();
      this.message.set({ text: this.i18n.t('notices.marked', { count: marked }), error: false });
    } catch (error: unknown) {
      if (error instanceof ApiError && error.reason === 'stale-version') {
        await this.load();
        this.message.set({ text: this.i18n.t('notices.stale'), error: true });
      } else this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }
}
