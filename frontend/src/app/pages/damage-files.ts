import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiError } from '../api/api';
import type { VehicleView, Worksite } from '../api/models';
import { formatEuro } from '../shared/expense-receipts';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday, shiftDays } from '../shared/today';
import { clockOf, instantOn } from '../shared/weather-stops';
import { DamageLetter } from './damage-letter';
import {
  DAMAGE_DAYS,
  DAMAGE_KINDS,
  dayOff,
  insurerDay,
  type CompanyPaper,
  type DamageFile,
  type Tool,
} from './office-rules';
import { PrintButton } from './print-button';
import { RecordFileList, type DamagePapers, type RecordFile } from './record-files';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';

interface TermEnd {
  readonly day: string;
  readonly time: string | null;
}

/**
 * A file per damage or theft (BC73, ADR 0139), for administrators: the facts, the policy, the days
 * the insurer waits for, the amounts, photos and papers, a summary and a letter to send. The page asks not to
 * name suspects or anybody's health. Flie knows no term of a policy and reports nothing itself.
 */
@Component({
  selector: 'flie-damage-files',
  imports: [RouterLink, RegisterForm, PrintButton, DamageLetter, RecordFileList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .photos {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
      gap: 0.5rem;
      padding: 0;
      list-style: none;
    }
    .photos img {
      width: 100%;
      height: auto;
    }
    .text {
      white-space: pre-line;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('damage.title') }}</h1>
        <p class="muted">{{ i18n.t('damage.hint') }}</p>
        <p>
          <a routerLink="/company-papers">{{ i18n.t('companyPapers.title') }}</a> ·
          <a routerLink="/tools">{{ i18n.t('tools.title') }}</a>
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
      @if (enabled()) {
        <section class="card" aria-labelledby="damage-form">
          <h2 id="damage-form">
            {{ i18n.t(editing() === null ? 'damage.add' : 'damage.changing') }}
          </h2>
          <p class="notice small" role="note">{{ i18n.t('damage.never') }}</p>
          <flie-register-form
            prefix="damage"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
          <fieldset>
            <legend>{{ i18n.t('damage.term') }}</legend>
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="term-days">{{ i18n.t('damage.termDays') }}</label>
                <input
                  id="term-days"
                  type="number"
                  min="0"
                  max="365"
                  [value]="termDays()"
                  (input)="termDays.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="term-unit">{{ i18n.t('damage.termUnit') }}</label>
                <select id="term-unit" (change)="termUnit.set($any($event.target).value)">
                  <option value="days">{{ i18n.t('damage.termUnit.days') }}</option>
                  <option value="hours">{{ i18n.t('damage.termUnit.hours') }}</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="term-from">{{ i18n.t('damage.termFrom') }}</label>
                <input
                  id="term-from"
                  type="date"
                  [value]="termFrom()"
                  (input)="termFrom.set($any($event.target).value)"
                />
              </div>
              @if (termUnit() === 'hours') {
                <div class="field">
                  <label class="field-label" for="term-at">{{ i18n.t('damage.termAt') }}</label>
                  <input
                    id="term-at"
                    type="time"
                    [value]="termAt()"
                    (input)="termAt.set($any($event.target).value)"
                  />
                </div>
              }
            </div>
            @if (term(); as end) {
              <p role="status" data-term>
                {{ termText(end) }}
                <button type="button" class="link-button" (click)="useTerm(end.day)">
                  {{ i18n.t('damage.termUse') }}
                </button>
              </p>
            }
            <p class="small muted">{{ i18n.t('damage.termHint') }}</p>
          </fieldset>
        </section>
        <section class="card" aria-labelledby="damage-list">
          <h2 id="damage-list">{{ i18n.t('damage.list') }}</h2>
          <ul class="rows">
            @for (file of files(); track file.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ label(file) }}
                    @if (badge(file); as badge) {
                      <span class="badge" [attr.data-status]="badge.tone">{{ badge.text }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ meta(file) }}</span>
                  @if (reported().get(file.id); as name) {
                    <span class="row-meta" data-reported>{{
                      i18n.t('siteReport.by', { name })
                    }}</span>
                  }
                  @if (open() === file.id) {
                    <h3>{{ i18n.t('damage.photos') }}</h3>
                    <ul class="photos">
                      @for (photo of photos(); track photo) {
                        <li>
                          <img
                            [src]="url(file.id, photo)"
                            [alt]="i18n.t('damage.photoAlt', { number: $index + 1 })"
                          />
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [disabled]="busy()"
                            [attr.aria-label]="i18n.t('damage.photoRemove', { number: $index + 1 })"
                            (click)="removePhoto(file.id, photo)"
                          >
                            {{ i18n.t('office.remove') }}
                          </button>
                        </li>
                      }
                    </ul>
                    <label class="small">
                      {{ i18n.t('damage.photoAdd') }}
                      <input
                        type="file"
                        accept="image/*"
                        [disabled]="busy()"
                        (change)="upload(file.id, $any($event.target))"
                      />
                    </label>
                    <p class="small muted">{{ i18n.t('damage.photoHint') }}</p>
                    <h3>{{ i18n.t('damage.papers') }}</h3>
                    <p class="small muted">{{ i18n.t('damage.papersHint') }}</p>
                    @if (!stored().ready) {
                      <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
                    }
                    <flie-record-files
                      base="/damage-files"
                      [record]="file.id"
                      [name]="label(file)"
                      add="damage.paperAdd"
                      [files]="papersOf(file.id)"
                      [ready]="stored().ready"
                      (changed)="refreshPapers()"
                    />
                    <flie-print-button [sheet]="sheet" />
                    <article
                      #sheet
                      class="print-sheet"
                      tabindex="0"
                      [attr.aria-label]="i18n.t('damage.summary')"
                    >
                      <h3>{{ i18n.t('damage.summary') }}: {{ company.name() }}</h3>
                      <dl>
                        @for (line of summary(file); track line.name) {
                          <dt>{{ line.name }}</dt>
                          <dd class="text">{{ line.value }}</dd>
                        }
                      </dl>
                      @if (photos().length > 0) {
                        <ul class="photos">
                          @for (photo of photos(); track photo) {
                            <li>
                              <img
                                [src]="url(file.id, photo)"
                                [alt]="i18n.t('damage.photoAlt', { number: $index + 1 })"
                              />
                            </li>
                          }
                        </ul>
                      }
                      <p class="small">{{ i18n.t('damage.summaryHint') }}</p>
                    </article>
                    @if (file.kind === 'damage') {
                      <p class="small">
                        <a
                          routerLink="/payroll/wage-deduction"
                          [queryParams]="{ damage: file.id }"
                          >{{ i18n.t('wageDeduction.openDamage') }}</a
                        >
                      </p>
                    }
                    @if (file.closedOn === null) {
                      <flie-damage-letter
                        [file]="file"
                        [policy]="policy(file)"
                        [items]="items(file)"
                        [photos]="photos().length"
                        [today]="today()"
                      />
                    }
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-expanded]="open() === file.id"
                    [attr.aria-label]="i18n.t('damage.open') + ': ' + label(file)"
                    (click)="toggle(file.id)"
                  >
                    {{ i18n.t('damage.open') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: label(file) })"
                    (click)="edit(file)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: label(file) })"
                    (click)="remove(file, label(file))"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('damage.none') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class DamageFiles extends RegisterPage<DamageFile> {
  protected readonly path = '/damage-files';
  protected readonly files = this.records;
  private readonly sites = signal<readonly Worksite[]>([]);
  private readonly vehicles = signal<readonly VehicleView[]>([]);
  private readonly tools = signal<readonly Tool[]>([]);
  private readonly papers = signal<readonly CompanyPaper[]>([]);
  /** Who entered a file from the site (ADR 0200), by file. */
  protected readonly reported = signal<ReadonlyMap<string, string>>(new Map());
  private readonly form = viewChild(RegisterForm);
  /** The file whose photos and summary are open. */
  protected readonly open = signal<string | null>(null);
  protected readonly photos = signal<readonly string[]>([]);
  /** The papers of every file, as the server holds them. */
  protected readonly stored = signal<DamagePapers>({ files: [], ready: true });
  protected readonly termDays = signal('');
  protected readonly termFrom = signal('');
  protected readonly termUnit = signal<'days' | 'hours'>('days');
  protected readonly termAt = signal('');
  /**
   * The end of the term the policy names, from the day it starts on: days counted plainly, or hours
   * that really pass, also when the clock changes. The time is null for a term in days.
   */
  protected readonly term = computed((): TermEnd | null => {
    if (!/^\d{1,3}$/.test(this.termDays()) || this.termFrom() === '') return null;
    const count = Number(this.termDays());
    if (this.termUnit() === 'days') return { day: shiftDays(this.termFrom(), count), time: null };
    const zone = this.company.timeZone();
    const start = instantOn(this.termFrom(), this.termAt(), zone);
    if (start === null) return null;
    const end = new Date(Date.parse(start) + count * 3_600_000);
    return { day: localToday(zone, end), time: clockOf(end.toISOString(), zone) };
  });
  protected readonly fields = computed((): FormField[] => {
    const named = (
      list: readonly { id: string; label: string }[],
    ): NonNullable<FormField['options']> => list.map(({ id, label }) => ({ value: id, label }));
    const today = this.today();
    return [
      {
        name: 'kind',
        label: 'damage.kind',
        type: 'select',
        required: true,
        options: DAMAGE_KINDS.map((value) => ({
          value,
          label: this.i18n.t(`damage.kind.${value}`),
        })),
      },
      { name: 'happenedOn', label: 'damage.happenedOn', type: 'date', max: today, required: true },
      { name: 'happenedAt', label: 'damage.happenedAt', type: 'time' },
      { name: 'place', label: 'damage.place', type: 'text', max: 160, required: true },
      {
        name: 'description',
        label: 'damage.description',
        hint: 'damage.descriptionHint',
        type: 'lines',
        max: 1500,
        required: true,
      },
      { name: 'worksiteId', label: 'damage.site', type: 'select', options: named(this.sites()) },
      {
        name: 'vehicleId',
        label: 'damage.vehicle',
        type: 'select',
        options: named(this.vehicles()),
      },
      {
        name: 'toolId',
        label: 'damage.tool',
        type: 'select',
        options: named(this.tools().map((tool) => ({ id: tool.id, label: tool.name }))),
      },
      {
        name: 'paperId',
        label: 'damage.policy',
        hint: 'damage.policyHint',
        type: 'select',
        options: named(
          this.papers()
            .filter((paper) => paper.kind === 'insurance' || paper.id === this.editing()?.paperId)
            .map((paper) => ({ id: paper.id, label: paper.name })),
        ),
      },
      { name: 'policeReference', label: 'damage.police', type: 'text', max: 60 },
      { name: 'claimNumber', label: 'damage.claim', type: 'text', max: 60 },
      { name: 'reportBy', label: 'damage.reportBy', hint: 'damage.reportByHint', type: 'date' },
      { name: 'reportedOn', label: 'damage.reportedOn', type: 'date', max: today },
      { name: 'answerBy', label: 'damage.answerBy', hint: 'damage.answerByHint', type: 'date' },
      { name: 'estimatedCents', label: 'damage.estimated', type: 'euro' },
      { name: 'ownShareCents', label: 'damage.ownShare', type: 'euro' },
      { name: 'paidCents', label: 'damage.paid', type: 'euro' },
      { name: 'closedOn', label: 'damage.closedOn', type: 'date', max: today },
    ];
  });

  protected papersOf(id: string): RecordFile[] {
    return this.stored().files.filter(({ damageId }) => damageId === id);
  }
  private async loadPapers(): Promise<void> {
    this.stored.set(await this.api.get<DamagePapers>('/damage-papers'));
  }
  protected async refreshPapers(): Promise<void> {
    await this.run(async () => {
      await this.loadPapers();
      return null;
    });
  }

  protected override async prepare(): Promise<void> {
    const [sites, vehicles, tools, papers, reports] = await Promise.all([
      this.api.get<{ worksites: Worksite[] }>('/worksites'),
      this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
      this.api.get<Register<Tool>>('/tools'),
      this.api.get<Register<CompanyPaper>>('/company-papers'),
      this.api.get<{ damage: { id: string; by: string }[] }>('/site-reports'),
      this.loadPapers(),
    ]);
    this.reported.set(new Map(reports.damage.map(({ id, by }) => [id, by])));
    this.sites.set(sites.worksites);
    this.vehicles.set(vehicles.vehicles);
    this.tools.set(tools.records);
    this.papers.set(papers.records);
  }

  protected url(file: string, photo: string): string {
    return `/api/v1/damage-files/${file}/photos/${photo}`;
  }
  protected withDayOff(day: string): string {
    return dayOff(day) ? `${this.date(day)}. ${this.i18n.t('office.dayOff')}` : this.date(day);
  }
  protected termText({ day, time }: TermEnd): string {
    return time === null
      ? this.i18n.t('damage.termEnds', { date: this.withDayOff(day) })
      : this.i18n.t('damage.termEndsAt', { time, date: this.withDayOff(day) });
  }
  protected useTerm(day: string): void {
    this.form()?.set({ name: 'reportBy' }, day);
    document.getElementById('damage-reportBy')?.focus();
  }
  protected label(file: DamageFile): string {
    return `${this.i18n.t(`damage.kind.${file.kind}`)}, ${this.date(file.happenedOn)}, ${file.place}`;
  }
  protected policy(file: DamageFile): CompanyPaper | null {
    return this.papers().find((paper) => paper.id === file.paperId) ?? null;
  }
  protected items(file: DamageFile): string[] {
    return [
      this.vehicles().find((vehicle) => vehicle.id === file.vehicleId)?.label,
      this.tools().find((tool) => tool.id === file.toolId)?.name,
    ].filter((name) => name !== undefined);
  }
  protected meta(file: DamageFile): string {
    return [
      this.policy(file)?.name ?? this.i18n.t('damage.noPolicy'),
      file.claimNumber,
      file.reportedOn === null
        ? null
        : this.i18n.t('damage.reportedShown', { date: this.date(file.reportedOn) }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected badge(file: DamageFile): { readonly text: string; readonly tone: string } | null {
    if (file.closedOn !== null) return { text: this.i18n.t('damage.closed'), tone: 'archived' };
    const next = insurerDay(file);
    if (next === null) return null;
    return {
      text: this.i18n.t(`damage.next.${next.kind}`, { date: this.date(next.day) }),
      tone:
        next.day < this.today()
          ? 'expired'
          : next.day <= shiftDays(this.today(), DAMAGE_DAYS)
            ? 'pending'
            : 'draft',
    };
  }
  /** The filled-in facts in the order of the form, without the office's own days. */
  protected summary(file: DamageFile): { readonly name: string; readonly value: string }[] {
    const own: ReadonlySet<string> = new Set(['reportBy', 'answerBy', 'closedOn']);
    return this.fields().flatMap((field) => {
      const value = file[field.name as keyof DamageFile];
      if (value === null || own.has(field.name)) return [];
      const text =
        field.type === 'select'
          ? (field.options?.find((option) => option.value === value)?.label ?? '…')
          : field.type === 'date'
            ? this.date(String(value))
            : field.type === 'euro'
              ? formatEuro(Number(value), this.i18n.locale())
              : String(value);
      return [{ name: this.i18n.t(field.label), value: text }];
    });
  }

  protected toggle(id: string): void {
    if (this.open() === id) {
      this.open.set(null);
      return;
    }
    this.photos.set([]);
    this.open.set(id);
    void this.run(async () => {
      await this.readPhotos(id);
      return null;
    });
  }
  private async readPhotos(id: string): Promise<void> {
    this.photos.set(
      (await this.api.get<{ photos: string[] }>(`/damage-files/${id}/photos`)).photos,
    );
  }
  protected async upload(id: string, input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    await this.run(async () => {
      let image: Blob;
      try {
        image = await resizeForUpload(file);
      } catch {
        throw new ApiError(422, 'type', 'image');
      }
      await this.api.send('PUT', `/damage-files/${id}/photos/${crypto.randomUUID()}`, image);
      await this.readPhotos(id);
      return 'damage.photoSaved';
    });
  }
  protected async removePhoto(id: string, photo: string): Promise<void> {
    if (!window.confirm(this.i18n.t('damage.photoConfirm'))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/damage-files/${id}/photos/${photo}`);
      await this.readPhotos(id);
      return 'office.removed';
    });
  }
}
