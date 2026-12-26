import {
  bankText,
  paymentFileXml,
  readReference,
  transferProblems,
  type Transfer,
} from './payment-file-rules';

const transfer = (over: Partial<Transfer> = {}): Transfer => ({
  invoiceId: 's1',
  invoiceNumber: 'SYNTH/17',
  name: 'Toitures Hervé & fils <synthetic>',
  iban: 'BE68 5390 0754 7034',
  amountCents: 100_005,
  message: '+++010/8068/17183+++',
  ...over,
});

// BC70, ADR 0179. The account numbers are the examples of public documentation.
describe('a payment file for the bank', () => {
  it('writes text every bank takes', () => {
    expect(bankText('Œuvre Müller & Çelik “A” <b>', 70)).toBe('OEuvre Muller + Celik A b');
    expect(bankText('abc def', 4)).toBe('abc');
    expect(bankText('“”', 70)).toBe('');
  });

  it('reads a reference by its check digits', () => {
    expect(readReference('+++010/8068/17183+++')).toEqual({
      kind: 'belgian',
      value: '010806817183',
    });
    expect(readReference('010/8068/17183').kind).toBe('belgian');
    // 97 stands for a remainder of nought.
    expect(readReference('+++000/0000/09797+++')).toEqual({
      kind: 'belgian',
      value: '000000009797',
    });
    expect(readReference('***010/8068/17184***')).toEqual({ kind: 'wrong' });
    expect(readReference('010806817184')).toEqual({ kind: 'text', value: '010806817184' });
    expect(readReference('RF18 5390 0754 7034')).toEqual({
      kind: 'iso',
      value: 'RF18539007547034',
    });
    expect(readReference('RF19 5390 0754 7034')).toEqual({ kind: 'wrong' });
    expect(readReference('Invoice 17')).toEqual({ kind: 'text', value: 'Invoice 17' });
  });

  it('names what is not right yet', () => {
    expect(transferProblems(transfer(), 100_005)).toEqual([]);
    expect(
      transferProblems(
        transfer({ name: '', iban: 'BE68539007547035', message: '+++1+++' }),
        100_000,
      ),
    ).toEqual(['name', 'iban', 'amount', 'message']);
    expect(transferProblems(transfer({ amountCents: 0, message: ' ' }), 1)).toEqual([
      'amount',
      'message',
    ]);
  });

  it('writes the file, with sums that agree and nothing that breaks the XML', () => {
    const xml = paymentFileXml(
      {
        id: '01234567-89ab-4def-8123-456789abcdef',
        payerName: 'Builders Example',
        payerIban: 'BE68539007547034',
        payOn: '2026-12-31',
      },
      [transfer(), transfer({ amountCents: 7, message: 'Invoice "17" & more' })],
      '2026-12-24T10:00:00.123Z',
    );
    const file = new DOMParser().parseFromString(xml, 'application/xml');
    const all = (name: string): (string | null)[] =>
      [...file.getElementsByTagNameNS('*', name)].map((element) => element.textContent);
    expect(file.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(all('MsgId')).toEqual(['FLIE-0123456789ab4def8123456789abcd']);
    expect(all('CreDtTm')).toEqual(['2026-12-24T10:00:00Z']);
    expect(all('CtrlSum')).toEqual(['1000.12', '1000.12']);
    expect(all('NbOfTxs')).toEqual(['2', '2']);
    expect(all('InstdAmt')).toEqual(['1000.05', '0.07']);
    expect(all('EndToEndId')).toEqual(['SYNTH-17', 'SYNTH-17']);
    expect(all('IBAN')).toEqual(Array.from({ length: 3 }, () => 'BE68539007547034'));
    expect(all('Ref')).toEqual(['010806817183']);
    expect(all('Ustrd')).toEqual(['Invoice 17 + more']);
    expect(all('Nm')[2]).toBe('Toitures Herve + fils synthetic');
  });

  it('refuses to write a wrong account number', () => {
    const file = { id: 'x', payerName: 'A', payerIban: 'BE00', payOn: '2026-12-31' };
    expect(() => paymentFileXml(file, [], '')).toThrow('account number');
  });
});
