import { describe, expect, it } from 'vitest';
import { composeCopyMail, drawingSvg, mailLanguage } from '../../src/domain/signature-mail';
import { readEmail } from '../../src/domain/signatures';

const mail = {
  language: 'en' as const,
  company: 'Synthetic Builders',
  timeZone: 'Europe/Brussels',
  worksite: 'Harbour Lane 12',
  title: 'Replace gutter',
  description: 'North side',
  completionNote: 'Fitted and tested',
  materials: [{ item: 'gutter bracket', unit: 'piece', quantityThousandths: 8000 }],
  signerName: 'Ann Peeters',
  signedAt: '2026-12-02T14:30:00.000Z',
  version: 4,
  digest: 'a'.repeat(64),
  hasDrawing: true,
};

describe('the e-mailed copy', () => {
  it('says what was signed, by whom and when, and claims no legal effect', () => {
    const { subject, text } = composeCopyMail(mail);
    expect(subject).toBe('Synthetic Builders: your signed copy of "Replace gutter"');
    expect(text).toContain('Dear Ann Peeters');
    expect(text).toContain('Replace gutter · Harbour Lane 12');
    expect(text).toContain('Note: Fitted and tested');
    expect(text).toContain('- 8 pieces · gutter bracket');
    expect(text).toContain('Signed by Ann Peeters on 2 December 2026 at 15:30.');
    expect(text).toContain(`(SHA-256): ${'a'.repeat(64)}`);
    expect(text).toContain('makes no claim about its legal effect');
  });

  it('speaks Dutch and French, and English otherwise', () => {
    expect(composeCopyMail({ ...mail, language: 'nl' }).text).toContain('Beste Ann Peeters');
    expect(composeCopyMail({ ...mail, language: 'fr' }).subject).toContain('votre copie signée');
    expect(mailLanguage('de')).toBe('en');
  });

  it('draws the signature black on white', () => {
    expect(drawingSvg('M10 20L30 40')).toContain('<path d="M10 20L30 40"');
  });

  it('keeps a plausible address in lower case, or none', () => {
    expect(readEmail(' Ann.Peeters@Example.Invalid ')).toEqual({
      valid: true,
      email: 'ann.peeters@example.invalid',
    });
    expect(readEmail('')).toEqual({ valid: true, email: null });
    expect(readEmail(undefined)).toEqual({ valid: true, email: null });
    for (const bad of ['ann', 'ann@', '@x.be', 'a b@x.be', 'ann@x', `${'a'.repeat(250)}@x.be`, 42])
      expect(readEmail(bad), String(bad)).toEqual({ valid: false });
  });
});
