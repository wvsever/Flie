/**
 * The office's plain registers (ADRs 0137 to 0140): the company's papers and yearly tasks (BC67),
 * tools and things handed to workers (BC72), damage and theft files (BC73) and what is on board of
 * a vehicle (BC78). Each is a list of lines an administrator types, changes and removes, so each is
 * described once here: its table, its fields and what may stand in them. A rule that spans fields
 * is the register's `check`. Pure data and functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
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
  readonly choice?: 'workerItems' | 'preventionContacts';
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
  vehicleCosts: {
    table: 'vehicle_costs',
    resource: 'vehicle-cost',
    fields: {
      vehicleId: { column: 'vehicle_id', type: 'id', required: true },
      kind: { column: 'kind', type: 'choice', values: VEHICLE_COST_KINDS, required: true },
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
