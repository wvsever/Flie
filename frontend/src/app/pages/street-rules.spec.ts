import {
  cityPlacesSigns,
  inGhent,
  letterAsked,
  letterRule,
  letterText,
  boardRule,
  boardText,
  signsAsked,
  signsLate,
  signsPlaceBy,
  signsUpBy,
  type Place,
} from './street-rules';

// BC103 and BC123 (ADRs 0245 and 0246): the examples of both tickets. Addresses are invented.
const GHENT: Place = { address: 'Voorbeeldstraat 1, 9000 Gent', region: 'flanders' };
const LEUVEN: Place = { address: 'Voorbeeldstraat 1, 3000 Leuven', region: 'flanders' };
const BRUSSELS: Place = { address: 'Voorbeeldstraat 1, 1000 Brussel', region: 'brussels' };
const WALLONIA: Place = { address: 'Rue Exemple 1, 5000 Namur', region: 'wallonia' };
const plain = { fullClosure: false, streetWorks: false, executionPermit: null } as const;

describe('letters to the neighbours', () => {
  it('reads Ghent from the address, and only in Flanders', () => {
    expect(inGhent(GHENT)).toBe(true);
    expect(inGhent({ address: 'Exemple 2, 9040 Sint-Amandsberg', region: null })).toBe(true);
    expect(inGhent({ address: 'Exemple 2, 9080 Lochristi', region: null })).toBe(false);
    expect(inGhent(LEUVEN)).toBe(false);
    // A street named after the city, in another town.
    expect(inGhent({ address: 'Steenweg op Gent 12, 9300 Aalst', region: 'flanders' })).toBe(false);
    expect(inGhent({ address: 'Voorbeeldstraat 1, Gent', region: 'flanders' })).toBe(true);
    expect(inGhent({ ...GHENT, region: 'wallonia' })).toBe(false);
  });

  it('gives the last day per place, and none where no rule was read', () => {
    const start = { startsOn: '2027-03-08', ...plain };
    expect(letterRule(GHENT, start)).toEqual({ rule: 'ghent', lastOn: '2027-03-03' });
    expect(letterRule(GHENT, { ...start, fullClosure: true })).toEqual({
      rule: 'ghent-closure',
      lastOn: '2027-02-26',
    });
    // Utility and infrastructure works: seven calendar days, or ten with a full closure.
    expect(letterRule(GHENT, { ...start, streetWorks: true })).toEqual({
      rule: 'ghent-works',
      lastOn: '2027-03-01',
    });
    expect(letterRule(GHENT, { ...start, streetWorks: true, fullClosure: true }).lastOn).toBe(
      '2027-02-26',
    );
    expect(letterRule(WALLONIA, start)).toEqual({ rule: 'wallonia', lastOn: null });
    expect(letterRule(LEUVEN, start)).toEqual({ rule: 'none', lastOn: null });
  });

  it('counts three working days in Brussels over Easter, or the day before', () => {
    const start = { startsOn: '2027-03-30', fullClosure: false, streetWorks: false };
    // Easter Monday is 29 March 2027.
    expect(letterRule(BRUSSELS, { ...start, executionPermit: 'needed' }).lastOn).toBe('2027-03-24');
    expect(letterRule(BRUSSELS, { ...start, executionPermit: 'exempt' }).lastOn).toBe('2027-03-29');
    expect(letterRule(BRUSSELS, { ...start, executionPermit: null })).toEqual({
      rule: 'brussels-ask',
      lastOn: null,
    });
  });

  it('asks again when the start moved, until a letter for the new start went out', () => {
    const told = { startsOn: '2027-03-08', deliveredOn: '2027-03-02', ...plain };
    const today = '2027-03-04';
    expect(letterAsked(GHENT, [told], '2027-03-08', today)).toBeNull();
    expect(letterAsked(GHENT, [told], '2027-03-16', today)).toEqual({
      asked: 'moved',
      told: '2027-03-08',
      lastOn: '2027-03-11',
    });
    const again = { ...told, startsOn: '2027-03-16', deliveredOn: null };
    expect(letterAsked(GHENT, [told, again], '2027-03-16', today)?.asked).toBe('moved');
    const delivered = { ...again, deliveredOn: '2027-03-04' };
    expect(letterAsked(GHENT, [told, delivered], '2027-03-16', today)).toBeNull();
    // Moved back to the start the neighbours know.
    expect(letterAsked(GHENT, [told, again], '2027-03-08', today)).toBeNull();
  });

  it('asks for the delivery only near the last day, and not once the work started', () => {
    const letter = { startsOn: '2027-03-08', deliveredOn: null, ...plain };
    expect(letterAsked(GHENT, [letter], '2027-03-08', '2027-02-27')).toBeNull();
    expect(letterAsked(GHENT, [letter], '2027-03-08', '2027-02-28')?.asked).toBe('deliver');
    expect(letterAsked(LEUVEN, [letter], '2027-03-08', '2027-03-05')).toMatchObject({
      asked: 'deliver',
      lastOn: null,
    });
    expect(letterAsked(GHENT, [letter], '2027-03-08', '2027-03-09')).toBeNull();
    expect(letterAsked(GHENT, [], '2027-03-08', '2027-03-05')).toBeNull();
  });

  it('writes the letter in the language of the neighbours', () => {
    const letter = {
      startsOn: '2027-03-08',
      endsOn: null,
      work: 'Stelling (demo)',
      hindrance: null,
      fullClosure: true,
      contactName: 'Kim (demo)',
      contactPhone: '0000 00 00 01',
    };
    const nl = letterText('nl', letter, 'Voorbeeldstraat 1');
    expect(nl.lines[0]).toContain('maandag 8 maart 2027');
    expect(nl.lines).toHaveLength(4);
    expect(nl.lines.join(' ')).toContain('Bel Kim (demo) op 0000 00 00 01');
    const fr = letterText('fr', { ...letter, endsOn: '2027-03-19', hindrance: 'Bruit' }, 'Rue 1');
    expect(fr.lines[1]).toContain('vendredi 19 mars 2027');
    expect(fr.lines).toHaveLength(6);
  });
});

describe('the board at the site', () => {
  it('gives the facts of the letter without the name of whom to call', () => {
    const letter = {
      startsOn: '2027-03-08',
      endsOn: '2027-03-19',
      work: 'Stelling (demo)',
      hindrance: 'Bruit',
      fullClosure: true,
      contactName: 'Kim (demo)',
      contactPhone: '0000 00 00 01',
    };
    const nl = boardText('nl', { ...letter, endsOn: null, hindrance: null }, 'Bouw (demo)', '');
    expect(nl.lines).toEqual([
      'Stelling (demo)',
      'Vanaf maandag 8 maart 2027',
      'De straat is tijdens deze werken volledig afgesloten.',
    ]);
    expect([nl.by, nl.phone]).toEqual([
      'Uitvoerder: Bouw (demo)',
      'Vragen of klachten? Tel. 0000 00 00 01',
    ]);
    const fr = boardText('fr', letter, 'Bouw (demo)', 'Client (demo)');
    expect(fr.lines).toHaveLength(6);
    expect(fr.lines.at(-1)).toBe('Maître d’ouvrage : Client (demo)');
    expect(JSON.stringify([nl, fr])).not.toContain('Kim');
  });

  it('names the rule that was read for the place', () => {
    expect([GHENT, LEUVEN, BRUSSELS, WALLONIA].map(boardRule)).toEqual([
      'ghent',
      'none',
      'brussels',
      'wallonia',
    ]);
  });
});

describe('signs for parking places', () => {
  const signs = { startsOn: '2027-03-04', startsTime: '07:00', hoursBefore: null };

  it('counts 48 hours in Ghent and the typed hours elsewhere', () => {
    expect(signsUpBy(GHENT, signs)).toEqual({ day: '2027-03-02', time: '07:00' });
    expect(signsUpBy(LEUVEN, signs)).toBeNull();
    expect(signsUpBy(LEUVEN, { ...signs, hoursBefore: 24 })).toEqual({
      day: '2027-03-03',
      time: '07:00',
    });
    expect(signsUpBy(GHENT, { ...signs, hoursBefore: 72 })?.day).toBe('2027-03-01');
  });

  it('counts back to the hours in which Ghent lets signs be placed', () => {
    const by = (time: string) => signsPlaceBy(GHENT, { day: '2027-03-02', time });
    expect(by('07:00')).toEqual({ day: '2027-03-01', time: '16:00' });
    expect(by('10:30')).toEqual({ day: '2027-03-02', time: '10:30' });
    expect(by('18:00')).toEqual({ day: '2027-03-02', time: '16:00' });
    expect(signsPlaceBy(LEUVEN, { day: '2027-03-02', time: '07:00' }).time).toBe('07:00');
  });

  it('says when they went up too late', () => {
    const by = signsUpBy(GHENT, signs);
    const today = '2027-03-02';
    expect(signsLate(by, { upOn: '2027-03-02', upTime: '07:00' }, today)).toBe(false);
    expect(signsLate(by, { upOn: '2027-03-02', upTime: '09:00' }, today)).toBe(true);
    expect(signsLate(by, { upOn: null, upTime: null }, today)).toBe(false);
    expect(signsLate(by, { upOn: null, upTime: null }, '2027-03-03')).toBe(true);
    expect(signsLate(null, { upOn: null, upTime: null }, '2027-03-05')).toBe(false);
  });

  it('asks to put them up from the day before, and to take them away after the permit', () => {
    const by = signsUpBy(GHENT, signs);
    const own = { ...signs, upOn: null, validUntil: '2027-03-05' };
    expect(signsAsked(by, own, '2027-02-28')).toBeNull();
    expect(signsAsked(by, own, '2027-03-01')).toBe('putUp');
    expect(signsAsked(by, own, '2027-03-05')).toBeNull();
    const up = { ...own, upOn: '2027-03-02' };
    expect(signsAsked(by, up, '2027-03-05')).toBeNull();
    expect(signsAsked(by, up, '2027-03-06')).toBe('takeAway');
  });

  it('knows from when Ghent places the signs itself', () => {
    expect(cityPlacesSigns(GHENT, '2026-12-31')).toBe(false);
    expect(cityPlacesSigns(GHENT, '2027-01-01')).toBe(true);
    expect(cityPlacesSigns(LEUVEN, '2027-01-01')).toBe(false);
  });
});
