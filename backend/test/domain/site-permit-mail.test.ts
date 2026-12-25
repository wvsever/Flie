import { describe, expect, it } from 'vitest';
import { composePermitReminder, mailboxOf } from '../../src/domain/site-permit-mail';
import { remindersDue, type SitePermit } from '../../src/domain/site-permits';

// BC16, ADR 0052: which permits the nightly e-mail reminds of, and what it says.
const base: SitePermit = {
  id: 'a',
  worksiteId: 'site-1',
  kind: 'container',
  label: null,
  authority: null,
  reference: null,
  validFrom: '2026-11-20',
  validUntil: '2026-12-11',
  conditions: null,
  noticePostedOn: null,
  startLetterSentOn: null,
  mustStartBy: null,
  gipodReference: null,
  gipodRequestedOn: null,
  gipodEnteredOn: null,
  hasFile: false,
  version: 1,
};
const permit = (fields: Partial<SitePermit>): SitePermit => ({ ...base, ...fields });

describe('remindersDue', () => {
  it('keeps permits whose last day is today or within the period, soonest first', () => {
    const due = remindersDue(
      [
        permit({ id: 'late', worksiteId: 's1', validUntil: '2026-12-20' }),
        permit({ id: 'soon', worksiteId: 's2', validUntil: '2026-12-08' }),
        permit({ id: 'today', worksiteId: 's3', validUntil: '2026-12-06' }),
        permit({ id: 'ended', worksiteId: 's4', validUntil: '2026-12-05' }),
        permit({ id: 'edge', worksiteId: 's5', validUntil: '2026-12-13' }),
      ],
      '2026-12-06',
      7,
    );
    expect(due.map((p) => p.id)).toEqual(['today', 'soon', 'edge']);
  });

  it('leaves out a permit a later one of the same kind continues from the next day', () => {
    const permits = [
      permit({ id: 'ending' }),
      permit({ id: 'next', validFrom: '2026-12-12', validUntil: '2027-01-31' }),
      permit({ id: 'other-site', worksiteId: 'site-2' }),
      permit({ id: 'scaffold', kind: 'scaffold' }),
    ];
    expect(remindersDue(permits, '2026-12-06', 14).map((p) => p.id)).toEqual([
      'other-site',
      'scaffold',
    ]);
  });

  it('matches another kind by its name, ignoring case', () => {
    const permits = [
      permit({ id: 'hoist', kind: 'other', label: 'Hoist' }),
      permit({ id: 'next', kind: 'other', label: ' hoist ', validFrom: '2026-12-01' }),
      permit({ id: 'skip', kind: 'other', label: 'Skip', validUntil: '2026-12-10' }),
    ];
    expect(
      remindersDue(
        permits.map((p) => (p.id === 'next' ? { ...p, validUntil: '2027-03-01' } : p)),
        '2026-12-06',
        14,
      ).map((p) => p.id),
    ).toEqual(['skip']);
  });
});

describe('composePermitReminder', () => {
  const mail = {
    company: 'Synthetic Builders',
    site: 'Harbour site (demo)',
    kind: 'container' as const,
    label: null,
    reference: 'SYNTH-PERMIT-0042',
    validFrom: '2026-11-30',
    validUntil: '2026-12-11',
  };

  it('repeats what the office recorded and says it is advice only', () => {
    const { subject, text } = composePermitReminder({ ...mail, language: 'en' });
    expect(subject).toBe(
      'Synthetic Builders: "Container on the public road" at Harbour site (demo) ends on 11 December 2026',
    );
    expect(text).toContain('Reference: SYNTH-PERMIT-0042');
    expect(text).toContain('Recorded as valid from 30 November 2026 to 11 December 2026.');
    expect(text).toContain('Advice only.');
    expect(text).toContain('does not know whether a permit is needed');
  });

  it('writes Dutch and French, and names another kind by its name', () => {
    const nl = composePermitReminder({ ...mail, language: 'nl', reference: null });
    expect(nl.subject).toContain('loopt af op 11 december 2026');
    expect(nl.text).not.toContain('Referentie');
    expect(nl.text).toContain('Alleen advies.');
    const fr = composePermitReminder({ ...mail, language: 'fr', kind: 'other', label: 'Hoist' });
    expect(fr.subject).toBe(
      'Synthetic Builders : « Hoist » sur Harbour site (demo) se termine le 11 décembre 2026',
    );
    expect(fr.text).toContain('Simple conseil.');
  });
});

describe('mailboxOf', () => {
  it('takes the address out of a sender with a name, or keeps a bare address', () => {
    expect(mailboxOf('Office <office@example.invalid>')).toBe('office@example.invalid');
    expect(mailboxOf(' office@example.invalid ')).toBe('office@example.invalid');
  });
});
