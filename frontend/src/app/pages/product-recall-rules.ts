import type { I18n } from '../i18n/i18n.service';

/** One record that names the product (BC106, ADR 0228), as the server found it. */
export interface FoundRecord {
  readonly kind: 'order' | 'device' | 'appliance' | 'product' | 'material';
  readonly id: string;
  readonly name: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly worksiteAddress: string | null;
  readonly archived: boolean;
  readonly projectLabel: string | null;
  readonly day: string | null;
  readonly arrived: boolean;
  readonly supplier: string | null;
  readonly customer: string | null;
}
export interface FoundProduct {
  readonly purchasesFrom: string;
  readonly deviceYears: number;
  readonly found: readonly FoundRecord[];
  readonly similar: readonly FoundRecord[];
  readonly truncated: boolean;
}
export interface RecallNotice {
  readonly id: string;
  readonly version: number;
  readonly worksiteId: string;
  readonly product: string;
  readonly supplier: string | null;
  readonly customer: string;
  readonly toldOn: string | null;
  readonly note: string | null;
  readonly solvedOn: string | null;
}
export interface RecallNotices {
  readonly enabled: boolean;
  readonly years: number;
  readonly notices: readonly RecallNotice[];
}

export interface FoundSite {
  readonly id: string;
  readonly label: string;
  /** The project and the address, as far as they are known. */
  readonly place: string;
  readonly archived: boolean;
  readonly customer: string | null;
  readonly records: readonly FoundRecord[];
}

/** One line per site, in the order of their names, with every record that names the product. */
export function bySite(records: readonly FoundRecord[]): FoundSite[] {
  const sites = new Map<string, FoundRecord[]>();
  for (const record of records)
    sites.set(record.worksiteId, [...(sites.get(record.worksiteId) ?? []), record]);
  return [...sites]
    .flatMap(([id, own]) => {
      const [first] = own;
      if (first === undefined) return [];
      return [
        {
          id,
          label: first.worksiteLabel,
          place: [first.projectLabel, first.worksiteAddress]
            .filter((part) => part !== null)
            .join(' · '),
          archived: first.archived,
          // Whoever a device was installed for says more than whom the project was invoiced to.
          customer: (own.find(({ kind }) => kind === 'device') ?? first).customer,
          records: own,
        },
      ];
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

type Words = Pick<I18n, 't' | 'formatLocalDate'>;

/** "Ordered: Cable clip K7 · delivered 12 March 2026 · supplier Synthetic Fixings". */
export function recordLine(record: FoundRecord, i18n: Words): string {
  const { kind, name, day, arrived, supplier } = record;
  const on = day === null ? null : i18n.formatLocalDate(day);
  return [
    i18n.t(`recalls.kind.${kind}`, { name }),
    on === null
      ? null
      : kind === 'order'
        ? i18n.t(arrived ? 'recalls.delivered' : 'recalls.ordered', { day: on })
        : on,
    supplier === null
      ? i18n.t('recalls.noSupplier')
      : i18n.t('recalls.suppliedBy', { name: supplier }),
  ]
    .filter((part) => part !== null)
    .join(' · ');
}

/** The list to print: how far back Flie looked, then a paragraph per site. */
export const recallList = (
  found: FoundProduct & { readonly asked: string },
  sites: readonly FoundSite[],
  i18n: Words,
): string[] => [
  i18n.t('recalls.found', { product: found.asked, count: sites.length }),
  i18n.t('recalls.howFar', {
    day: i18n.formatLocalDate(found.purchasesFrom),
    years: found.deviceYears,
  }),
  ...(found.truncated ? [i18n.t('recalls.truncated')] : []),
  ...sites.map((site) =>
    [
      site.label,
      site.place,
      site.customer === null
        ? i18n.t('recalls.noCustomer')
        : i18n.t('recalls.customer', { name: site.customer }),
      ...site.records.map((record) => recordLine(record, i18n)),
    ]
      .filter((part) => part !== '')
      .join('\n'),
  ),
];

/** What the office can send the customer; it says only what somebody recorded. */
export const recallLetter = (
  notice: RecallNotice,
  site: string,
  company: string,
  i18n: Words,
): string[] => [
  notice.customer,
  i18n.t('recalls.letter.subject', { product: notice.product, site }),
  i18n.t('recalls.letter.dear'),
  i18n.t('recalls.letter.fact', { product: notice.product, site }),
  ...(notice.note === null ? [] : [notice.note]),
  ...(notice.supplier === null
    ? []
    : [i18n.t('recalls.letter.supplier', { name: notice.supplier })]),
  i18n.t('recalls.letter.contact'),
  company,
];
