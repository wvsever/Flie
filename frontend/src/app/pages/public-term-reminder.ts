import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { authorityLines, type WaitingContract } from './public-rights-rules';
import { endingTerms, type RunningTerm } from './public-term-rules';

interface UnansweredRequest {
  readonly id: string;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly askedOn: string;
  /** The page that holds the list; absent in an answer from before public works had one. */
  readonly page?: 'term' | 'public-term';
}

/**
 * The Overview's lines about contract terms, for administrators: which term ends within 30 days or
 * has ended while no completion is noted (BC97, ADR 0222), and where the authority pays
 * late, stopped the works or ordered no start (BC117, ADR 0221), and which customer or authority did
 * not answer a request for extra days for two weeks. Shown
 * only when there is something to say; a failure leaves them out.
 */
@Component({
  selector: 'flie-public-term-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-term-reminder>
        <p>{{ i18n.t('publicTerm.reminder') }}</p>
        <ul>
          @for (line of lines(); track line.projectId) {
            <li>
              <a [routerLink]="['/projects', line.projectId, line.page]">{{
                line.projectLabel
              }}</a>:
              {{ line.text }}
            </li>
          }
        </ul>
      </div>
    }
    @if (unanswered().length > 0) {
      <div class="notice" role="status" data-request-reminder>
        <p>{{ i18n.t('termRequests.reminder') }}</p>
        <ul>
          @for (one of unanswered(); track one.id) {
            <li>
              <a [routerLink]="['/projects', one.projectId, one.page ?? 'term']">{{
                one.projectLabel
              }}</a>:
              {{
                i18n.t('termRequests.reminder.asked', { day: i18n.formatLocalDate(one.askedOn) })
              }}
            </li>
          }
        </ul>
      </div>
    }
    @if (authority().length > 0) {
      <div class="notice" role="status" data-authority-reminder>
        <p>{{ i18n.t('publicTerm.authority') }}</p>
        <ul>
          @for (line of authority(); track line.projectId + line.kind) {
            <li>
              <a [routerLink]="['/projects', line.projectId, 'public-term']">{{
                line.projectLabel
              }}</a>:
              {{ line.text }}
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class PublicTermReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly running = signal<readonly RunningTerm[]>([]);
  private readonly waiting = signal<readonly WaitingContract[]>([]);
  protected readonly unanswered = signal<readonly UnansweredRequest[]>([]);
  protected readonly authority = computed(() =>
    authorityLines(this.waiting(), localToday(this.company.timeZone())).map((line) => ({
      ...line,
      text: this.i18n.t(`publicTerm.authority.${line.kind}`, {
        day: this.i18n.formatLocalDate(line.on),
      }),
    })),
  );
  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    return endingTerms(this.running(), today).map((term) => ({
      ...term,
      text: this.i18n.t(
        term.page === 'term'
          ? term.endsOn < today
            ? 'projectTerm.reminder.ended'
            : 'publicTerm.ends'
          : term.endsOn < today
            ? 'publicTerm.reminder.ended'
            : 'publicTerm.reminder.ends',
        { day: this.i18n.formatLocalDate(term.endsOn) },
      ),
    }));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { terms, waiting, unanswered } = await this.api.get<{
        terms: RunningTerm[];
        waiting?: WaitingContract[];
        unanswered?: UnansweredRequest[];
      }>('/public-terms');
      this.running.set(terms);
      // Absent in an answer from before them.
      this.waiting.set(waiting ?? []);
      this.unanswered.set(unanswered ?? []);
    } catch {
      this.running.set([]);
      this.waiting.set([]);
      this.unanswered.set([]);
    }
  }
}
