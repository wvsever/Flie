/**
 * Paperwork that is still open (ADR 0171), for the Overview and the weekly office e-mail: waste
 * removals without a receipt, or with an empty column of the Flemish register once their month is
 * over (BC52), privacy requests and data incidents to answer and settings
 * that changed since the draft privacy papers, and processors without an agreement noted (BC63), terms given to another party that passed
 * (BC86), last days in a private customer's contract (BC24), hazardous products and diisocyanate trainings to look at (BC49), and the
 * notices and trainings for own asbestos removal (BC48), pollution we caused without a report
 * noted (BC84), invoices a Peppol provider did not take (BC38), and
 * risk assessments whose review day has come (BC37). What belongs to a company choice that is off is left out. The callers check who asks.
 */
import type { CompanyChoiceValues } from '../domain/company-choices';
import type { LocalDate } from '../domain/dates';
import type { PhotoPolicy } from '../domain/photos';
import { settingsChanged, type PrivacySettings } from '../domain/privacy-papers';

import { removalChosen } from './asbestos-check';
import { privacySettings } from './privacy-papers';
import type { RetentionPolicy } from './retention-ports';

/** A receipt often comes later than the container, so a line is left alone for its first days. */
export const RECEIPT_AFTER_DAYS = 7;
/** A receipt that never came is on the site's own list only after this. */
export const RECEIPT_UNTIL_DAYS = 365;

/** Someone may stop driving a forklift: a certificate nobody renews is not named for ever. */
export const CERTIFICATE_UNTIL_DAYS = 90;

/** Pollution nobody noted a report for, and an invoice that did not go out, are not named for ever. */
export const POLLUTION_UNTIL_DAYS = 90;
export const SEND_UNTIL_DAYS = 30;

/** Own asbestos removal is named from four weeks ahead: two before the notice's last day. */
export const NOTICE_AHEAD_DAYS = 29;

/** Waste removals, risk assessments or snags of one site. */
export interface SiteRemovals {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly count: number;
}
/** Own asbestos removal ahead whose notice is open (ADR 0198). */
export interface OpenNotice {
  readonly workOrderId: string;
  readonly title: string;
  readonly plannedOn: LocalDate;
  /** The start changed after the notice was sent. */
  readonly moved: boolean;
}
/** Pollution we caused, with nobody noted as told who should be (ADR 0150). */
export interface OpenPollution {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly happenedOn: LocalDate;
}
export interface OpenRequest {
  readonly receivedOn: LocalDate;
  readonly extended: boolean;
}

/** What the database holds, whatever the company chose. */
export interface PaperworkFound {
  /** Sites with waste removals without a receipt recorded, the most first. */
  readonly wasteReceipts: readonly SiteRemovals[];
  /**
   * Flemish sites with removals of an earlier month whose register columns are not all filled in:
   * the register is completed at least monthly (VLAREMA, art. 7.2.1.1).
   */
  readonly wasteRegister: readonly SiteRemovals[];
  /** Active sites with open snags whose last day has passed (BC19, ADR 0040). */
  readonly lateSnags: readonly SiteRemovals[];
  /** Privacy requests nobody finished. */
  readonly privacyRequests: readonly OpenRequest[];
  /** When the company noticed each open incident it has not decided about yet. */
  readonly privacyIncidents: readonly string[];
  /** Notices sent to a party whose term passed, on files still open. */
  readonly termsPassed: number;
  /** Quotations whose recorded private-customer contract has a last day to meet (BC24). */
  readonly contractDates: number;
  /** Products in use on a site without a sheet, or without an answer about diisocyanates. */
  readonly productsToComplete: number;
  /** Active workers whose last diisocyanate training ends within 30 days or has ended. */
  readonly trainingsEnding: number;
  /**
   * Other safety qualifications of active workers that end within 30 days or ended less than
   * `CERTIFICATE_UNTIL_DAYS` ago, one per worker and kind.
   */
  readonly certificatesEnding: number;
  /** Pollution we caused lately without a report noted, oldest first (BC84). */
  readonly pollution: readonly OpenPollution[];
  /** Invoices whose last sending was refused or has no answer yet (BC38). */
  readonly invoicesNotSent: number;
  /** Active sites with risk assessments whose review day has come (BC37, ADR 0089). */
  readonly assessmentsToReview: readonly SiteRemovals[];
  /** Own asbestos removal planned soon without a notice, or moved since it, soonest first (BC48). */
  readonly asbestosNotices: readonly OpenNotice[];
  /** Active workers whose last asbestos training or refresher ends within 30 days or has ended. */
  readonly asbestosTrainings: number;
  /** Those who handle data on the company's behalf without a day of an agreement noted (BC63). */
  readonly agreementsMissing: number;
  /** The settings of the last draft of the privacy papers, and which kinds of records exist now. */
  readonly draft: PrivacySettings | null;
  readonly holds: Readonly<Record<string, boolean>>;
}

/** What a supervisor of the site can complete. */
export type SitePaperwork = Pick<
  PaperworkFound,
  'wasteReceipts' | 'wasteRegister' | 'lateSnags' | 'pollution'
>;

export interface OpenPaperwork extends Omit<PaperworkFound, 'draft' | 'holds'> {
  /** Whether a setting changed since the company last kept a draft; false without a draft. */
  readonly privacySettingsChanged: boolean;
}

/** What the drafts are compared with, besides the choices; read only when there is a draft. */
export interface PaperworkSources {
  readonly retention: { getPolicy(): Promise<RetentionPolicy> };
  readonly photos: { getPolicy(): Promise<PhotoPolicy | null> };
  readonly services: Readonly<Record<string, boolean>>;
}

export async function openPaperwork(
  found: PaperworkFound,
  choices: CompanyChoiceValues,
  sources: PaperworkSources,
): Promise<OpenPaperwork> {
  const { draft, holds, ...open } = found;
  const removes = removalChosen(choices);
  return {
    wasteReceipts: choices.wasteRegister ? open.wasteReceipts : [],
    wasteRegister: choices.wasteRegister ? open.wasteRegister : [],
    lateSnags: open.lateSnags,
    privacyRequests: choices.privacyLog ? open.privacyRequests : [],
    privacyIncidents: choices.privacyLog ? open.privacyIncidents : [],
    agreementsMissing: open.agreementsMissing,
    termsPassed: open.termsPassed,
    contractDates: open.contractDates,
    productsToComplete: open.productsToComplete,
    trainingsEnding: open.trainingsEnding,
    certificatesEnding: open.certificatesEnding,
    pollution: choices.pollutionLog ? open.pollution : [],
    invoicesNotSent: open.invoicesNotSent,
    assessmentsToReview: open.assessmentsToReview,
    asbestosNotices: removes ? open.asbestosNotices : [],
    asbestosTrainings: removes ? open.asbestosTrainings : 0,
    privacySettingsChanged:
      draft !== null &&
      settingsChanged(
        draft,
        privacySettings(
          choices,
          await sources.retention.getPolicy(),
          await sources.photos.getPolicy(),
          holds,
          sources.services,
        ),
      ),
  };
}
