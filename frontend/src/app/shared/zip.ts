/**
 * A minimal ZIP writer for files made on the device (ADR 0045 amendment): every entry is stored
 * exactly as given, without compression, so a file in the archive is byte for byte the file Flie
 * holds and its SHA-256 can be checked again after unpacking. Names are UTF-8 (general purpose
 * flag bit 11). No ZIP64: at most 65,535 entries and 4 GiB in all, far above what one export
 * holds. Written from the format's public specification (PKWARE APPNOTE, section 4); no
 * dependency.
 */

export interface ZipEntry {
  /** A relative path with forward slashes, such as `invoices/2026-03-02_<id>.jpg`. */
  readonly name: string;
  readonly data: Uint8Array;
  /** Shown as the file's date when unpacked; ZIP keeps local time to two seconds. */
  readonly modified: Date;
}

const MAX_ENTRIES = 0xffff;
const MAX_BYTES = 0xffffffff;

let table: Uint32Array | null = null;

function crcTable(): Uint32Array {
  if (table !== null) return table;
  table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}

/** CRC-32 as ZIP uses it (the IEEE polynomial, reflected). */
export function crc32(data: Uint8Array): number {
  const t = crcTable();
  let crc = 0xffffffff;
  for (const byte of data) crc = (t[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** MS-DOS time and date fields, from the date's local time; years before 1980 become 1980. */
export function dosDateTime(date: Date): { time: number; date: number } {
  const year = Math.min(Math.max(date.getFullYear(), 1980), 2107);
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
    date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

/** A name a ZIP reader cannot place outside the folder it unpacks to. */
export function safeEntryName(name: string): boolean {
  return (
    name.length > 0 &&
    !name.startsWith('/') &&
    !name.includes('\\') &&
    !name.includes('\0') &&
    !/^[A-Za-z]:/.test(name) &&
    name.split('/').every((part) => part !== '' && part !== '.' && part !== '..')
  );
}

function header(size: number): { bytes: Uint8Array; view: DataView } {
  const bytes = new Uint8Array(size);
  return { bytes, view: new DataView(bytes.buffer) };
}

/**
 * The archive as parts, in order: each entry's local header and data, then the central directory
 * and its end record. Throws on an unsafe or repeated name, or past the format's limits.
 */
export function zipParts(entries: readonly ZipEntry[]): Uint8Array[] {
  if (entries.length > MAX_ENTRIES) throw new Error('zip: too many entries');
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  const names = new Set<string>();
  let offset = 0;
  let centralSize = 0;
  for (const entry of entries) {
    if (!safeEntryName(entry.name)) throw new Error(`zip: unsafe name ${entry.name}`);
    if (names.has(entry.name)) throw new Error(`zip: repeated name ${entry.name}`);
    names.add(entry.name);
    const name = encoder.encode(entry.name);
    const size = entry.data.byteLength;
    const crc = crc32(entry.data);
    const { time, date } = dosDateTime(entry.modified);

    const local = header(30 + name.byteLength);
    local.view.setUint32(0, 0x04034b50, true);
    local.view.setUint16(4, 20, true); // version needed: 2.0
    local.view.setUint16(6, 0x0800, true); // names in UTF-8
    local.view.setUint16(8, 0, true); // stored
    local.view.setUint16(10, time, true);
    local.view.setUint16(12, date, true);
    local.view.setUint32(14, crc, true);
    local.view.setUint32(18, size, true);
    local.view.setUint32(22, size, true);
    local.view.setUint16(26, name.byteLength, true);
    local.view.setUint16(28, 0, true);
    local.bytes.set(name, 30);

    const record = header(46 + name.byteLength);
    record.view.setUint32(0, 0x02014b50, true);
    record.view.setUint16(4, 20, true); // made by: 2.0
    record.view.setUint16(6, 20, true);
    record.view.setUint16(8, 0x0800, true);
    record.view.setUint16(10, 0, true);
    record.view.setUint16(12, time, true);
    record.view.setUint16(14, date, true);
    record.view.setUint32(16, crc, true);
    record.view.setUint32(20, size, true);
    record.view.setUint32(24, size, true);
    record.view.setUint16(28, name.byteLength, true);
    // Extra field, comment, disk number, internal and external attributes: all zero.
    record.view.setUint32(42, offset, true);
    record.bytes.set(name, 46);

    parts.push(local.bytes, entry.data);
    central.push(record.bytes);
    offset += local.bytes.byteLength + size;
    centralSize += record.bytes.byteLength;
    if (offset + centralSize > MAX_BYTES) throw new Error('zip: larger than 4 GiB');
  }
  const end = header(22);
  end.view.setUint32(0, 0x06054b50, true);
  end.view.setUint16(8, entries.length, true);
  end.view.setUint16(10, entries.length, true);
  end.view.setUint32(12, centralSize, true);
  end.view.setUint32(16, offset, true);
  return [...parts, ...central, end.bytes];
}

/** The archive as one file to download. */
export function zipBlob(entries: readonly ZipEntry[]): Blob {
  return new Blob(zipParts(entries) as BlobPart[], { type: 'application/zip' });
}
