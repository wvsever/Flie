import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField, sameStored } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { OfficePaper } from './office-paper';
import {
  bySite,
  recallLetter,
  recallList,
  recordLine,
  type FoundProduct,
  type FoundSite,
  type RecallNotice,
  type RecallNotices,
} from './product-recall-rules';

const EMPTY = { customer: '', product: '', supplier: '', toldOn: '', solvedOn: '', note: '' };
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
/** The site a line is written for: a found one, or that of a stored line. */
interface Subject {
  readonly worksiteId: string;
  readonly label: string;
}

/**
 * A faulty or recalled product (BC106, ADR 0228), for administrators: on which sites it was
 * ordered, installed, serviced, listed or booked, as a list to print; and, while the company chose
 * so, whom it told and when it was solved. Flie contacts nobody.
 */
@Component({
  selector: 'flie-product-recalls',
  imports: [FormField, OfficePaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .row-main {
      flex-basis: 20rem;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/purchases">← {{ i18n.t('purchases.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('recalls.title') }}</h1>
        <p class="muted">{{ i18n.t('recalls.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      <section class="card" aria-labelledby="recall-search">
        <h2 id="recall-search">{{ i18n.t('recalls.search') }}</h2>
        <form class="form" (submit)="search($event)">
          <flie-form-field
            name="recall-query"
            [label]="i18n.t('recalls.query')"
            [hint]="i18n.t('recalls.queryHint')"
            [required]="true"
            [max]="80"
            [value]="query()"
            (valueChange)="query.set($event)"
          />
          <p>
            <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
              {{ i18n.t('recalls.find') }}
            </button>
          </p>
        </form>
      </section>
      @if (found(); as found) {
        <section class="card" aria-labelledby="recall-found" data-found>
          <h2 id="recall-found">
            {{ i18n.t('recalls.found', { product: found.asked, count: sites().length }) }}
          </h2>
          <p class="notice small" role="note">
            {{
              i18n.t('recalls.howFar', {
                day: i18n.formatLocalDate(found.purchasesFrom),
                years: found.deviceYears,
              })
            }}
          </p>
          @if (found.truncated) {
            <p class="notice small" role="note">{{ i18n.t('recalls.truncated') }}</p>
          }
          <ul class="rows">
            @for (site of sites(); track site.id) {
              <li class="row" [attr.data-site]="site.label">
                <div class="row-main">
                  <span class="row-title">
                    {{ site.label }}
                    @if (site.archived) {
                      <span class="badge">{{ i18n.t('recalls.closedSite') }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ site.place }}</span>
                  <span class="row-meta">{{
                    site.customer === null
                      ? i18n.t('recalls.noCustomer')
                      : i18n.t('recalls.customer', { name: site.customer })
                  }}</span>
                  @for (record of site.records; track record.kind + record.id) {
                    <span class="row-meta">{{ line(record) }}</span>
                  }
                </div>
                @if (listed()?.enabled) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="run.busy()"
                      [attr.aria-label]="i18n.t('recalls.concernedNamed', { site: site.label })"
                      (click)="concern(site)"
                    >
                      {{ i18n.t('recalls.concerned') }}
                    </button>
                  </div>
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('recalls.none') }}</li>
            }
          </ul>
          @if (found.similar.length > 0) {
            <h3>{{ i18n.t('recalls.similar') }}</h3>
            <p class="muted small">{{ i18n.t('recalls.similarHint') }}</p>
            <ul data-similar>
              @for (record of found.similar; track record.kind + record.id) {
                <li>{{ record.worksiteLabel }}: {{ line(record) }}</li>
              }
            </ul>
          }
          @if (sites().length > 0) {
            @if (printing()) {
              <flie-office-paper [label]="i18n.t('recalls.list')" [paragraphs]="paper()" />
            } @else {
              <p>
                <button type="button" class="btn btn-secondary" (click)="show(null)">
                  {{ i18n.t('recalls.showList') }}
                </button>
              </p>
            }
          }
        </section>
      }
      @if (listed(); as listed) {
        <section class="card" aria-labelledby="recall-told" data-told>
          <h2 id="recall-told">{{ i18n.t('recalls.told') }}</h2>
          @if (!listed.enabled) {
            <p class="notice small" role="note">
              {{ i18n.t('recalls.off') }}
              <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
            </p>
          }
          @if (subject(); as subject) {
            <form class="form" (submit)="save($event)" id="recall-form" tabindex="-1">
              <h3>{{ i18n.t('recalls.formFor', { site: subject.label }) }}</h3>
              <flie-form-field
                name="recall-customer"
                [label]="i18n.t('recalls.customerName')"
                [required]="true"
                [max]="160"
                [value]="draft().customer"
                (valueChange)="set('customer', $event)"
              />
              <flie-form-field
                name="recall-product"
                [label]="i18n.t('recalls.product')"
                [required]="true"
                [max]="160"
                [value]="draft().product"
                (valueChange)="set('product', $event)"
              />
              <flie-form-field
                name="recall-supplier"
                [label]="i18n.t('recalls.supplier')"
                [max]="120"
                [value]="draft().supplier"
                (valueChange)="set('supplier', $event)"
              />
              <flie-form-field
                name="recall-note"
                kind="area"
                [label]="i18n.t('recalls.note')"
                [hint]="i18n.t('recalls.noteHint')"
                [max]="500"
                [value]="draft().note"
                (valueChange)="set('note', $event)"
              />
              <flie-form-field
                name="recall-told"
                kind="date"
                [label]="i18n.t('recalls.toldOn')"
                [max]="today()"
                [value]="draft().toldOn"
                (valueChange)="set('toldOn', $event)"
              />
              <flie-form-field
                name="recall-solved"
                kind="date"
                [label]="i18n.t('recalls.solvedOn')"
                [min]="draft().toldOn"
                [max]="today()"
                [value]="draft().solvedOn"
                (valueChange)="set('solvedOn', $event)"
              />
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="reset()">
                  {{ i18n.t('common.cancel') }}
                </button>
              </p>
            </form>
          }
          @if (listed.enabled || listed.notices.length > 0) {
            <ul class="rows">
              @for (notice of listed.notices; track notice.id) {
                <li class="row" [attr.data-notice]="notice.customer">
                  <div class="row-main">
                    <span class="row-title">
                      {{ notice.customer }} · {{ notice.product }}
                      <span class="badge" [attr.data-status]="tone(notice)">{{
                        status(notice)
                      }}</span>
                    </span>
                    <span class="row-meta">{{ siteLabel(notice) }}</span>
                    @if (notice.note !== null) {
                      <span class="row-meta">{{ notice.note }}</span>
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="letterOf() === notice.id"
                      [attr.aria-label]="
                        i18n.t('recalls.letterNamed', { customer: notice.customer })
                      "
                      (click)="show(notice)"
                    >
                      {{ i18n.t('recalls.letter') }}
                    </button>
                    @if (listed.enabled) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="run.busy()"
                        [attr.aria-label]="
                          i18n.t('recalls.editNamed', { customer: notice.customer })
                        "
                        (click)="edit(notice)"
                      >
                        {{ i18n.t('recalls.edit') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="run.busy()"
                      [attr.aria-label]="
                        i18n.t('recalls.removeNamed', { customer: notice.customer })
                      "
                      (click)="remove(notice)"
                    >
                      {{ i18n.t('records.remove') }}
                    </button>
                  </div>
                  @if (letterOf() === notice.id) {
                    <div class="panel">
                      <flie-office-paper
                        [label]="i18n.t('recalls.letter')"
                        [paragraphs]="letter(notice)"
                      />
                    </div>
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('recalls.toldNone') }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('recalls.kept', { years: listed.years }) }}</p>
          }
        </section>
      }
      <p class="muted small">{{ i18n.t('recalls.law') }}</p>
    </div>
  `,
})
export default class ProductRecalls implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly query = signal('');
  protected readonly found = signal<(FoundProduct & { readonly asked: string }) | null>(null);
  protected readonly listed = signal<RecallNotices | null>(null);
  /** Labels of sites by id, for the stored lines: read once, only when there are lines. */
  private readonly places = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly sites = computed((): readonly FoundSite[] =>
    bySite(this.found()?.found ?? []),
  );
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** One paper at a time, so printing never prints two: the list, or a line's letter. */
  protected readonly printing = signal(false);
  protected readonly letterOf = signal<string | null>(null);
  protected readonly subject = signal<Subject | null>(null);
  private readonly editing = signal<RecallNotice | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** Kept until the line is saved or changed, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected readonly line = (record: FoundSite['records'][number]): string =>
    recordLine(record, this.i18n);

  protected paper(): readonly string[] {
    const found = this.found();
    return found === null ? [] : recallList(found, this.sites(), this.i18n);
  }

  protected letter(notice: RecallNotice): readonly string[] {
    return recallLetter(notice, this.siteLabel(notice), this.company.name(), this.i18n);
  }

  protected siteLabel(notice: RecallNotice): string {
    return this.places().get(notice.worksiteId) ?? '';
  }

  protected tone({ toldOn, solvedOn }: RecallNotice): string {
    return solvedOn !== null ? 'active' : toldOn !== null ? 'pending' : 'expired';
  }

  protected status({ toldOn, solvedOn }: RecallNotice): string {
    const day = solvedOn ?? toldOn;
    return day === null
      ? this.i18n.t('recalls.state.open')
      : this.i18n.t(solvedOn === null ? 'recalls.state.told' : 'recalls.state.solved', {
          day: this.i18n.formatLocalDate(day),
        });
  }

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const asked = this.query().trim();
    await this.run.do(async () => {
      const found = await this.api.get<FoundProduct>(
        `/product-search?q=${encodeURIComponent(asked)}`,
      );
      this.found.set({ ...found, asked });
      this.printing.set(false);
    });
  }

  /** Shows the letter of a line, or without one the list; the other goes away. */
  protected show(notice: RecallNotice | null): void {
    this.printing.set(notice === null);
    this.letterOf.update((open) => (notice === null || open === notice.id ? null : notice.id));
  }

  protected set(field: keyof Draft, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected concern(site: FoundSite): void {
    this.editing.set(null);
    this.subject.set({ worksiteId: site.id, label: site.label });
    this.draft.set({
      ...EMPTY,
      customer: site.customer ?? '',
      product: site.records[0]?.name ?? '',
      supplier: site.records.find(({ supplier }) => supplier !== null)?.supplier ?? '',
    });
    this.focusForm();
  }

  protected edit(notice: RecallNotice): void {
    this.fill(notice);
    this.focusForm();
  }

  private focusForm(): void {
    setTimeout(() => document.getElementById('recall-form')?.focus());
  }

  private fill(notice: RecallNotice): void {
    this.editing.set(notice);
    this.subject.set({ worksiteId: notice.worksiteId, label: this.siteLabel(notice) });
    this.draft.set({
      customer: notice.customer,
      product: notice.product,
      supplier: notice.supplier ?? '',
      toldOn: notice.toldOn ?? '',
      solvedOn: notice.solvedOn ?? '',
      note: notice.note ?? '',
    });
  }

  protected reset(): void {
    this.editing.set(null);
    this.subject.set(null);
    this.draft.set(EMPTY);
    this.sendId = crypto.randomUUID();
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const subject = this.subject();
    if (subject === null) return;
    const draft = this.draft();
    const editing = this.editing();
    const fields = {
      worksiteId: subject.worksiteId,
      customer: draft.customer.trim(),
      product: draft.product.trim(),
      supplier: draft.supplier.trim() || null,
      toldOn: draft.toldOn || null,
      solvedOn: draft.solvedOn || null,
      note: draft.note.trim() || null,
    };
    const saved = await this.run.do(
      () =>
        editing === null
          ? this.api.send('POST', '/recall-notices', { id: this.sendId, ...fields })
          : this.api.send('PUT', `/recall-notices/${editing.id}`, {
              ...fields,
              version: editing.version,
            }),
      'records.saved',
    );
    if (saved) this.reset();
  }

  protected async remove(notice: RecallNotice): Promise<void> {
    if (!window.confirm(this.i18n.t('recalls.confirmRemove', { customer: notice.customer })))
      return;
    await this.run.do(
      () => this.api.send('DELETE', `/recall-notices/${notice.id}`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const listed = await this.api.get<RecallNotices>('/recall-notices');
    if (listed.notices.some(({ worksiteId }) => !this.places().has(worksiteId))) {
      const { worksites } = await this.api.get<{
        worksites: readonly { readonly id: string; readonly label: string }[];
      }>('/worksites');
      this.places.set(new Map(worksites.map(({ id, label }) => [id, label])));
    }
    this.listed.set(listed);
    const before = this.editing();
    const now = listed.notices.find(({ id }) => id === before?.id) ?? null;
    // Somebody else changed or removed the line being edited: what was typed no longer fits it.
    if (before !== null && !sameStored(now, before)) {
      if (now === null) this.reset();
      else this.fill(now);
    }
  }
}
