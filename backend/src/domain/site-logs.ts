/**
 * What the logs of a site hold: pollution and who was told (BC84, ADR 0150), the signs around our
 * work (BC87, ADR 0151) and pumping groundwater (BC88, ADR 0152). Each is a company choice. The
 * readers only keep the records valid; what follows from them is worked out in the browser, as
 * advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  answer,
  day,
  longText,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  whole,
  type Body,
  type Read,
} from './record-fields';

/** Records of one kind on one site; it only bounds a listing. */
export const LOG_RECORDS_PER_SITE = 1000;
export const LOG_PHOTOS_PER_RECORD = 5;
/** The range an administrator can choose from for how long rounds, calls and contacts are kept. */
export const SIGN_ROUND_YEARS = [1, 10] as const;

/** An hour of the company's own day, 'HH:MM'. */
export function clockTime(body: Body, field: string): string | null {
  const value = body[field] ?? null;
  if (value === null || value === '') return null;
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
    ? value
    : refuse(field, 'time');
}

// ---- Pollution (BC84) ---------------------------------------------------------

export const POLLUTION_CAUSES = ['caused', 'found'] as const;
export const NOTICE_PARTIES = [
  'authority',
  'client',
  'operator',
  'insurer',
  'soil-expert',
  'other',
] as const;
export const NOTICE_WAYS = ['phone', 'email', 'in-person', 'form', 'other'] as const;

export interface PollutionEvent {
  readonly cause: (typeof POLLUTION_CAUSES)[number];
  readonly happenedOn: LocalDate;
  readonly happenedTime: string | null;
  readonly place: string;
  readonly product: string | null;
  readonly litres: number | null;
  readonly measures: string | null;
  /** The day the authority's decision came in. */
  readonly decisionOn: LocalDate | null;
}

export const readPollution = (body: Body, today: LocalDate): Read<PollutionEvent> =>
  reading(() => {
    const happenedOn = required('happenedOn', pastDay(body, 'happenedOn', today));
    const decisionOn = pastDay(body, 'decisionOn', today);
    if (decisionOn !== null && decisionOn < happenedOn) refuse('decisionOn', 'order');
    return {
      cause: required('cause', oneOf(body, 'cause', POLLUTION_CAUSES)),
      happenedOn,
      happenedTime: clockTime(body, 'happenedTime'),
      place: required('place', text(body, 'place', 200)),
      product: text(body, 'product', 120),
      litres: whole(body, 'litres', 0, 1_000_000),
      measures: longText(body, 'measures', 1000),
      decisionOn,
    };
  });

export interface PollutionNotice {
  readonly party: (typeof NOTICE_PARTIES)[number];
  readonly whom: string | null;
  readonly toldOn: LocalDate;
  readonly toldTime: string | null;
  readonly how: (typeof NOTICE_WAYS)[number];
}

export const readPollutionNotice = (body: Body, today: LocalDate): Read<PollutionNotice> =>
  reading(() => ({
    party: required('party', oneOf(body, 'party', NOTICE_PARTIES)),
    whom: text(body, 'whom', 120),
    toldOn: required('toldOn', pastDay(body, 'toldOn', today)),
    toldTime: clockTime(body, 'toldTime'),
    how: required('how', oneOf(body, 'how', NOTICE_WAYS)),
  }));

// ---- Signs (BC87) -------------------------------------------------------------

export const ROUND_REASONS = ['daily', 'weather', 'weekend'] as const;
export const CALLERS = ['police', 'city', 'client', 'other'] as const;

/** Who answers for the signs: one of the crew, or somebody at a signalling firm. */
export interface SignContact {
  readonly name: string;
  readonly phone: string;
  readonly firm: string | null;
  readonly workerId: string | null;
}
export interface SignRound {
  readonly madeOn: LocalDate;
  readonly madeTime: string | null;
  readonly reason: (typeof ROUND_REASONS)[number];
  readonly inOrder: boolean;
  readonly remark: string | null;
}
export interface SignCall {
  readonly receivedOn: LocalDate;
  readonly receivedTime: string | null;
  readonly caller: (typeof CALLERS)[number] | null;
  readonly remark: string | null;
  readonly onSiteOn: LocalDate | null;
  readonly onSiteTime: string | null;
  readonly repairedOn: LocalDate | null;
  readonly repairedTime: string | null;
}

export const readSignContact = (body: Body): Read<SignContact> =>
  reading(() => ({
    name: required('name', text(body, 'name', 120)),
    phone: required('phone', text(body, 'phone', 40)),
    firm: text(body, 'firm', 120),
    workerId: uuid(body, 'workerId'),
  }));

export const readSignRound = (body: Body, today: LocalDate): Read<SignRound> =>
  reading(() => {
    const inOrder = required('inOrder', answer(body, 'inOrder'));
    const remark = longText(body, 'remark', 500);
    // Something that is not in order says what.
    if (!inOrder && remark === null) refuse('remark', 'required');
    return {
      madeOn: required('madeOn', pastDay(body, 'madeOn', today)),
      madeTime: clockTime(body, 'madeTime'),
      reason: required('reason', oneOf(body, 'reason', ROUND_REASONS)),
      inOrder,
      remark,
    };
  });

export const readSignCall = (body: Body, today: LocalDate): Read<SignCall> =>
  reading(() => {
    const receivedOn = required('receivedOn', pastDay(body, 'receivedOn', today));
    const later = (field: string): LocalDate | null => {
      const value = pastDay(body, field, today);
      return value !== null && value < receivedOn ? refuse(field, 'order') : value;
    };
    return {
      receivedOn,
      receivedTime: clockTime(body, 'receivedTime'),
      caller: oneOf(body, 'caller', CALLERS),
      remark: longText(body, 'remark', 500),
      onSiteOn: later('onSiteOn'),
      onSiteTime: clockTime(body, 'onSiteTime'),
      repairedOn: later('repairedOn'),
      repairedTime: clockTime(body, 'repairedTime'),
    };
  });

// ---- Pumping (BC88) -----------------------------------------------------------

/**
 * Where the water goes. 'sewer-plant': a public sewer that ends in a treatment plant; 'sewer': a
 * public sewer where that is not so or not known.
 */
export const PUMPING_ROUTES = [
  'sewer-plant',
  'sewer',
  'surface',
  'soil',
  'reuse',
  'other',
] as const;

export interface PumpingJob {
  readonly label: string;
  readonly reference: string | null;
  readonly acknowledgedOn: LocalDate | null;
  readonly holder: string | null;
  readonly driller: string | null;
  readonly startedOn: LocalDate | null;
  readonly stoppedOn: LocalDate | null;
  readonly litresPerHour: number | null;
  readonly route: (typeof PUMPING_ROUTES)[number] | null;
  readonly consentOn: LocalDate | null;
  readonly consentReference: string | null;
  readonly returnCheckedYear: number | null;
}

export const readPumpingJob = (body: Body): Read<PumpingJob> =>
  reading(() => {
    const startedOn = day(body, 'startedOn');
    const stoppedOn = day(body, 'stoppedOn');
    if (stoppedOn !== null && (startedOn === null || stoppedOn < startedOn))
      refuse('stoppedOn', 'order');
    return {
      label: required('label', text(body, 'label', 80)),
      reference: text(body, 'reference', 80),
      acknowledgedOn: day(body, 'acknowledgedOn'),
      holder: text(body, 'holder', 120),
      driller: text(body, 'driller', 120),
      startedOn,
      stoppedOn,
      litresPerHour: whole(body, 'litresPerHour', 0, 100_000_000),
      route: oneOf(body, 'route', PUMPING_ROUTES),
      consentOn: day(body, 'consentOn'),
      consentReference: text(body, 'consentReference', 80),
      returnCheckedYear: whole(body, 'returnCheckedYear', 2000, 2199),
    };
  });

export interface PumpingReading {
  readonly meter: string;
  readonly readOn: LocalDate;
  readonly litres: number;
}

/** A reading below the one before is stored: the page asks about it, and a meter may be new. */
export const readPumpingReading = (body: Body, today: LocalDate): Read<PumpingReading> =>
  reading(() => ({
    meter: required('meter', text(body, 'meter', 40)),
    readOn: required('readOn', pastDay(body, 'readOn', today)),
    litres: required('litres', whole(body, 'litres', 0, 1_000_000_000_000)),
  }));
