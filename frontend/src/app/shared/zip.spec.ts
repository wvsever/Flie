import { crc32, dosDateTime, safeEntryName, zipParts, type ZipEntry } from './zip';

/** Joins the parts as the downloaded file holds them. */
function joined(parts: readonly Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.byteLength, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.byteLength;
  }
  return out;
}

interface Read {
  name: string;
  data: Uint8Array;
  crc: number;
  flags: number;
  method: number;
}

/** Reads a stored archive back through its central directory, as an unzip tool does. */
function unzip(bytes: Uint8Array): Read[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = bytes.byteLength - 22;
  expect(view.getUint32(end, true)).toBe(0x06054b50);
  const count = view.getUint16(end + 10, true);
  const size = view.getUint32(end + 12, true);
  let at = view.getUint32(end + 16, true);
  expect(at + size).toBe(end);
  const decoder = new TextDecoder();
  const entries: Read[] = [];
  for (let i = 0; i < count; i++) {
    expect(view.getUint32(at, true)).toBe(0x02014b50);
    const flags = view.getUint16(at + 8, true);
    const method = view.getUint16(at + 10, true);
    const crc = view.getUint32(at + 16, true);
    const length = view.getUint32(at + 20, true);
    expect(view.getUint32(at + 24, true)).toBe(length);
    const nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const name = decoder.decode(bytes.subarray(at + 46, at + 46 + nameLength));
    expect(view.getUint32(local, true)).toBe(0x04034b50);
    expect(view.getUint32(local + 14, true)).toBe(crc);
    const localName = view.getUint16(local + 26, true);
    const start = local + 30 + localName + view.getUint16(local + 28, true);
    entries.push({ name, data: bytes.subarray(start, start + length), crc, flags, method });
    at += 46 + nameLength;
  }
  return entries;
}

const WHEN = new Date(2026, 2, 2, 14, 30, 10);

describe('zip writer', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
    expect(crc32(new Uint8Array())).toBe(0);
  });

  it('stores each file byte for byte, with UTF-8 names, readable through the directory', () => {
    const photo = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 1, 2, 3, 255]);
    const entries: ZipEntry[] = [
      { name: 'invoices/2026-03-02_a.jpg', data: photo, modified: WHEN },
      { name: 'index.csv', data: new TextEncoder().encode('"a","é"\r\n'), modified: WHEN },
      { name: 'empty.txt', data: new Uint8Array(), modified: WHEN },
    ];
    const read = unzip(joined(zipParts(entries)));
    expect(read.map((entry) => entry.name)).toEqual([
      'invoices/2026-03-02_a.jpg',
      'index.csv',
      'empty.txt',
    ]);
    expect([...(read[0]?.data ?? [])]).toEqual([...photo]);
    expect(new TextDecoder().decode(read[1]?.data)).toBe('"a","é"\r\n');
    expect(read[2]?.data.byteLength).toBe(0);
    for (const [index, entry] of read.entries()) {
      expect(entry.method).toBe(0);
      expect(entry.flags & 0x0800).toBe(0x0800);
      expect(entry.crc).toBe(crc32(entries[index]?.data ?? new Uint8Array()));
    }
  });

  it('writes an empty archive as just its end record', () => {
    const bytes = joined(zipParts([]));
    expect(bytes.byteLength).toBe(22);
    expect(unzip(bytes)).toEqual([]);
  });

  it('keeps local time to two seconds, from 1980', () => {
    expect(dosDateTime(WHEN)).toEqual({
      time: (14 << 11) | (30 << 5) | 5,
      date: (46 << 9) | (3 << 5) | 2,
    });
    expect(dosDateTime(new Date(1970, 0, 1)).date >> 9).toBe(0);
  });

  it('refuses names that would land outside the folder, and repeated names', () => {
    for (const name of ['', '/etc/x', '../x', 'a/../b', 'a\\b', 'C:x', 'a//b', './a'])
      expect(safeEntryName(name), name).toBe(false);
    expect(safeEntryName('invoices/2026_x.png')).toBe(true);
    const file = { name: 'a.txt', data: new Uint8Array([1]), modified: WHEN };
    expect(() => zipParts([file, file])).toThrow(/repeated/);
    expect(() => zipParts([{ ...file, name: '../a.txt' }])).toThrow(/unsafe/);
  });
});
