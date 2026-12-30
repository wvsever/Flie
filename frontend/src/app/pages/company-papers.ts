import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { refusalKey } from '../shared/page-run';
import {
  PAPER_KINDS,
  paperMark,
  stillWithOld,
  type CompanyPaper,
  type Mark,
  type PaperCopy,
} from './office-rules';
import { RecordFileList, type PaperFiles, type RecordFile } from './record-files';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';

/**
 * The company's own papers with an end or notice day (BC67, ADR 0137), for administrators:
 * insurance, leases, recognition and contracts, where each is kept and to whom copies went. After a
 * renewal it names who had the old one. The office types the days from the paper; Flie works out no
 * term, gives no notice and sends no copy itself.
 */
@Component({
  selector: 'flie-company-papers',
  imports: [RecordFileList, RouterLink, RegisterForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('companyPapers.title') }}</h1>
        <p class="muted">{{ i18n.t('companyPapers.hint') }}</p>
        <p>
          <a routerLink="/office-year">{{ i18n.t('officeYear.title') }}</a> ·
          <a routerLink="/own-premises">{{ i18n.t('premises.title') }}</a> ·
          <a routerLink="/damage-files">{{ i18n.t('damage.title') }}</a> ·
          <a routerLink="/settings/choices">{{ i18n.t('choices.officeMail.title') }}</a>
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
        <section class="card" aria-labelledby="paper-form">
          <h2 id="paper-form">{{ i18n.t(heading()) }}</h2>
          @if (renews(); as old) {
            <p class="small">{{ i18n.t('companyPapers.renews', { name: old.name }) }}</p>
          }
          <flie-register-form
            prefix="paper"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null || renews() !== null"
            (saved)="savePaper($event)"
            (cancelled)="reset()"
          />
        </section>
        <section class="card" aria-labelledby="paper-list">
          <h2 id="paper-list">{{ i18n.t('companyPapers.list') }}</h2>
          @if (!files().ready) {
            <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
          }
          <ul class="rows">
            @for (line of lines(); track line.paper.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.paper.name }}
                    @if (line.mark !== null) {
                      <span class="badge" [attr.data-status]="tones[line.mark]">{{
                        i18n.t(markKey(line.mark))
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ details(line.paper) }}</span>
                  @for (copy of line.copies; track copy.id) {
                    <span class="row-meta">
                      {{ copyText(copy) }}
                      <button
                        type="button"
                        class="link-button"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('companyPapers.removeCopy', { to: copy.sentTo })"
                        (click)="remove(copy, copyText(copy), copyPath)"
                      >
                        {{ i18n.t('office.remove') }}
                      </button>
                    </span>
                  }
                  @for (to of line.waiting; track to) {
                    <span class="row-meta">
                      {{ i18n.t('companyPapers.hadOld', { to }) }}
                      <button
                        type="button"
                        class="link-button"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('companyPapers.sentTodayTo', { to })"
                        (click)="addCopy(line.paper, { sentTo: to, sentOn: today() })"
                      >
                        {{ i18n.t('companyPapers.sentToday') }}
                      </button>
                    </span>
                  }
                  <flie-record-files
                    base="/company-papers"
                    [record]="line.paper.id"
                    [name]="line.paper.name"
                    add="paperFiles.add"
                    [files]="filesOf(line.paper.id)"
                    [ready]="files().ready"
                    (changed)="refreshFiles()"
                  />
                  @if (copying() === line.paper.id) {
                    <flie-register-form
                      prefix="copy"
                      [fields]="copyFields()"
                      [value]="newCopy()"
                      [busy]="busy()"
                      [cancellable]="true"
                      (saved)="addCopy(line.paper, $event)"
                      (cancelled)="copying.set(null)"
                    />
                  }
                </div>
                <div class="row-actions">
                  @if (line.mark !== 'renewed' && line.mark !== 'closed') {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('companyPapers.renew') + ': ' + line.paper.name"
                      (click)="renew(line.paper)"
                    >
                      {{ i18n.t('companyPapers.renew') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('companyPapers.addCopy') + ': ' + line.paper.name"
                    [attr.aria-expanded]="copying() === line.paper.id"
                    (click)="startCopy(line.paper)"
                  >
                    {{ i18n.t('companyPapers.addCopy') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: line.paper.name })"
                    (click)="change(line.paper)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: line.paper.name })"
                    (click)="remove(line.paper, line.paper.name)"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('companyPapers.none') }}</li>
            }
          </ul>
          @if (past() > 0) {
            <button
              type="button"
              class="link-button"
              [attr.aria-pressed]="all()"
              (click)="all.set(!all())"
            >
              {{ i18n.t('companyPapers.past', { count: past() }) }}
            </button>
          }
        </section>
        <section class="card" aria-labelledby="paper-copies">
          <h2 id="paper-copies">{{ i18n.t('companyPapers.copies') }}</h2>
          <ul>
            <li>{{ i18n.t('companyPapers.copies.tenYear') }}</li>
            <li>{{ i18n.t('companyPapers.copies.public') }}</li>
          </ul>
          <p class="small muted">{{ i18n.t('companyPapers.copies.source') }}</p>
        </section>
      }
    </div>
  `,
})
export class CompanyPapers extends RegisterPage<CompanyPaper> {
  protected readonly path = '/company-papers';
  protected readonly all = signal(false);
  protected readonly tones: Readonly<Record<NonNullable<Mark>, string>> = {
    closed: 'archived',
    renewed: 'active',
    ended: 'expired',
    noticePassed: 'expired',
    noticeSoon: 'pending',
    endsSoon: 'pending',
  };
  /** The paper a new one takes over from. */
  protected readonly renews = signal<CompanyPaper | null>(null);
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'kind',
      label: 'companyPapers.kind',
      type: 'select',
      required: true,
      options: PAPER_KINDS.map((kind) => ({ value: kind, label: this.kind(kind) })),
    },
    { name: 'name', label: 'companyPapers.name', type: 'text', max: 100, required: true },
    {
      name: 'otherParty',
      label: 'companyPapers.otherParty',
      hint: 'companyPapers.otherPartyHint',
      type: 'text',
      max: 100,
    },
    { name: 'reference', label: 'companyPapers.reference', type: 'text', max: 60 },
    { name: 'startsOn', label: 'companyPapers.startsOn', type: 'date' },
    {
      name: 'endsOn',
      label: 'companyPapers.endsOn',
      hint: 'companyPapers.endsOnHint',
      type: 'date',
    },
    {
      name: 'noticeBy',
      label: 'companyPapers.noticeBy',
      hint: 'companyPapers.noticeByHint',
      type: 'date',
    },
    { name: 'keptAt', label: 'companyPapers.keptAt', type: 'text', max: 100 },
    {
      name: 'closedOn',
      label: 'companyPapers.closedOn',
      hint: 'companyPapers.closedOnHint',
      type: 'date',
      max: this.today(),
    },
  ]);
  protected readonly copyPath = '/company-paper-copies';
  private readonly copies = signal<readonly PaperCopy[]>([]);
  protected readonly files = signal<PaperFiles>({ files: [], ready: true });
  protected filesOf(paper: string): RecordFile[] {
    return this.files().files.filter(({ paperId }) => paperId === paper);
  }
  /** The paper a copy is being typed for. */
  protected readonly copying = signal<string | null>(null);
  protected readonly newCopy = signal<FieldValues>({});
  protected readonly copyFields = computed((): FormField[] => [
    {
      name: 'sentTo',
      label: 'companyPapers.sentTo',
      hint: 'companyPapers.sentToHint',
      type: 'text',
      max: 160,
      required: true,
    },
    { name: 'sentOn', label: 'companyPapers.sentOn', type: 'date', max: this.today() },
  ]);
  private readonly marked = computed(() =>
    this.records().map((paper) => {
      const mark = paperMark(paper, this.records(), this.today());
      return {
        paper,
        mark,
        copies: this.copies().filter((copy) => copy.paperId === paper.id),
        waiting:
          mark === 'closed' || mark === 'renewed' || mark === 'ended'
            ? []
            : stillWithOld(paper, this.copies()),
      };
    }),
  );
  protected readonly past = computed(
    () => this.marked().filter(({ mark }) => mark === 'closed' || mark === 'renewed').length,
  );
  protected readonly lines = computed(() =>
    this.marked().filter(({ mark }) => this.all() || (mark !== 'closed' && mark !== 'renewed')),
  );
  protected readonly heading = computed((): MessageKey =>
    this.editing() !== null
      ? 'companyPapers.changing'
      : this.renews() !== null
        ? 'companyPapers.renewing'
        : 'companyPapers.add',
  );

  protected markKey(mark: NonNullable<Mark>): MessageKey {
    return `companyPapers.mark.${mark}`;
  }
  private kind(kind: CompanyPaper['kind']): string {
    return this.i18n.t(`companyPapers.kind.${kind}`);
  }
  protected details(paper: CompanyPaper): string {
    return [
      this.kind(paper.kind),
      paper.otherParty,
      paper.reference,
      paper.endsOn === null
        ? this.i18n.t('companyPapers.noEnd')
        : this.i18n.t('companyPapers.endsShown', { date: this.date(paper.endsOn) }),
      paper.noticeBy === null
        ? null
        : this.i18n.t('companyPapers.noticeShown', { date: this.date(paper.noticeBy) }),
      paper.keptAt === null
        ? null
        : this.i18n.t('companyPapers.keptShown', { place: paper.keptAt }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  private async loadFiles(): Promise<void> {
    this.files.set(await this.api.get<PaperFiles>('/company-paper-files'));
  }
  /** After a file was added or removed; the papers and what is being typed stay as they are. */
  protected async refreshFiles(): Promise<void> {
    try {
      await this.loadFiles();
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(refusalKey(error)), error: true });
    }
  }
  protected override async load(): Promise<void> {
    const [copies] = await Promise.all([
      this.api.get<Register<PaperCopy>>(this.copyPath),
      this.loadFiles(),
      super.load(),
    ]);
    this.copies.set(copies.records);
  }
  protected copyText({ sentTo, sentOn }: PaperCopy): string {
    return sentOn === null
      ? this.i18n.t('companyPapers.sentNoDay', { to: sentTo })
      : this.i18n.t('companyPapers.sentShown', { to: sentTo, date: this.date(sentOn) });
  }
  protected startCopy(paper: CompanyPaper): void {
    this.message.set(null);
    this.newCopy.set({ sentOn: this.today() });
    this.copying.set(paper.id);
  }
  protected addCopy(paper: CompanyPaper, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.copyPath, null, { ...fields, paperId: paper.id });
      this.copying.set(null);
      return 'office.saved';
    });
  }
  protected change(paper: CompanyPaper): void {
    this.renews.set(null);
    this.edit(paper);
  }
  /** A new paper from the old one: its days, number and copies are typed again. */
  protected renew(paper: CompanyPaper): void {
    this.reset();
    this.renews.set(paper);
    const { kind, name, otherParty, keptAt } = paper;
    this.value.set({ kind, name, otherParty, keptAt });
    this.focusForm();
  }
  protected override reset(): void {
    super.reset();
    this.renews.set(null);
  }
  protected savePaper(fields: FieldValues): Promise<void> {
    const replacesId = this.editing()?.replacesId ?? this.renews()?.id ?? null;
    return this.save({ ...fields, replacesId });
  }
}
