import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import {
  CONSTRUCTION_COMMITTEE,
  inForce,
  type JointCommittee,
  type StaffGroup,
} from '../shared/joint-committee';
import { localToday } from '../shared/today';

const GROUPS: readonly StaffGroup[] = ['manual', 'other'];

/** The trades and border rules the helper names, each a message key with its source. */
const CONSTRUCTION_POINTS = [
  'scope',
  'office',
  'electricians',
  'metal',
  'wood',
  'cleaning',
] as const;

/**
 * The joint committee per staff group, from a date, for administrators (BC29, ADR 0050): what
 * the company's social secretariat uses for manual workers and for other staff, a helper that
 * quotes the scope articles and their border rules, and nothing that decides or blocks. Company
 * settings only: no worker or engagement is named here.
 */
@Component({
  selector: 'flie-joint-committees',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('committees.back') }}</a>
        </p>
        <h1>{{ i18n.t('committees.title') }}</h1>
        <p class="muted">{{ i18n.t('committees.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="committees-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" [attr.aria-label]="i18n.t('committees.todayTitle')">
        <h2>{{ i18n.t('committees.todayTitle') }}</h2>
        <ul class="rows">
          @for (line of today(); track line.group) {
            <li class="row" [attr.data-group]="line.group">
              <div class="row-main">
                <span class="row-title">{{ line.text }}</span>
                @if (line.note !== null) {
                  <span class="row-meta">{{ line.note }}</span>
                }
              </div>
            </li>
          }
        </ul>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('committees.listTitle')">
        <h2>{{ i18n.t('committees.listTitle') }}</h2>
        <ul class="rows">
          @for (value of values(); track value.id) {
            <li class="row" [attr.data-group]="value.staffGroup">
              <div class="row-main">
                <span class="row-title">{{ title(value) }}</span>
                <span class="row-meta">{{ since(value) }}</span>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('committees.removeOne', { name: title(value), from: since(value) })
                  "
                  (click)="remove(value)"
                >
                  {{ i18n.t('committees.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('committees.none') }}</li>
          }
        </ul>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('committees.addTitle')">
        <h2>{{ i18n.t('committees.addTitle') }}</h2>
        <form class="form" (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="committee-group">{{
              i18n.t('committees.group')
            }}</label>
            <select id="committee-group" (change)="group.set($any($event.target).value)">
              @for (option of groups; track option) {
                <option [value]="option" [selected]="option === group()">
                  {{ groupLabel(option) }}
                </option>
              }
            </select>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="committee-number">{{
                i18n.t('committees.committee')
              }}</label>
              <input
                id="committee-number"
                inputmode="decimal"
                maxlength="12"
                autocomplete="off"
                aria-describedby="committee-number-hint"
                [attr.aria-invalid]="numberInvalid() ? 'true' : null"
                [value]="committee()"
                (input)="committee.set($any($event.target).value)"
              />
              <span id="committee-number-hint" class="muted small">{{
                i18n.t('committees.committeeHint')
              }}</span>
            </div>
            <div class="field grow">
              <label class="field-label" for="committee-from">{{
                i18n.t('committees.from')
              }}</label>
              <input
                id="committee-from"
                type="date"
                required
                [value]="startsOn()"
                (input)="startsOn.set($any($event.target).value)"
              />
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('committees.add') }}
          </button>
        </form>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('committees.helpTitle')">
        <h2>{{ i18n.t('committees.helpTitle') }}</h2>
        <p>{{ i18n.t('committees.helpIntro') }}</p>
        <details>
          <summary>{{ i18n.t('committees.helpMore') }}</summary>
          <h3>{{ i18n.t('committees.help.constructionTitle') }}</h3>
          <ul>
            @for (point of constructionPoints; track point) {
              <li>{{ i18n.t(helpKey(point)) }}</li>
            }
          </ul>
          <h3>{{ i18n.t('committees.help.otherTitle') }}</h3>
          <p>{{ i18n.t('committees.help.other') }}</p>
          <h3>{{ i18n.t('committees.help.weatherTitle') }}</h3>
          <p>{{ i18n.t('committees.help.weather') }}</p>
        </details>
      </section>
      <p class="muted small">{{ i18n.t('committees.source') }}</p>
    </div>
  `,
})
export class JointCommittees implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly groups = GROUPS;
  protected readonly constructionPoints = CONSTRUCTION_POINTS;
  protected readonly values = signal<JointCommittee[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly numberInvalid = signal(false);
  protected readonly busy = signal(false);
  protected readonly group = signal<StaffGroup>('manual');
  protected readonly committee = signal('');
  protected readonly startsOn = signal('');

  /**
   * Each staff group's value today, with a note when manual workers are not under 124, and for
   * other staff with none stated, the committee a construction company's white-collar staff
   * usually fall under (200).
   */
  protected readonly today = computed(() => {
    const date = localToday(this.company.timeZone());
    return GROUPS.map((group) => {
      const value = inForce(this.values(), group, date);
      const name = this.groupLabel(group);
      const usually = group === 'other' ? this.i18n.t('committees.otherUsually') : null;
      if (value === null)
        return {
          group,
          text: this.i18n.t('committees.todayNone', { group: name }),
          note: usually,
        };
      const from = this.i18n.formatLocalDate(value.startsOn);
      if (value.committee === null)
        return {
          group,
          text: this.i18n.t('committees.todayCleared', { group: name, from }),
          note: usually,
        };
      return {
        group,
        text: this.i18n.t('committees.todayValue', {
          group: name,
          committee: value.committee,
          from,
        }),
        note:
          group === 'manual' && value.committee !== CONSTRUCTION_COMMITTEE
            ? this.i18n.t('committees.notConstruction')
            : null,
      };
    });
  });

  ngOnInit(): void {
    this.startsOn.set(localToday(this.company.timeZone()));
    void this.load();
  }

  protected groupLabel(group: StaffGroup): string {
    return this.i18n.t(`committees.group.${group}` as MessageKey);
  }

  protected helpKey(point: (typeof CONSTRUCTION_POINTS)[number]): MessageKey {
    return `committees.help.${point}` as MessageKey;
  }

  protected title(value: JointCommittee): string {
    return `${this.groupLabel(value.staffGroup)} · ${
      value.committee === null
        ? this.i18n.t('committees.notStated')
        : this.i18n.t('committees.committeeShown', { committee: value.committee })
    }`;
  }

  protected since(value: JointCommittee): string {
    return this.i18n.t('committees.since', { from: this.i18n.formatLocalDate(value.startsOn) });
  }

  protected async add(): Promise<void> {
    const body = {
      id: crypto.randomUUID(),
      staffGroup: this.group(),
      committee: this.committee().trim() || null,
      startsOn: this.startsOn(),
    };
    await this.run(async () => {
      const { committee } = await this.api.send<{ committee: JointCommittee }>(
        'POST',
        '/joint-committees',
        body,
      );
      this.committee.set('');
      return this.i18n.t('committees.added', { name: this.title(committee) });
    });
  }

  protected async remove(value: JointCommittee): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/joint-committees/${value.id}`);
      return this.i18n.t('committees.removed', { name: this.title(value) });
    });
  }

  private async load(): Promise<void> {
    try {
      const { committees } = await this.api.get<{ committees: JointCommittee[] }>(
        '/joint-committees',
      );
      this.values.set(committees);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('committees-notice'));
    this.busy.set(true);
    this.numberInvalid.set(false);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) {
      if (error.reason === 'date-taken') key = 'committees.dateTaken';
      else if (error.field === 'committee') key = 'committees.numberFormat';
      else key = error.messageKey();
      this.numberInvalid.set(error.field === 'committee');
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
