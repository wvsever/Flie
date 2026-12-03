import type { ReceivedCrewMessage } from '../api/models';
import { confirmationCount, languageName, pickVersion, sortReceived } from './crew-messages';

const MESSAGE: ReceivedCrewMessage = {
  id: 'm1',
  siteLabel: 'Harbour Lane 12',
  date: '2026-06-01',
  kind: 'safety',
  originalLanguage: 'nl',
  requiresConfirmation: true,
  versions: [
    { language: 'nl', body: 'Helm op.' },
    { language: 'fr', body: 'Casque obligatoire.' },
  ],
  senderName: 'Sam',
  sentAt: '2026-06-01T06:00:00.000Z',
  confirmedAt: null,
  confirmedLanguage: null,
};

describe('crew messages on the phone', () => {
  it('shows the reader’s own version, else the original marked as untranslated', () => {
    expect(pickVersion(MESSAGE, 'fr')).toEqual({
      version: { language: 'fr', body: 'Casque obligatoire.' },
      translated: true,
    });
    expect(pickVersion(MESSAGE, 'pl')).toEqual({
      version: { language: 'nl', body: 'Helm op.' },
      translated: false,
    });
  });

  it('lets a version opened by hand win while it exists', () => {
    expect(pickVersion(MESSAGE, 'fr', 'nl').version.language).toBe('nl');
    expect(pickVersion(MESSAGE, 'fr', 'de').version.language).toBe('fr');
  });

  it('names languages in the reader’s locale, lower case inside a French sentence', () => {
    expect(languageName('fr', 'nl-BE')).toBe('Frans');
    expect(languageName('pl', 'en-GB')).toBe('Polish');
    expect(languageName('nl', 'fr-BE')).toBe('Néerlandais');
    expect(languageName('nl', 'fr-BE', true)).toBe('néerlandais');
  });

  it('puts messages waiting for a confirmation first, then the newest', () => {
    const read = {
      ...MESSAGE,
      id: 'read',
      date: '2026-06-03',
      confirmedAt: 'x',
      confirmedLanguage: 'nl',
    };
    const plain = { ...MESSAGE, id: 'plain', date: '2026-06-02', requiresConfirmation: false };
    const waiting = { ...MESSAGE, id: 'waiting', date: '2026-05-30' };
    expect(sortReceived([plain, read, waiting]).map((m) => m.id)).toEqual([
      'waiting',
      'read',
      'plain',
    ]);
  });

  it('counts confirmations', () => {
    expect(
      confirmationCount({ recipients: [{ confirmedAt: 'x' }, { confirmedAt: null }] }),
    ).toEqual({ confirmed: 1, total: 2 });
  });
});
