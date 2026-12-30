/**
 * The draft privacy papers (BC63, ADR 0119): what each lists for the installation's settings, and
 * what changed since the company's last draft. What Flie does not know stays a marked blank.
 */
import {
  GROUP_NAMES,
  KIND_IDS,
  KINDS,
  PAPER_TEXT,
  RECIPIENTS,
  SETTING_NAMES,
  type Group,
  type KindId,
  type PaperId,
  type PaperLanguage,
  type PrivacySettings,
} from '../pages/privacy-papers-data';

/** Who else gets personal data, outside Flie, as the company lists them. */
export interface PrivacyRecipient {
  readonly name: string;
  readonly purpose: string;
  readonly about: 'workers' | 'customers' | 'both';
  /** On the company's behalf, or for reasons of its own; null while the company does not know. */
  readonly role: 'processor' | 'own' | null;
  readonly agreementOn: string | null;
}

export interface PrivacyAnswers {
  readonly contact: string;
  readonly officer: string;
  readonly transfers: string;
  readonly duty: string;
  readonly customerDuty: string;
  readonly measures: string;
  /** Absent from an older server. */
  readonly recipients?: readonly PrivacyRecipient[];
  readonly bases: Readonly<Partial<Record<KindId, string>>>;
}

/** A piece of the paper; `todo` marks a blank the company still fills in. */
export interface Part {
  readonly text: string;
  readonly todo?: boolean;
}
export type Block =
  | { readonly type: 'lines'; readonly heading: string; readonly lines: readonly Part[] }
  | {
      readonly type: 'kinds';
      readonly heading: string;
      readonly kinds: readonly {
        readonly name: string;
        readonly rows: readonly { readonly label: string; readonly value: Part }[];
      }[];
    };
export interface Paper {
  readonly language: PaperLanguage;
  readonly title: string;
  readonly draft: string;
  readonly intro: string;
  readonly blocks: readonly Block[];
  readonly foot: string;
}

/** The kinds of records this installation keeps, or is set to keep. */
export function kindsKept(settings: PrivacySettings): KindId[] {
  return KIND_IDS.filter(
    (id) => KINDS[id].when.length === 0 || KINDS[id].when.some((key) => settings[key] === true),
  );
}

/** The groups of people there are records of; own workers and the office always count. */
function groupsPresent(settings: PrivacySettings): Set<Group> {
  const present = new Set<Group>(['own', 'office']);
  if (settings['holds.agencyWorkers'] === true) present.add('agency');
  if (settings['holds.otherWorkers'] === true) present.add('others');
  if (
    settings['holds.customers'] === true ||
    settings['holds.signatures'] === true ||
    settings['holds.acceptances'] === true ||
    settings['holds.invoices'] === true ||
    settings['holds.installedDevices'] === true ||
    settings['choice.installerNotices'] === true ||
    settings['choice.customerPayments'] === true ||
    settings['choice.afterSales'] === true ||
    settings['choice.maintenanceRegister'] === true ||
    settings['choice.letterMails'] === true ||
    settings['choice.bankruptcyFiles'] === true ||
    settings['choice.renovationLoans'] === true ||
    settings['choice.productRecalls'] === true ||
    settings['choice.workerSignature'] === true
  )
    present.add('customers');
  if (
    settings['holds.counterparties'] === true ||
    settings['choice.bankruptcyFiles'] === true ||
    settings['choice.paymentHolds'] === true
  )
    present.add('traders');
  return present;
}

/** Whose data each paper is about; the processing record names everyone. */
const ABOUT: Readonly<Record<PaperId, readonly Group[]>> = {
  record: ['own', 'agency', 'others', 'customers', 'traders', 'office'],
  workers: ['own'],
  others: ['agency', 'others', 'traders'],
  customers: ['customers'],
};

const list = (items: readonly string[], language: PaperLanguage): string =>
  new Intl.ListFormat(language, { type: 'conjunction' }).format(items);

function kept(id: KindId, settings: PrivacySettings, language: PaperLanguage): string {
  const text = PAPER_TEXT[language];
  const { periods, fixed } = KINDS[id];
  return [
    ...(fixed === undefined ? [] : [fixed[language]]),
    ...periods.flatMap(({ setting, unit, from, when }) => {
      if (when !== undefined && settings[when] !== true) return [];
      const value = settings[setting];
      return typeof value === 'number'
        ? `${unit === 'years' ? text.years(value) : text.days(value)} ${from[language]}`
        : `${text.unset} (${from[language]})`;
    }),
  ].join('; ');
}

/** The company's own recipients on a paper; the processing record names all, with their role. */
function ownRecipients(
  id: PaperId,
  recipients: readonly PrivacyRecipient[],
  language: PaperLanguage,
): Part[] {
  const text = PAPER_TEXT[language];
  const shown = recipients.filter(
    ({ about }) =>
      id === 'record' || about === 'both' || about === (id === 'customers' ? id : 'workers'),
  );
  if (shown.length === 0) return [{ text: text.todo.recipients, todo: true }];
  return shown.flatMap(({ name, purpose, role, agreementOn }): Part[] => {
    const line = `${name}: ${purpose}`;
    if (id !== 'record') return [{ text: line }];
    if (role !== 'processor')
      return [
        { text: role === null ? line : `${line} (${text.ownPurposes})` },
        ...(role === null ? [{ text: text.roleTodo(name), todo: true }] : []),
      ];
    if (agreementOn === null)
      return [
        { text: `${line} (${text.processor})` },
        { text: text.agreementTodo(name), todo: true },
      ];
    const day = new Intl.DateTimeFormat(`${language}-BE`, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${agreementOn}T00:00:00Z`));
    return [{ text: `${line} (${text.processor}, ${text.agreement(day)})` }];
  });
}

export function writePaper(
  id: PaperId,
  language: PaperLanguage,
  company: string,
  settings: PrivacySettings,
  answers: PrivacyAnswers,
): Paper {
  const text = PAPER_TEXT[language];
  const blank = (answer: string | undefined, todo: keyof typeof text.todo): Part =>
    (answer ?? '') === '' ? { text: text.todo[todo], todo: true } : { text: answer ?? '' };
  const lines = (heading: string, parts: readonly Part[]): Block => ({
    type: 'lines',
    heading,
    lines: parts,
  });
  const present = groupsPresent(settings);
  const about = ABOUT[id].filter((group) => present.has(group));
  const kinds = kindsKept(settings).filter((kind) =>
    KINDS[kind].groups.some((group) => about.includes(group)),
  );
  const title = text.titles[id];
  const base = { language, title, draft: text.draft, foot: text.foot };
  if (kinds.length === 0) return { ...base, intro: text.nobody, blocks: [] };
  return {
    ...base,
    intro: text.intro[id],
    blocks: [
      lines(text.controller, [{ text: company }]),
      lines(text.contact, [blank(answers.contact, 'contact')]),
      lines(text.officer, [blank(answers.officer, 'officer')]),
      ...(id === 'others' ? [lines(text.source, [{ text: text.sourceText }])] : []),
      ...(id === 'customers' ? [lines(text.source, [{ text: text.customerSource }])] : []),
      {
        type: 'kinds',
        heading: text.kinds,
        kinds: kinds.map((kind) => {
          const info = KINDS[kind];
          const groups = info.groups.filter((group) => about.includes(group));
          const extra = (info.extra ?? []).filter(({ when }) => settings[when] === true);
          return {
            name: info.name[language],
            rows: [
              ...(id === 'workers' || id === 'customers'
                ? []
                : [
                    {
                      label: text.people,
                      value: {
                        text: list(
                          groups.map((group) => GROUP_NAMES[group][language]),
                          language,
                        ),
                      },
                    },
                  ]),
              {
                label: text.data,
                value: {
                  text: [info.data[language], ...extra.map(({ data }) => data[language])].join(
                    '; ',
                  ),
                },
              },
              { label: text.purpose, value: { text: info.purpose[language] } },
              { label: text.basis, value: blank(answers.bases[kind], 'basis') },
              { label: text.kept, value: { text: kept(kind, settings, language) } },
            ],
          };
        }),
      },
      lines(text.recipients, [
        {
          text: list(
            RECIPIENTS.filter(
              ({ when, workersOnly }) =>
                (when === null || settings[when] === true) &&
                !(id === 'customers' && workersOnly === true),
            ).map(({ name }) => name[language]),
            language,
          ),
        },
        { text: id === 'customers' ? text.customerRecipientsNote : text.recipientsNote },
        ...ownRecipients(id, answers.recipients ?? [], language),
      ]),
      lines(text.transfers, [blank(answers.transfers, 'transfers')]),
      ...(id === 'record'
        ? [lines(text.measures, [{ text: text.measuresFlie }, blank(answers.measures, 'measures')])]
        : [
            ...(id === 'workers' ? [lines(text.duty, [blank(answers.duty, 'duty')])] : []),
            ...(id === 'customers'
              ? [lines(text.duty, [blank(answers.customerDuty, 'duty')])]
              : []),
            lines(text.rights, [
              ...text.rightsText.map((line) => ({ text: line })),
              { text: text.automated },
            ]),
          ]),
    ],
  };
}

const KIND_OF_HOLDS: Readonly<Record<string, KindId>> = {
  identifiers: 'identifiers',
  photos: 'photos',
  signatures: 'signatures',
  acceptances: 'acceptances',
  receipts: 'receipts',
  purchases: 'purchases',
  mileage: 'mileage',
  vehicles: 'vehicles',
  payRecords: 'pay-records',
  safety: 'safety',
  accidents: 'accidents',
  dossier: 'dossier',
  attendance: 'attendance',
  customers: 'customers',
  invoices: 'invoices',
  installedDevices: 'installed-devices',
  counterparties: 'counterparties',
  messages: 'messages',
  agents: 'agents',
  privacyLog: 'privacy-log',
};

export interface SettingChange {
  readonly key: string;
  /** In the asked language; null for a setting this version has no words for. */
  readonly name: string | null;
  readonly before: boolean | number | string | null;
  readonly after: boolean | number | string | null;
}

/** What differs between the settings of the last draft and today's; null and missing are equal. */
export function changesSince(
  draft: PrivacySettings,
  now: PrivacySettings,
  language: PaperLanguage,
): SettingChange[] {
  return [...new Set([...Object.keys(now), ...Object.keys(draft)])]
    .map((key) => {
      const [group, name = ''] = key.split('.');
      const kind = group === 'holds' ? KIND_OF_HOLDS[name] : undefined;
      return {
        key,
        name:
          SETTING_NAMES[key]?.[language] ??
          (kind === undefined ? null : KINDS[kind].name[language]),
        before: draft[key] ?? null,
        after: now[key] ?? null,
      };
    })
    .filter(({ before, after }) => before !== after);
}

const escape = (text: string): string =>
  text.replace(/[&<>"]/g, (c) => `&#${String(c.charCodeAt(0))};`);

/** The paper as one file a word processor opens, so the company can complete it. */
export function paperHtml(paper: Paper): string {
  const part = ({ text, todo }: Part): string =>
    todo === true ? `<mark>[${escape(text)}]</mark>` : escape(text).replace(/\n/g, '<br>');
  const blocks = paper.blocks.map((block) =>
    block.type === 'lines'
      ? `<h2>${escape(block.heading)}</h2>\n${block.lines.map((line) => `<p>${part(line)}</p>`).join('\n')}`
      : `<h2>${escape(block.heading)}</h2>\n${block.kinds
          .map(
            (kind) =>
              `<h3>${escape(kind.name)}</h3>\n<ul>\n${kind.rows
                .map((row) => `<li><strong>${escape(row.label)}:</strong> ${part(row.value)}</li>`)
                .join('\n')}\n</ul>`,
          )
          .join('\n')}`,
  );
  return `<!doctype html>
<html lang="${paper.language}">
<head><meta charset="utf-8"><title>${escape(paper.title)}</title></head>
<body>
<p><strong>${escape(paper.draft)}</strong></p>
<h1>${escape(paper.title)}</h1>
<p>${escape(paper.intro)}</p>
${blocks.join('\n')}
<p><small>${escape(paper.foot)}</small></p>
</body>
</html>
`;
}
