import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  ComplianceOverview,
  DossierAnswer,
  DossierKind,
  SafetyAnswer,
  Worker,
  Worksite,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday, shiftDays } from '../shared/today';
import { lacksText } from './safety-text';
import type { SitePermitAnswer } from './site-permit-rules';
import { permitName } from './site-permits';
import {
  readyCheck,
  type PlannedShift,
  type ReadyCheck,
  type ReadyItem,
} from './ready-check-rules';

/**
 * The ready-to-start check on the Plan page (BC11, ADR 0032), for administrators: for today or
 * tomorrow, each planned worker and site that is not ready, with the next action, and who is.
 * Read only when opened, and again on each day switch, so a reference recorded meanwhile clears
 * its item. It checks what is recorded in Flie, never with a government service.
 */
@Component({
  selector: 'flie-ready-check',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary h2 {
      display: inline;
      font-size: inherit;
    }
    .days {
      display: flex;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="ready-heading">
      <details (toggle)="opened($event)">
        <summary>
          <h2 id="ready-heading">{{ i18n.t('ready.title') }}</h2>
        </summary>
        <p class="small muted">{{ i18n.t('ready.hint') }}</p>
        <div class="days" role="group" [attr.aria-label]="i18n.t('ready.day')">
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-pressed]="!tomorrow()"
            (click)="show(false)"
          >
            {{ i18n.t('ready.today') }}
          </button>
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-pressed]="tomorrow()"
            (click)="show(true)"
          >
            {{ i18n.t('ready.tomorrow') }}
          </button>
        </div>
        @if (error(); as error) {
          <p class="notice notice-error small" role="alert">{{ error }}</p>
        }
        @if (check(); as check) {
          <div role="status">
            <p class="small">
              {{
                i18n.t('ready.summary', {
                  date: i18n.formatLocalDate(check.date),
                  gaps: gaps(),
                  unknowns: unknowns(),
                })
              }}
            </p>
            @if (unpublished()) {
              <p class="small">{{ i18n.t('ready.unpublished') }}</p>
            }
          </div>
          @if (check.items.length === 0 && check.readyWorkers.length === 0) {
            <p class="small muted">{{ i18n.t('ready.nothingPlanned') }}</p>
          }
          <ul class="items">
            @for (
              item of check.items;
              track item.subject +
                item.id +
                item.code +
                (item.reason ?? '') +
                (item.label ?? '') +
                (item.site ?? '') +
                (item.permitKind ?? '')
            ) {
              <li class="small">
                <span
                  class="badge"
                  [attr.data-status]="item.kind === 'gap' ? 'expired' : 'pending'"
                  >{{
                    i18n.t(item.kind === 'gap' ? 'ready.gap' : 'ready.unknown')
                  }}</span>&ngsp;<strong>{{ item.name }}</strong
                >: {{ text(item) }}
                <a [routerLink]="link(item)">{{ i18n.t(linkKey(item)) }}</a>
              </li>
            }
          </ul>
          @if (check.readyWorkers.length > 0) {
            <p class="small">
              {{ i18n.t('ready.readyWorkers', { names: check.readyWorkers.join(', ') }) }}
            </p>
          }
          @if (check.readySites.length > 0) {
            <p class="small">
              {{ i18n.t('ready.readySites', { names: check.readySites.join(', ') }) }}
            </p>
          }
          <p class="small muted">{{ i18n.t('ready.noClaim') }}</p>
        }
      </details>
    </section>
  `,
})
export class ReadyCheckSection {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly tomorrow = signal(true);
  protected readonly check = signal<ReadyCheck | null>(null);
  protected readonly unpublished = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly gaps = computed(
    () => this.check()?.items.filter((item) => item.kind === 'gap').length ?? 0,
  );
  protected readonly unknowns = computed(
    () => this.check()?.items.filter((item) => item.kind === 'unknown').length ?? 0,
  );
  private open = false;

  protected opened(event: Event): void {
    this.open = (event.target as HTMLDetailsElement).open;
    if (this.open) void this.load();
  }

  protected show(tomorrow: boolean): void {
    this.tomorrow.set(tomorrow);
    void this.load();
  }

  async load(): Promise<void> {
    const today = localToday(this.company.timeZone());
    const date = this.tomorrow() ? shiftDays(today, 1) : today;
    try {
      const [plan, workers, dossier, worksites, compliance, safety, permits] = await Promise.all([
        this.api.get<{ shifts: PlannedShift[]; unpublished: boolean }>(
          `/plan?from=${date}&to=${date}`,
        ),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<DossierAnswer>('/dossier'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<ComplianceOverview>(`/compliance?date=${date}`),
        this.api.get<SafetyAnswer>('/safety'),
        this.api.get<SitePermitAnswer>('/site-permits'),
      ]);
      this.check.set(
        readyCheck({
          date,
          shifts: plan.shifts,
          workers: workers.workers,
          documents: dossier.documents,
          worksites: worksites.worksites,
          compliance,
          safety,
          permits: permits.permits,
        }),
      );
      this.unpublished.set(plan.unpublished);
      this.error.set(null);
    } catch (error: unknown) {
      this.check.set(null);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected text(item: ReadyItem): string {
    switch (item.code) {
      case 'posted-without':
        return this.i18n.t('ready.code.posted-without', { kinds: this.kindList(item.kinds ?? []) });
      case 'qualification-ended':
        return this.i18n.t('ready.code.qualification-ended', {
          label: item.label ?? '',
          date: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        });
      case 'safety-missing':
        return this.i18n.t('ready.code.safety-missing', {
          site: item.site ?? '',
          lacks: lacksText(this.i18n, item.lacks ?? []),
        });
      case 'obligation-unknown': {
        const reason = this.i18n.t(`compliance.reason.${item.reason ?? 'other'}` as MessageKey);
        return item.action === null || item.action === undefined
          ? reason
          : `${reason} ${this.i18n.t('ready.next', {
              action: this.i18n.t(`compliance.action.${item.action}` as MessageKey),
            })}`;
      }
      case 'permit-ended':
        return this.i18n.t('ready.code.permit-ended', {
          name: permitName(this.i18n, {
            kind: item.permitKind ?? 'other',
            label: item.label === '' ? null : (item.label ?? null),
          }),
          date: item.endedOn === undefined ? '' : this.i18n.formatLocalDate(item.endedOn),
        });
      default:
        return this.i18n.t(`ready.code.${item.code}` as MessageKey);
    }
  }

  protected link(item: ReadyItem): string {
    if (item.subject === 'site') return `/sites/${item.id}`;
    return item.code === 'no-engagement' ? '/workers' : '/dossier';
  }

  protected linkKey(item: ReadyItem): MessageKey {
    if (item.subject === 'site') return 'ready.openSite';
    return item.code === 'no-engagement' ? 'ready.openWorkers' : 'ready.openDossier';
  }

  private kindList(kinds: readonly DossierKind[]): string {
    return new Intl.ListFormat(this.i18n.locale(), { type: 'disjunction' }).format(
      kinds.map((kind) => this.i18n.t(`dossier.kind.${kind}` as MessageKey)),
    );
  }
}
