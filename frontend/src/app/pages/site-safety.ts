import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { SafetyKind, SiteSafety, TemporaryMobile } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import {
  basicSafetyByLaw,
  lacking,
  REQUIRABLE_KINDS,
  requiredKinds,
  type LawStatus,
} from './safety-rules';
import { lacksText, safetyKindKey } from './safety-text';

/**
 * Safety qualifications on a site (BC8, ADR 0039). An administrator chooses which kinds the
 * company requires here, a company choice and not a rule Flie ships; the plan then warns when a
 * planned worker lacks one. A site's supervisor reads the same list and how the crew stands
 * today: validity only, never references. A warning never blocks hours.
 *
 * Both record in one tap whether the site is a temporary or mobile construction site (amendment
 * of 5 December 2026). On such a site basic safety training applies by law, but Flie requires it
 * only once a safety professional's validation of the rule is recorded; until then the source is
 * shown as information, said once. A crew member without it is due within a month of their
 * first day on a construction site, not missing.
 */
@Component({
  selector: 'flie-site-safety',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.25rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 44px;
    }
    .answers {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    @if (safety(); as safety) {
      <section class="card" aria-labelledby="site-safety-heading">
        <h2 id="site-safety-heading">{{ i18n.t('siteSafety.title') }}</h2>
        <p class="muted small">
          {{ i18n.t(canManage() ? 'siteSafety.hint' : 'siteSafety.readHint') }}
        </p>
        <div role="group" aria-labelledby="site-temporary-mobile">
          <p class="field-label" id="site-temporary-mobile">
            {{ i18n.t('siteSafety.temporaryMobile') }}
          </p>
          <div class="answers">
            @for (answer of answers; track answer) {
              <button
                type="button"
                class="btn"
                [class.btn-primary]="safety.temporaryMobile === answer"
                [class.btn-secondary]="safety.temporaryMobile !== answer"
                [attr.aria-pressed]="safety.temporaryMobile === answer"
                [disabled]="!open() || busy()"
                (click)="answer !== safety.temporaryMobile && setTemporaryMobile(answer)"
              >
                {{ i18n.t(answerKey(answer)) }}
              </button>
            }
          </div>
          @if (open()) {
            <p class="small muted">{{ i18n.t('siteSafety.temporaryMobileHint') }}</p>
          }
        </div>
        @switch (law()) {
          @case ('applies') {
            <p>
              {{
                i18n.t('siteSafety.lawApplies', {
                  kind: i18n.t('safety.kind.basic-safety'),
                  citation: i18n.t('safety.law.citation'),
                })
              }}
            </p>
          }
          @case ('not-validated') {
            <p class="small muted">
              {{
                i18n.t('siteSafety.lawNotValidated', { citation: i18n.t('safety.law.citation') })
              }}
            </p>
          }
          @case ('unknown') {
            <p class="small">{{ i18n.t('siteSafety.lawUnknown') }}</p>
          }
        }
        @if (canManage()) {
          <form class="form" (submit)="$event.preventDefault(); save()">
            <fieldset>
              <legend class="field-label">{{ i18n.t('siteSafety.required') }}</legend>
              @for (kind of kinds; track kind) {
                <label class="check">
                  <input
                    type="checkbox"
                    [name]="'require-' + kind"
                    [checked]="chosen().includes(kind)"
                    (change)="toggle(kind, $any($event.target).checked)"
                  />
                  {{ i18n.t(kindKey(kind)) }}
                </label>
              }
            </fieldset>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !changed()">
                {{ i18n.t('siteSafety.save') }}
              </button>
            </div>
          </form>
        } @else if (safety.kinds.length > 0) {
          <p>
            {{ i18n.t('siteSafety.requiredList', { kinds: kindList(safety.kinds) }) }}
          </p>
        }
        @if (message(); as message) {
          <p class="notice small" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
        @if (safety.kinds.length === 0) {
          <p class="small muted">{{ i18n.t('siteSafety.noneRequired') }}</p>
        }
        @if (required().length > 0) {
          <h3 class="small">
            {{ i18n.t('siteSafety.crew', { date: i18n.formatLocalDate(today()) }) }}
          </h3>
          <ul class="rows">
            @for (line of crew(); track line.workerId) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ line.workerName }}</span>
                  <span class="row-meta">
                    @if (line.lacks === '') {
                      <span class="badge" data-status="active">{{
                        i18n.t('siteSafety.allHeld')
                      }}</span>
                    } @else if (line.dueOnly) {
                      <span class="badge" data-status="pending">{{
                        i18n.t('siteSafety.due')
                      }}</span>
                      {{ line.lacks }}
                    } @else {
                      <span class="badge" data-status="expired">{{
                        i18n.t('siteSafety.lacks')
                      }}</span>
                      {{ line.lacks }}
                    }
                  </span>
                </div>
              </li>
            } @empty {
              <li class="row small muted">{{ i18n.t('siteSafety.noCrew') }}</li>
            }
          </ul>
          @if (canManage()) {
            <p class="small">
              <a routerLink="/dossier">{{ i18n.t('siteSafety.record') }}</a>
            </p>
          }
        }
      </section>
    }
  `,
})
export class SiteSafetyCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  /** An administrator on an open site may change what it requires. */
  readonly canManage = input(false);
  /** An open site: whoever reads the card may record whether it is temporary or mobile. */
  readonly open = input(false);

  protected readonly kinds = REQUIRABLE_KINDS;
  protected readonly answers: readonly TemporaryMobile[] = ['yes', 'no', 'unknown'];
  protected readonly kindKey = safetyKindKey;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly safety = signal<SiteSafety | null>(null);
  private readonly draft = signal<readonly SafetyKind[] | null>(null);
  protected readonly chosen = computed(() => this.draft() ?? this.safety()?.kinds ?? []);
  protected readonly changed = computed(
    () => this.draft() !== null && this.draft()?.join() !== this.safety()?.kinds.join(),
  );
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** What the law says about basic safety training here; nothing until the card loads. */
  protected readonly law = computed<LawStatus>(() => {
    const safety = this.safety();
    return safety === null ? 'not-applicable' : basicSafetyByLaw(safety.temporaryMobile);
  });

  /** The company's choice, with basic safety training where a validated law applies. */
  protected readonly required = computed(() => {
    const safety = this.safety();
    if (safety === null) return [];
    const answer = safety.temporaryMobile;
    return requiredKinds(
      [safety],
      answer === 'unknown' ? [] : [{ worksiteId: safety.worksiteId, answer }],
      safety.worksiteId,
    );
  });

  /**
   * Each crew member with the required kinds they lack today, worded, or '' when none, and
   * whether all of it is only due in their first month.
   */
  protected readonly crew = computed(() => {
    const safety = this.safety();
    if (safety === null) return [];
    return safety.crew.map((member) => {
      const lacks = lacking(
        this.required(),
        member.qualifications,
        this.today(),
        member.firstSiteDay,
      );
      return {
        workerId: member.workerId,
        workerName: member.workerName,
        lacks: lacks.length === 0 ? '' : lacksText(this.i18n, lacks),
        dueOnly: lacks.length > 0 && lacks.every((lack) => lack.why === 'due'),
      };
    });
  });

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
  }

  private async load(siteId: string): Promise<void> {
    try {
      this.safety.set(await this.api.get<SiteSafety>(`/worksites/${siteId}/safety`));
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (!(error instanceof ApiError && (error.status === 403 || error.status === 404)))
        this.fail(error);
    }
  }

  protected answerKey(answer: TemporaryMobile): MessageKey {
    return `siteSafety.temporaryMobile.${answer}` as MessageKey;
  }

  /** One tap: the server keeps the answer; the same answer again changes nothing. */
  protected async setTemporaryMobile(answer: TemporaryMobile): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/worksites/${this.siteId()}/temporary-mobile`, { answer });
      this.message.set({ text: this.i18n.t('siteSafety.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load(this.siteId());
  }

  protected kindList(kinds: readonly SafetyKind[]): string {
    return new Intl.ListFormat(this.i18n.locale(), { type: 'conjunction' }).format(
      kinds.map((kind) => this.i18n.t(safetyKindKey(kind))),
    );
  }

  protected toggle(kind: SafetyKind, on: boolean): void {
    const current = this.chosen().filter((chosen) => chosen !== kind);
    const next = on ? [...current, kind] : current;
    this.draft.set(REQUIRABLE_KINDS.filter((choice) => next.includes(choice)));
  }

  protected async save(): Promise<void> {
    const safety = this.safety();
    const kinds = this.draft();
    if (safety === null || kinds === null) return;
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/worksites/${this.siteId()}/safety-requirements`, {
        version: safety.version,
        kinds,
      });
      this.draft.set(null);
      this.message.set({ text: this.i18n.t('siteSafety.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load(this.siteId());
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError && error.reason === 'stale-version'
        ? 'dossier.refused.stale-version'
        : error instanceof ApiError
          ? error.messageKey()
          : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}
