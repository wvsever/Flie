import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { ShortcomingForm } from './shortcoming-form';
import { ShortcomingLetter } from './shortcoming-letter';
import {
  costTotals,
  hoursText,
  shortcomingState,
  type Shortcoming,
  type ShortcomingState,
} from './shortcoming-rules';

const TONES: Readonly<Record<ShortcomingState, string>> = {
  draft: 'pending',
  sent: 'pending',
  running: 'pending',
  passed: 'expired',
  closed: 'active',
};

/**
 * Subcontractors and suppliers who do not deliver (BC86, ADR 0146): what is missing, the formal
 * notice and its term, and what replacing them cost. A supervisor records what is missing at the
 * sites they supervise and sees no amounts. Flie never says who is at fault.
 */
@Component({
  selector: 'flie-shortcomings',
  imports: [RunMessage, ShortcomingForm, ShortcomingLetter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .row-title {
      text-align: start;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('shortcoming.title') }}</h1>
        <p class="muted">{{ i18n.t('shortcoming.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (listed(); as listed) {
        <section class="card" aria-labelledby="shortcoming-list">
          <h2 id="shortcoming-list">{{ i18n.t('shortcoming.list') }}</h2>
          <ul class="rows">
            @for (file of files(); track file.id) {
              <li class="row" [class.row-inactive]="file.closedOn !== null" data-file>
                <div class="row-main">
                  <button
                    type="button"
                    class="link-button row-title"
                    [attr.aria-expanded]="open() === file.id"
                    (click)="open.set(open() === file.id ? null : file.id)"
                  >
                    {{ file.partyName }}: {{ file.siteLabel }}
                  </button>
                  <span class="row-meta">
                    <span class="badge" [attr.data-status]="status(file).tone">{{
                      status(file).text
                    }}</span>
                    {{ i18n.t('shortcoming.sinceMeta', { date: date(file.since) }) }}
                  </span>
                  @if (open() === file.id) {
                    @if (facts(file); as facts) {
                      <p data-costs>{{ facts }}</p>
                    }
                    @if (listed.canManage) {
                      <flie-shortcoming-letter [file]="file" [today]="today()" />
                    }
                    @if (listed.canManage || (file.sentOn === null && file.closedOn === null)) {
                      <flie-shortcoming-form
                        [file]="file"
                        [sites]="sites()"
                        [canManage]="listed.canManage"
                        [today]="today()"
                        [busy]="run.busy()"
                        (saved)="save(file, $event)"
                      />
                    } @else {
                      <p>{{ file.missing }}</p>
                      <p class="muted small">{{ i18n.t('shortcoming.sentLocked') }}</p>
                    }
                    @if (listed.canManage) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="run.busy()"
                        (click)="remove(file)"
                      >
                        {{ i18n.t('records.remove') }}
                      </button>
                    }
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('shortcoming.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="shortcoming-add">
          <h2 id="shortcoming-add">{{ i18n.t('shortcoming.add') }}</h2>
          <flie-shortcoming-form
            #adding
            [sites]="activeSites()"
            [site]="site() ?? ''"
            [canManage]="listed.canManage"
            [today]="today()"
            [busy]="run.busy()"
            (changed)="renew()"
            (saved)="add($event)"
          />
        </section>
        <p class="muted small">{{ i18n.t('shortcoming.source') }}</p>
      }
    </div>
  `,
})
export default class Shortcomings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Bound from `?site=`. */
  readonly site = input<string | undefined>();
  private readonly adding = viewChild<ShortcomingForm>('adding');
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly listed = signal<{
    readonly canManage: boolean;
    readonly files: readonly Shortcoming[];
  } | null>(null);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly activeSites = computed(() =>
    this.sites().filter((site) => site.state === 'active'),
  );
  protected readonly open = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** A term that passed stands first. */
  protected readonly files = computed(() =>
    [...(this.listed()?.files ?? [])].sort(
      (a, b) => Number(this.passed(b)) - Number(this.passed(a)),
    ),
  );
  /** Kept until the file is added or the form edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(async () => {
      this.sites.set((await this.api.get<{ worksites: Worksite[] }>('/worksites')).worksites);
    });
  }

  private passed(file: Shortcoming): boolean {
    return shortcomingState(file, this.today()) === 'passed';
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected status(file: Shortcoming): { readonly tone: string; readonly text: string } {
    const state = shortcomingState(file, this.today());
    const date = file.closedOn ?? file.termOn ?? file.sentOn ?? file.since;
    return {
      tone: TONES[state],
      text: this.i18n.t(`shortcoming.state.${state}`, { date: this.date(date) }),
    };
  }

  /** The costs beside what is still owed, as facts; Flie sets nothing off. */
  protected facts(file: Shortcoming): string | null {
    const costs = file.costs ?? [];
    const owed = file.owedCents ?? null;
    if (costs.length === 0 && owed === null) return null;
    const { amountCents, minutes } = costTotals(costs);
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    return this.i18n.t('shortcoming.facts', {
      amount: euro(amountCents),
      hours: hoursText(minutes),
      owed: owed === null ? this.i18n.t('records.unknown') : euro(owed),
    });
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected async add(fields: Record<string, unknown>): Promise<void> {
    const added = await this.run.do(
      () => this.api.send('POST', '/shortcomings', { id: this.sendId, ...fields }),
      'records.saved',
    );
    if (!added) return;
    this.renew();
    this.adding()?.reset();
  }

  protected save(file: Shortcoming, fields: Record<string, unknown>): void {
    void this.run.do(
      () => this.api.send('PUT', `/shortcomings/${file.id}`, { ...fields, version: file.version }),
      'records.saved',
    );
  }

  protected remove(file: Shortcoming): void {
    if (!confirm(this.i18n.t('shortcoming.confirmRemove', { name: file.partyName }))) return;
    void this.run.do(() => this.api.send('DELETE', `/shortcomings/${file.id}`), 'records.removed');
  }

  private async load(): Promise<void> {
    this.listed.set(await this.api.get('/shortcomings'));
  }
}
