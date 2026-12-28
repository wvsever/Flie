import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { ChainParty, Project } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { localToday } from '../shared/today';
import { formatCompanyNumber } from './chain';
import type { PublicContract } from './public-contract-rules';
import { RecognitionNeeds } from './recognition-needs';
import {
  classAdvice,
  maxLevels,
  simultaneousWorks,
  subcontractors,
  type CompanyRecognition,
  type PartnershipShare,
  type PartyRecognition,
  type SubcontractorLine,
} from './recognition-rules';

/**
 * On a public works contract (BC31, ADR 0083): the recognition class its value needs against the
 * company's own, each subcontractor's recorded recognition, how deep the chain goes, and a list of
 * the subcontractors to print for the authority. Advice only: Flie looks nothing up, sends nothing
 * and refuses no subcontractor.
 */
@Component({
  selector: 'flie-project-recognition',
  imports: [RecognitionNeeds, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-recognition] summary {
      padding-block: 0.25rem;
    }
    .chain-list {
      display: none;
    }
    .chain-list table {
      width: 100%;
      border-collapse: collapse;
    }
    .chain-list th,
    .chain-list td {
      padding: 0.5rem 0.375rem;
      border: 1px solid #999;
      text-align: left;
      vertical-align: top;
    }
    @media print {
      body.printing-chain * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-chain:has(.chain-list.printing)
        :not(:has(.chain-list.printing), .chain-list.printing, .chain-list.printing *) {
        display: none;
      }
      body.printing-chain .chain-list.printing,
      body.printing-chain .chain-list.printing * {
        visibility: visible;
      }
      body.printing-chain .chain-list.printing {
        display: block;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <section class="small" [attr.aria-label]="i18n.t('publicChain.title')" data-recognition>
      <strong>{{ i18n.t('publicChain.title') }}</strong>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (loaded()) {
        <p>
          {{ classLine() }}
          <a routerLink="/settings/recognitions">{{ i18n.t('publicChain.own') }}</a>
        </p>
        @if (together(); as together) {
          <p data-together>
            {{ i18n.t('publicChain.together', together.values) }}
            @if (together.withoutValue > 0) {
              {{ i18n.t('publicChain.together.withoutValue', { count: together.withoutValue }) }}
            }
            @if (together.shared > 0) {
              {{ i18n.t('publicChain.together.shared', { count: together.shared }) }}
            }
            @if (together.over) {
              <strong>{{ i18n.t('publicChain.together.over') }}</strong>
            }
            <span class="muted">{{ i18n.t('publicChain.together.note') }}</span>
          </p>
        }
        @if (partner(); as partner) {
          <flie-recognition-needs
            [category]="partner.values.category"
            [recognitionClass]="partner.values.needed"
            [prove]="true"
          />
          <details data-partner>
            <summary>{{ i18n.t('publicChain.partner') }}</summary>
            @if (partner.same) {
              <p>{{ i18n.t('publicChain.partner.same', partner.values) }}</p>
            }
            <p>{{ i18n.t('publicChain.partner.higher', partner.values) }}</p>
            <p>{{ i18n.t('publicChain.partner.how') }}</p>
          </details>
        }
        @if (tooLow() || together()?.over) {
          <details data-exemption>
            <summary>{{ i18n.t('publicChain.exemption') }}</summary>
            @if (tooLow()) {
              <p>{{ i18n.t('publicChain.exemption.class') }}</p>
            }
            @if (together()?.over) {
              <p>{{ i18n.t('publicChain.exemption.total') }}</p>
            }
            <p>{{ i18n.t('publicChain.exemption.how') }}</p>
          </details>
        }
        @if (lines().length > 0) {
          <ul>
            @for (line of lines(); track line.party.id) {
              <li data-party>
                <strong>{{ line.party.name }}</strong>
                · {{ levelText(line) }} · {{ recognitionText(line) }}
                @if (tooDeep(line)) {
                  <br />{{ i18n.t('publicChain.tooDeep', { max: allowed() }) }}
                }
              </li>
            }
          </ul>
          <p class="muted">{{ i18n.t('publicChain.share') }}</p>
          <button type="button" class="btn btn-secondary" (click)="print()">
            {{ i18n.t('publicChain.print') }}
          </button>
        } @else {
          <p>{{ i18n.t('publicChain.noSubcontractors') }}</p>
        }
        <p class="muted">{{ i18n.t('publicChain.source') }}</p>
      }
      <!-- The list for the authority, shown only while printing. -->
      <article class="chain-list" [class.printing]="printing()" [attr.aria-hidden]="!printing()">
        <h1>{{ i18n.t('publicChain.listTitle') }}</h1>
        <p>
          {{ company.name() }} · {{ project().label }} · {{ contract().authority }}
          @if (contract().reference !== null) {
            · {{ contract().reference }}
          }
        </p>
        <table>
          <thead>
            <tr>
              <th>{{ i18n.t('publicChain.name') }}</th>
              <th>{{ i18n.t('publicChain.level') }}</th>
              <th>{{ i18n.t('publicChain.hiredBy') }}</th>
              <th>{{ i18n.t('publicChain.contact') }}</th>
              <th>{{ i18n.t('publicChain.representatives') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (line of lines(); track line.party.id) {
              <tr>
                <td>
                  {{ line.party.name }}
                  @if (line.party.companyNumber; as number) {
                    <br />{{ format(number) }}
                  }
                </td>
                <td>{{ line.level ?? '?' }}</td>
                <td>{{ line.hiredBy ?? '?' }}</td>
                <td></td>
                <td></td>
              </tr>
            }
          </tbody>
        </table>
        <p>{{ i18n.t('publicChain.listDate', { date: i18n.formatLocalDate(today()) }) }}</p>
      </article>
    </section>
  `,
})
export class ProjectRecognition {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly project = input.required<Project>();
  readonly contract = input.required<PublicContract>();

  protected readonly format = formatCompanyNumber;
  protected readonly loaded = signal(false);
  protected readonly error = signal('');
  protected readonly printing = signal(false);
  protected readonly today = signal('');
  private readonly own = signal<readonly CompanyRecognition[]>([]);
  private readonly parties = signal<readonly ChainParty[]>([]);
  private readonly recorded = signal<readonly PartyRecognition[]>([]);
  private readonly projects = signal<readonly Project[]>([]);
  private readonly shares = signal<readonly PartnershipShare[]>([]);
  protected readonly lines = computed(() => subcontractors(this.parties()));

  constructor() {
    effect(() => {
      const { id } = this.project();
      untracked(() => void this.load(id));
    });
  }

  private readonly advice = computed(() =>
    classAdvice(
      this.contract(),
      this.project().contractValueExclVatCents,
      this.own(),
      this.today(),
    ),
  );

  /** Null without a class to compare with. */
  protected readonly together = computed(() => {
    const advice = this.advice();
    if (advice.kind !== 'covered' && advice.kind !== 'not-covered') return null;
    const { held } = advice;
    const works = held === null ? null : simultaneousWorks(held, this.projects(), this.shares());
    if (held === null || works === null) return null;
    const locale = this.i18n.locale();
    return {
      over: works.over,
      withoutValue: works.withoutValue,
      shared: works.shared,
      values: {
        held,
        max: formatEuro(works.maxCents, locale),
        total: formatEuro(works.totalCents, locale),
        count: works.counted,
      },
    };
  });

  /** No recognition, or one of too low a class: an exemption is then possible in few cases. */
  protected readonly tooLow = computed(() => this.advice().kind === 'not-covered');

  /**
   * A temporary partnership can reach the class (Act of 20 March 1991, art. 11): one partner has it,
   * or two partners share the class just below, which does not work from the lowest class.
   */
  protected readonly partner = computed(() => {
    const advice = this.advice();
    if (advice.kind !== 'not-covered') return null;
    const { needed, held } = advice;
    return {
      same: held !== null && held > 1 && held === needed - 1,
      values: { category: this.contract().category ?? '', needed, held: held ?? 0 },
    };
  });

  protected readonly classLine = computed((): string => {
    const advice = this.advice();
    const category = this.contract().category ?? '';
    const locale = this.i18n.locale();
    switch (advice.kind) {
      case 'below':
        return this.i18n.t('publicChain.class.below', {
          category,
          amount: formatEuro(advice.thresholdCents, locale),
        });
      case 'covered':
      case 'not-covered': {
        const { needed, held } = advice;
        const amount = formatEuro(advice.amountCents, locale);
        return held === null
          ? this.i18n.t('publicChain.class.none', { category, needed, amount })
          : this.i18n.t(`publicChain.class.${advice.kind}`, { category, needed, amount, held });
      }
      default:
        return this.i18n.t(`publicChain.class.${advice.kind}`);
    }
  });

  /** Null while the contract names no category, so nothing is said about the depth. */
  protected readonly allowed = computed(() => {
    const { category } = this.contract();
    return category === null ? 0 : maxLevels(category);
  });

  protected tooDeep(line: SubcontractorLine): boolean {
    return line.level !== null && this.allowed() > 0 && line.level > this.allowed();
  }

  protected levelText(line: SubcontractorLine): string {
    return line.level === null
      ? this.i18n.t('publicChain.levelUnknown')
      : this.i18n.t('publicChain.levelOf', { level: line.level });
  }

  protected recognitionText(line: SubcontractorLine): string {
    const found = this.recorded().filter((one) => one.partyId === line.party.id);
    if (found.length === 0) return this.i18n.t('publicChain.notRecorded');
    return found
      .map((one) => {
        const label = one.label ?? this.i18n.t('publicChain.unnamed');
        return one.validUntil !== null && one.validUntil < this.today()
          ? this.i18n.t('publicChain.endedOne', {
              label,
              date: this.i18n.formatLocalDate(one.validUntil),
            })
          : this.i18n.t('publicChain.recorded', { label });
      })
      .join(' · ');
  }

  protected print(): void {
    this.printing.set(true);
    document.body.classList.add('printing-chain');
    const done = (): void => {
      document.body.classList.remove('printing-chain');
      this.printing.set(false);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    // After the list is on the page.
    requestAnimationFrame(() => {
      window.print();
    });
  }

  private async load(projectId: string): Promise<void> {
    try {
      const [own, chain, recorded, all] = await Promise.all([
        this.api.get<{ recognitions: CompanyRecognition[] }>('/company-recognitions'),
        this.api.get<{ parties: ChainParty[] }>(`/projects/${projectId}/chain`),
        this.api.get<{ recognitions: PartyRecognition[]; shares: PartnershipShare[] }>(
          `/projects/${projectId}/recognitions`,
        ),
        this.api.get<{ projects: Project[] }>('/projects'),
      ]);
      this.today.set(localToday(this.company.timeZone()));
      this.own.set(own.recognitions);
      this.parties.set(chain.parties);
      this.recorded.set(recorded.recognitions);
      this.shares.set(recorded.shares);
      this.projects.set(all.projects);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }
}
