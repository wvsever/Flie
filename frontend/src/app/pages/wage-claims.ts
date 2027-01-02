import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';
import { OfficePaper } from './office-paper';
import { claimOrder, claimSteps, earlierWageClaims, type WageClaim } from './wage-claim-rules';
import { wageClaimSheet } from './wage-claim-sheet';

interface Draft {
  readonly workerId: string;
  readonly receivedOn: string;
  readonly declaredOn: string;
  readonly payrollOn: string;
  readonly closedOn: string;
}
const BLANK: Draft = { workerId: '', receivedOn: '', declaredOn: '', payrollOn: '', closedOn: '' };

/**
 * Letters by which a bailiff or the tax office claims a worker's wage (BC82, ADR 0250), for
 * administrators, once the company switched it on. Only the days, stored encrypted: the payroll
 * office works out the amount from the letter itself. Nothing is blocked or sent.
 */
@Component({
  selector: 'flie-wage-claims',
  imports: [OfficePaper, RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('wageClaims.title')"
        [intro]="i18n.t('wageClaims.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
        [payroll]="true"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="wage-claim-form">
          <h2 id="wage-claim-form">
            {{ i18n.t(editing() === null ? 'wageClaims.add' : 'wageClaims.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="wage-claim-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="people()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="set({ workerId: $event })"
            />
            <flie-text-field
              fieldId="wage-claim-received"
              type="date"
              [label]="i18n.t('holds.receivedOn')"
              [required]="true"
              [max]="today()"
              [value]="draft().receivedOn"
              (valueChange)="set({ receivedOn: $event })"
            />
            <flie-text-field
              fieldId="wage-claim-payroll"
              type="date"
              [label]="i18n.t('wageClaims.payrollOn')"
              [min]="draft().receivedOn"
              [max]="today()"
              [value]="draft().payrollOn"
              (valueChange)="set({ payrollOn: $event })"
            />
            <flie-text-field
              fieldId="wage-claim-declared"
              type="date"
              [label]="i18n.t('holds.declaredOn')"
              [hint]="i18n.t('wageClaims.declaredHint')"
              [min]="draft().receivedOn"
              [max]="today()"
              [value]="draft().declaredOn"
              (valueChange)="set({ declaredOn: $event })"
            />
            <flie-text-field
              fieldId="wage-claim-closed"
              type="date"
              [label]="i18n.t('wageClaims.closedOn')"
              [hint]="i18n.t('wageClaims.closedHint')"
              [min]="draft().receivedOn"
              [max]="today()"
              [value]="draft().closedOn"
              (valueChange)="set({ closedOn: $event })"
            />
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('officeRecords.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="cancel()">
                  {{ i18n.t('officeRecords.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="wage-claim-list">
          <h2 id="wage-claim-list">{{ i18n.t('holds.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.claim.id) {
              <li class="row" [attr.data-wage-claim]="row.claim.id">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.received }}</span>
                  @for (line of row.lines; track line.text) {
                    <span class="small" [class.notice]="line.asks">{{ line.text }}</span>
                  }
                </div>
                @if (row.claim.closedOn === null) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="sheetOf() === row.claim.id"
                      [attr.aria-label]="
                        i18n.t('holds.sheet') + ': ' + row.name + ', ' + row.received
                      "
                      (click)="sheetOf.set(sheetOf() === row.claim.id ? null : row.claim.id)"
                    >
                      {{ i18n.t('holds.sheet') }}
                    </button>
                  </div>
                }
                <flie-register-actions
                  [what]="row.name + ', ' + row.received"
                  [busy]="busy()"
                  (edit)="edit(row.claim)"
                  (removed)="remove(row.claim)"
                />
                @if (sheetOf() === row.claim.id && sheet(); as paragraphs) {
                  <flie-office-paper [label]="i18n.t('holds.sheet')" [paragraphs]="paragraphs" />
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('holds.none') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="wage-claim-know">
          <h2 id="wage-claim-know">{{ i18n.t('awayStays.know') }}</h2>
          <p class="small">{{ i18n.t('wageClaims.payroll') }}</p>
          <p class="small">{{ i18n.t('holds.counted') }}</p>
          <p class="small">{{ i18n.t('wageClaims.other') }}</p>
        </section>
      }
      <p class="muted small">{{ i18n.t('wageClaims.source') }}</p>
    </div>
  `,
})
export class WageClaims extends RegisterPage<WageClaim> implements OnInit {
  protected readonly path = '/wage-claims';
  protected readonly draft = signal<Draft>(BLANK);

  /** Also people who left: a last pay can still be due. */
  protected readonly people = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.workers()
      .filter((worker) => !worker.erased)
      .map((worker) => ({ value: worker.id, label: worker.displayName }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ]);
  /** The letter whose sheet is open: one at a time, so printing never prints two. */
  protected readonly sheetOf = signal<string | null>(null);
  protected readonly sheet = computed((): readonly string[] | null => {
    const claim = this.records().find(({ id }) => id === this.sheetOf());
    if (claim === undefined || claim.closedOn !== null) return null;
    return wageClaimSheet(
      claim,
      {
        company: this.company.name(),
        today: this.today(),
        name: this.name(claim.workerId),
        worker: this.workers().find(({ id }) => id === claim.workerId),
        earlier: earlierWageClaims(claim, this.records()),
      },
      this.i18n,
    );
  });
  protected readonly rows = computed(() => {
    const claims = this.records();
    return [...claims].sort(claimOrder).map((claim) => ({
      claim,
      name: this.name(claim.workerId),
      received: this.i18n.t('holds.received', { day: this.date(claim.receivedOn) }),
      lines: this.lines(claim, claims),
    }));
  });

  ngOnInit(): void {
    this.start();
  }

  /** What is done, and what the letter still asks. */
  private lines(
    claim: Stored<WageClaim>,
    claims: readonly Stored<WageClaim>[],
  ): { readonly text: string; readonly asks: boolean }[] {
    const steps = claimSteps(claim, claims, this.today());
    const lines: { text: string; asks: boolean }[] = [];
    if (claim.closedOn !== null)
      lines.push({
        text: this.i18n.t('wageClaims.ended', { day: this.date(claim.closedOn) }),
        asks: false,
      });
    if (steps.tellPayroll) lines.push({ text: this.i18n.t('wageClaims.tellPayroll'), asks: true });
    else if (claim.payrollOn !== null)
      lines.push({
        text: this.i18n.t('wageClaims.toldPayroll', { day: this.date(claim.payrollOn) }),
        asks: false,
      });
    if (steps.declareBy !== null)
      lines.push({
        text: this.i18n.t(steps.late ? 'holds.state.passed' : 'holds.state.open', {
          day: this.date(steps.declareBy),
        }),
        asks: true,
      });
    else if (claim.declaredOn !== null)
      lines.push({
        text: this.i18n.t('holds.state.declared', { day: this.date(claim.declaredOn) }),
        asks: false,
      });
    if (steps.declareBy !== null && steps.earlier > 0)
      lines.push({ text: this.i18n.t('wageClaims.earlier'), asks: false });
    return lines;
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected edit(claim: Stored<WageClaim>): void {
    this.editing.set(claim);
    this.draft.set({
      workerId: claim.workerId,
      receivedOn: claim.receivedOn,
      declaredOn: claim.declaredOn ?? '',
      payrollOn: claim.payrollOn ?? '',
      closedOn: claim.closedOn ?? '',
    });
    document.getElementById('wage-claim-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const { workerId, receivedOn, declaredOn, payrollOn, closedOn } = this.draft();
    if (workerId === '' || receivedOn === '') return;
    const given = (day: string): string | null => (day === '' ? null : day);
    await this.store({
      workerId,
      receivedOn,
      declaredOn: given(declaredOn),
      payrollOn: given(payrollOn),
      closedOn: given(closedOn),
    });
  }
}
