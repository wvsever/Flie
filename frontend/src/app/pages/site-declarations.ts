import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CheckinatworkRoute } from './checkinatwork-route';
import { Api, ApiError } from '../api/api';
import {
  DECLARED_ACTIVITIES,
  type Declaration,
  type DeclaredActivity,
  type SiteOfficialStatus,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** Field refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'declarationReference:format': 'declarations.badReference',
  'amountExclVatEur:range': 'declarations.badAmount',
  'subcontractingLevels:required-for-cleaning': 'declarations.levelsRequired',
  'endsOn:before-start': 'declarations.endBeforeStart',
  'declaration-overlaps': 'declarations.overlaps',
};

/**
 * A site's declarations of works and what the resolver decides for today (BE2, ADR 0017), for
 * administrators. Recording a declaration sends nothing; it only tells Flie which official
 * service, if any, applies on which days.
 */
@Component({
  selector: 'flie-site-declarations',
  imports: [CheckinatworkRoute, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="declarations-heading">
      <h2 id="declarations-heading">{{ i18n.t('declarations.title') }}</h2>
      @if (status(); as status) {
        <p class="declaration-today" role="status">
          <strong>{{ i18n.t('declarations.today') }}</strong>
          {{ decision() }}
        </p>
        @if (status.today.kind === 'provider') {
          <p class="small">
            <a routerLink="/official-attendance">{{ i18n.t('declarations.openDay') }}</a>
          </p>
          <p class="muted small">
            {{
              status.providerEnabled
                ? i18n.t('declarations.mockEnabled')
                : i18n.t('declarations.notEnabled')
            }}
          </p>
          @if (status.today.provider === 'ciaw' && !status.providerEnabled) {
            <flie-checkinatwork-route />
          }
        }
        <ul class="rows">
          @for (declaration of status.declarations; track declaration.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ i18n.t(activityKey(declaration.activity)) }} ·
                  {{ declaration.declarationReference }}
                </span>
                <span class="row-meta">
                  {{ amount(declaration) }} · {{ period(declaration) }}
                  @if (declaration.subcontractingLevels !== null) {
                    · {{ i18n.t(levelsKey(declaration.subcontractingLevels)) }}
                  }
                </span>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('declarations.removeOne', {
                      reference: declaration.declarationReference,
                    })
                  "
                  (click)="remove(declaration)"
                >
                  {{ i18n.t('declarations.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('declarations.none') }}</li>
          }
        </ul>
      }

      <form class="form" (submit)="add($event)">
        <h3 class="small">{{ i18n.t('declarations.add') }}</h3>
        <div class="form-row">
          <div class="field">
            <label class="field-label" for="declaration-activity">{{
              i18n.t('declarations.activity')
            }}</label>
            <select id="declaration-activity" (change)="activity.set($any($event.target).value)">
              @for (option of activities; track option) {
                <option [value]="option" [selected]="option === activity()">
                  {{ i18n.t(activityKey(option)) }}
                </option>
              }
            </select>
          </div>
          @if (activity() === 'cleaning') {
            <div class="field">
              <label class="field-label" for="declaration-levels">{{
                i18n.t('declarations.levels')
              }}</label>
              <select id="declaration-levels" (change)="levels.set(+$any($event.target).value)">
                @for (option of [0, 1, 2]; track option) {
                  <option [value]="option" [selected]="option === levels()">
                    {{ i18n.t(levelsKey(option)) }}
                  </option>
                }
              </select>
            </div>
          }
        </div>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="declaration-reference">{{
              i18n.t('declarations.reference')
            }}</label>
            <input
              id="declaration-reference"
              required
              maxlength="13"
              autocapitalize="characters"
              spellcheck="false"
              aria-describedby="declaration-reference-hint"
              [value]="reference()"
              (input)="reference.set($any($event.target).value)"
            />
            <span id="declaration-reference-hint" class="muted small">{{
              i18n.t('declarations.referenceHint')
            }}</span>
          </div>
          <div class="field grow">
            <label class="field-label" for="declaration-amount">{{
              i18n.t('declarations.amount')
            }}</label>
            <input
              id="declaration-amount"
              type="number"
              inputmode="decimal"
              min="0"
              step="0.01"
              required
              [value]="amountText()"
              (input)="amountText.set($any($event.target).value)"
            />
          </div>
        </div>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="declaration-start">{{
              i18n.t('declarations.startsOn')
            }}</label>
            <input
              id="declaration-start"
              type="date"
              required
              [value]="startsOn()"
              (input)="startsOn.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="declaration-end">{{
              i18n.t('declarations.endsOn')
            }}</label>
            <input
              id="declaration-end"
              type="date"
              [value]="endsOn()"
              (input)="endsOn.set($any($event.target).value)"
            />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
          {{ i18n.t('declarations.save') }}
        </button>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </section>
  `,
})
export class SiteDeclarations implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();

  protected readonly activities = DECLARED_ACTIVITIES;
  protected readonly status = signal<SiteOfficialStatus | null>(null);
  /** Counts loads, so an older answer arriving late cannot replace a newer one. */
  private loads = 0;
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly activity = signal<DeclaredActivity>('construction');
  protected readonly levels = signal(0);
  protected readonly reference = signal('');
  protected readonly amountText = signal('');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly complete = computed(
    () => this.reference().trim() !== '' && this.amountText() !== '' && this.startsOn() !== '',
  );

  /** Today's decision in words: nothing to register, a person decides, or which service. */
  protected readonly decision = computed(() => {
    const today = this.status()?.today;
    if (today === undefined) return '';
    if (today.kind === 'provider')
      return this.i18n.t(
        today.provider === 'ciao' ? 'declarations.provider.ciao' : 'declarations.provider.ciaw',
      );
    const reason = this.i18n.t(`declarations.reason.${today.reason}` as MessageKey);
    return this.i18n.t(
      today.kind === 'none' ? 'declarations.decisionNone' : 'declarations.decisionReview',
      { reason },
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const load = ++this.loads;
    try {
      const status = await this.api.get<SiteOfficialStatus>(`/worksites/${this.siteId()}/official`);
      if (load === this.loads) this.status.set(status);
    } catch (error: unknown) {
      if (load === this.loads) this.fail(error);
    }
  }

  protected activityKey(activity: DeclaredActivity): MessageKey {
    return `declarations.activity.${activity}`;
  }

  protected levelsKey(levels: number): MessageKey {
    return levels <= 0
      ? 'declarations.levels0'
      : levels === 1
        ? 'declarations.levels1'
        : 'declarations.levels2';
  }

  protected amount(declaration: Declaration): string {
    return new Intl.NumberFormat(this.i18n.locale(), {
      style: 'currency',
      currency: 'EUR',
    }).format(declaration.amountExclVatCents / 100);
  }

  protected period(declaration: Declaration): string {
    const from = this.i18n.formatLocalDate(declaration.startsOn);
    return declaration.endsOn === null
      ? this.i18n.t('common.from', { date: from })
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(declaration.endsOn) });
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('POST', `/worksites/${this.siteId()}/declarations`, {
        activity: this.activity(),
        declarationReference: this.reference().trim(),
        amountExclVatEur: Number(this.amountText()),
        subcontractingLevels: this.activity() === 'cleaning' ? this.levels() : null,
        startsOn: this.startsOn(),
        endsOn: this.endsOn() === '' ? null : this.endsOn(),
      });
      this.reference.set('');
      this.amountText.set('');
      this.message.set({ text: this.i18n.t('declarations.saved'), error: false });
    });
  }

  protected async remove(declaration: Declaration): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/declarations/${declaration.id}`, {
        version: declaration.version,
      });
      this.message.set({ text: this.i18n.t('declarations.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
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
  }
}
