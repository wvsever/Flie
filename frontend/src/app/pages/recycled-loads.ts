import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { FormField as Field } from '../shared/form-field';
import { lineText } from '../shared/purchases';
import {
  isLying,
  loadNotes,
  removeBy,
  sharedAcceptance,
  type RecycledFacts,
  type RecycledLoad,
} from './recycled-load-rules';
import { RecordFileList, type RecordFile, type RecycledFiles } from './record-files';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

type MarkedLoad = RecycledLoad & { readonly facts: RecycledFacts };
interface SiteLoads {
  readonly id: string;
  readonly lying: readonly MarkedLoad[];
}
const isMarked = (load: RecycledLoad): load is MarkedLoad => load.facts !== null;

/**
 * Recycled or reused material per site (BC104, ADR 0229), for administrators: loads without a paper
 * and temporary layers that still lie there. Opened from a delivery with `?delivery=`, it marks that
 * delivery.
 */
@Component({
  selector: 'flie-recycled-loads',
  imports: [Field, RecordFileList, RegisterForm, RouterLink],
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
        @for (site of sites(); track site.id) {
          <section class="stack" data-site>
            <h2>{{ site.label }}</h2>
            <p class="muted">{{ site.summary }}</p>
            @if (site.lying.length > 1) {
              <form class="card" data-acceptance (submit)="planAll($event, site)">
                <flie-form-field
                  [name]="'recycled-all-' + site.id"
                  kind="date"
                  [label]="i18n.t('recycled.allAcceptance')"
                  [hint]="i18n.t('recycled.allHint', { count: site.lying.length })"
                  [required]="true"
                  [value]="planned(site)"
                  (valueChange)="typeDay(site.id, $event)"
                />
                <button
                  type="submit"
                  class="btn btn-secondary"
                  [disabled]="busy() || changing(site).length === 0"
                >
                  {{ i18n.t('recycled.allSave') }}
                </button>
              </form>
            }
            <ul class="rows">
              @for (load of site.loads; track load.id) {
                <li class="card" data-load>
                  <h3>{{ name(load) }}</h3>
                  <p class="muted">{{ about(load) }}</p>
                  <p>{{ facts(load) }}</p>
                  @for (note of notes(load); track note) {
                    <p class="notice" data-note>{{ note }}</p>
                  }
                  <flie-record-files
                    base="/recycled-loads"
                    [record]="load.id"
                    [name]="name(load)"
                    add="recycled.fileAdd"
                    [files]="filesOf(load.id)"
                    [ready]="stored().ready"
                    (changed)="refreshFiles()"
                  />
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
        @if (sites().length > 0) {
          <p class="small muted">
            {{ i18n.t(stored().ready ? 'recycled.filesHint' : 'attached.noKey') }}
          </p>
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
    const [{ loads, chosen }] = await Promise.all([
      this.api.get<{
        readonly loads: readonly RecycledLoad[];
        readonly chosen: RecycledLoad | null;
      }>(wanted === undefined ? this.path : `${this.path}?delivery=${encodeURIComponent(wanted)}`),
      this.loadFiles(),
    ]);
    this.records.set(loads);
    this.enabled.set(true);
    this.opened.set(true);
    if (chosen !== null) this.edit(chosen);
  }

  /** The papers of every marked delivery, as the server holds them. */
  protected readonly stored = signal<RecycledFiles>({ files: [], ready: true });
  protected filesOf(id: string): RecordFile[] {
    return this.stored().files.filter(({ deliveryId }) => deliveryId === id);
  }
  private async loadFiles(): Promise<void> {
    this.stored.set(await this.api.get<RecycledFiles>('/recycled-load-files'));
  }
  protected async refreshFiles(): Promise<void> {
    await this.run(async () => {
      await this.loadFiles();
      return null;
    });
  }

  protected readonly sites = computed(() => {
    const groups = new Map<string, MarkedLoad[]>();
    for (const load of this.records().filter(isMarked))
      groups.set(load.worksiteId, [...(groups.get(load.worksiteId) ?? []), load]);
    return [...groups].map(([id, loads]) => ({
      id,
      label: loads[0]?.worksiteLabel ?? '',
      loads,
      lying: loads.filter(isLying),
      summary: this.i18n.t('recycled.summary', {
        papers: loads.filter((load) => load.facts.paper === null).length,
        layers: loads.filter(isLying).length,
      }),
    }));
  });

  /** Days typed per site; what is stored shows until then. */
  private readonly days = signal<ReadonlyMap<string, string>>(new Map());

  protected planned({ id, lying }: SiteLoads): string {
    return this.days().get(id) ?? sharedAcceptance(lying);
  }
  protected typeDay(siteId: string, day: string | null): void {
    this.days.update((before) => {
      const next = new Map(before);
      if (day === null) next.delete(siteId);
      else next.set(siteId, day);
      return next;
    });
  }
  /** The layers still there that have another day than the one typed. */
  protected changing(site: SiteLoads): readonly MarkedLoad[] {
    const day = this.planned(site);
    return day === '' ? [] : site.lying.filter(({ facts }) => facts.acceptanceOn !== day);
  }
  /** One after the other; trying again after an error changes only what is left. */
  protected async planAll(event: Event, site: SiteLoads): Promise<void> {
    event.preventDefault();
    const loads = this.changing(site);
    if (this.busy() || loads.length === 0) return;
    const acceptanceOn = this.planned(site);
    await this.run(async () => {
      for (const { id, facts, version } of loads)
        await this.api.send('PUT', `${this.path}/${id}`, { ...facts, acceptanceOn, version });
      this.typeDay(site.id, null);
      return 'office.saved';
    });
  }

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
      ? {
          laidOn: load.deliveredOn,
          // The day the site's other layers have already; it can be changed.
          acceptanceOn:
            sharedAcceptance(this.sites().find(({ id }) => id === load.worksiteId)?.lying ?? []) ||
            null,
        }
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
