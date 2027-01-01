import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OfficePaper } from './office-paper';
import { PremiseChecks } from './premise-checks';
import {
  dayMark,
  FIRE_KINDS,
  FIRE_PARTS,
  nextDrill,
  type FireDrill,
  type FirePart,
  type Premise,
  type PremiseCheck,
} from './premise-rules';
import { RecordFileList, type FirePartFiles, type RecordFile } from './record-files';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';

/**
 * The fire prevention file of one own building (BC120, ADR 0233), for administrators: where each
 * part is, the yearly checks, and the evacuation exercise with a report to print. It counts people
 * and names nobody; what is not recorded is "not known", never "missing".
 */
@Component({
  selector: 'flie-premise-fire',
  imports: [RouterLink, RegisterForm, PremiseChecks, OfficePaper, RecordFileList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('fireFile.title') }}</h1>
        @if (premise(); as premise) {
          <p>
            <strong>{{ premise.name }}</strong>
          </p>
        }
        <p class="muted">{{ i18n.t('fireFile.hint') }}</p>
        <p>
          <a routerLink="/own-premises">{{ i18n.t('premises.title') }}</a>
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
        @if (premise(); as premise) {
          <section class="card" aria-labelledby="fire-checks">
            <h2 id="fire-checks">{{ i18n.t('fireFile.checks') }}</h2>
            <p class="muted">{{ i18n.t('fireFile.checksHint') }}</p>
            <flie-premise-checks
              [premise]="premise"
              [kinds]="kinds"
              [checks]="checks()"
              [today]="today()"
              [busy]="busy()"
              (saved)="saveCheck($event.check, $event.fields)"
              (removed)="remove($event.check, $event.name, '/premise-checks')"
            />
          </section>
          <section class="card" aria-labelledby="fire-drills">
            <h2 id="fire-drills">{{ i18n.t('fireFile.drills') }}</h2>
            <p data-next-drill>
              {{ nextText() }}
              @if (drillMark(); as mark) {
                <span class="badge" data-status="pending">{{ i18n.t(mark) }}</span>
              }
            </p>
            <ul class="rows">
              @for (drill of drills(); track drill.id) {
                <li class="row" data-drill>
                  <div class="row-main">
                    <span class="row-title">{{ date(drill.heldOn) }}</span>
                    <span class="row-meta">{{ figures(drill) }}</span>
                    @if (printing() === drill.id) {
                      <flie-office-paper
                        [label]="i18n.t('fireFile.report')"
                        [paragraphs]="report(premise, drill)"
                      />
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="printing() === drill.id"
                      [attr.aria-label]="i18n.t('fireFile.reportOf', { date: date(drill.heldOn) })"
                      (click)="printing.set(printing() === drill.id ? null : drill.id)"
                    >
                      {{ i18n.t('fireFile.report') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: date(drill.heldOn) })"
                      (click)="drilling.set(drill)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: date(drill.heldOn) })"
                      (click)="remove(drill, date(drill.heldOn), '/fire-drills')"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
            <h3>
              {{ i18n.t(drilling() === null ? 'fireFile.addDrill' : 'fireFile.changeDrill') }}
            </h3>
            <flie-register-form
              prefix="drill"
              [fields]="drillFields()"
              [value]="drillValue()"
              [busy]="busy()"
              [cancellable]="drilling() !== null"
              (saved)="saveDrill($event)"
              (cancelled)="drilling.set(null)"
            />
          </section>
          <section class="card" aria-labelledby="fire-parts">
            <h2 id="fire-parts">{{ i18n.t('fireFile.parts') }}</h2>
            <p class="muted">{{ i18n.t('fireFile.partsHint') }}</p>
            <p class="muted">{{ i18n.t('fireFile.filesHint') }}</p>
            <ul class="rows">
              @for (line of lines(); track line.part) {
                <li class="row" [attr.data-part]="line.part">
                  <div class="row-main">
                    <span class="row-title">{{ line.name }}</span>
                    <span class="row-meta">{{ line.details }}</span>
                    @if (line.id; as id) {
                      <flie-record-files
                        [base]="path"
                        [record]="id"
                        [name]="line.name"
                        add="paperFiles.add"
                        [files]="filesOf(id)"
                        [ready]="stored().ready"
                        (changed)="refreshFiles()"
                      />
                    }
                    @if (filling() === line.part) {
                      <flie-register-form
                        prefix="part"
                        [fields]="partFields()"
                        [value]="partValue()"
                        [busy]="busy()"
                        [cancellable]="true"
                        (saved)="savePart($event)"
                        (cancelled)="filling.set(null)"
                      />
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-expanded]="filling() === line.part"
                      [attr.aria-label]="i18n.t('fireFile.fillOne', { name: line.name })"
                      (click)="filling.set(filling() === line.part ? null : line.part)"
                    >
                      {{ i18n.t('fireFile.fill') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
            @if (left().length > 0) {
              <h3>{{ i18n.t('fireFile.left') }}</h3>
              <ul class="rows">
                @for (line of left(); track line.record.id) {
                  <li class="row" data-left>
                    <div class="row-main">
                      <span class="row-title">{{ line.name }}</span>
                      <span class="row-meta">{{ line.record.notForUs }}</span>
                      <flie-record-files
                        [base]="path"
                        [record]="line.record.id"
                        [name]="line.name"
                        add="paperFiles.add"
                        [files]="filesOf(line.record.id)"
                        [ready]="false"
                        (changed)="refreshFiles()"
                      />
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('fireFile.backOne', { name: line.name })"
                        (click)="remove(line.record, line.name)"
                      >
                        {{ i18n.t('fireFile.back') }}
                      </button>
                    </div>
                  </li>
                }
              </ul>
            }
            <p class="small muted">{{ i18n.t('fireFile.newWorker') }}</p>
            <p class="small muted">{{ i18n.t('fireFile.source') }}</p>
          </section>
        } @else {
          <p>{{ i18n.t('fireFile.noPlace') }}</p>
        }
      }
    </div>
  `,
})
export default class PremiseFire extends RegisterPage<FirePart> {
  protected readonly path = '/fire-parts';
  protected readonly kinds = FIRE_KINDS;
  private readonly premiseId = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '';
  protected readonly premise = signal<Premise | null>(null);
  protected readonly checks = signal<readonly PremiseCheck[]>([]);
  protected readonly drills = signal<readonly FireDrill[]>([]);
  protected readonly printing = signal<string | null>(null);
  protected readonly drilling = linkedSignal<readonly FireDrill[], FireDrill | null>({
    source: this.drills,
    computation: () => null,
  });
  protected readonly drillValue = computed((): FieldValues => {
    this.drills(); // A new object after each save empties the form.
    return (this.drilling() as unknown as FieldValues | null) ?? {};
  });
  /** The part being filled in; closes when the register was read again. */
  protected readonly filling = linkedSignal<readonly FirePart[], FirePart['part'] | null>({
    source: this.records,
    computation: () => null,
  });
  private readonly parts = computed(
    () =>
      new Map(
        this.records()
          .filter(({ premiseId }) => premiseId === this.premiseId)
          .map((record) => [record.part, record]),
      ),
  );
  private partOf(part: FirePart['part'] | null): FirePart | null {
    return part === null ? null : (this.parts().get(part) ?? null);
  }
  protected readonly partValue = computed(
    (): FieldValues => (this.partOf(this.filling()) as unknown as FieldValues | null) ?? {},
  );
  protected readonly lines = computed(() =>
    FIRE_PARTS.flatMap((part) => {
      const record = this.partOf(part);
      if (record !== null && record.notForUs !== null) return [];
      return [
        {
          part,
          /** Null while nothing is recorded: a paper needs a record. */
          id: record?.id ?? null,
          name: this.i18n.t(`fireFile.part.${part}`),
          details:
            record === null
              ? this.i18n.t('fireFile.unknown')
              : [
                  record.keptAt,
                  record.updatedOn === null
                    ? this.i18n.t('fireFile.noUpdate')
                    : this.i18n.t('fireFile.updated', { date: this.date(record.updatedOn) }),
                ].join(' · '),
        },
      ];
    }),
  );
  protected readonly left = computed(() =>
    [...this.parts().values()]
      .filter(({ notForUs }) => notForUs !== null)
      .map((record) => ({ record, name: this.i18n.t(`fireFile.part.${record.part}`) })),
  );
  private readonly next = computed(() => nextDrill(this.drills()));
  protected readonly drillMark = computed(() => {
    const mark = this.premise()?.closedOn === null ? dayMark(this.next(), this.today()) : null;
    return mark === null ? null : (`companyDays.${mark}` as const);
  });
  protected readonly nextText = computed(() => {
    const next = this.next();
    return next === null
      ? this.i18n.t('fireFile.noDrill')
      : this.i18n.t('fireFile.nextDrill', { date: this.date(next) });
  });
  protected readonly partFields = computed((): FormField[] => [
    {
      name: 'keptAt',
      label: 'fireFile.keptAt',
      hint: 'fireFile.keptHint',
      type: 'text',
      max: 160,
    },
    { name: 'updatedOn', label: 'fireFile.updatedOn', type: 'date', max: this.today() },
    {
      name: 'notForUs',
      label: 'fireFile.notForUs',
      hint: 'fireFile.notForUsHint',
      type: 'text',
      max: 200,
    },
  ]);
  protected readonly drillFields = computed((): FormField[] => [
    { name: 'heldOn', label: 'fireFile.heldOn', type: 'date', max: this.today(), required: true },
    { name: 'minutes', label: 'fireFile.minutes', type: 'number', min: 0, max: 600 },
    { name: 'people', label: 'fireFile.people', type: 'number', min: 0, max: 9_999 },
    {
      name: 'findings',
      label: 'fireFile.findings',
      hint: 'fireFile.findingsHint',
      type: 'lines',
      max: 1500,
    },
  ]);

  protected override async load(): Promise<void> {
    const [premises, checks, drills] = await Promise.all([
      this.api.get<Register<Premise>>('/own-premises'),
      this.api.get<Register<PremiseCheck>>('/premise-checks'),
      this.api.get<Register<FireDrill>>('/fire-drills'),
      this.loadFiles(),
      super.load(),
    ]);
    this.premise.set(premises.records.find(({ id }) => id === this.premiseId) ?? null);
    this.checks.set(checks.records);
    this.drills.set(drills.records.filter(({ premiseId }) => premiseId === this.premiseId));
  }

  /** The papers of every building's parts, as the server holds them. */
  protected readonly stored = signal<FirePartFiles>({ files: [], ready: true });
  protected filesOf(id: string): RecordFile[] {
    return this.stored().files.filter(({ partId }) => partId === id);
  }
  private async loadFiles(): Promise<void> {
    this.stored.set(await this.api.get<FirePartFiles>('/fire-part-files'));
  }
  protected async refreshFiles(): Promise<void> {
    await this.run(async () => {
      await this.loadFiles();
      return null;
    });
  }

  protected figures({ minutes, people }: FireDrill): string {
    return [
      minutes === null
        ? this.i18n.t('fireFile.minutesUnknown')
        : this.i18n.t('fireFile.minutesShown', { count: minutes }),
      people === null
        ? this.i18n.t('fireFile.peopleUnknown')
        : this.i18n.t('fireFile.peopleShown', { count: people }),
    ].join(' · ');
  }
  protected report(premise: Premise, drill: FireDrill): string[] {
    return [
      this.i18n.t('fireFile.report'),
      premise.name,
      `${this.i18n.t('fireFile.heldOn')}: ${this.date(drill.heldOn)}`,
      this.figures(drill),
      `${this.i18n.t('fireFile.findings')}: ${drill.findings ?? this.i18n.t('fireFile.noFindings')}`,
      this.i18n.t('fireFile.reportNext', { date: this.date(nextDrill([drill]) ?? '') }),
    ];
  }

  protected savePart(fields: FieldValues): Promise<void> {
    const part = this.filling();
    return this.run(async () => {
      await this.store(this.path, this.partOf(part), {
        ...fields,
        premiseId: this.premiseId,
        part,
      });
      return 'office.saved';
    });
  }
  protected saveDrill(fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store('/fire-drills', this.drilling(), { ...fields, premiseId: this.premiseId });
      return 'office.saved';
    });
  }
  protected saveCheck(check: PremiseCheck | null, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store('/premise-checks', check, fields);
      return 'office.saved';
    });
  }
}
