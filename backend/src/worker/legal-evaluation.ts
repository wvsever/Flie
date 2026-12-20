// Mirrors the closed three-valued language of scripts/legalfactory/applicability.py.
// Only call with a digest-bound envelope produced by the trusted publisher.
type Truth = 'TRUE' | 'FALSE' | 'UNKNOWN';
type FactType = 'text' | 'integer' | 'date' | 'boolean';

const fields: Readonly<Record<string, FactType>> = {
  jurisdiction: 'text',
  actor: 'text',
  employmentRelationship: 'text',
  subcontractingRelationship: 'text',
  activity: 'text',
  contractValueExclVatCents: 'integer',
  subcontractorCount: 'integer',
  worksiteValueExclVatCents: 'integer',
  eventDate: 'date',
  contractDate: 'date',
  workStartDate: 'date',
  exceptionApplies: 'boolean',
  transitionalProvisionApplies: 'boolean',
};

const kinds = new Set([
  'OBLIGATION',
  'PROHIBITION',
  'PERMISSION',
  'EXEMPTION',
  'DEADLINE',
  'CONDITIONAL_REQUIREMENT',
]);

export function legalRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function legalDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return (
    Number.isFinite(parsed.getTime()) &&
    value.slice(0, 4) !== '0000' &&
    parsed.toISOString().slice(0, 10) === value
  );
}

function factType(field: string): FactType | undefined {
  return Object.hasOwn(fields, field) ? fields[field] : undefined;
}

function typed(value: unknown, type: FactType | undefined): value is string | number | boolean {
  switch (type) {
    case 'text':
      return typeof value === 'string' && value.trim() !== '' && value !== 'UNKNOWN';
    case 'integer':
      return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
    case 'date':
      return legalDate(value);
    case 'boolean':
      return typeof value === 'boolean';
    default:
      return false;
  }
}

export function legalFacts(value: unknown): value is Record<string, unknown> {
  return (
    legalRecord(value) &&
    Object.keys(value).every((key) => factType(key) !== undefined) &&
    Object.values(value).every(
      (fact) =>
        fact === null ||
        typeof fact === 'boolean' ||
        (typeof fact === 'string' && fact.length <= 160) ||
        (typeof fact === 'number' && Number.isSafeInteger(fact)),
    )
  );
}

function exactKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return (
    Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key))
  );
}

interface Trace {
  readonly op: string;
  readonly value: Truth;
  readonly field?: string;
  readonly reason?: string;
  readonly children?: readonly Trace[];
}

function all(values: readonly Truth[]): Truth {
  return values.includes('FALSE') ? 'FALSE' : values.includes('UNKNOWN') ? 'UNKNOWN' : 'TRUE';
}

function negate(value: Truth): Truth {
  return value === 'TRUE' ? 'FALSE' : value === 'FALSE' ? 'TRUE' : 'UNKNOWN';
}

function expression(
  expr: unknown,
  facts: Record<string, unknown>,
  budget: { left: number },
  depth = 0,
): Trace {
  if (depth > 24 || --budget.left < 0 || !legalRecord(expr)) {
    throw new Error('Invalid expression');
  }
  const op = expr['op'];
  if (op === 'all' || op === 'any') {
    const args = expr['args'];
    if (
      !exactKeys(expr, ['op', 'args']) ||
      !Array.isArray(args) ||
      !args.length ||
      args.length > 64
    )
      throw new Error('Invalid operands');
    const children = args.map((arg: unknown) => expression(arg, facts, budget, depth + 1));
    const values = children.map((child) => child.value);
    return {
      op,
      value: op === 'all' ? all(values) : negate(all(values.map(negate))),
      children,
    };
  }
  if (op === 'not') {
    if (!exactKeys(expr, ['op', 'arg'])) throw new Error('Invalid negation');
    const child = expression(expr['arg'], facts, budget, depth + 1);
    return { op, value: negate(child.value), children: [child] };
  }
  const field = expr['field'];
  const expected = expr['value'];
  if (
    typeof op !== 'string' ||
    !['eq', 'ne', 'lt', 'lte', 'gt', 'gte'].includes(op) ||
    !exactKeys(expr, ['op', 'field', 'value']) ||
    typeof field !== 'string'
  ) {
    throw new Error('Invalid comparison');
  }
  const type = factType(field);
  if (
    !typed(expected, type) ||
    (!['eq', 'ne'].includes(op) && type !== 'integer' && type !== 'date')
  )
    throw new Error('Invalid comparison type');
  const actual = Object.hasOwn(facts, field) ? facts[field] : undefined;
  if (!typed(actual, type))
    return { op, field, value: 'UNKNOWN', reason: 'MISSING_OR_INVALID_FACT' };
  let match: boolean;
  if (op === 'eq') match = actual === expected;
  else if (op === 'ne') match = actual !== expected;
  else if (
    (typeof actual === 'number' && typeof expected === 'number') ||
    (typeof actual === 'string' && typeof expected === 'string')
  ) {
    const order = actual < expected ? -1 : actual > expected ? 1 : 0;
    switch (op) {
      case 'lt':
        match = order < 0;
        break;
      case 'lte':
        match = order <= 0;
        break;
      case 'gt':
        match = order > 0;
        break;
      default:
        match = order >= 0;
    }
  } else throw new Error('Invalid ordered comparison');
  return { op, field, value: match ? 'TRUE' : 'FALSE' };
}

function missing(trace: Trace | null): string[] {
  if (trace === null) return [];
  return [
    ...(trace.reason && trace.field ? [trace.field] : []),
    ...(trace.children ?? []).flatMap(missing),
  ];
}

/** No request-supplied mapping, approval, source digest or legal rule is used. */
export function evaluatePublishedMapping(
  envelope: unknown,
  manifest: Record<string, unknown>,
  id: string,
  propositionDigest: string,
  facts: Record<string, unknown>,
  asOf: string,
): Record<string, unknown> {
  if (envelope === undefined)
    return {
      state: 'UNKNOWN',
      reason: 'NO_INDEPENDENTLY_APPROVED_MAPPING',
      unresolvedInformation: ['DIGEST_BOUND_EXECUTABLE_RULE_NOT_AVAILABLE'],
    };
  if (
    !legalRecord(envelope) ||
    envelope['engineVersion'] !== '1.0.0' ||
    envelope['asOf'] !== asOf ||
    !legalRecord(envelope['mapping']) ||
    !legalRecord(envelope['provenance'])
  ) {
    throw new Error('Unverified mapping');
  }
  const mapping = envelope['mapping'];
  const provenance = envelope['provenance'];
  const kind = mapping['kind'];
  const start = mapping['validFrom'];
  const end = mapping['validUntil'];
  if (
    mapping['propositionId'] !== id ||
    mapping['propositionDigest'] !== propositionDigest ||
    provenance['propositionId'] !== id ||
    provenance['propositionDigest'] !== propositionDigest ||
    typeof provenance['mappingDigest'] !== 'string' ||
    !/^[a-f0-9]{64}$/.test(provenance['mappingDigest']) ||
    ['baseCommit', 'corpusDigest', 'sourceRegistryDigest', 'policyVersion'].some(
      (key) => provenance[key] !== manifest[key],
    ) ||
    typeof kind !== 'string' ||
    !kinds.has(kind) ||
    !legalDate(start) ||
    !legalDate(end) ||
    start >= end ||
    typeof mapping['action'] !== 'string' ||
    (kind === 'DEADLINE' && typeof mapping['timing'] !== 'string') ||
    (mapping['timing'] !== null && typeof mapping['timing'] !== 'string')
  ) {
    throw new Error('Invalid mapping binding');
  }
  if (asOf < start || asOf >= end)
    return { state: 'UNKNOWN', reason: 'OUTSIDE_REVIEWED_INTERVAL', provenance };
  const budget = { left: 512 };
  const condition = expression(mapping['condition'], facts, budget);
  const exception =
    mapping['exceptions'] === null ? null : expression(mapping['exceptions'], facts, budget);
  const transition =
    mapping['transition'] === null ? null : expression(mapping['transition'], facts, budget);
  const values = [condition.value];
  if (exception !== null) values.push(negate(exception.value));
  if (transition !== null) values.push(transition.value);
  const result = all(values);
  const state = result === 'TRUE' ? 'APPLIES' : result === 'FALSE' ? 'NOT_APPLICABLE' : 'UNKNOWN';
  return {
    state,
    kind,
    provenance,
    trace: { condition, exception, transition },
    unresolvedInformation: [...new Set([condition, exception, transition].flatMap(missing))].sort(),
    ...(state === 'APPLIES' ? { action: mapping['action'], timing: mapping['timing'] } : {}),
  };
}
