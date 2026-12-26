/**
 * A file about a subcontractor or supplier who does not deliver (BC86, ADR 0146). The office
 * chooses the term and the measure; these functions only say where a file stands. Pure functions.
 */
import type { I18n } from '../i18n/i18n.service';
import { formatQuantity, unitKey } from './invoice-rules';

export interface Proof {
  /** Days the party's people were planned at the site, with how many; never who. */
  readonly days: readonly { readonly date: string; readonly people: number }[];
  readonly snags: readonly {
    readonly id: string;
    readonly text: string;
    readonly photos: number;
  }[];
  readonly lines: readonly {
    readonly position: number;
    readonly item: string;
    readonly unit: string;
    readonly missingThousandths: number;
  }[];
}

/** `GET /worksites/{id}/shortcoming-parties`: whom a file can be about, with what Flie holds. */
export interface ShortcomingParty extends Proof {
  readonly kind: 'employer' | 'order';
  readonly id: string;
  readonly name: string;
}

export const SENT_HOW = ['registered', 'email', 'hand', 'other'] as const;
export type SentHow = (typeof SENT_HOW)[number];

export interface ShortcomingCost {
  readonly description: string;
  readonly amountCents: number | null;
  readonly minutes: number | null;
}

export interface Shortcoming {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly employerId: string | null;
  readonly orderId: string | null;
  readonly partyName: string;
  readonly agreed: string | null;
  readonly missing: string;
  readonly since: string;
  readonly proof: Proof;
  readonly termOn: string | null;
  readonly sentOn: string | null;
  readonly sentHow: SentHow | null;
  readonly answer: string | null;
  readonly closedOn: string | null;
  /** Administrators only, like `owedCents`. */
  readonly costs?: readonly ShortcomingCost[];
  readonly owedCents?: number | null;
  readonly version: number;
}

export type ShortcomingState = 'draft' | 'sent' | 'running' | 'passed' | 'closed';

/** The term's last day still belongs to the other party: it has passed the day after. */
export function shortcomingState(
  file: Pick<Shortcoming, 'termOn' | 'sentOn' | 'closedOn'>,
  today: string,
): ShortcomingState {
  if (file.closedOn !== null) return 'closed';
  if (file.sentOn === null) return 'draft';
  if (file.termOn === null) return 'sent';
  return file.termOn < today ? 'passed' : 'running';
}

/** What the replacement cost, amounts and hours apart; nothing is set off against what is owed. */
export function costTotals(costs: readonly ShortcomingCost[]): {
  readonly amountCents: number;
  readonly minutes: number;
} {
  return {
    amountCents: costs.reduce((sum, cost) => sum + (cost.amountCents ?? 0), 0),
    minutes: costs.reduce((sum, cost) => sum + (cost.minutes ?? 0), 0),
  };
}

/** Minutes as hours to type or read: 750 becomes "12:30". */
export const hoursText = (minutes: number): string =>
  `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;

/** The proof in words, for the form's ticks and the letters. */
export function proofTexts(
  { days, snags, lines }: Proof,
  i18n: I18n,
): { readonly days: string[]; readonly snags: string[]; readonly goods: string[] } {
  return {
    days: days.map(({ date, people }) =>
      i18n.t('shortcoming.proofDay', { date: i18n.formatLocalDate(date), people }),
    ),
    snags: snags.map(({ text, photos }) => i18n.t('shortcoming.proofSnag', { text, photos })),
    goods: lines.map(({ item, unit, missingThousandths }) => {
      const key = unitKey(unit);
      return i18n.t('shortcoming.proofLine', {
        item,
        quantity: formatQuantity(missingThousandths, i18n.locale()),
        unit: key === null ? unit : i18n.t(key),
      });
    }),
  };
}
