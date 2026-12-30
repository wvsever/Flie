import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { lineText } from '../shared/purchases';
import {
  isLying,
  loadNotes,
  removeBy,
  type RecycledFacts,
  type RecycledLoad,
} from './recycled-load-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

type MarkedLoad = RecycledLoad & { readonly facts: RecycledFacts };
const isMarked = (load: RecycledLoad): load is MarkedLoad => load.facts !== null;

/**
 * Recycled or reused material per site (BC104, ADR 0229), for administrators: loads without a paper
 * and temporary layers that still lie there. Opened from a delivery with `?delivery=`, it marks that
 * delivery.
 */
@Component({
  selector: 'flie-recycled-loads',
  imports: [RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('recycled.title') }}</h1>
        <p class="muted">{{ i18n.t('recycled.hint') }}</p>
        <p>
          <a routerLink="/purchases">{{ i18n.t('purchases.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (editing(); as load) {
        <section class="card" aria-labelledby="recycled-form-heading">
          <h2 id="recycled-form-heading">{{ i18n.t('recycled.mark') }}</h2>
          <p>
            <strong>{{ name(load) }}</strong><br /><span class="muted">{{ about(load) }}</span>
          </p>
          <flie-register-form
            prefix="recycled"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="true"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>
      }
      @if (enabled()) {
        @for (site of sites(); track site.label) {
          <section class="stack" data-site>
            <h2>{{ site.label }}</h2>
            <p class="muted">{{ site.summary }}</p>
            <ul class="rows">
              @for (load of site.loads; track load.id) {
                <li class="card" data-load>
                  <h3>{{ name(load) }}</h3>
                  <p class="muted">{{ about(load) }}</p>
                  <p>{{ facts(load) }}</p>
                  @for (note of notes(load); track note) {
                    <p class="notice" data-note>{{ note }}</p>
                  }
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-primary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: name(load) })"
                      (click)="edit(load)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    @if (load.hasImage) {
                      <a
                        class="btn btn-secondary"
                        target="_blank"
                        rel="noopener"
                        [href]="'/api/v1/purchase-deliveries/' + load.id + '/image'"
                        >{{ i18n.t('purchases.showNote') }}</a
                      >
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: name(load) })"
                      (click)="remove(load, name(load))"
                    >
                      {{ i18n.t('recycled.unmark') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('recycled.none') }}</p>
        }
        <p class="small muted">{{ i18n.t('recycled.law') }}</p>
      }
    </div>
  `,
})
export default class RecycledLoads extends RegisterPage<RecycledLoad> {
  protected readonly path = '/recycled-loads';
  /** The delivery to mark, from Purchases. */
  readonly delivery = input<string>();
  /** The delivery is opened once, not again after each change. */
  private readonly opened = signal(false);

  protected override async load(): Promise<void> {
    const wanted = this.opened() ? undefined : this.delivery();
    const { loads, chosen } = await this.api.get<{
      readonly loads: readonly RecycledLoad[];
      readonly chosen: RecycledLoad | null;
    }>(wanted === undefined ? this.path : `${this.path}?delivery=${encodeURIComponent(wanted)}`);
    this.records.set(loads);
    this.enabled.set(true);
    this.opened.set(true);
    if (chosen !== null) this.edit(chosen);
  }

  protected readonly sites = computed(() => {
    const groups = new Map<string, MarkedLoad[]>();
    for (const load of this.records().filter(isMarked))
      groups.set(load.worksiteLabel, [...(groups.get(load.worksiteLabel) ?? []), load]);
    return [...groups].map(([label, loads]) => ({
      label,
      loads,
      summary: this.i18n.t('recycled.summary', {
        papers: loads.filter((load) => load.facts.paper === null).length,
        layers: loads.filter(isLying).length,
      }),
    }));
  });

  private options(prefix: string, values: readonly string[]): FormField['options'] {
    return values.map((value) => ({
      value,
      label: this.i18n.t(`${prefix}${value}` as MessageKey),
    }));
  }

  protected readonly fields = computed((): FormField[] => [
    {
      name: 'paper',
      label: 'recycled.paper',
      hint: 'recycled.paperHint',
      type: 'select',
      options: this.options('recycled.paper.', ['delivery-note', 'declaration']),
    },
    { name: 'paperReference', label: 'recycled.reference', type: 'text', max: 80 },
    {
      name: 'usedFor',
      label: 'recycled.usedFor',
      type: 'select',
      required: true,
      options: this.options('recycled.use.', ['access', 'foundation', 'fill', 'raise', 'other']),
    },
    {
      name: 'temporary',
      label: 'recycled.temporary',
      hint: 'recycled.temporaryHint',
      type: 'select',
      required: true,
      options: this.options('recycled.temporary.', ['no', 'yes']),
    },
    { name: 'place', label: 'recycled.place', type: 'text', max: 160 },
    { name: 'laidOn', label: 'recycled.laidOn', type: 'date', max: this.today() },
    {
      name: 'acceptanceOn',
      label: 'recycled.acceptanceOn',
      hint: 'recycled.acceptanceHint',
      type: 'date',
    },
    {
      name: 'outcome',
      label: 'recycled.outcome',
      hint: 'recycled.outcomeHint',
      type: 'select',
      options: this.options('recycled.outcome.', ['removed', 'reused']),
    },
    { name: 'outcomeOn', label: 'recycled.outcomeOn', type: 'date', max: this.today() },
  ]);

  protected override values(load: RecycledLoad): FieldValues {
    return load.facts === null
      ? { laidOn: load.deliveredOn }
      : { ...load.facts, temporary: load.facts.temporary ? 'yes' : 'no' };
  }
  protected override save({ temporary, ...fields }: FieldValues): Promise<void> {
    const load = this.editing();
    return this.run(async () => {
      if (load === null) return null;
      await this.api.send('PUT', `${this.path}/${load.id}`, {
        ...fields,
        temporary: temporary === 'yes',
        version: load.version,
      });
      this.reset();
      return 'office.saved';
    });
  }

  protected name(load: RecycledLoad): string {
    return `${load.supplierName}, ${this.date(load.deliveredOn)}`;
  }
  protected about(load: RecycledLoad): string {
    return [
      load.worksiteLabel,
      load.noteNumber,
      ...load.items.map((line) => lineText(this.i18n, line)),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected facts({ facts }: MarkedLoad): string {
    const t = this.i18n.t.bind(this.i18n);
    return [
      facts.paper === null
        ? null
        : [t(`recycled.paper.${facts.paper}`), facts.paperReference].filter(Boolean).join(' '),
      t(`recycled.use.${facts.usedFor}`),
      facts.temporary ? t('recycled.isTemporary') : null,
      facts.place,
      facts.outcome === null
        ? null
        : t(`recycled.done.${facts.outcome}`, { date: this.date(facts.outcomeOn ?? '') }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected notes(load: MarkedLoad): string[] {
    const by = removeBy(load);
    return loadNotes(load, this.today()).map((note) =>
      this.i18n.t(`recycled.note.${note}`, { date: by === null ? '' : this.date(by) }),
    );
  }
}
