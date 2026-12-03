import {
  confirmationCount,
  confirmedMessageId,
  confirmationPath,
  messagesForToday,
  textFor,
  type MyCrewMessage,
  type SiteCrewMessage,
} from './crew-messages';

// BC20, ADR 0034. Invented notes.
const message: MyCrewMessage = {
  id: 'm1',
  worksiteId: 's1',
  worksiteLabel: 'Synthetic site',
  date: '2031-03-10',
  kind: 'safety',
  originalLanguage: 'nl',
  texts: [
    { language: 'nl', body: 'Helm verplicht.' },
    { language: 'fr', body: 'Casque obligatoire.' },
  ],
  askConfirmation: true,
  sentByName: 'Synthetic supervisor',
  sentAt: '2031-03-10T06:00:00.000Z',
  confirmedAt: null,
};

describe('the version a reader sees', () => {
  it("shows the reader's language with the original beside it", () => {
    expect(textFor(message, 'fr')).toEqual({
      language: 'fr',
      body: 'Casque obligatoire.',
      untranslated: false,
      suggested: false,
      original: { language: 'nl', body: 'Helm verplicht.' },
    });
    expect(textFor(message, 'nl')).toEqual({
      language: 'nl',
      body: 'Helm verplicht.',
      untranslated: false,
      suggested: false,
      original: null,
    });
  });

  it('shows the original, marked as untranslated, when there is no version', () => {
    expect(textFor(message, 'en')).toEqual({
      language: 'nl',
      body: 'Helm verplicht.',
      untranslated: true,
      suggested: false,
      original: null,
    });
  });
});

describe('a version the browser suggested', () => {
  it('says so, but never of the original', () => {
    const suggested = {
      ...message,
      texts: [
        { language: 'nl' as const, body: 'Helm verplicht.', suggested: true },
        { language: 'fr' as const, body: 'Casque obligatoire.', suggested: true },
      ],
    };
    expect(textFor(suggested, 'fr').suggested).toBe(true);
    expect(textFor(suggested, 'nl').suggested).toBe(false);
    expect(textFor(suggested, 'en').suggested).toBe(false);
  });
});

describe("Today's messages", () => {
  const at = (date: string, overrides: Partial<MyCrewMessage> = {}): MyCrewMessage => ({
    ...message,
    ...overrides,
    id: `${date}-${overrides.id ?? 'x'}`,
    date,
  });

  it('keeps today and coming days, and earlier ones still to confirm', () => {
    const shown = messagesForToday(
      [
        at('2031-03-12'),
        at('2031-03-10'),
        at('2031-03-08', { id: 'open' }),
        at('2031-03-08', { id: 'done', confirmedAt: '2031-03-08T07:00:00.000Z' }),
        at('2031-03-07', { id: 'info', askConfirmation: false }),
        at('2031-03-09', { id: 'here' }),
      ],
      '2031-03-10',
      new Set(['2031-03-09-here']),
    );
    expect(shown.map((m) => m.id)).toEqual(['2031-03-08-open', '2031-03-10-x', '2031-03-12-x']);
  });
});

describe('confirmations', () => {
  it('counts only workers who can read the message in Flie', () => {
    const site: SiteCrewMessage = {
      ...message,
      recipients: [
        { workerId: 'a', workerName: 'A', hasSignIn: true, confirmedAt: '2031-03-10T07:00:00Z' },
        { workerId: 'b', workerName: 'B', hasSignIn: true, confirmedAt: null },
        { workerId: 'c', workerName: 'C', hasSignIn: false, confirmedAt: null },
      ],
    };
    expect(confirmationCount(site)).toEqual({ confirmed: 1, reachable: 2 });
  });

  it('recognises its own outbox actions', () => {
    expect(confirmedMessageId(confirmationPath('m1'))).toBe('m1');
    expect(confirmedMessageId('/work-orders/m1/actions')).toBeNull();
  });
});
