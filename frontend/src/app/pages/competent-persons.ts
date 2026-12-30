import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { currentEngagement } from './dossier-rules';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';
import { COMPETENT_KINDS, type CompetentKind, type CompetentPerson } from './risky-work-rules';

interface Draft {
  readonly engagementId: string;
  readonly kinds: readonly CompetentKind[];
  readonly reason: string;
}
const BLANK: Draft = { engagementId: '', kinds: [], reason: '' };

/**
 * Whom the company considers competent for demolition, temporary props, structures and scaffolds
 * (BC102, ADR 0237), for administrators, once the company switched it on; stored encrypted. The law
 * names no diploma, so Flie asks for none and never says that somebody is competent.
 */
@Component({
  selector: 'flie-competent-persons',
  imports: [RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('competent.title')"
        [intro]="i18n.t('competent.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
        back="/settings/prevention"
        [backLabel]="i18n.t('prevention.title')"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="competent-form">
          <h2 id="competent-form">
            {{ i18n.t(editing() === null ? 'competent.add' : 'competent.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="competent-worker"
              [label]="i18n.t('competent.worker')"
              [hint]="i18n.t('competent.workerHint')"
              [options]="people()"
              [required]="true"
              [value]="draft().engagementId"
              (valueChange)="set({ engagementId: $event })"
            />
            <fieldset class="chooser">
              <legend>{{ i18n.t('competent.kinds') }}</legend>
              @for (kind of kinds; track kind) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="draft().kinds.includes(kind)"
                    (change)="toggle(kind)"
                  />
                  {{ i18n.t(kindKey(kind)) }}
                </label>
              }
            </fieldset>
            <flie-text-field
              fieldId="competent-reason"
              [label]="i18n.t('competent.reason')"
              [hint]="i18n.t('competent.reasonHint')"
              [maxlength]="300"
              [value]="draft().reason"
              (valueChange)="set({ reason: $event })"
            />
            <div class="row-actions">
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="busy() || draft().kinds.length === 0"
              >
                {{ i18n.t('officeRecords.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="cancel()">
                  {{ i18n.t('officeRecords.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="competent-list">
          <h2 id="competent-list">{{ i18n.t('competent.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" data-competent>
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.kinds }}</span>
                  @if (row.record.reason; as reason) {
                    <span class="small">{{ reason }}</span>
                  }
                </div>
                <flie-register-actions
                  [what]="row.name"
                  [busy]="busy()"
                  (edit)="open(row.record)"
                  (removed)="remove(row.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('competent.none') }}</li>
            }
          </ul>
        </section>
        <p class="small muted">{{ i18n.t('competent.decide') }}</p>
        <p class="small muted">{{ i18n.t('competent.scaffold') }}</p>
        <p class="small muted">{{ i18n.t('risk.law') }}</p>
      }
    </div>
  `,
})
export default class CompetentPersonsPage extends RegisterPage<CompetentPerson> {
  protected readonly path = '/competent-persons';
  protected readonly kinds = COMPETENT_KINDS;
  protected readonly draft = signal<Draft>(BLANK);

  /** Everybody who works with the company today, and whoever is in the form, once each. */
  protected readonly people = computed((): SelectOption[] => {
    const used = new Set(this.records().map(({ engagementId }) => engagementId));
    const editing = this.editing();
    const named = (workerId: string): string => this.name(workerId);
    return [
      { value: '', label: this.i18n.t('wageCategories.workerChoose') },
      ...(editing === null
        ? this.workers()
            .filter(({ active, erased }) => active && !erased)
            .flatMap(({ id, engagements }) => {
              const now = currentEngagement(engagements, this.today());
              return now === null || used.has(now.id) ? [] : [{ value: now.id, label: named(id) }];
            })
            .sort((a, b) => a.label.localeCompare(b.label))
        : [{ value: editing.engagementId, label: named(editing.workerId) }]),
    ];
  });
  protected readonly rows = computed(() =>
    this.records()
      .map((record) => ({
        record,
        name: this.name(record.workerId),
        kinds: record.kinds.map((kind) => this.i18n.t(this.kindKey(kind))).join(' · '),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  );

  constructor() {
    super();
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }
  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }
  protected toggle(kind: CompetentKind): void {
    const chosen = this.draft().kinds;
    this.set({ kinds: this.kinds.filter((one) => chosen.includes(one) !== (one === kind)) });
  }
  protected kindKey(kind: CompetentKind): MessageKey {
    return `risk.kind.${kind}`;
  }
  protected open(record: Stored<CompetentPerson>): void {
    this.editing.set(record);
    this.draft.set({
      engagementId: record.engagementId,
      kinds: record.kinds,
      reason: record.reason ?? '',
    });
    document.getElementById('competent-reason')?.focus();
  }
  protected async save(): Promise<void> {
    const { engagementId, kinds, reason } = this.draft();
    const workerId =
      this.editing()?.workerId ??
      this.workers().find(({ engagements }) => engagements.some(({ id }) => id === engagementId))
        ?.id;
    if (workerId === undefined || kinds.length === 0) return;
    await this.store({ workerId, engagementId, kinds, reason: reason.trim() || null });
  }
}
