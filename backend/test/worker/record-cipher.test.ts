import { describe, expect, it } from 'vitest';
import { openRecord, UnreadableRecord } from '../../src/application/sealed-records';
import { OfficialIdCipher } from '../../src/worker/adapters/official-id-cipher';
import { RecordCipher, recordSealer } from '../../src/worker/adapters/record-cipher';

const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const RECORD = { workerId: 'w-1', signedOn: '2027-01-04', note: 'é €' };

async function sealer(key = KEY): Promise<RecordCipher> {
  const cipher = await RecordCipher.fromSecret(key);
  if (cipher === null) throw new Error('no cipher');
  return cipher;
}

describe('personal records at rest (ADR 0153)', () => {
  it('opens what it sealed, and seals the same value differently each time', async () => {
    const cipher = await sealer();
    const first = await cipher.seal('t.sealed', 'r-1', RECORD);
    const second = await cipher.seal('t.sealed', 'r-1', RECORD);
    expect(first).toMatch(/^v1\.[\w-]{16}\.[\w-]+$/);
    expect(first).not.toBe(second);
    expect(first).not.toContain('2027');
    expect(await cipher.open('t.sealed', 'r-1', first)).toEqual(RECORD);
    expect(await cipher.open('t.sealed', 'r-1', await cipher.seal('t.sealed', 'r-1', null))).toBe(
      null,
    );
  });

  it('does not open for another record, column or key, or once altered', async () => {
    const cipher = await sealer();
    const sealed = await cipher.seal('t.sealed', 'r-1', RECORD);
    expect(await cipher.open('t.sealed', 'r-2', sealed)).toBeUndefined();
    expect(await cipher.open('u.sealed', 'r-1', sealed)).toBeUndefined();
    const other = await sealer(btoa('x'.repeat(32)));
    expect(await other.open('t.sealed', 'r-1', sealed)).toBeUndefined();
    const [version, iv, text = ''] = sealed.split('.');
    const changed = `${text.startsWith('A') ? 'B' : 'A'}${text.slice(1)}`;
    expect(await cipher.open('t.sealed', 'r-1', `${version}.${iv}.${changed}`)).toBeUndefined();
    for (const wrong of ['', 'v1', 'v2.a.b', `${sealed}.x`, 'v1.%%.%%'])
      expect(await cipher.open('t.sealed', 'r-1', wrong)).toBeUndefined();
    await expect(openRecord(cipher, 't.sealed', 'r-2', sealed)).rejects.toThrow(UnreadableRecord);
    expect(await openRecord(cipher, 't.sealed', 'r-1', sealed)).toEqual(RECORD);
  });

  it('seals a file for its own record, and does not open it for another or once altered', async () => {
    const cipher = await sealer();
    const file = new Uint8Array([255, 216, 255, 1, 2, 3]);
    const stored = await cipher.sealFile('t.file', 'p-1', file);
    expect(await cipher.openFile('t.file', 'p-1', stored)).toEqual(file);
    expect(await cipher.openFile('t.file', 'p-2', stored)).toBeUndefined();
    expect(
      await cipher.openFile(
        't.file',
        'p-1',
        stored.map((byte) => byte ^ 1),
      ),
    ).toBeUndefined();
    expect(await cipher.openFile('t.file', 'p-1', file)).toBeUndefined();
    const altered = stored.slice();
    altered[20] = (altered[20] ?? 0) ^ 1;
    expect(await cipher.openFile('t.file', 'p-1', altered)).toBeUndefined();
  });

  it('uses a key of its own, not the one that seals national numbers', async () => {
    const sealed = await (await sealer()).seal('t.sealed', 'r-1', RECORD);
    const numbers = await OfficialIdCipher.fromSecret(KEY);
    expect(await numbers?.decrypt(sealed, JSON.stringify(['t.sealed', 'r-1']))).toBeNull();
  });

  it('has no sealer without a 256-bit key', async () => {
    expect(await recordSealer({})).toBeNull();
    expect(await recordSealer({ OFFICIAL_ID_KEY: btoa('short') })).toBeNull();
    expect(await recordSealer({ OFFICIAL_ID_KEY: KEY })).not.toBeNull();
  });
});
