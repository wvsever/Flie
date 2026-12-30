import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import {
  draftBy,
  kindState,
  PREVENTION_KINDS,
  proposedEnd,
  type PreventionDocument,
  type PreventionKind,
} from './prevention-rules';

/**
 * References to the company's prevention documents (BC37, ADR 0084): the global prevention plan,
 * the yearly action plan and the external prevention service, with their days. Flie keeps no copy,
 * writes no plan and says "not recorded", never "missing".
 */
@Component({
  selector: 'flie-prevention-documents',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('settings.title') }}</a>
        </p>
        <h1>{{ i18n.t('prevention.title') }}</h1>
        <p class="muted">{{ i18n.t('prevention.intro') }}</p>
        <p>
          <a routerLink="/settings/prevention-service">{{ i18n.t('preventionService.title') }}</a>
          · <a routerLink="/settings/prevention-notice">{{ i18n.t('preventionNotice.title') }}</a> ·
          <a routerLink="/settings/dust">{{ i18n.t('dust.title') }}</a> ·
          <a routerLink="/settings/competent-persons">{{ i18n.t('competent.title') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (loaded()) {
        @for (group of groups(); track group.kind) {
          <section class="card" [attr.aria-label]="i18n.t(kindKey(group.kind))">
            <h2>{{ i18n.t(kindKey(group.kind)) }}</h2>
            <p>
              <span class="badge" [attr.data-status]="group.badge">{{
                i18n.t(group.stateKey)
              }}</span>
            </p>
            @if (group.draft; as day) {
              <p class="small">{{ i18n.t('prevention.draftBy', { day }) }}</p>
            }
            <ul class="rows">
              @for (one of group.documents; track one.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ period(one) }}</span>
                    @if (details(one); as text) {
                      <span class="row-meta">{{ text }}</span>
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('prevention.removeOne', {
                          name: i18n.t(kindKey(one.kind)),
                          period: period(one),
                        })
                      "
                      (click)="remove(one)"
                    >
                      {{ i18n.t('prevention.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
        }
        <section class="card" [attr.aria-label]="i18n.t('prevention.add')">
          <h2>{{ i18n.t('prevention.add') }}</h2>
          <form (submit)="$event.preventDefault(); add()">
            <div class="field">
              <label class="field-label" for="prevention-kind">{{
                i18n.t('prevention.kind')
              }}</label>
              <select id="prevention-kind" name="kind" (change)="choose($event)">
                @for (one of kinds; track one) {
                  <option [value]="one" [selected]="one === kind()">
                    {{ i18n.t(kindKey(one)) }}
                  </option>
                }
              </select>
            </div>
            @if (kind() === 'external-service') {
              <div class="field">
                <label class="field-label" for="prevention-organisation">{{
                  i18n.t('prevention.organisation')
                }}</label>
                <input
                  id="prevention-organisation"
                  name="organisation"
                  required
                  maxlength="80"
                  [value]="organisation()"
                  (input)="organisation.set(value($event))"
                />
              </div>
            }
            <div class="field">
              <label class="field-label" for="prevention-start">{{
                i18n.t('prevention.startsOn')
              }}</label>
              <input
                id="prevention-start"
                name="startsOn"
                type="date"
                required
                [value]="startsOn()"
                (input)="start($event)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="prevention-end">{{
                i18n.t(
                  kind() === 'external-service' ? 'prevention.endsOnOptional' : 'prevention.endsOn'
                )
              }}</label>
              <input
                id="prevention-end"
                name="endsOn"
                type="date"
                [required]="kind() !== 'external-service'"
                [value]="endsOn()"
                (input)="endsOn.set(value($event))"
              />
            </div>
            <div class="field">
              <label class="field-label" for="prevention-reference">{{
                i18n.t('prevention.reference')
              }}</label>
              <input
                id="prevention-reference"
                name="reference"
                maxlength="60"
                [value]="reference()"
                (input)="reference.set(value($event))"
              />
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('prevention.record') }}
            </button>
          </form>
        </section>
      }
      <p class="small muted">{{ i18n.t('prevention.law') }}</p>
    </div>
  `,
})
export class PreventionDocuments {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly profile = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly kinds = PREVENTION_KINDS;
  protected readonly loaded = signal(false);
  private readonly documents = signal<readonly PreventionDocument[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly kind = signal<PreventionKind>('global-plan');
  protected readonly organisation = signal('');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly reference = signal('');

  protected readonly groups = computed(() => {
    const today = localToday(this.profile.timeZone());
    return PREVENTION_KINDS.map((kind) => {
      const { state, document } = kindState(this.documents(), kind, today);
      const endsOn = document?.endsOn ?? null;
      return {
        kind,
        stateKey: `prevention.state.${state}` as const,
        badge: { current: 'active', ended: 'expired' }[state as string] ?? 'pending',
        draft:
          kind === 'action-plan' && state === 'ends-soon' && endsOn !== null
            ? this.i18n.formatLocalDate(draftBy(endsOn))
            : null,
        documents: this.documents().filter((one) => one.kind === kind),
      };
    });
  });

  constructor() {
    void this.load();
  }

  protected kindKey(kind: PreventionKind): MessageKey {
    return `prevention.kind.${kind}`;
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected choose(event: Event): void {
    this.kind.set(this.value(event) as PreventionKind);
    this.endsOn.set(proposedEnd(this.kind(), this.startsOn()));
  }

  /** The last day follows the first one; it can still be changed. */
  protected start(event: Event): void {
    this.startsOn.set(this.value(event));
    this.endsOn.set(proposedEnd(this.kind(), this.startsOn()));
  }

  protected period(one: PreventionDocument): string {
    const from = this.i18n.formatLocalDate(one.startsOn);
    return one.endsOn === null
      ? this.i18n.t('prevention.from', { from })
      : this.i18n.t('prevention.period', { from, to: this.i18n.formatLocalDate(one.endsOn) });
  }

  protected details(one: PreventionDocument): string {
    return [one.organisation, one.reference].filter((text) => text !== null).join(' · ');
  }

  protected async add(): Promise<void> {
    const kind = this.kind();
    const added = await this.run(async () => {
      await this.api.send('POST', '/prevention-documents', {
        id: crypto.randomUUID(),
        kind,
        organisation: kind === 'external-service' ? this.organisation() : null,
        startsOn: this.startsOn(),
        endsOn: this.endsOn() === '' ? null : this.endsOn(),
        reference: this.reference(),
      });
      return this.i18n.t('prevention.recorded', { name: this.i18n.t(this.kindKey(kind)) });
    });
    if (added)
      for (const field of [this.organisation, this.startsOn, this.endsOn, this.reference])
        field.set('');
  }

  protected async remove(one: PreventionDocument): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/prevention-documents/${one.id}`);
      return this.i18n.t('prevention.removed', { name: this.i18n.t(this.kindKey(one.kind)) });
    });
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.host.nativeElement.querySelector<HTMLElement>('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private async load(): Promise<void> {
    try {
      const { documents } = await this.api.get<{ documents: PreventionDocument[] }>(
        '/prevention-documents',
      );
      this.documents.set(documents);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) {
      key = error.messageKey();
      if (error.reason === 'start-taken') key = 'prevention.taken';
      else if (error.field === 'endsOn') key = 'prevention.badEnd';
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
