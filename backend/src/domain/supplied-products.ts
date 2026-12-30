/**
 * What the office types about a product it supplied that broke down at a customer's (BC95, ADR
 * 0220). Whether the job was a sale and whether it is a defect is the office's answer; nothing here
 * judges it. Pure functions.
 */
import type { LocalDate } from './dates';
import {
  oneOf,
  pastDay,
  reading,
  refuse,
  text,
  whole,
  type Body,
  type Read,
} from './record-fields';

export const PRODUCT_BUYERS = ['private', 'business'] as const;
/** The texts read do not settle whether a placed boiler or roof is a sale or contracting work. */
export const PRODUCT_JOBS = ['sale', 'contracting'] as const;
export const PRODUCT_REMEDIES = ['repair', 'replacement'] as const;

const TEXTS = { product: 120, serial: 80, supplier: 120, orderReference: 60, deliveryNote: 60 };
const DAYS = ['deliveredOn', 'foundOn', 'toldOn', 'remedyOn', 'earlierRepairOn'] as const;
const LARGEST = 100_000_000;

export type SuppliedProductFields = Readonly<
  Record<keyof typeof TEXTS, string | null> & Record<(typeof DAYS)[number], LocalDate | null>
> & {
  readonly buyer: (typeof PRODUCT_BUYERS)[number] | null;
  readonly job: (typeof PRODUCT_JOBS)[number] | null;
  readonly remedy: (typeof PRODUCT_REMEDIES)[number] | null;
  /** The company's own time and costs, for the letter to the supplier. */
  readonly ownMinutes: number | null;
  readonly ownWorkCents: number | null;
  readonly materialsCents: number | null;
};

/** `reportedOn` is the day on the complaint file. */
export function readSuppliedProduct(
  body: Body,
  today: LocalDate,
  reportedOn: LocalDate,
): Read<SuppliedProductFields> {
  return reading(() => {
    const texts = Object.fromEntries(
      Object.entries(TEXTS).map(([field, max]) => [field, text(body, field, max)] as const),
    ) as Record<keyof typeof TEXTS, string | null>;
    const days = Object.fromEntries(
      DAYS.map((field) => [field, pastDay(body, field, today)] as const),
    ) as Record<(typeof DAYS)[number], LocalDate | null>;
    const { deliveredOn, foundOn, remedyOn, earlierRepairOn } = days;
    if (foundOn !== null && foundOn > reportedOn) return refuse('foundOn', 'after-report');
    for (const field of ['foundOn', 'toldOn', 'remedyOn', 'earlierRepairOn'] as const) {
      const day = days[field];
      if (deliveredOn !== null && day !== null && day < deliveredOn) return refuse(field, 'order');
    }
    const remedy = oneOf(body, 'remedy', PRODUCT_REMEDIES);
    if (remedy === null && remedyOn !== null) return refuse('remedy', 'required');
    if (remedyOn !== null && earlierRepairOn !== null && earlierRepairOn > remedyOn)
      return refuse('earlierRepairOn', 'order');
    return {
      ...texts,
      ...days,
      buyer: oneOf(body, 'buyer', PRODUCT_BUYERS),
      job: oneOf(body, 'job', PRODUCT_JOBS),
      remedy,
      ownMinutes: whole(body, 'ownMinutes', 0, 60_000),
      ownWorkCents: whole(body, 'ownWorkCents', 0, LARGEST),
      materialsCents: whole(body, 'materialsCents', 0, LARGEST),
    };
  });
}
