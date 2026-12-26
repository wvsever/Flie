import { computed, signal } from '@angular/core';
import type { SelectOption } from '../shared/text-field';
import { RegisterPage, type Stored } from './people-register-page';

/** One of the company's own engagements, with the first day planned or worked in it. */
export interface ContractEngagement {
  readonly id: string;
  readonly workerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly firstDay: string | null;
}

/**
 * What the pages about flexi-jobs and student contracts share (ADRs 0154 and 0155): one record per
 * engagement with the company itself, chosen from a list that also names the period.
 */
export abstract class ContractRegisterPage<
  F extends { readonly workerId: string; readonly engagementId: string },
> extends RegisterPage<F> {
  protected readonly engagements = signal<readonly ContractEngagement[]>([]);

  /**
   * Engagements without a record, and the one in the form. The names come in a request of their
   * own: until they are there nobody can be chosen, or the office would pick an unnamed person.
   */
  protected readonly engagementOptions = computed((): SelectOption[] => {
    if (this.workers().length === 0)
      return [{ value: '', label: this.i18n.t('workerContracts.choose') }];
    const own = this.editing()?.engagementId;
    const used = new Set(this.records().map((record) => record.engagementId));
    return [
      { value: '', label: this.i18n.t('workerContracts.choose') },
      ...this.engagements()
        .filter(({ id }) => id === own || !used.has(id))
        .map(({ id }) => ({ value: id, label: this.engagementName(id) }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    ];
  });

  protected engagement(id: string): ContractEngagement | null {
    return this.engagements().find((one) => one.id === id) ?? null;
  }

  protected engagementName(id: string): string {
    const engagement = this.engagement(id);
    if (engagement === null) return this.i18n.t('wageCategories.unknownWorker');
    const { workerId, startsOn, endsOn } = engagement;
    return this.i18n.t(endsOn === null ? 'workerContracts.since' : 'workerContracts.period', {
      name: this.name(workerId),
      from: this.date(startsOn),
      to: endsOn === null ? '' : this.date(endsOn),
    });
  }

  protected override async read(): Promise<void> {
    const list = await this.api.get<{
      enabled: boolean;
      records: Stored<F>[];
      engagements: ContractEngagement[];
    }>(this.path);
    this.enabled.set(list.enabled);
    this.engagements.set(list.engagements);
    this.records.set(list.records);
  }
}
