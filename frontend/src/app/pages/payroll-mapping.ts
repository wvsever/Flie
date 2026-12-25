import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  type WritableSignal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  PAYROLL_KINDS,
  payrollKindLabel,
  type AgencyPayrollChoice,
  type PayrollKind,
  type PayrollCodes,
  type PayrollMapping,
} from '../shared/payroll';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { PayrollMappingCheck } from './payroll-mapping-check';

type Codes = Record<PayrollKind, string>;

const blankCodes = (): Codes =>
  Object.fromEntries(PAYROLL_KINDS.map((kind) => [kind, ''])) as Codes;

/** Refusals the server explains; its check is the one that counts. */
function refusalKey(error: ApiError): MessageKey | null {
  if (error.reason === 'stale-version') return 'payroll.staleVersion';
  if (error.field === 'effectiveFrom')
    return error.reason === 'not-after-latest' ? 'payroll.notAfterLatest' : 'payroll.notMonday';
  if (error.field === 'formatName') return 'payroll.badName';
  if (error.field === 'codes' && error.reason === 'empty') return 'payroll.noCodes';
  if (error.field?.startsWith('codes') === true) return 'payroll.badCode';
  return null;
}

/**
 * The payroll mapping's versions and a form to save the next one (E2, ADR 0023). A saved version
 * is never changed; the form starts from the latest so an administrator changes only what differs.
 */
@Component({
  selector: 'flie-payroll-mapping',
  imports: [PayrollMappingCheck],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="payroll-mapping-heading">
      <h2 id="payroll-mapping-heading">{{ i18n.t('payroll.mappingTitle') }}</h2>
      <p class="muted small">{{ i18n.t('payroll.mappingIntro') }}</p>

      <h3 class="small">{{ i18n.t('payroll.versions') }}</h3>
      <ul class="rows">
        @for (mapping of mappings(); track mapping.version) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">{{
                i18n.t('payroll.versionLine', {
                  version: mapping.version,
                  date: i18n.formatLocalDate(mapping.effectiveFrom),
                  format: mapping.formatName,
                })
              }}</span>
              <span class="row-meta">{{ codesLine(mapping) }}</span>
            </div>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('payroll.noVersions') }}</li>
        }
      </ul>

      <form class="form" (submit)="save($event)">
        <h3 class="small">{{ i18n.t('payroll.newVersion') }}</h3>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="payroll-effective">{{
              i18n.t('payroll.effectiveFrom')
            }}</label>
            <input
              id="payroll-effective"
              type="date"
              required
              aria-describedby="payroll-effective-hint"
              [value]="effectiveFrom()"
              (input)="edit(effectiveFrom, $any($event.target).value)"
            />
            <span id="payroll-effective-hint" class="muted small">{{
              i18n.t('payroll.effectiveHint')
            }}</span>
          </div>
          <div class="field grow">
            <label class="field-label" for="payroll-format">{{
              i18n.t('payroll.formatName')
            }}</label>
            <input
              id="payroll-format"
              required
              maxlength="60"
              [value]="formatName()"
              (input)="edit(formatName, $any($event.target).value)"
            />
          </div>
        </div>
        <fieldset class="payroll-codes">
          <legend class="field-label">{{ i18n.t('payroll.codes') }}</legend>
          <p id="payroll-code-hint" class="muted small">{{ i18n.t('payroll.codeHint') }}</p>
          <div class="form-row">
            @for (kind of kinds; track kind) {
              <div class="field grow">
                <label class="field-label" [for]="'payroll-code-' + kind">{{
                  kindLabel(kind)
                }}</label>
                <input
                  [id]="'payroll-code-' + kind"
                  maxlength="20"
                  autocapitalize="characters"
                  spellcheck="false"
                  aria-describedby="payroll-code-hint"
                  [value]="codes()[kind]"
                  (input)="setCode(kind, $any($event.target).value)"
                />
              </div>
            }
          </div>
        </fieldset>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('payroll.save') }}
        </button>
      </form>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      <flie-payroll-mapping-check
        [draft]="draft()"
        [mappings]="mappings()"
        [agencyWorkers]="agencyWorkers()"
      />
    </section>
  `,
  styles: `
    .payroll-codes {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
  `,
})
export class PayrollMappingEditor {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  /** Every version, newest first, as the page loaded them. */
  readonly mappings = input.required<readonly PayrollMapping[]>();
  /** The company's choice for agency workers, for the columns of the example file. */
  readonly agencyWorkers = input<AgencyPayrollChoice>('leave-out');
  /** Asks the page to load the versions again after a save or a conflict. */
  readonly changed = output();

  protected readonly kinds = PAYROLL_KINDS;
  protected readonly effectiveFrom = signal('');
  protected readonly formatName = signal('');
  protected readonly codes = signal<Codes>(blankCodes());
  /** The form as the version it would become, to try before saving it. */
  protected readonly draft = computed((): PayrollMapping => {
    const codes = this.codes();
    return {
      version: (this.mappings()[0]?.version ?? 0) + 1,
      effectiveFrom: /^\d{4}-\d{2}-\d{2}$/.test(this.effectiveFrom())
        ? mondayOf(this.effectiveFrom())
        : mondayOf(localToday(this.company.timeZone())),
      formatName: this.formatName().trim(),
      codes: Object.fromEntries(
        PAYROLL_KINDS.map((kind) => [kind, codes[kind].trim() || null]),
      ) as PayrollCodes,
      createdAt: '',
    };
  });
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Kept while a save is unanswered, so sending it again cannot make a second version. */
  private pendingId: string | null = null;
  /** True once the administrator typed: a reloaded list then keeps what they entered. */
  private edited = false;

  constructor() {
    // The form starts from the latest version, from the next Monday it can take effect.
    effect(() => {
      const latest = this.mappings()[0] ?? null;
      if (!this.edited) this.startFrom(latest);
    });
  }

  private startFrom(latest: PayrollMapping | null): void {
    const thisWeek = mondayOf(localToday(this.company.timeZone()));
    const after = latest === null ? thisWeek : shiftDays(latest.effectiveFrom, 7);
    this.effectiveFrom.set(after > thisWeek ? after : thisWeek);
    this.formatName.set(latest?.formatName ?? '');
    const codes = blankCodes();
    for (const kind of PAYROLL_KINDS) codes[kind] = latest?.codes[kind] ?? '';
    this.codes.set(codes);
    this.pendingId = null;
  }

  protected kindLabel(kind: PayrollKind): string {
    return this.i18n.t(payrollKindLabel(kind));
  }

  protected codesLine(mapping: PayrollMapping): string {
    return PAYROLL_KINDS.map(
      (kind) =>
        `${this.kindLabel(kind)}: ${mapping.codes[kind] ?? this.i18n.t('payroll.notMapped')}`,
    ).join(' · ');
  }

  protected edit(field: WritableSignal<string>, value: string): void {
    field.set(value);
    this.edited = true;
    this.pendingId = null;
  }

  protected setCode(kind: PayrollKind, value: string): void {
    this.codes.update((codes) => ({ ...codes, [kind]: value }));
    this.edited = true;
    this.pendingId = null;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    this.message.set(null);
    this.pendingId ??= crypto.randomUUID();
    const codes: Record<string, string | null> = {};
    for (const kind of PAYROLL_KINDS) {
      const code = this.codes()[kind].trim();
      codes[kind] = code === '' ? null : code;
    }
    try {
      const saved = await this.api.send<{ mapping: PayrollMapping }>('POST', '/payroll/mappings', {
        mutationId: this.pendingId,
        basedOnVersion: this.mappings()[0]?.version ?? 0,
        effectiveFrom: this.effectiveFrom(),
        formatName: this.formatName().trim(),
        codes,
      });
      this.pendingId = null;
      this.edited = false;
      this.message.set({
        text: this.i18n.t('payroll.saved', { version: saved.mapping.version }),
        error: false,
      });
      this.changed.emit();
    } catch (error: unknown) {
      // Offline or unanswered: keep the id, so pressing save again replays the same version.
      if (!(error instanceof ApiError) || error.status !== 0) this.pendingId = null;
      const key = error instanceof ApiError ? (refusalKey(error) ?? error.messageKey()) : null;
      this.message.set({ text: this.i18n.t(key ?? 'error.generic'), error: true });
      if (error instanceof ApiError && error.reason === 'stale-version') this.changed.emit();
    } finally {
      this.busy.set(false);
    }
  }
}
