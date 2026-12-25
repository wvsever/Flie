import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { HandoverShare, HandoverShares } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { HandoverText } from '../shared/handover-text';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { isDocumentId, RECEIVED_KIND } from './project-document-rules';
import { SECTIONS, type DossierLine, type Section } from './handover-rules';

/**
 * Sharing the handover dossier with the project's customers (BC40, BC18, ADR 0164), under the
 * dossier itself: which parts go along, the versions shared so far with who received them, and
 * withdrawing one. Snags start unticked, because their text is written for the crew, and so do
 * documents, because the customer can open those that go along.
 */
@Component({
  selector: 'flie-handover-sharing',
  imports: [RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .documents {
      margin-inline-start: 1.75rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="handover-sharing">
      <h2 id="handover-sharing">{{ i18n.t('handoverShare.title') }}</h2>
      <p class="muted small">{{ i18n.t('handoverShare.intro') }}</p>
      <form class="form" (submit)="$event.preventDefault(); share()">
        <fieldset>
          <legend>{{ i18n.t('handoverShare.parts') }}</legend>
          @for (section of sections(); track section) {
            <label class="choice">
              <input type="checkbox" [checked]="chosen().has(section)" (change)="toggle(section)" />
              {{ i18n.t(text.sectionKey(section)) }}
            </label>
            @if (section === 'documents' && chosen().has(section)) {
              <div class="documents" role="group" [attr.aria-label]="i18n.t('documents.choose')">
                <p class="muted small">{{ i18n.t('documents.shareHint') }}</p>
                @for (line of documents(); track line.key) {
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="!left().has(line.key)"
                      (change)="leave(line.key)"
                    />
                    {{
                      line.state === 'present'
                        ? line.name
                        : text.name(line) + ' (' + text.status(line) + ')'
                    }}
                  </label>
                }
              </div>
            }
          }
        </fieldset>
        <p class="muted small">{{ i18n.t('handoverShare.names') }}</p>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="run.busy() || picked().length === 0"
        >
          {{ i18n.t('handoverShare.share') }}
        </button>
      </form>
      <flie-run-message [run]="run" />
      <ul class="rows" [attr.aria-label]="i18n.t('handoverShare.versions')">
        @for (share of stored().shares; track share.id) {
          <li class="row" [attr.data-share]="share.number">
            <div class="row-main">
              <span class="row-title">{{
                i18n.t('handoverShare.version', {
                  version: share.number,
                  day: day(share.sharedAt),
                  count: share.lineCount,
                })
              }}</span>
              <span class="row-meta">{{ status(share) }}</span>
            </div>
            @if (share.withdrawnAt === null) {
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-label]="i18n.t('handoverShare.withdrawOne', { version: share.number })"
                [disabled]="run.busy()"
                (click)="withdraw(share)"
              >
                {{ i18n.t('handoverShare.withdraw') }}
              </button>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class HandoverSharing implements OnInit {
  readonly projectId = input.required<string>();
  /** The whole dossier as the page shows it. */
  readonly lines = input.required<readonly DossierLine[]>();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly text = new HandoverText(this.i18n);
  /** Whether the dossier has energy evidence (BC62). */
  readonly energy = input(false);
  protected readonly sections = computed(() =>
    SECTIONS.filter((section) => section !== 'energy' || this.energy()),
  );
  protected readonly chosen = signal<ReadonlySet<Section>>(
    new Set(SECTIONS.filter((section) => section !== 'snags' && section !== 'documents')),
  );
  protected readonly documents = computed(() =>
    this.lines().filter(
      (line) =>
        line.section === 'documents' && (isDocumentId(line.key) || line.key === RECEIVED_KIND),
    ),
  );
  /**
   * Documents that stay out although their part goes along. "Not received" about the coordinator's
   * file does until the office ticks it: a job without a coordinator may have no such file.
   */
  protected readonly left = signal<ReadonlySet<string>>(new Set([RECEIVED_KIND]));
  protected readonly stored = signal<HandoverShares>({ shares: [], receipts: [] });
  protected readonly run = new PageRun(this.i18n, async () => {
    this.stored.set(await this.api.get<HandoverShares>(this.path()));
  });
  protected readonly picked = computed(() =>
    this.lines().filter((line) => this.chosen().has(line.section) && !this.left().has(line.key)),
  );
  /** Kept until a version is stored, so a repeat after a lost answer is the same request. */
  private request: { readonly id: string; readonly body: string } | null = null;

  ngOnInit(): void {
    void this.run.refresh();
  }

  protected toggle(section: Section): void {
    const next = new Set(this.chosen());
    if (!next.delete(section)) next.add(section);
    this.chosen.set(next);
  }

  protected leave(id: string): void {
    const next = new Set(this.left());
    if (!next.delete(id)) next.add(id);
    this.left.set(next);
  }

  protected day(at: string): string {
    return this.i18n.formatLocalDate(localToday(this.company.timeZone(), new Date(at)));
  }

  protected status(share: HandoverShare): string {
    if (share.withdrawnAt !== null)
      return this.i18n.t('handoverShare.withdrawn', { day: this.day(share.withdrawnAt) });
    const receipts = this.stored().receipts.filter((each) => each.shareId === share.id);
    return receipts.length === 0
      ? this.i18n.t('handoverShare.notReceived')
      : receipts
          .map((each) =>
            this.i18n.t('handoverShare.received', {
              name: each.customerName,
              day: this.day(each.receivedAt),
            }),
          )
          .join(' · ');
  }

  protected async share(): Promise<void> {
    const content = {
      sections: this.sections().filter((section) => this.chosen().has(section)),
      lines: this.picked(),
    };
    const body = JSON.stringify(content);
    if (this.request?.body !== body) this.request = { id: crypto.randomUUID(), body };
    const { id } = this.request;
    if (
      await this.run.do(
        () => this.api.send('POST', this.path(), { id, ...content }),
        'handoverShare.shared',
      )
    )
      this.request = null;
  }

  protected async withdraw(share: HandoverShare): Promise<void> {
    await this.run.do(() => this.api.send('POST', `/handover-shares/${share.id}/withdraw`, {}));
  }

  private path(): string {
    return `/projects/${this.projectId()}/handover-shares`;
  }
}
