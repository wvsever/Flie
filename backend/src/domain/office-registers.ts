/**
 * The office's plain registers (ADRs 0137 to 0140): the company's papers and yearly tasks (BC67),
 * tools and things handed to workers (BC72), damage and theft files (BC73) and what is on board of
 * a vehicle (BC78); the company's own buildings, pay days and fire file (ADRs 0230 to 0233); and
 * finished works kept as references (BC114). Each is a list of lines an administrator types,
 * changes and removes, so each is
 * described once here: its table, its fields and what may stand in them. A rule that spans fields
 * is the register's `check`. Pure data and functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { HEADCOUNT_LINES } from './headcount';
import { isDayOfLine, isPayLine, PAY_LINES } from './pay-days';
import { RECOGNITION_CATEGORIES } from './recognitions';
import { addDays } from './timesheets';
import { textLine } from './site-safety-records';

export type RegisterValue = string | number | null;
export type RegisterFields = Readonly<Record<string, RegisterValue>>;

export type FieldSpec =
  | { readonly type: 'text'; readonly max: number; readonly required?: true; readonly lines?: true }
  /** `past` refuses a day after today: it records what happened. */
  | { readonly type: 'day'; readonly required?: true; readonly past?: true }
  | { readonly type: 'time' }
  | { readonly type: 'choice'; readonly values: readonly string[]; readonly required?: true }
  | {
      readonly type: 'number';
      readonly min: number;
      readonly max: number;
      readonly required?: true;
    }
  /** The id of another record; the database refuses one that does not exist. */
  | { readonly type: 'id'; readonly required?: true };

type Problem = readonly [field: string, reason: string];

export interface RegisterSpec {
  readonly table: string;
  /** The type of its audit events, which name the line and `audit`, never what was typed. */
  readonly resource: string;
  /** Each field with its column. */
  readonly fields: Readonly<Record<string, FieldSpec & { readonly column: string }>>;
  /** Fields whose value an audit event may hold: a kind or a day. */
  readonly audit: readonly string[];
  readonly order: string;
  /** It only bounds the listing. */
  readonly max: number;
  /** The company choice without which nothing is listed, added or changed. */
  readonly choice?: 'workerItems' | 'headcountNotice' | 'preventionContacts';
  /** Keeps where a line was before, in `tool_places` (BC72). */
  readonly keepsPlaces?: true;
  readonly check?: (fields: RegisterFields) => Problem | null;
}

/** Refuses a pair of days in the wrong order; either may be missing. */
const ordered = (
  fields: RegisterFields,
  pairs: readonly (readonly [first: string, last: string])[],
): Problem | null => {
  for (const [first, last] of pairs) {
    const [a, b] = [fields[first], fields[last]];
    if (typeof a === 'string' && typeof b === 'string' && b < a) return [last, 'order'];
  }
  return null;
};

/**
 * Own equipment abroad that came back in parts (BC122): `earlierReturns` holds the parts before the
 * last, as '2027-02-10: 2; 2027-02-20: 1'. The days run on from the day it left to the last return,
 * and at least one came back that last day, because the line's quantity counts all parts.
 */
function earlierReturns(fields: RegisterFields): Problem | null {
  const { earlierReturns: text, returnedOn } = fields;
  if (typeof text !== 'string') return null;
  if (typeof returnedOn !== 'string') return ['returnedOn', 'required'];
  let before = String(fields['leftOn']);
  let count = 0;
  for (const part of text.split('; ')) {
    const [, day = '', quantity = ''] = /^(\d{4}-\d\d-\d\d): ([1-9]\d{0,3})$/.exec(part) ?? [];
    if (!isLocalDate(day)) return ['earlierReturns', 'date'];
    if (day < before) return ['earlierReturns', 'order'];
    before = day;
    count += Number(quantity);
  }
  if (returnedOn < before) return ['returnedOn', 'order'];
  return count < Number(fields['returnedQuantity'] ?? fields['quantity'])
    ? null
    : ['returnedQuantity', 'order'];
}

/** The yearly lines Flie lists itself (BC67); the page explains each. */
export const OFFICE_LINES = [
  'replacement-days',
  'training-plan',
  'action-plan',
  'prevention-report',
] as const;

/** Whether the day exists in some year: 29 February does. */
const existsInYear = (month: number, day: number): boolean =>
  isLocalDate(`2024-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`);

/** What a vehicle can cost (BC45, ADR 0215); fuel includes charging. */
export const VEHICLE_COST_KINDS = [
  'fuel',
  'service',
  'tyres',
  'insurance',
  'tax',
  'inspection',
  'lease',
  'other',
] as const;

/** What comes back at an own building (BC100); the last three belong to its fire file (BC120). */
export const PREMISE_CHECK_KINDS = [
  'tank',
  'separator',
  'declaration',
  'soil',
  'other',
  'extinguishers',
  'heating',
  'electricity',
] as const;

/** The eleven parts of the fire prevention file: Code on well-being at work, art. III.3-24. */
export const FIRE_PARTS = [
  'risk-analysis',
  'fire-service',
  'procedures',
  'evacuation-plan',
  'intervention-file',
  'exercise-findings',
  'equipment-list',
  'check-days',
  'derogations',
  'advice',
  'information',
] as const;

/** The EU states beside Belgium: goods taken there and back are on the list for VAT, not at customs. */
export const OTHER_EU_COUNTRIES = [
  ...['AT', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE'],
  ...['IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'],
  // Northern Ireland counts as a member state for goods (VAT Code, art. 1, § 3bis).
  'XI',
] as const;

export const REGISTERS = {
  companyPapers: {
    table: 'company_papers',
    resource: 'company-paper',
    fields: {
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['insurance', 'lease', 'recognition', 'contract', 'permit', 'other'],
        required: true,
      },
      name: { column: 'name', type: 'text', max: 100, required: true },
      otherParty: { column: 'other_party', type: 'text', max: 100 },
      reference: { column: 'reference', type: 'text', max: 60 },
      startsOn: { column: 'starts_on', type: 'day' },
      endsOn: { column: 'ends_on', type: 'day' },
      noticeBy: { column: 'notice_by', type: 'day' },
      keptAt: { column: 'kept_place', type: 'text', max: 100 },
      closedOn: { column: 'closed_on', type: 'day', past: true },
      replacesId: { column: 'replaces_id', type: 'id' },
    },
    audit: ['kind', 'endsOn', 'noticeBy'],
    order: "COALESCE(notice_by, ends_on, '9999'), name COLLATE NOCASE, id",
    max: 1000,
    check: (fields) =>
      ordered(fields, [
        ['startsOn', 'endsOn'],
        ['noticeBy', 'endsOn'],
      ]),
  },
  /** Who was sent a copy of a paper: they may ask for the next one too. */
  paperCopies: {
    table: 'company_paper_copies',
    resource: 'company-paper-copy',
    fields: {
      paperId: { column: 'paper_id', type: 'id', required: true },
      sentTo: { column: 'sent_to', type: 'text', max: 160, required: true },
      sentOn: { column: 'sent_on', type: 'day', past: true },
    },
    audit: ['paperId', 'sentOn'],
    order: 'sent_on DESC, created_at DESC, id',
    max: 5000,
  },
  officeTasks: {
    table: 'office_tasks',
    resource: 'office-task',
    fields: {
      name: { column: 'name', type: 'text', max: 100, required: true },
      dueMonth: { column: 'due_month', type: 'number', min: 1, max: 12 },
      dueDay: { column: 'due_day', type: 'number', min: 1, max: 31 },
      firstYear: { column: 'first_year', type: 'number', min: 2020, max: 2100, required: true },
      lastYear: { column: 'last_year', type: 'number', min: 2020, max: 2100 },
    },
    audit: ['firstYear', 'lastYear'],
    order: 'COALESCE(due_month, 13), COALESCE(due_day, 32), name COLLATE NOCASE, id',
    max: 200,
    check: ({ dueMonth, dueDay, firstYear, lastYear }) => {
      if ((dueMonth === null) !== (dueDay === null)) return ['dueDay', 'required'];
      if (
        typeof dueMonth === 'number' &&
        typeof dueDay === 'number' &&
        !existsInYear(dueMonth, dueDay)
      )
        return ['dueDay', 'date'];
      return lastYear !== null && Number(lastYear) < Number(firstYear)
        ? ['lastYear', 'order']
        : null;
    },
  },
  /** The day the company chose for one of Flie's own lines. */
  officeLineDays: {
    table: 'office_line_days',
    resource: 'office-line-day',
    fields: {
      line: { column: 'line', type: 'choice', values: OFFICE_LINES, required: true },
      dueMonth: { column: 'due_month', type: 'number', min: 1, max: 12, required: true },
      dueDay: { column: 'due_day', type: 'number', min: 1, max: 31, required: true },
      firstYear: { column: 'first_year', type: 'number', min: 2020, max: 2100, required: true },
    },
    audit: ['line', 'dueMonth', 'dueDay', 'firstYear'],
    order: 'due_month, due_day, id',
    max: OFFICE_LINES.length,
    check: ({ dueMonth, dueDay }) =>
      existsInYear(Number(dueMonth), Number(dueDay)) ? null : ['dueDay', 'date'],
  },
  officeTicks: {
    table: 'office_ticks',
    resource: 'office-tick',
    fields: {
      year: { column: 'year', type: 'number', min: 2020, max: 2100, required: true },
      line: { column: 'line', type: 'choice', values: OFFICE_LINES },
      taskId: { column: 'task_id', type: 'id' },
      outcome: {
        column: 'outcome',
        type: 'choice',
        values: ['done', 'not-needed'],
        required: true,
      },
      doneOn: { column: 'done_on', type: 'day', required: true, past: true },
      proof: { column: 'proof', type: 'text', max: 160 },
    },
    audit: ['year', 'line', 'outcome'],
    order: 'year DESC, done_on, id',
    max: 5000,
    check: ({ line, taskId }) =>
      (line === null) === (taskId === null) ? ['line', 'one-of'] : null,
  },
  tools: {
    table: 'tools',
    resource: 'tool',
    fields: {
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['machine', 'tool', 'scaffold', 'container', 'other'],
        required: true,
      },
      name: { column: 'name', type: 'text', max: 80, required: true },
      identifier: { column: 'identifier', type: 'text', max: 40 },
      ownership: {
        column: 'ownership',
        type: 'choice',
        values: ['own', 'hired', 'leased'],
        required: true,
      },
      owner: { column: 'owner', type: 'text', max: 80 },
      worksiteId: { column: 'worksite_id', type: 'id' },
      vehicleId: { column: 'vehicle_id', type: 'id' },
      placedOn: { column: 'placed_on', type: 'day', past: true },
      hiredOn: { column: 'hired_on', type: 'day' },
      hireEndsOn: { column: 'hire_ends_on', type: 'day' },
      dayCostCents: { column: 'day_cost_cents', type: 'number', min: 0, max: 100_000_000 },
      goneOn: { column: 'gone_on', type: 'day', past: true },
      conformity: {
        column: 'conformity',
        type: 'choice',
        values: ['yes', 'no', 'unknown'],
        required: true,
      },
      conformityPlace: { column: 'conformity_place', type: 'text', max: 100 },
      nextInspectionOn: { column: 'next_inspection_on', type: 'day' },
    },
    audit: ['kind', 'ownership', 'hireEndsOn', 'goneOn'],
    order: 'gone_on IS NOT NULL, name COLLATE NOCASE, id',
    max: 2000,
    keepsPlaces: true,
    check: (fields) => {
      if (fields['worksiteId'] !== null && fields['vehicleId'] !== null)
        return ['vehicleId', 'one-of'];
      if (fields['ownership'] === 'own')
        for (const field of ['owner', 'hiredOn', 'hireEndsOn', 'dayCostCents'])
          if (fields[field] !== null) return [field, 'not-allowed'];
      return ordered(fields, [
        ['hiredOn', 'hireEndsOn'],
        ['hiredOn', 'goneOn'],
      ]);
    },
  },
  workerItems: {
    table: 'worker_items',
    resource: 'worker-item',
    fields: {
      workerId: { column: 'worker_id', type: 'id', required: true },
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['protective', 'clothing', 'key', 'phone', 'tool', 'badge', 'other'],
        required: true,
      },
      name: { column: 'name', type: 'text', max: 80, required: true },
      identifier: { column: 'identifier', type: 'text', max: 40 },
      quantity: { column: 'quantity', type: 'number', min: 1, max: 999, required: true },
      givenOn: { column: 'given_on', type: 'day', required: true, past: true },
      returnedOn: { column: 'returned_on', type: 'day', past: true },
    },
    audit: ['kind'],
    order: 'given_on DESC, name COLLATE NOCASE, id',
    max: 5000,
    choice: 'workerItems',
    check: (fields) => ordered(fields, [['givenOn', 'returnedOn']]),
  },
  damageFiles: {
    table: 'damage_files',
    resource: 'damage-file',
    fields: {
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['damage', 'theft', 'vandalism', 'weather', 'other'],
        required: true,
      },
      happenedOn: { column: 'happened_on', type: 'day', required: true, past: true },
      happenedAt: { column: 'happened_at', type: 'time' },
      place: { column: 'place', type: 'text', max: 160, required: true },
      description: { column: 'description', type: 'text', max: 1500, required: true, lines: true },
      worksiteId: { column: 'worksite_id', type: 'id' },
      vehicleId: { column: 'vehicle_id', type: 'id' },
      toolId: { column: 'tool_id', type: 'id' },
      paperId: { column: 'paper_id', type: 'id' },
      policeReference: { column: 'police_reference', type: 'text', max: 60 },
      claimNumber: { column: 'claim_number', type: 'text', max: 60 },
      reportBy: { column: 'report_by', type: 'day' },
      reportedOn: { column: 'reported_on', type: 'day', past: true },
      answerBy: { column: 'answer_by', type: 'day' },
      estimatedCents: { column: 'estimated_cents', type: 'number', min: 0, max: 10_000_000_000 },
      ownShareCents: { column: 'own_share_cents', type: 'number', min: 0, max: 10_000_000_000 },
      paidCents: { column: 'paid_cents', type: 'number', min: 0, max: 10_000_000_000 },
      closedOn: { column: 'closed_on', type: 'day', past: true },
    },
    audit: ['kind', 'happenedOn', 'closedOn'],
    order: 'closed_on IS NOT NULL, happened_on DESC, id',
    max: 1000,
    check: (fields) =>
      ordered(
        fields,
        ['reportBy', 'reportedOn', 'answerBy', 'closedOn'].map((day) => ['happenedOn', day]),
      ),
  },
  vehicleLoads: {
    table: 'vehicle_loads',
    resource: 'vehicle-load',
    fields: {
      vehicleId: { column: 'vehicle_id', type: 'id', required: true },
      productId: { column: 'product_id', type: 'id', required: true },
      packages: { column: 'packages', type: 'number', min: 1, max: 9999, required: true },
      amountThousandths: {
        column: 'amount_thousandths',
        type: 'number',
        min: 1,
        max: 100_000_000,
        required: true,
      },
      unit: { column: 'unit', type: 'choice', values: ['l', 'kg'], required: true },
      countedOn: { column: 'counted_on', type: 'day', required: true, past: true },
    },
    audit: ['vehicleId', 'productId'],
    order: 'vehicle_id, created_at, id',
    max: 2000,
  },
  /** Own tools and machines sent to a site in another EU country: the list for VAT (BC122, ADR 0249). */
  equipmentAbroad: {
    table: 'equipment_abroad',
    resource: 'equipment-abroad',
    fields: {
      number: { column: 'number', type: 'number', min: 1, max: 999_999, required: true },
      toolId: { column: 'tool_id', type: 'id' },
      worksiteId: { column: 'worksite_id', type: 'id' },
      leftOn: { column: 'left_on', type: 'day', required: true, past: true },
      country: { column: 'country', type: 'choice', values: OTHER_EU_COUNTRIES, required: true },
      recipient: { column: 'recipient', type: 'text', max: 200, required: true },
      vatNumber: { column: 'vat_number', type: 'text', max: 20 },
      name: { column: 'name', type: 'text', max: 80, required: true },
      identifier: { column: 'identifier', type: 'text', max: 40 },
      quantity: { column: 'quantity', type: 'number', min: 1, max: 9999, required: true },
      valueCents: { column: 'value_cents', type: 'number', min: 0, max: 100_000_000_000 },
      document: { column: 'document', type: 'text', max: 60 },
      returnedOn: { column: 'returned_on', type: 'day', past: true },
      returnedQuantity: { column: 'returned_quantity', type: 'number', min: 0, max: 9999 },
      earlierReturns: { column: 'earlier_returns', type: 'text', max: 400 },
      notReturned: { column: 'not_returned', type: 'text', max: 160 },
      invoices: { column: 'invoices', type: 'text', max: 160 },
    },
    audit: ['number', 'country'],
    order: 'number DESC, id',
    max: 5000,
    check: (fields) => {
      const back = fields['returnedQuantity'];
      const left = fields['quantity'];
      if (typeof back === 'number' && typeof left === 'number') {
        if (back > left) return ['returnedQuantity', 'order'];
        if (back > 0 && fields['returnedOn'] === null) return ['returnedOn', 'required'];
      }
      return ordered(fields, [['leftOn', 'returnedOn']]) ?? earlierReturns(fields);
    },
  },
  vehicleCosts: {
    table: 'vehicle_costs',
    resource: 'vehicle-cost',
    fields: {
      vehicleId: { column: 'vehicle_id', type: 'id', required: true },
      kind: { column: 'kind', type: 'choice', values: VEHICLE_COST_KINDS, required: true },
      // Left out, or on a line from before migration 0358: a cost.
      entry: { column: 'entry', type: 'choice', values: ['cost', 'credit'] },
      costOn: { column: 'cost_on', type: 'day', required: true, past: true },
      amountCents: {
        column: 'amount_cents',
        type: 'number',
        min: 0,
        max: 100_000_000,
        required: true,
      },
      reading: { column: 'reading', type: 'number', min: 0, max: 999_999 },
      note: { column: 'note', type: 'text', max: 100 },
    },
    audit: ['vehicleId', 'kind'],
    order: 'cost_on DESC, created_at DESC, id',
    max: 10_000,
  },
  /** Which vehicle a fuel card belongs to (BC45): a fingerprint made in the browser, not the number. */
  vehicleCards: {
    table: 'vehicle_cards',
    resource: 'vehicle-card',
    fields: {
      vehicleId: { column: 'vehicle_id', type: 'id', required: true },
      fingerprint: { column: 'fingerprint', type: 'text', max: 64, required: true },
    },
    audit: ['vehicleId'],
    order: 'created_at, id',
    max: 1000,
  },
  /** Our own yards, workshops and offices (BC100, ADR 0230). A count left empty is not known. */
  ownPremises: {
    table: 'own_premises',
    resource: 'own-premise',
    fields: {
      name: { column: 'name', type: 'text', max: 80, required: true },
      region: {
        column: 'region',
        type: 'choice',
        values: ['flanders', 'brussels', 'wallonia'],
        required: true,
      },
      paperId: { column: 'paper_id', type: 'id' },
      vehicleCount: { column: 'vehicle_count', type: 'number', min: 0, max: 9_999 },
      dieselKg: { column: 'diesel_kg', type: 'number', min: 0, max: 999_999 },
      dieselFlame: { column: 'diesel_flame', type: 'choice', values: ['yes', 'no'] },
      gasLitres: { column: 'gas_litres', type: 'number', min: 0, max: 999_999 },
      smallPacks: { column: 'small_packs', type: 'number', min: 0, max: 999_999 },
      compressorWatts: { column: 'compressor_watts', type: 'number', min: 0, max: 99_999_999 },
      woodWatts: { column: 'wood_watts', type: 'number', min: 0, max: 99_999_999 },
      closedOn: { column: 'closed_on', type: 'day', past: true },
    },
    audit: ['region', 'closedOn'],
    order: 'closed_on IS NOT NULL, name COLLATE NOCASE, id',
    max: 100,
  },
  premiseChecks: {
    table: 'premise_checks',
    resource: 'premise-check',
    fields: {
      premiseId: { column: 'premise_id', type: 'id', required: true },
      kind: { column: 'kind', type: 'choice', values: PREMISE_CHECK_KINDS, required: true },
      name: { column: 'name', type: 'text', max: 80 },
      lastOn: { column: 'last_on', type: 'day', past: true },
      nextOn: { column: 'next_on', type: 'day' },
      note: { column: 'note', type: 'text', max: 200 },
    },
    audit: ['premiseId', 'kind', 'lastOn', 'nextOn'],
    order: 'last_on IS NOT NULL, last_on DESC, created_at DESC, id',
    max: 2000,
    check: (fields) =>
      fields['lastOn'] === null && fields['nextOn'] === null
        ? ['nextOn', 'required']
        : ordered(fields, [['lastOn', 'nextOn']]),
  },
  /** Which of the company's pay days Flie reminds of (BC105, ADR 0231); none by default. */
  payLines: {
    table: 'pay_lines',
    resource: 'pay-line',
    fields: {
      line: { column: 'line', type: 'choice', values: PAY_LINES, required: true },
      firstOn: { column: 'first_on', type: 'day', required: true },
    },
    audit: ['line', 'firstOn'],
    order: 'line, id',
    max: PAY_LINES.length,
    check: ({ firstOn }) => (String(firstOn) < '2020-01-01' ? ['firstOn', 'range'] : null),
  },
  payDays: {
    table: 'pay_days',
    resource: 'pay-day',
    fields: {
      kind: {
        column: 'kind',
        type: 'choice',
        values: [...PAY_LINES, 'plan', 'other'],
        required: true,
      },
      dueOn: { column: 'due_on', type: 'day', required: true },
      amountCents: { column: 'amount_cents', type: 'number', min: 0, max: 10_000_000_000 },
      outcome: { column: 'outcome', type: 'choice', values: ['done', 'not-needed'] },
      doneOn: { column: 'done_on', type: 'day', past: true },
      note: { column: 'note', type: 'text', max: 100 },
    },
    audit: ['kind', 'dueOn', 'outcome'],
    order: 'due_on DESC, kind, id',
    max: 5000,
    check: ({ kind, dueOn, outcome, doneOn }) => {
      if ((outcome === null) !== (doneOn === null)) return ['doneOn', 'required'];
      return isPayLine(kind) && !isDayOfLine(kind, String(dueOn)) ? ['dueOn', 'not-allowed'] : null;
    },
  },
  /** What the office arranged when the company neared 20 or 50 people (BC115, ADR 0232). */
  headcountTicks: {
    table: 'headcount_ticks',
    resource: 'headcount-tick',
    fields: {
      line: { column: 'line', type: 'choice', values: HEADCOUNT_LINES, required: true },
      outcome: {
        column: 'outcome',
        type: 'choice',
        values: ['done', 'not-needed'],
        required: true,
      },
      doneOn: { column: 'done_on', type: 'day', required: true, past: true },
      note: { column: 'note', type: 'text', max: 160 },
    },
    audit: ['line', 'outcome'],
    order: 'line, id',
    max: HEADCOUNT_LINES.length,
    choice: 'headcountNotice',
  },
  /** Where each part of a building's fire prevention file is (BC120, ADR 0233). */
  fireParts: {
    table: 'fire_parts',
    resource: 'fire-part',
    fields: {
      premiseId: { column: 'premise_id', type: 'id', required: true },
      part: { column: 'part', type: 'choice', values: FIRE_PARTS, required: true },
      keptAt: { column: 'kept_place', type: 'text', max: 160 },
      updatedOn: { column: 'updated_on', type: 'day', past: true },
      notForUs: { column: 'not_for_us', type: 'text', max: 200 },
    },
    audit: ['premiseId', 'part'],
    order: 'premise_id, part, id',
    max: 100 * FIRE_PARTS.length,
    check: ({ keptAt, updatedOn, notForUs }) =>
      (keptAt === null) === (notForUs === null)
        ? ['notForUs', 'one-of']
        : notForUs !== null && updatedOn !== null
          ? ['updatedOn', 'not-allowed']
          : null,
  },
  /** Evacuation exercises (BC120): how many people, never who. */
  fireDrills: {
    table: 'fire_drills',
    resource: 'fire-drill',
    fields: {
      premiseId: { column: 'premise_id', type: 'id', required: true },
      heldOn: { column: 'held_on', type: 'day', required: true, past: true },
      minutes: { column: 'minutes', type: 'number', min: 0, max: 600 },
      people: { column: 'people', type: 'number', min: 0, max: 9_999 },
      findings: { column: 'findings', type: 'text', max: 1500, lines: true },
    },
    audit: ['premiseId', 'heldOn'],
    order: 'held_on DESC, created_at DESC, id',
    max: 1000,
  },
  projectReferences: {
    table: 'project_references',
    resource: 'project-reference',
    fields: {
      projectId: { column: 'project_id', type: 'id' },
      title: { column: 'title', type: 'text', max: 120, required: true },
      client: { column: 'client', type: 'text', max: 120 },
      category: { column: 'category', type: 'choice', values: RECOGNITION_CATEGORIES },
      amountCents: {
        column: 'amount_cents',
        type: 'number',
        min: 1,
        max: 100_000_000_000,
        required: true,
      },
      shareBasisPoints: { column: 'share_basis_points', type: 'number', min: 1, max: 10_000 },
      startedOn: { column: 'started_on', type: 'day', past: true },
      endedOn: { column: 'ended_on', type: 'day', required: true, past: true },
      certificateAskedOn: { column: 'certificate_asked_on', type: 'day', past: true },
      certificateReceivedOn: { column: 'certificate_received_on', type: 'day', past: true },
    },
    audit: ['projectId'],
    order: 'ended_on DESC, title, id',
    max: 2000,
    check: (fields) =>
      ordered(fields, [
        ['startedOn', 'endedOn'],
        ['certificateAskedOn', 'certificateReceivedOn'],
      ]),
  },
  /** Extra days asked of a customer about the term of a contract (BC97, ADR 0222). */
  termRequests: {
    table: 'project_term_requests',
    resource: 'term-request',
    fields: {
      projectId: { column: 'project_id', type: 'id', required: true },
      askedOn: { column: 'asked_on', type: 'day', required: true, past: true },
      days: { column: 'days', type: 'number', min: 1, max: 3650, required: true },
      reason: { column: 'reason', type: 'text', max: 1000, lines: true },
      // 0 when the customer refused; empty while there is no answer.
      agreedDays: { column: 'agreed_days', type: 'number', min: 0, max: 3650 },
      answeredOn: { column: 'answered_on', type: 'day', past: true },
      // The extra work it is about (ADR 0163), by its quotation.
      extraId: { column: 'extra_id', type: 'id' },
    },
    audit: ['projectId'],
    order: 'asked_on DESC, created_at DESC, id',
    max: 2000,
    check: (fields) => {
      const { agreedDays, answeredOn } = fields;
      if ((agreedDays === null) !== (answeredOn === null))
        return [agreedDays === null ? 'agreedDays' : 'answeredOn', 'required'];
      return ordered(fields, [['askedOn', 'answeredOn']]);
    },
  },
  /** The bill of the external prevention service, one line per year (BC107, ADR 0234). */
  preventionServiceYears: {
    table: 'prevention_service_years',
    resource: 'prevention-service-year',
    fields: {
      year: { column: 'year', type: 'number', min: 2020, max: 2100, required: true },
      tariffGroup: { column: 'tariff_group', type: 'number', min: 1, max: 5 },
      rateCents: { column: 'rate_cents', type: 'number', min: 1, max: 100_000 },
      billedCents: { column: 'billed_cents', type: 'number', min: 0, max: 100_000_000 },
      invoiceNumber: { column: 'invoice_number', type: 'text', max: 60 },
      ownAdviser: { column: 'own_adviser', type: 'choice', values: ['yes', 'no'] },
      visitedOn: { column: 'visited_on', type: 'day', past: true },
    },
    audit: ['year'],
    order: 'year DESC, id',
    max: 100,
  },
  /** When the notice about the company doctor was printed (BC110, ADR 0235). */
  preventionNotices: {
    table: 'prevention_notices',
    resource: 'prevention-notice',
    fields: {
      printedOn: { column: 'printed_on', type: 'day', required: true, past: true },
      contacts: { column: 'contacts', type: 'text', max: 16, required: true },
    },
    audit: ['printedOn'],
    order: 'printed_on DESC, created_at DESC, id',
    max: 200,
    choice: 'preventionContacts',
  },
  /** What the work rules were ticked to hold (BC108, ADR 0236); the browser has the list. */
  workRulesItems: {
    table: 'work_rules_items',
    resource: 'work-rules-item',
    fields: {
      item: { column: 'item', type: 'text', max: 40, required: true },
      answer: {
        column: 'answer',
        type: 'choice',
        values: ['yes', 'no', 'not-needed'],
        required: true,
      },
      checkedOn: { column: 'checked_on', type: 'day', required: true, past: true },
    },
    audit: ['answer', 'checkedOn'],
    order: 'item, id',
    max: 100,
  },
  /** Changes of the work rules with their dates (BC108). */
  workRulesChanges: {
    table: 'work_rules_changes',
    resource: 'work-rules-change',
    fields: {
      name: { column: 'name', type: 'text', max: 100, required: true },
      procedure: {
        column: 'procedure',
        type: 'choice',
        values: ['posting', 'exempt'],
        required: true,
      },
      postedOn: { column: 'posted_on', type: 'day' },
      remarks: { column: 'remarks', type: 'choice', values: ['yes', 'no'] },
      startsOn: { column: 'starts_on', type: 'day' },
      sentOn: { column: 'sent_on', type: 'day', past: true },
      handedOn: { column: 'handed_on', type: 'day', past: true },
    },
    audit: ['procedure', 'postedOn', 'startsOn', 'sentOn'],
    order: 'COALESCE(starts_on, posted_on) DESC, created_at DESC, id',
    max: 500,
    check: ({ procedure, postedOn, remarks, startsOn }) => {
      if (procedure === 'posting' && postedOn === null) return ['postedOn', 'required'];
      if (procedure === 'exempt' && startsOn === null) return ['startsOn', 'required'];
      // Posted, it takes effect on the fifteenth day after (art. 12); after a remark, on the day the
      // conciliation or the joint committee gives.
      const wait = procedure === 'posting' && remarks !== 'yes' ? 15 : 0;
      return typeof postedOn === 'string' &&
        typeof startsOn === 'string' &&
        startsOn < addDays(postedOn, wait)
        ? ['startsOn', 'order']
        : null;
    },
  },
  /** Which harmful dusts the work makes and what the company does about them (BC94, ADR 0238). */
  /** What a quotation for a heat pump or air conditioner needs from the label (BC98). */
  heatPumpModels: {
    table: 'heat_pump_models',
    resource: 'heat-pump-model',
    fields: {
      name: { column: 'name', type: 'text', max: 100, required: true },
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['air-water', 'air-air', 'other-pump'],
        required: true,
      },
      powerW: { column: 'power_w', type: 'number', min: 1, max: 9_999_000 },
      refrigerant: { column: 'refrigerant', type: 'text', max: 20 },
      gwp: { column: 'gwp', type: 'number', min: 0, max: 30_000 },
    },
    audit: ['kind'],
    order: 'name, id',
    max: 500,
  },
  dustKinds: {
    table: 'dust_kinds',
    resource: 'dust-kind',
    fields: {
      kind: {
        column: 'kind',
        type: 'choice',
        values: ['quartz', 'hardwood', 'diesel'],
        required: true,
      },
      work: { column: 'work', type: 'text', max: 200 },
      water: { column: 'water', type: 'choice', values: ['yes', 'no'] },
      extraction: { column: 'extraction', type: 'choice', values: ['yes', 'no'] },
      vacuum: { column: 'vacuum', type: 'choice', values: ['yes', 'no'] },
      mask: {
        column: 'mask',
        type: 'choice',
        values: ['ffp2', 'ffp3', 'half-mask', 'powered', 'other'],
      },
      analysisOn: { column: 'analysis_on', type: 'day', past: true },
    },
    audit: ['kind', 'analysisOn'],
    order: 'kind, id',
    max: 3,
  },
  /** On which site a copy of the work rules lies (BC108). */
  workRulesCopies: {
    table: 'work_rules_copies',
    resource: 'work-rules-copy',
    fields: {
      worksiteId: { column: 'worksite_id', type: 'id', required: true },
      placedOn: { column: 'placed_on', type: 'day', required: true, past: true },
    },
    audit: ['worksiteId', 'placedOn'],
    order: 'placed_on DESC, id',
    max: 5000,
  },
} as const satisfies Readonly<Record<string, RegisterSpec>>;
export type RegisterName = keyof typeof REGISTERS;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const isRecordId = (value: unknown): value is string =>
  typeof value === 'string' && UUID.test(value);

/** Text of several lines: trimmed; undefined when not text or too long. */
const textBlock = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.replace(/\r\n?/g, '\n').trim();
  return value === '' ? null : value.length <= max ? value : undefined;
};

/** One field's value, or why it is refused. A missing optional field is null. */
function readField(
  spec: FieldSpec,
  raw: unknown,
  today: LocalDate,
): { readonly value: RegisterValue } | { readonly reason: string } {
  const value = raw ?? null;
  if (spec.type === 'text') {
    const text = spec.lines === true ? textBlock(value, spec.max) : textLine(value, spec.max);
    if (text === undefined) return { reason: 'length' };
    return text === null && spec.required === true ? { reason: 'required' } : { value: text };
  }
  if (value === null)
    return spec.type !== 'time' && spec.required === true ? { reason: 'required' } : { value };
  switch (spec.type) {
    case 'day':
      if (!isLocalDate(value)) return { reason: 'date' };
      return spec.past === true && value > today ? { reason: 'not-after-today' } : { value };
    case 'time':
      return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
        ? { value }
        : { reason: 'time' };
    case 'choice':
      return typeof value === 'string' && spec.values.includes(value)
        ? { value }
        : { reason: 'unknown' };
    case 'number':
      return typeof value === 'number' &&
        Number.isSafeInteger(value) &&
        value >= spec.min &&
        value <= spec.max
        ? { value }
        : { reason: 'range' };
    case 'id':
      return isRecordId(value) ? { value } : { reason: 'uuid' };
  }
}

export function readRegisterFields(
  spec: RegisterSpec,
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: RegisterFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const fields: Record<string, RegisterValue> = {};
  for (const [name, field] of Object.entries(spec.fields)) {
    const read = readField(field, body[name], today);
    if ('reason' in read) return { ok: false, field: name, reason: read.reason };
    fields[name] = read.value;
  }
  const problem = spec.check?.(fields) ?? null;
  return problem === null
    ? { ok: true, fields }
    : { ok: false, field: problem[0], reason: problem[1] };
}
