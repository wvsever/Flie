import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  viewChildren,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import type { Snag } from '../shared/snags';
import { localToday } from '../shared/today';
import { AcceptanceDoc } from './acceptance-doc';
import {
  canonicalAcceptance,
  snagLines,
  type AcceptanceRecord,
  type AcceptanceRecordFields,
  type ShownAcceptance,
  type Signer,
} from './acceptance-rules';
import { SignaturePad } from './signature-pad';
import { GRID_HEIGHT, GRID_WIDTH, sha256Hex, strokePath } from './signatures';

const EMPTY = { part: '', kind: 'provisional', acceptedOn: '', outcome: 'without', remarks: '' };
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;
const SIDES = ['client', 'contractor'] as const;

/**
 * The acceptance records of a project (BC65, ADR 0194): of the whole works or one phase, copied
 * from a signed paper or signed on this screen by the customer and the contractor. What they sign
 * is first shown as it will be kept; a record never changes afterwards.
 */
@Component({
  selector: 'flie-acceptance-records',
  imports: [AcceptanceDoc, FormField, PrintPaper, RunMessage, SignaturePad],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .drawing {
      display: block;
      width: 100%;
      max-width: 24rem;
      aspect-ratio: 5 / 2;
    }
    fieldset {
      border: 1px solid var(--border);
      border-radius: 8px;
      margin: 0 0 1rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="acceptance-records">
      <h2 id="acceptance-records">{{ i18n.t('acceptanceRecords.title') }}</h2>
      <p class="muted small">{{ i18n.t('acceptanceRecords.hint') }}</p>
      <flie-run-message [run]="run" />
      <ul class="rows">
        @for (record of records(); track record.id) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">
                {{ record.part ?? i18n.t('acceptanceRecords.whole') }}
                <span
                  class="badge"
                  [attr.data-status]="record.outcome === 'refused' ? 'expired' : null"
                  >{{ i18n.t(outcomeKey(record.outcome)) }}</span
                >
              </span>
              <span class="row-meta">
                {{ i18n.t(kindKey(record.kind)) }} · {{ i18n.formatLocalDate(record.acceptedOn) }} ·
                {{ signedText(record) }}
              </span>
              <span class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-expanded]="opened() === record.id"
                  (click)="opened.set(opened() === record.id ? null : record.id)"
                >
                  {{ i18n.t('acceptanceRecords.open') }}
                </button>
                @if (canUse(record)) {
                  <button type="button" class="btn btn-secondary" (click)="useDay.emit(record)">
                    {{ i18n.t('acceptanceRecords.use') }}
                  </button>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  (click)="remove(record)"
                >
                  {{ i18n.t('records.remove') }}
                </button>
              </span>
              @if (opened() === record.id) {
                <flie-print-paper />
                <article class="paper-doc" [attr.aria-label]="i18n.t('acceptanceRecords.record')">
                  <flie-acceptance-doc [doc]="shownOf(record)" />
                  @if (record.signed; as signed) {
                    @for (side of sides; track side) {
                      <p>
                        {{ i18n.t(signKey(side)) }}: <strong>{{ signed[side].name }}</strong>
                      </p>
                      <svg
                        class="drawing"
                        [attr.viewBox]="viewBox"
                        role="img"
                        [attr.aria-label]="
                          i18n.t('signature.drawingOf', { name: signed[side].name })
                        "
                      >
                        <path
                          [attr.d]="path(signed[side].strokes)"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="4"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    }
                    <p class="small">
                      {{ i18n.t('acceptanceRecords.signedAt', { time: when(record.createdAt) }) }}
                      {{ i18n.t('acceptanceRecords.digest', { digest: signed.digest }) }}
                    </p>
                  }
                </article>
              }
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('acceptanceRecords.none') }}</li>
        }
      </ul>

      @if (signing(); as shown) {
        <form class="form" novalidate aria-labelledby="acceptance-sign" (submit)="sign($event)">
          <h3 id="acceptance-sign">{{ i18n.t('acceptanceRecords.check') }}</h3>
          <div class="notice"><flie-acceptance-doc [doc]="shown" /></div>
          @for (side of sides; track side) {
            <fieldset>
              <legend>{{ i18n.t(signKey(side)) }}</legend>
              <flie-form-field
                [name]="'signer-' + side"
                [label]="i18n.t('acceptanceRecords.name')"
                [required]="true"
                [max]="80"
                [value]="names()[side]"
                (valueChange)="setName(side, $event)"
              />
              <flie-signature-pad [label]="i18n.t(signKey(side))" />
            </fieldset>
          }
          <p class="muted small">{{ i18n.t('acceptanceRecords.privacy') }}</p>
          @if (missing()) {
            <p class="notice notice-error" role="alert">
              {{ i18n.t('acceptanceRecords.missing') }}
            </p>
          }
          <div class="row-actions">
            <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
              {{ i18n.t('signature.sign') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="clear()">
              {{ i18n.t('signature.clear') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="signing.set(null)">
              {{ i18n.t('acceptanceRecords.back') }}
            </button>
          </div>
        </form>
      } @else {
        <form class="form" aria-labelledby="acceptance-new" (submit)="save($event)">
          <h3 id="acceptance-new">{{ i18n.t('acceptanceRecords.new') }}</h3>
          <flie-form-field
            name="record-part"
            [label]="i18n.t('acceptanceRecords.part')"
            [hint]="i18n.t('acceptanceRecords.partHint')"
            [max]="120"
            [value]="draft().part"
            (valueChange)="set('part', $event)"
          />
          <flie-form-field
            name="record-kind"
            kind="select"
            [label]="i18n.t('acceptance.paperKind')"
            [options]="kinds()"
            [value]="draft().kind"
            (valueChange)="set('kind', $event)"
          />
          <flie-form-field
            name="record-day"
            kind="date"
            [label]="i18n.t('acceptanceRecords.visit')"
            [required]="true"
            [max]="today()"
            [value]="draft().acceptedOn"
            (valueChange)="set('acceptedOn', $event)"
          />
          <flie-form-field
            name="record-outcome"
            kind="select"
            [label]="i18n.t('acceptanceRecords.outcome')"
            [options]="outcomes()"
            [value]="draft().outcome"
            (valueChange)="set('outcome', $event)"
          />
          @if (draft().outcome !== 'without') {
            <flie-form-field
              name="record-remarks"
              kind="area"
              [label]="
                i18n.t(
                  draft().outcome === 'refused'
                    ? 'acceptanceRecords.reason'
                    : 'acceptance.reservations'
                )
              "
              [hint]="i18n.t('acceptance.reservationsHint')"
              [max]="1000"
              [value]="draft().remarks"
              (valueChange)="set('remarks', $event)"
            />
            @if (snags().length > 0) {
              <fieldset>
                <legend>{{ i18n.t('acceptanceRecords.snags') }}</legend>
                @for (snag of snags(); track snag.id) {
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="!left().has(snag.id)"
                      (change)="toggle(snag.id)"
                    />
                    {{ snag.siteLabel }}, {{ snag.location }}: {{ snag.description }}
                  </label>
                }
              </fieldset>
            }
          }
          @if (!canSign()) {
            <p class="muted small">{{ i18n.t('acceptanceRecords.noKey') }}</p>
          }
          <div class="row-actions">
            @if (canSign()) {
              <button type="submit" class="btn btn-primary" value="screen" [disabled]="run.busy()">
                {{ i18n.t('acceptanceRecords.toSign') }}
              </button>
            }
            <button type="submit" class="btn btn-secondary" value="paper" [disabled]="run.busy()">
              {{ i18n.t('acceptanceRecords.fromPaper') }}
            </button>
          </div>
        </form>
      }
    </section>
  `,
})
export class AcceptanceRecords implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  readonly projectLabel = input.required<string>();
  /** The project's snags that are not accepted yet. */
  readonly snags = input<readonly Snag[]>([]);
  /** False when a public works contract holds the acceptance days. */
  readonly ownDays = input(true);
  /** An administrator wants a record's day in the form with the dates. */
  readonly useDay = output<AcceptanceRecordFields>();

  protected readonly sides = SIDES;
  protected readonly viewBox = `0 0 ${String(GRID_WIDTH)} ${String(GRID_HEIGHT)}`;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly records = signal<readonly AcceptanceRecord[]>([]);
  protected readonly canSign = signal(false);
  protected readonly opened = signal<string | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  /** Snags the office left out of the record. */
  protected readonly left = signal<ReadonlySet<string>>(new Set());
  /** What both parties see while they sign; it no longer follows the form. */
  protected readonly signing = signal<ShownAcceptance | null>(null);
  protected readonly names = signal({ client: '', contractor: '' });
  protected readonly missing = signal(false);
  private readonly pads = viewChildren(SignaturePad);
  /** The same until the server has it, so a repeated request adds nothing twice. */
  private recordId = crypto.randomUUID();
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly kinds = computed((): FieldOption[] =>
    (['provisional', 'final', 'single'] as const).map((value) => ({
      value,
      label: this.i18n.t(this.kindKey(value)),
    })),
  );
  protected readonly outcomes = computed((): FieldOption[] =>
    (['without', 'with', 'refused'] as const).map((value) => ({
      value,
      label: this.i18n.t(this.outcomeKey(value)),
    })),
  );
  private readonly chosen = computed(() =>
    this.draft().outcome === 'without'
      ? []
      : this.snags().filter((snag) => !this.left().has(snag.id)),
  );

  ngOnInit(): void {
    this.set('acceptedOn', this.today());
    void this.run.do(() => Promise.resolve());
  }

  protected kindKey(kind: string): MessageKey {
    return (kind === 'single' ? 'acceptance.single' : `acceptance.${kind}`) as MessageKey;
  }

  protected outcomeKey(outcome: string): MessageKey {
    return `acceptanceRecords.outcome.${outcome}` as MessageKey;
  }

  protected signKey(side: (typeof SIDES)[number]): MessageKey {
    return side === 'client' ? 'acceptance.doc.signClient' : 'acceptance.doc.signContractor';
  }

  protected signedText(record: AcceptanceRecord): string {
    if (record.locked) return this.i18n.t('records.error.unreadable');
    return this.i18n.t(
      record.signed === null ? 'acceptanceRecords.paper' : 'acceptanceRecords.screen',
    );
  }

  protected canUse(record: AcceptanceRecord): boolean {
    return this.ownDays() && record.part === null && record.outcome !== 'refused';
  }

  protected shownOf(record: AcceptanceRecord): ShownAcceptance {
    return { ...record, project: this.projectLabel(), contractor: this.company.name() };
  }

  protected path(strokes: string): string {
    return strokePath(strokes);
  }

  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected setName(side: (typeof SIDES)[number], value: string): void {
    this.names.update((names) => ({ ...names, [side]: value }));
  }

  protected toggle(id: string): void {
    this.left.update((left) => {
      const next = new Set(left);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected clear(): void {
    for (const pad of this.pads()) pad.clear();
  }

  private fields(): AcceptanceRecordFields {
    const draft = this.draft();
    return {
      // As the server stores it, or the digests would differ.
      part: draft.part.trim().replace(/\s+/g, ' ') || null,
      kind: draft.kind as AcceptanceRecordFields['kind'],
      acceptedOn: draft.acceptedOn,
      outcome: draft.outcome as AcceptanceRecordFields['outcome'],
      remarks: draft.outcome === 'without' ? null : draft.remarks.trim() || null,
    };
  }

  protected save(event: Event): void {
    event.preventDefault();
    const { submitter } = event as SubmitEvent;
    if (submitter instanceof HTMLButtonElement && submitter.value === 'screen') {
      this.names.set({ client: '', contractor: '' });
      this.missing.set(false);
      this.signing.set({
        ...this.fields(),
        project: this.projectLabel(),
        contractor: this.company.name(),
        snags: snagLines(this.chosen()),
      });
      return;
    }
    void this.add(null);
  }

  protected async sign(event: Event): Promise<void> {
    event.preventDefault();
    const shown = this.signing();
    if (shown === null) return;
    const [client, contractor] = SIDES.map((side, index): Signer => ({
      name: this.names()[side].trim().replace(/\s+/g, ' '),
      strokes: this.pads()[index]?.encoded() ?? '',
    }));
    const incomplete = [client, contractor].some(
      (signer) => signer === undefined || signer.name === '' || signer.strokes === '',
    );
    this.missing.set(incomplete);
    if (incomplete) return;
    const shownDigest = await sha256Hex(canonicalAcceptance(shown));
    await this.add({ client, contractor, shownDigest });
  }

  private async add(signatures: object | null): Promise<void> {
    const saved = await this.run.do(
      () =>
        this.api.send('POST', `/projects/${this.projectId()}/acceptance-records`, {
          id: this.recordId,
          ...this.fields(),
          snagIds: this.chosen().map((snag) => snag.id),
          signatures,
        }),
      'records.saved',
    );
    if (!saved) return;
    this.recordId = crypto.randomUUID();
    this.signing.set(null);
    this.left.set(new Set());
    this.draft.set({ ...EMPTY, acceptedOn: this.today() });
  }

  protected remove(record: AcceptanceRecord): void {
    if (!window.confirm(this.i18n.t('acceptanceRecords.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/acceptance-records/${record.id}`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const { records, canSign } = await this.api.get<{
      records: AcceptanceRecord[];
      canSign: boolean;
    }>(`/projects/${this.projectId()}/acceptance-records`);
    this.records.set(records);
    this.canSign.set(canSign);
  }
}
