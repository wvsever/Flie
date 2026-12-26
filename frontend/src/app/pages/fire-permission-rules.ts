import type { MessageKey } from '../i18n/messages';

/** Mirrors backend/src/domain/fire-permissions.ts (BC61, ADR 0121). */
export const FIRE_KINDS = [
  'welding',
  'cutting',
  'grinding',
  'soldering',
  'open-flame',
  'other',
] as const;
export type FireKind = (typeof FIRE_KINDS)[number];
export const FIRE_TEXT_MAX = 2000;
export const FIRE_PLACE_MAX = 200;

export interface FirePermissionFields {
  readonly inBusiness: boolean;
  readonly customerEmploys: 'yes' | 'no' | 'unknown';
  readonly fireRisk: boolean;
  readonly kinds: readonly FireKind[];
  readonly risks: string | null;
  readonly measures: string | null;
  readonly risksSentOn: string | null;
  readonly informationReceivedOn: string | null;
  readonly crewToldOn: string | null;
  readonly signedOn: string | null;
  readonly validFrom: string | null;
  readonly validUntil: string | null;
  readonly paperPlace: string | null;
}

export interface FirePermission extends FirePermissionFields {
  readonly workOrderId: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface FirePermissionPage {
  readonly workOrder: {
    readonly id: string;
    readonly title: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly plannedOn: string;
    readonly state: string;
    readonly address: string;
    readonly country: string;
  };
  readonly record: FirePermission | null;
  readonly otherContractors: boolean;
  /** Photos of the signed paper (ADR 0189); null or missing while the company keeps none. */
  readonly signedCopy?: { readonly photos: readonly string[]; readonly ready: boolean } | null;
}
/** As many as the server takes: a signed paper has a few pages. */
export const SIGNED_COPY_PHOTOS = 4;

export const NO_FIRE_PERMISSION: FirePermissionFields = {
  inBusiness: false,
  customerEmploys: 'unknown',
  fireRisk: false,
  kinds: [],
  risks: null,
  measures: null,
  risksSentOn: null,
  informationReceivedOn: null,
  crewToldOn: null,
  signedOn: null,
  validFrom: null,
  validUntil: null,
  paperPlace: null,
};

/**
 * What the page says about these marks, as advice. The chapter on outside companies is for a
 * customer who employs people there (Well-being Act, art. 8); the federal labour ministry says it
 * also covers building works by a single contractor there. With more contractors the rules for
 * temporary or mobile sites may apply instead, which Flie does not decide.
 */
export function fireAdvice(
  marks: Pick<FirePermissionFields, 'inBusiness' | 'customerEmploys' | 'fireRisk'>,
  country: string,
  otherContractors: boolean,
): MessageKey[] {
  if (!marks.inBusiness) return marks.fireRisk ? ['fire.advice.home'] : [];
  if (country !== 'BE') return ['fire.advice.abroad'];
  if (marks.customerEmploys === 'no') return ['fire.advice.noEmployees'];
  return [
    ...(otherContractors ? (['fire.advice.otherContractors'] as const) : []),
    ...(marks.customerEmploys === 'unknown' ? (['fire.advice.employsUnknown'] as const) : []),
    'fire.advice.information',
    ...(marks.fireRisk ? (['fire.advice.permission'] as const) : []),
  ];
}
