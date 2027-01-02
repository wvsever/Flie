import type { Engagement } from '../api/models';
import { MESSAGE_BODY_MAX, MESSAGE_LANGUAGES } from './crew-messages';
import {
  CONTACT_KINDS,
  contactsMark,
  missingKinds,
  NOTICE_MESSAGES,
  noticeMessage,
  NOTICE_TEXT,
  tellInPerson,
  yearLater,
} from './prevention-notice';

// BC110, ADR 0235: synthetic contacts and workers.
const contact = (kind: (typeof CONTACT_KINDS)[number]) => ({
  kind,
  name: 'Voorbeeld (demo)',
  phone: '02 000 00 00',
  email: null,
  workerId: null,
});

describe('the yearly notice about the company doctor', () => {
  it('has the same facts in every language of the crew messages', () => {
    for (const language of MESSAGE_LANGUAGES) {
      const text = NOTICE_TEXT[language];
      expect(text.paragraphs).toHaveLength(3);
      expect([text.title, text.contacts, ...text.paragraphs].every((part) => part !== '')).toBe(
        true,
      );
      expect(Object.keys(text.kinds).sort()).toEqual([...CONTACT_KINDS].sort());
    }
  });

  it('never names the confidential person as missing', () => {
    expect(missingKinds([contact('physician'), contact('service')])).toEqual([
      'adviser',
      'psychosocial',
    ]);
  });

  it('changes its check number with a contact, not with their order', () => {
    const [a, b] = [
      { id: 'a', version: 1 },
      { id: 'b', version: 1 },
    ];
    expect(contactsMark([a, b])).toBe(contactsMark([b, a]));
    expect(contactsMark([a, { ...b, version: 2 }])).not.toBe(contactsMark([a, b]));
    expect(contactsMark([a])).not.toBe(contactsMark([a, b]));
    expect(contactsMark([])).toMatch(/^[0-9a-f]{8}$/);
  });

  it('is due a year later', () => {
    expect(yearLater('2026-02-05')).toBe('2027-02-05');
    expect(yearLater('2028-02-29')).toBe('2029-02-28');
  });

  it('lists own workers of today without a login only', () => {
    const engaged = (endsOn: string | null, employerId = 'own') =>
      [{ employerId, startsOn: '2020-01-01', endsOn }] as unknown as Engagement[];
    const worker = (displayName: string, over: object) => ({
      displayName,
      userId: null,
      active: true,
      erased: false,
      engagements: engaged(null),
      ...over,
    });
    expect(
      tellInPerson(
        [
          worker('Cas', {}),
          worker('Ann', {}),
          worker('Login', { userId: 'u1' }),
          worker('Former', { engagements: engaged('2026-01-31') }),
          worker('Agency', { engagements: engaged(null, 'agency') }),
        ],
        [
          { id: 'own', ownCompany: true },
          { id: 'agency', ownCompany: false },
        ],
        '2027-01-10',
      ),
    ).toEqual(['Ann', 'Cas']);
  });

  it('fits a crew message in every language, and says where the contacts are', () => {
    for (const language of MESSAGE_LANGUAGES) {
      const texts = NOTICE_MESSAGES.map((part) => noticeMessage(part, language));
      for (const text of texts) expect(text.length).toBeLessThanOrEqual(MESSAGE_BODY_MAX);
      for (const paragraph of NOTICE_TEXT[language].paragraphs)
        expect(texts.filter((text) => text.includes(paragraph))).toHaveLength(1);
    }
    expect(noticeMessage('return', 'en')).toContain('on the sheet hung up at work');
  });
});
