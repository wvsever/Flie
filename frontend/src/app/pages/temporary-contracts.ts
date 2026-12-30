import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import {
  CONTRACT_KINDS,
  contractChains,
  contractNotes,
  twoYearsEnd,
  type ContractKind,
  type ContractKindName,
} from './contract-kind-rules';
import { ContractRegisterPage } from './contract-register-page';
import { RegisterActions, RegisterHead, type Stored } from './people-register-page';

interface Draft {
  readonly engagementId: string;
  readonly kind: ContractKindName | '';
  readonly endsOn: string;
  readonly signedOn: string;
}
const BLANK: Draft = { engagementId: '', kind: '', endsOn: '', signedOn: '' };

/**
 * Temporary contracts (BC121, ADR 0240), for administrators, once the company switched it on: the
 * kind of contract, its last day and the day it was signed, stored encrypted. The notes are advice;
 * Flie never says what a contract has become and holds nothing back.
 */
@Component({
  selector: 'flie-temporary-contracts',
  imports: [RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('tempContracts.title')"
        [intro]="i18n.t('tempContracts.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="contract-form">
          <h2 id="contract-form">
            {{ i18n.t(editing() === null ? 'tempContracts.add' : 'tempContracts.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="contract-engagement"
              [label]="i18n.t('workerContracts.engagement')"
              [hint]="i18n.t('workerContracts.ownOnly')"
              [options]="engagementOptions()"
              [required]="true"
              [value]="draft().engagementId"
              (valueChange)="set({ engagementId: $event })"
            />
            <flie-select-field
              fieldId="contract-kind"
              [label]="i18n.t('tempContracts.kind')"
              [options]="kinds()"
              [required]="true"
              [value]="draft().kind"
              (valueChange)="choose($event)"
            />
            @if (draft().kind === 'replacement') {
              <p class="small" data-replacement>{{ i18n.t('tempContracts.replacementHint') }}</p>
            }
            @if (draft().kind !== 'no-end') {
              <flie-text-field
                fieldId="contract-end"
                type="date"
                [label]="i18n.t('tempContracts.endsOn')"
                [hint]="i18n.t('tempContracts.endsHint')"
                [required]="draft().kind === 'fixed-term'"
                [min]="engagement(draft().engagementId)?.startsOn ?? null"
                [value]="draft().endsOn"
                (valueChange)="set({ endsOn: $event })"
              />
            }
            <flie-text-field
              fieldId="contract-signed"
              type="date"
              [label]="i18n.t('tempContracts.signedOn')"
              [hint]="i18n.t('tempContracts.signedHint')"
              [max]="today()"
              [value]="draft().signedOn"
              (valueChange)="set({ signedOn: $event })"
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
        <section class="card" aria-labelledby="contract-list">
          <h2 id="contract-list">{{ i18n.t('tempContracts.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-worker]="row.record.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.facts }}</span>
                  @for (note of row.notes; track note) {
                    <span class="notice small" data-note>{{ note }}</span>
                  }
                  @if (row.chain; as chain) {
                    <span class="small" data-chain>{{ chain.text }}</span>
                    @if (chain.ask.length > 0) {
                      <span class="notice small" data-ask>
                        <strong>{{
                          i18n.t(chain.over ? 'tempContracts.askNow' : 'tempContracts.ask')
                        }}</strong>
                        {{ chain.ask.join(' ') }}
                      </span>
                    }
                  }
                </div>
                <flie-register-actions
                  [what]="row.name"
                  [busy]="busy()"
                  (edit)="edit(row.record)"
                  (removed)="remove(row.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('tempContracts.empty') }}</li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('tempContracts.counted') }}</p>
        </section>
        <section class="card" aria-labelledby="contract-know">
          <h2 id="contract-know">{{ i18n.t('studentWork.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('tempContracts.know.signed') }}</li>
            <li>{{ i18n.t('tempContracts.know.chain') }}</li>
            <li>{{ i18n.t('tempContracts.know.replacement') }}</li>
            <li>{{ i18n.t('tempContracts.know.sector') }}</li>
            <li>{{ i18n.t('tempContracts.know.others') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('tempContracts.source') }}</p>
    </div>
  `,
})
export class TemporaryContractsPage extends ContractRegisterPage<ContractKind> implements OnInit {
  protected readonly path = '/contract-kinds';
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly kinds = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('tempContracts.kindChoose') },
    ...CONTRACT_KINDS.map((kind) => ({
      value: kind,
      label: this.i18n.t(`tempContracts.kind.${kind}`),
    })),
  ]);
  protected readonly rows = computed(() => {
    const today = this.today();
    const dated = this.records().flatMap((record) => {
      const engagement = this.engagement(record.engagementId);
      return engagement === null
        ? []
        : [{ ...record, startsOn: engagement.startsOn, engagedUntil: engagement.endsOn }];
    });
    const chains = contractChains(dated, today);
    return this.records()
      .map((record) => {
        const contract = dated.find(({ id }) => id === record.id);
        const chain = chains.find((one) => one.lastEngagementId === record.engagementId);
        return {
          record,
          name: this.engagementName(record.engagementId),
          facts: this.facts(record),
          notes:
            contract === undefined
              ? []
              : contractNotes(contract, today).map((note) =>
                  this.i18n.t(`tempContracts.note.${note}`, {
                    date: this.date(
                      note === 'unsigned'
                        ? contract.startsOn
                        : (contract.endsOn ?? twoYearsEnd(contract.startsOn)),
                    ),
                  }),
                ),
          chain:
            chain === undefined
              ? null
              : {
                  text: [
                    this.i18n.t(chain.count === 1 ? 'tempContracts.alone' : 'tempContracts.chain', {
                      count: chain.count,
                      length: this.length(chain.total),
                    }),
                    ...(chain.gap ? [this.i18n.t('tempContracts.gap')] : []),
                  ].join(' '),
                  over: chain.over,
                  ask: chain.limits.map((limit) => this.i18n.t(`tempContracts.limit.${limit}`)),
                },
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  ngOnInit(): void {
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  /** The engagement's own last day is a first guess for the end of the contract. */
  protected choose(value: string): void {
    const kind = CONTRACT_KINDS.find((one) => one === value) ?? '';
    const { endsOn, engagementId } = this.draft();
    this.set({
      kind,
      endsOn: kind === 'no-end' ? '' : endsOn || (this.engagement(engagementId)?.endsOn ?? ''),
    });
  }

  protected edit(record: Stored<ContractKind>): void {
    this.editing.set(record);
    this.draft.set({
      engagementId: record.engagementId,
      kind: record.kind,
      endsOn: record.endsOn ?? '',
      signedOn: record.signedOn ?? '',
    });
    document.getElementById('contract-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const { engagementId, kind, endsOn, signedOn } = this.draft();
    const engagement = this.engagement(engagementId);
    if (engagement === null || kind === '') return;
    await this.store({
      workerId: engagement.workerId,
      engagementId,
      kind,
      endsOn: endsOn || null,
      signedOn: signedOn || null,
    });
  }

  private facts({ kind, endsOn, signedOn }: ContractKind): string {
    return [
      this.i18n.t(`tempContracts.kind.${kind}`),
      ...(endsOn === null ? [] : [this.i18n.t('tempContracts.ends', { date: this.date(endsOn) })]),
      ...(signedOn === null
        ? []
        : [this.i18n.t('tempContracts.signed', { date: this.date(signedOn) })]),
    ].join(' · ');
  }

  private length({ months, days }: { readonly months: number; readonly days: number }): string {
    const part = (count: number, unit: 'month' | 'day'): string =>
      new Intl.NumberFormat(this.i18n.locale(), {
        style: 'unit',
        unit,
        unitDisplay: 'long',
      }).format(count);
    return [
      ...(months > 0 ? [part(months, 'month')] : []),
      ...(days > 0 || months === 0 ? [part(days, 'day')] : []),
    ].join(', ');
  }
}
