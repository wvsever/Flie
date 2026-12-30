import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project } from '../api/models';
import { ProjectRecognition } from './project-recognition';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { afterPaint, holdFocus } from '../shared/focus';
import { amountText, parseAmountCents, parseRateBasisPoints } from '../shared/quotations';
import { localToday } from '../shared/today';
import {
  BUYERS,
  decreeApplies,
  eInvoice,
  guaranteeOf,
  postBy,
  releaseBy,
  type PublicClaim,
  type PublicContract,
} from './public-contract-rules';
import { PublicAdvanceNote } from './public-advance-note';
import { PublicEvents } from './public-events';
import { tenderFor, type ListedTender } from './tender-rules';
import { acceptanceLines, claimLines } from './public-contract-text';
import { CATEGORY_CODES } from './recognition-rules';

type Facts = Readonly<Record<string, string | number | null>>;
/** The claim on the form: a stored one, or null for a new one. */
interface Editing {
  readonly kind: 'contract' | 'claim';
  readonly claim: PublicClaim | null;
}

/**
 * A project's public works contract for administrators (BC25, ADR 0082): its terms, its claims and
 * the periods the browser works out from them. Advice only: Flie files no claim, computes no
 * interest and moves no money, and a passed deadline refuses nothing.
 */
@Component({
  selector: 'flie-project-public-contract',
  imports: [ProjectRecognition, PublicAdvanceNote, PublicEvents, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    /* Summaries sit under each other here, so each is a full touch target. */
    summary {
      padding: 0.5rem 0;
    }
    ul {
      padding-left: 1.25rem;
      margin: 0.25rem 0 0.75rem;
    }
    article {
      margin-bottom: 0.75rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
  `,
  template: `
    <details (toggle)="opened($event)">
      <summary class="small">{{ i18n.t('publicContract.title') }}</summary>
      <p class="muted small">{{ i18n.t('publicContract.intro') }}</p>
      @if (notice(); as notice) {
        <p
          class="notice small"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (loaded()) {
        @if (contract(); as contract) {
          <p class="small">
            <strong>{{ contract.authority }}</strong>
            @if (contract.reference !== null) {
              · {{ contract.reference }}
            }
          </p>
          <ul class="small" data-terms>
            @for (line of termLines(); track line) {
              <li>{{ line }}</li>
            }
          </ul>
          @for (item of claimLines(); track item.claim.id) {
            <article class="small" [attr.aria-label]="claimName(item.claim)" data-claim>
              <strong>{{ claimName(item.claim) }}</strong> · {{ euro(item.claim.amountCents) }}
              @if (item.late) {
                <span class="badge" data-status="expired">{{ i18n.t('publicContract.late') }}</span>
              }
              <ul>
                @for (line of item.lines; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <div class="row-actions">
                <a
                  class="btn btn-secondary"
                  [routerLink]="['/projects', project().id, 'claims', item.claim.id, 'statement']"
                  [attr.aria-label]="
                    i18n.t('claimStatement.openOne', { name: claimName(item.claim) })
                  "
                  >{{ i18n.t('claimStatement.open') }}</a
                >
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('publicContract.changeOne', { name: claimName(item.claim) })
                  "
                  (click)="start('claim', item.claim)"
                >
                  {{ i18n.t('publicContract.change') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('publicContract.removeOne', { name: claimName(item.claim) })
                  "
                  (click)="removeClaim(item.claim)"
                >
                  {{ i18n.t('publicContract.remove') }}
                </button>
              </div>
            </article>
          } @empty {
            <p class="small">{{ i18n.t('publicContract.noClaims') }}</p>
          }
          <p class="small">
            <a [routerLink]="['/projects', project().id, 'public-term']">{{
              i18n.t('publicTerm.open')
            }}</a>
          </p>
          <p class="small">
            <a [routerLink]="['/projects', project().id, 'public-levy']">{{
              i18n.t('publicLevy.open')
            }}</a>
          </p>
          <flie-public-advance-note [projectId]="project().id" [claims]="claims()" />
          <p class="muted small">{{ i18n.t('publicContract.source') }}</p>
          <flie-public-events [contract]="contract" [project]="project().label" />
          <flie-project-recognition [project]="project()" [contract]="contract" />
        }
        @if (editing(); as editing) {
          <form (submit)="$event.preventDefault(); save(editing)">
            <strong class="small">{{
              i18n.t(editing.kind === 'claim' ? 'publicContract.claim' : 'publicContract.terms')
            }}</strong>
            @for (field of fields(); track field.name) {
              <div class="field">
                <label class="small" [attr.for]="fieldId(field.name)">{{
                  i18n.t(field.label)
                }}</label>
                @if (field.options; as options) {
                  <select
                    [id]="fieldId(field.name)"
                    [name]="field.name"
                    (change)="set(field.name, $event)"
                  >
                    @for (option of options; track option.value) {
                      <option
                        [value]="option.value"
                        [selected]="option.value === values()[field.name]"
                      >
                        {{ option.label === null ? option.value : i18n.t(option.label) }}
                      </option>
                    }
                  </select>
                } @else {
                  <input
                    [id]="fieldId(field.name)"
                    [name]="field.name"
                    [type]="field.type"
                    [required]="field.required"
                    [attr.maxlength]="field.max"
                    [attr.inputmode]="field.numeric ? 'decimal' : null"
                    [value]="values()[field.name] ?? ''"
                    (input)="set(field.name, $event)"
                  />
                }
              </div>
            }
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('common.save') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="this.editing.set(null)">
                {{ i18n.t('common.cancel') }}
              </button>
            </p>
          </form>
        } @else if (contract() === null) {
          <button type="button" class="btn btn-secondary" (click)="start('contract', null)">
            {{ i18n.t('publicContract.mark') }}
          </button>
        } @else {
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="start('claim', null)">
              {{ i18n.t('publicContract.addClaim') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="start('contract', null)">
              {{ i18n.t('publicContract.changeTerms') }}
            </button>
            @if (claims().length === 0) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="unmark()"
              >
                {{ i18n.t('publicContract.unmark') }}
              </button>
            }
          </div>
        }
      }
    </details>
  `,
})
export class ProjectPublicContract {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly project = input.required<Project>();

  protected readonly loaded = signal(false);
  protected readonly contract = signal<PublicContract | null>(null);
  protected readonly claims = signal<readonly PublicClaim[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly editing = signal<Editing | null>(null);
  protected readonly values = signal<Readonly<Record<string, string>>>({});
  private readonly today = signal('');
  /** The project's own tender, to begin an unmarked contract with (BC58). */
  private readonly tender = signal<ListedTender | null>(null);
  private asked = false;

  protected readonly fields = computed((): readonly Field[] => {
    const day = (name: FieldName, required = false): Field =>
      field(name, { type: 'date', required });
    return this.editing()?.kind === 'claim'
      ? [
          field('label', { required: true, max: 40 }),
          field('amount', { required: true, numeric: true }),
          day('receivedOn', true),
          day('recordOn'),
          day('invoiceOn'),
          field('suspendedDays', { numeric: true, max: 4 }),
          day('paidOn'),
        ]
      : [
          field('authority', { required: true, max: 120 }),
          field('buyer', {
            options: BUYERS.map((value) => ({ value, label: `publicContract.buyer.${value}` })),
          }),
          field('reference', { max: 60 }),
          field('guarantee', { required: true, numeric: true, max: 6 }),
          field('warrantyMonths', { required: true, numeric: true, max: 3 }),
          field('processingDays', {
            options: [
              { value: '30', label: 'publicContract.processing.30' },
              { value: '60', label: 'publicContract.processing.60' },
            ],
          }),
          field('verificationDays', { numeric: true, max: 2 }),
          field('category', {
            options: [
              { value: '', label: 'publicContract.categoryNone' },
              ...CATEGORY_CODES.map((value) => ({ value, label: null })),
            ],
          }),
          field('ownShare', { numeric: true, max: 6 }),
          field('estimatedValue', { numeric: true }),
          day('orderedOn'),
          day('concludedOn'),
          day('guaranteePostedOn'),
          day('completedOn'),
          day('provisionalOn'),
          day('finalOn'),
        ];
  });

  protected readonly termLines = computed((): string[] => {
    const contract = this.contract();
    if (contract === null) return [];
    const t = this.i18n.t.bind(this.i18n);
    const lines: string[] = [];
    const decree = decreeApplies(contract);
    if (contract.buyer === 'exempt') lines.push(t('publicContract.exemptBuyer'));
    else if (decree === 'no') lines.push(t('publicContract.belowDecree'));
    else if (contract.buyer === 'undertaking') lines.push(t('publicContract.undertaking'));
    else if (contract.buyer === 'unknown') lines.push(t('publicContract.buyerMissing'));
    if (decree === 'unknown') lines.push(t('publicContract.estimateMissing'));
    if (contract.ownShareBasisPoints !== null)
      lines.push(
        t('publicContract.ownShare', {
          percentage: `${String(contract.ownShareBasisPoints / 100)}%`,
        }),
      );
    const guarantee = guaranteeOf(contract, this.project().contractValueExclVatCents);
    const percentage = `${String(contract.guaranteeBasisPoints / 100)}%`;
    if (contract.guaranteeBasisPoints === 0) lines.push(t('publicContract.noGuarantee'));
    else if (guarantee === null) lines.push(t('publicContract.guaranteeNoValue', { percentage }));
    else {
      lines.push(
        t('publicContract.guaranteeOf', { percentage, amount: this.euro(guarantee.totalCents) }),
      );
      if (guarantee.belowThreshold) lines.push(t('publicContract.guaranteeBelow'));
      const first = this.euro(guarantee.firstCents);
      const second = this.euro(guarantee.secondCents);
      if (contract.finalOn !== null)
        lines.push(t('publicContract.dueAll', { amount: this.euro(guarantee.totalCents) }));
      else if (contract.provisionalOn !== null)
        lines.push(
          guarantee.secondCents === 0
            ? t('publicContract.dueAll', { amount: first })
            : t('publicContract.dueFirst', { first, second }),
        );
    }
    if (
      decree !== 'no' &&
      contract.guaranteeBasisPoints > 0 &&
      guarantee?.belowThreshold !== true
    ) {
      const release = releaseBy(contract);
      const day = (date: string): string => this.i18n.formatLocalDate(date);
      const post = postBy(contract.concludedOn, this.today());
      if (contract.guaranteePostedOn !== null)
        lines.push(t('publicContract.guaranteePosted', { day: day(contract.guaranteePostedOn) }));
      if (release !== null) lines.push(t('publicContract.releaseBy', { day: day(release) }));
      else if (contract.guaranteePostedOn === null) {
        if (post !== null)
          lines.push(
            t(post.passed ? 'publicContract.postPassed' : 'publicContract.postBy', {
              day: day(post.day),
            }),
          );
        lines.push(t('publicContract.guaranteePost'));
      }
    }
    lines.push(...acceptanceLines(contract, this.i18n));
    if (decree !== 'no' && contract.provisionalOn === null && contract.finalOn === null)
      lines.push(t('publicContract.askAcceptance'));
    if (contract.verificationDays !== null)
      lines.push(t('publicContract.careTermSet', { count: contract.verificationDays }));
    else if (decree !== 'no' && contract.buyer !== 'undertaking' && contract.processingDays === 60)
      lines.push(t('publicContract.careTerm'));
    lines.push(t(`publicContract.eInvoice.${eInvoice(contract)}`));
    return lines;
  });

  protected readonly claimLines = computed(() => {
    const contract = this.contract();
    if (contract === null) return [];
    return this.claims().map((claim) => ({
      claim,
      ...claimLines(
        claim,
        contract,
        this.today(),
        this.i18n,
        decreeApplies(contract) !== 'no' && contract.buyer !== 'undertaking',
      ),
    }));
  });

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  /** Several projects can be open at once, so an id names its project. */
  protected fieldId(name: string): string {
    return `public-contract-${this.project().id}-${name}`;
  }

  protected claimName(claim: PublicClaim): string {
    return this.i18n.t('publicContract.claimName', { label: claim.label });
  }

  protected set(name: string, event: Event): void {
    const { value } = event.target as HTMLInputElement | HTMLSelectElement;
    this.values.update((values) => ({ ...values, [name]: value }));
  }

  /** Read only when opened: most projects are not public contracts. */
  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.asked) return;
    // Marked before the request, so a second toggle event does not read it twice.
    this.asked = true;
    void this.load();
  }

  protected start(kind: Editing['kind'], claim: PublicClaim | null): void {
    const contract = this.contract();
    const tender = contract === null ? this.tender() : null;
    const estimate = contract === null ? tender?.estimateCents : contract.estimatedValueCents;
    this.values.set(
      kind === 'claim'
        ? {
            label: claim?.label ?? String(this.claims().length + 1),
            amount: claim === null ? '' : amountText(claim.amountCents),
            receivedOn: claim?.receivedOn ?? '',
            recordOn: claim?.recordOn ?? '',
            invoiceOn: claim?.invoiceOn ?? '',
            suspendedDays: String(claim?.suspendedDays ?? 0),
            paidOn: claim?.paidOn ?? '',
          }
        : {
            authority: (contract ?? tender)?.authority ?? '',
            reference: (contract ?? tender)?.reference ?? '',
            // Outside the special sectors every buyer the Act covers is a contracting authority.
            buyer: contract?.buyer ?? (tender?.specialSectors === 'no' ? 'authority' : 'unknown'),
            guarantee: String((contract?.guaranteeBasisPoints ?? 500) / 100),
            warrantyMonths: String(contract?.warrantyMonths ?? 12),
            processingDays: String(contract?.processingDays ?? 30),
            estimatedValue: estimate == null ? '' : amountText(estimate),
            verificationDays: String(contract?.verificationDays ?? ''),
            orderedOn: contract?.orderedOn ?? '',
            concludedOn: contract?.concludedOn ?? '',
            guaranteePostedOn: contract?.guaranteePostedOn ?? '',
            completedOn: contract?.completedOn ?? '',
            provisionalOn: contract?.provisionalOn ?? '',
            finalOn: contract?.finalOn ?? '',
            category: contract?.category ?? '',
            ownShare:
              contract?.ownShareBasisPoints == null
                ? ''
                : String(contract.ownShareBasisPoints / 100),
          },
    );
    this.notice.set(
      kind === 'contract' && tender !== null
        ? { text: this.i18n.t('tender.takenOver'), error: false }
        : null,
    );
    this.editing.set({ kind, claim });
    // The form opens below, so the keyboard goes there too.
    afterPaint(() => this.find('form input')?.focus());
  }

  protected async save({ kind, claim }: Editing): Promise<void> {
    const facts = kind === 'claim' ? this.claimFacts(claim) : this.contractFacts();
    if (facts === null) {
      this.notice.set({ text: this.i18n.t('publicContract.badValue'), error: true });
      return;
    }
    const projectId = this.project().id;
    const saved = await this.run(async () => {
      if (kind === 'claim')
        await this.api.send('PUT', `/public-claims/${claim?.id ?? crypto.randomUUID()}`, {
          projectId,
          version: claim?.version ?? 0,
          ...facts,
        });
      else
        await this.api.send('PUT', `/projects/${projectId}/public-contract`, {
          version: this.contract()?.version ?? 0,
          ...facts,
        });
      return this.i18n.t('publicContract.saved');
    });
    if (saved) this.editing.set(null);
  }

  /** The form's text, trimmed; null when left empty. */
  private text(name: string): string | null {
    const value = (this.values()[name] ?? '').trim();
    return value === '' ? null : value;
  }

  private wholeNumber(name: string): number | null {
    const value = this.text(name) ?? '0';
    return /^\d{1,4}$/.test(value) ? Number(value) : null;
  }

  private claimFacts(claim: PublicClaim | null): Facts | null {
    const amountCents = parseAmountCents(this.text('amount') ?? '');
    const suspendedDays = this.wholeNumber('suspendedDays');
    if (amountCents === null || amountCents === 0 || suspendedDays === null) return null;
    return {
      label: this.text('label'),
      amountCents,
      receivedOn: this.text('receivedOn'),
      recordOn: this.text('recordOn'),
      invoiceOn: this.text('invoiceOn'),
      suspendedDays,
      paidOn: this.text('paidOn'),
      // Typed on the page of the term (BC117), so this form hands it back as it was.
      slowNoticeOn: claim?.slowNoticeOn ?? null,
    };
  }

  private contractFacts(): Facts | null {
    const guaranteeBasisPoints = parseRateBasisPoints(this.text('guarantee') ?? '');
    const warrantyMonths = this.wholeNumber('warrantyMonths');
    // An empty field reads as 0, which here means no separate period.
    const verificationDays = this.wholeNumber('verificationDays');
    const share = this.text('ownShare');
    const ownShareBasisPoints = share === null ? null : parseRateBasisPoints(share);
    const typed = this.text('estimatedValue');
    const estimatedValueCents = typed === null ? null : parseAmountCents(typed);
    if (
      guaranteeBasisPoints === null ||
      warrantyMonths === null ||
      verificationDays === null ||
      (share !== null && !ownShareBasisPoints) ||
      (typed !== null && estimatedValueCents === null)
    )
      return null;
    return {
      authority: this.text('authority'),
      reference: this.text('reference'),
      guaranteeBasisPoints,
      warrantyMonths,
      processingDays: Number(this.values()['processingDays']),
      estimatedValueCents,
      verificationDays: verificationDays || null,
      orderedOn: this.text('orderedOn'),
      concludedOn: this.text('concludedOn'),
      guaranteePostedOn: this.text('guaranteePostedOn'),
      completedOn: this.text('completedOn'),
      provisionalOn: this.text('provisionalOn'),
      finalOn: this.text('finalOn'),
      category: this.text('category'),
      buyer: this.text('buyer'),
      ownShareBasisPoints,
    };
  }

  protected async removeClaim(claim: PublicClaim): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/public-claims/${claim.id}`);
      return this.i18n.t('publicContract.removed', { name: this.claimName(claim) });
    });
  }

  protected async unmark(): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/projects/${this.project().id}/public-contract`);
      return this.i18n.t('publicContract.unmarked');
    });
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.find('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    // After a refusal too: another administrator may have changed it.
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private find(selector: string): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(selector);
  }

  private async load(): Promise<void> {
    try {
      const { contract, claims } = await this.api.get<{
        contract: PublicContract | null;
        claims: PublicClaim[];
      }>(`/projects/${this.project().id}/public-contract`);
      this.today.set(localToday(this.company.timeZone()));
      this.contract.set(contract);
      this.claims.set(claims);
      this.tender.set(contract === null ? await this.ownTender() : null);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.asked = false;
      this.fail(error);
    }
  }

  /** The tender that led to this contract, if one was recorded; a failure leaves the form empty. */
  private async ownTender(): Promise<ListedTender | null> {
    try {
      const { tenders } = await this.api.get<{ tenders: ListedTender[] }>('/tenders');
      return tenderFor(tenders, this.project().id);
    } catch {
      return null;
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError)
      key =
        error.reason === 'order'
          ? 'publicContract.badOrder'
          : error.reason === 'needs-60'
            ? 'publicContract.badCheck'
            : error.reason === 'has-claims'
              ? 'publicEvents.keepsMarking'
              : error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}

type FieldName =
  | 'label'
  | 'amount'
  | 'receivedOn'
  | 'recordOn'
  | 'invoiceOn'
  | 'suspendedDays'
  | 'paidOn'
  | 'authority'
  | 'reference'
  | 'buyer'
  | 'guarantee'
  | 'warrantyMonths'
  | 'processingDays'
  | 'estimatedValue'
  | 'verificationDays'
  | 'orderedOn'
  | 'concludedOn'
  | 'guaranteePostedOn'
  | 'completedOn'
  | 'provisionalOn'
  | 'finalOn'
  | 'category'
  | 'ownShare';
interface FieldOptions {
  readonly type?: 'text' | 'date';
  readonly required?: boolean;
  readonly numeric?: boolean;
  readonly max?: number;
  readonly options?: readonly { readonly value: string; readonly label: MessageKey | null }[];
}

interface Field extends Required<Pick<FieldOptions, 'type' | 'required' | 'numeric'>> {
  readonly name: FieldName;
  readonly label: MessageKey;
  readonly max: number | null;
  readonly options: FieldOptions['options'] | null;
}

/** One field of a form, labelled by its own message. */
function field(name: FieldName, options: FieldOptions): Field {
  return {
    name,
    label: `publicContract.field.${name}`,
    type: options.type ?? 'text',
    required: options.required ?? false,
    numeric: options.numeric ?? false,
    max: options.max ?? null,
    options: options.options ?? null,
  };
}
