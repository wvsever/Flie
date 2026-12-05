import { RECEIPT_RETENTION_DAYS_DEFAULT } from './expense-receipts';

/**
 * Work-order photos (ticket F2). The device resizes before upload, so a photo
 * is small; the server still checks the real type from the bytes, never from
 * the declared header alone.
 */
export const PHOTO_TYPES = ['image/webp', 'image/jpeg', 'image/png'] as const;
export type PhotoType = (typeof PHOTO_TYPES)[number];

/** 2 MiB: far above a 1600-pixel WebP or JPEG, far below what would strain the Worker. */
export const PHOTO_MAX_BYTES = 2 * 1024 * 1024;
export const PHOTOS_PER_ORDER = 20;
/** Reservations older than this were abandoned mid-upload and are swept. */
export const RESERVATION_TTL_MS = 24 * 60 * 60 * 1000;

export function isPhotoType(value: unknown): value is PhotoType {
  return typeof value === 'string' && (PHOTO_TYPES as readonly string[]).includes(value);
}

/** The image type the bytes actually are, from their signature, or null. */
export function sniffPhotoType(bytes: Uint8Array): PhotoType | null {
  const at = (index: number): number => bytes[index] ?? -1;
  if (at(0) === 0xff && at(1) === 0xd8 && at(2) === 0xff) return 'image/jpeg';
  if ([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((value, index) => at(index) === value))
    return 'image/png';
  const ascii = (from: number, to: number): string =>
    String.fromCharCode(...bytes.subarray(from, to));
  if (bytes.length >= 12 && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** How long photos are kept and how much storage they may use. */
export interface PhotoPolicy {
  readonly retentionDays: number;
  readonly budgetBytes: number;
  /** Decided expense receipts, kept apart from work-order photos (ADR 0037 amendment). */
  readonly receiptRetentionDays: number;
  readonly version: number;
}

const MIB = 1024 * 1024;
/**
 * Two years, and 8 GiB: below the 10 GB-month R2 free storage, leaving room for
 * the operator's own backups. Each company changes these in Settings.
 */
export const DEFAULT_PHOTO_POLICY: PhotoPolicy = {
  retentionDays: 730,
  budgetBytes: 8 * 1024 * MIB,
  receiptRetentionDays: RECEIPT_RETENTION_DAYS_DEFAULT,
  version: 0,
};
export const RETENTION_DAYS_RANGE = [30, 3650] as const;
export const BUDGET_MIB_RANGE = [100, 1024 * 1024] as const;

/** True when storing `bytes` more would pass the budget. */
export function exceedsBudget(storedBytes: number, bytes: number, policy: PhotoPolicy): boolean {
  return storedBytes + bytes > policy.budgetBytes;
}
