/**
 * The premium sheet as text (BC17, ADR 0088): the advice in words, and the printed sheet as the
 * plain sections an issued statement keeps, so a later rule or wording never changes it.
 */
import type { InvoiceDetail, InvoiceLine } from '../api/models';
import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatMoney, formatQuantity, parseDecimal, totalsOf, unitKey } from './invoice-rules';
import { PREMIUM_FORMS } from './premium-forms';
import {
  DECIMAL_FIELDS,
  FIELD_CHOICES,
  noteSource,
  premiumEntries,
  premiumNotes,
  PREMIUM_RULES_VERSION,
  quotedGaps,
  siteOf,
  type ChoiceField,
  type PremiumContent,
  type PremiumEntry,
  type PremiumField,
  type PremiumForm,
  type PremiumLine,
  type PremiumNote,
  type PremiumSection,
  type PremiumSheet,
  type PremiumSources,
  type SellerDetails,
} from './premium-rules';

export const isChoice = (field: PremiumField): field is ChoiceField =>
  Object.hasOwn(FIELD_CHOICES, field);
export const isDecimal = (field: PremiumField): boolean =>
  (DECIMAL_FIELDS as readonly PremiumField[]).includes(field);
export const isDate = (field: PremiumField): boolean =>
  field === 'declaredOn' || field === 'inspectedOn';

/** What is recorded for an entry; null when it is empty or a number that cannot be read. */
export function readPremiumValue(field: PremiumField, entered: string): string | null {
  const value = entered.trim();
  if (!isDecimal(field)) return value === '' ? null : value;
  // The forms take two decimals; a lambda value such as 0.035 needs more.
  const places = field === 'lambda' ? 4 : 2;
  const units = parseDecimal(value, places);
  return units === null || units >= 10 ** (places + 7) ? null : String(units / 10 ** places);
}

/** A recorded value as a text field shows it. */
export const shownPremiumValue = (i18n: I18n, field: PremiumField, value: string): string =>
  isDecimal(field) && i18n.language() !== 'en' ? value.replace('.', ',') : value;

/** A choice in words; the energy labels are the same in every language. */
export function choiceText(i18n: I18n, field: ChoiceField, value: string): string {
  return field === 'energyLabel' ? value : i18n.t(`premium.${field}.${value}` as MessageKey);
}

const lineName = (line: InvoiceLine): string => `${String(line.position)}. ${line.description}`;
const decimalText = (i18n: I18n, value: string): string =>
  new Intl.NumberFormat(i18n.locale(), { maximumFractionDigits: 4 }).format(Number(value));

function groupText(i18n: I18n, groups: readonly (readonly PremiumField[])[]): string {
  return groups
    .map((group) =>
      group.map((field) => i18n.t(`premium.field.${field}`)).join(` ${i18n.t('premium.or')} `),
    )
    .join('; ');
}

/** What a quotation line's premium facts still lack, one sentence each (ADR 0166). */
export function quotedGapTexts(i18n: I18n, line: PremiumLine, squareMetres: boolean): string[] {
  const { groups, limits } = quotedGaps(line, squareMetres);
  return [
    ...(groups.length === 0
      ? []
      : [i18n.t('quotes.premium.open', { fields: groupText(i18n, groups) })]),
    ...limits.map(({ field, min, max }) =>
      i18n.t(min === undefined ? 'quotes.premium.high' : 'quotes.premium.low', {
        field: i18n.t(`premium.field.${field}`),
        limit: decimalText(i18n, String(min ?? max ?? 0)),
      }),
    ),
  ];
}

export function noteText(i18n: I18n, note: PremiumNote): string {
  const values: Record<string, string> = {};
  if ('line' in note) values['line'] = lineName(note.line);
  switch (note.id) {
    case 'apply-by':
      return i18n.t(`premium.note.apply-by.${note.region}`, {
        date: i18n.formatLocalDate(note.date),
      });
    case 'brussels-particulars':
      values['items'] = note.items.map((item) => i18n.t(`premium.particular.${item}`)).join('; ');
      break;
    case 'below-minimum':
      values['category'] = i18n.t(`premium.category.${note.category}`);
      values['amount'] = formatMoney(note.cents, i18n.locale());
      break;
    case 'fields':
      values['fields'] = groupText(i18n, note.groups);
      break;
    case 'limit': {
      const { field, min, max } = note.limit;
      return i18n.t(min === undefined ? 'premium.note.limit.max' : 'premium.note.limit.min', {
        ...values,
        field: i18n.t(`premium.field.${field}`),
        limit: decimalText(i18n, String(min ?? max ?? 0)),
      });
    }
    case 'together':
      values['kinds'] = note.kinds.map((kind) => i18n.t(`premium.kind.${kind}`)).join('; ');
      break;
    default:
  }
  return i18n.t(`premium.note.${note.id}`, values);
}

export interface PremiumInput {
  readonly detail: InvoiceDetail;
  readonly sheet: PremiumSheet;
  readonly sources: PremiumSources;
  readonly settings: SellerDetails | null;
  readonly timeZone: string;
}

function valueText(i18n: I18n, input: PremiumInput, field: PremiumField, value: string): string {
  if (isChoice(field)) return choiceText(i18n, field, value);
  if (isDecimal(field)) return decimalText(i18n, value);
  if (isDate(field)) return i18n.formatLocalDate(value);
  if (field !== 'photo') return value;
  const photo = input.sources.photos.find((p) => `${p.orderId}/${p.id}` === value);
  return photo === undefined
    ? i18n.t('premium.photo.gone')
    : i18n.t('premium.photo.caption', {
        order: photo.orderTitle,
        date: i18n.formatDate(photo.addedAt, input.timeZone, 'short'),
      });
}

type Row = PremiumSection['rows'][number];

function general(i18n: I18n, input: PremiumInput): PremiumSection {
  const { detail, sheet, sources, settings } = input;
  const { invoice } = detail;
  const seller = invoice.state === 'issued' ? invoice : settings;
  const totals = totalsOf(detail.lines);
  const missing = i18n.t('premium.doc.missing');
  const or = (value: string | null | undefined): string =>
    (value ?? '').trim() === '' ? missing : (value ?? '').replace(/\s*\n\s*/g, ', ');
  const day = (value: string | null): string =>
    value === null ? missing : i18n.formatLocalDate(value);
  const rows: [MessageKey, string][] = [
    ['premium.doc.company', or(seller?.sellerName)],
    ['premium.doc.companyAddress', or(seller?.sellerAddress)],
    ['premium.doc.companyNumber', or(seller?.sellerVatNumber)],
    ['premium.doc.customer', or(invoice.billToName)],
    ['premium.doc.site', or(siteOf(sheet, sources)?.address)],
    ['premium.doc.worksDone', day(sheet.worksDoneOn)],
    ['premium.doc.invoiceNumber', or(invoice.number)],
    ['premium.doc.invoiceDate', day(invoice.issuedOn)],
    ['premium.doc.net', formatMoney(invoice.netCents ?? totals.netCents, i18n.locale())],
    ['premium.doc.gross', formatMoney(invoice.grossCents ?? totals.grossCents, i18n.locale())],
  ];
  return {
    heading: i18n.t('premium.doc.general'),
    rows: rows.map(([label, value]) => ({ label: i18n.t(label), value })),
    texts: [],
    photo: null,
  };
}

function lineSection(i18n: I18n, input: PremiumInput, entry: PremiumEntry): PremiumSection {
  const { line, kind, rule, values } = entry;
  const unit = unitKey(line.unit);
  const rows: Row[] = [
    { label: i18n.t('premium.doc.kind'), value: i18n.t(`premium.kind.${kind}`) },
    {
      label: i18n.t('premium.doc.quantity'),
      value: `${formatQuantity(line.quantityThousandths, i18n.locale())} ${unit === null ? line.unit : i18n.t(unit)}`,
    },
    { label: i18n.t('premium.doc.net'), value: formatMoney(line.netCents, i18n.locale()) },
  ];
  // Beside the region's form where there is one: these facts are asked, but it has no box for them.
  const label = (field: PremiumField): string =>
    rule.form !== null && rule.offForm.includes(field)
      ? i18n.t('premium.doc.offForm', { field: i18n.t(`premium.field.${field}`) })
      : i18n.t(`premium.field.${field}`);
  for (const group of [...rule.asked, ...rule.optional.map((field) => [field])]) {
    const given = group.filter((field) => values[field] !== undefined);
    for (const field of given)
      rows.push({ label: label(field), value: valueText(i18n, input, field, values[field] ?? '') });
    if (given.length === 0 && rule.asked.includes(group))
      rows.push({
        label: group.map(label).join(` ${i18n.t('premium.or')} `),
        value: i18n.t('premium.doc.missing'),
      });
  }
  const { photo } = values;
  const kept = input.sources.photos.some((p) => `${p.orderId}/${p.id}` === photo);
  return {
    heading: lineName(line),
    rows,
    texts: [],
    photo: photo !== undefined && kept ? photo : null,
  };
}

/** The sheet for one invoice, in the language on screen; the forms' declarations stay Dutch. */
export function premiumContent(i18n: I18n, input: PremiumInput): PremiumContent {
  const { detail, sheet, sources, settings } = input;
  const region = siteOf(sheet, sources)?.region ?? null;
  const entries = premiumEntries(detail, sheet, region);
  const forms = [
    ...new Set(
      entries.map((entry) => entry.rule.form).filter((form): form is PremiumForm => form !== null),
    ),
  ];
  const notes = premiumNotes(detail, sheet, sources, settings).map((note) => {
    const source = noteSource(note, sheet.applied);
    const text = `${i18n.t(`premium.tone.${note.tone}`)}: ${noteText(i18n, note)}`;
    return source === null ? text : `${text} (${source})`;
  });
  return {
    title: i18n.t('premium.doc.title', { number: detail.invoice.number ?? '—' }),
    sections: [
      general(i18n, input),
      ...entries.map((entry) => lineSection(i18n, input, entry)),
      ...forms.map((form) => {
        const { title, code, declarations } = PREMIUM_FORMS[form];
        return {
          heading: i18n.t('premium.doc.form', { title, code }),
          rows: [],
          texts: [i18n.t('premium.doc.formIntro'), ...declarations],
          photo: null,
        };
      }),
      ...(notes.length === 0
        ? []
        : [{ heading: i18n.t('premium.doc.notes'), rows: [], texts: notes, photo: null }]),
      {
        heading: i18n.t('premium.doc.about'),
        rows: [],
        texts: [
          i18n.t('premium.doc.disclaimer'),
          i18n.t('premium.doc.rules', { version: PREMIUM_RULES_VERSION }),
        ],
        photo: null,
      },
    ],
  };
}
