/**
 * The model withdrawal instructions and form of the Economic Law Code, Book VI, annexes 1 and 2,
 * filled in for a contract for services (BC24, ADR 0087). Copied word for word from the Dutch
 * text saved as `economic-law-code-2013` (to 4 August 2026), with the options the annex gives for
 * a service: (1) a, and (6). No French or English official text is saved, so none is offered: a
 * translation by Flie would not be the model. Data only.
 */
export const WITHDRAWAL_TITLE = 'Herroepingsrecht';

/** The instructions; `{company}` is where annex 1 asks for the company's details. */
export const WITHDRAWAL_INSTRUCTIONS: readonly string[] = [
  'U heeft het recht om binnen een termijn van 14 dagen zonder opgave van redenen de overeenkomst te herroepen.',
  'De herroepingstermijn verstrijkt 14 dagen na de dag van de sluiting van de overeenkomst.',
  'Om het herroepingsrecht uit te oefenen, moet u ons ({company}) via een ondubbelzinnige verklaring (bijvoorbeeld schriftelijk per post of e-mail) op de hoogte stellen van uw beslissing de overeenkomst te herroepen. U kunt hiervoor gebruikmaken van het bijgevoegde modelformulier voor herroeping, maar bent hiertoe niet verplicht.',
  'Om de herroepingstermijn na te leven volstaat het om uw mededeling betreffende uw uitoefening van het herroepingsrecht te verzenden voordat de herroepingstermijn is verstreken.',
];

export const WITHDRAWAL_EFFECTS_TITLE = 'Gevolgen van de herroeping';

export const WITHDRAWAL_EFFECTS: readonly string[] = [
  'Als u de overeenkomst herroept, ontvangt u alle betalingen die u tot op dat moment heeft gedaan, inclusief leveringskosten (met uitzondering van eventuele extra kosten ten gevolge van uw keuze voor een andere wijze van levering dan de door ons geboden goedkoopste standaard levering) onverwijld en in ieder geval niet later dan 14 dagen nadat wij op de hoogte zijn gesteld van uw beslissing de overeenkomst te herroepen, van ons terug. Wij betalen u terug met hetzelfde betaalmiddel als waarmee u de oorspronkelijke transactie heeft verricht, tenzij u uitdrukkelijk anderszins heeft ingestemd; in ieder geval zullen u voor zulke terugbetaling geen kosten in rekening worden gebracht.',
  'Als u heeft verzocht om de verrichting van diensten te laten beginnen tijdens de herroepingstermijn, betaalt u een bedrag dat evenredig is aan hetgeen op het moment dat u ons ervan in kennis heeft gesteld dat u de overeenkomst herroept reeds geleverd is, vergeleken met de volledige uitvoering van de overeenkomst.',
];

export const WITHDRAWAL_FORM_TITLE = 'Modelformulier voor herroeping';

export const WITHDRAWAL_FORM_HINT =
  '(dit formulier alleen invullen en terugzenden als u de overeenkomst wilt herroepen)';

export const WITHDRAWAL_FORM: readonly string[] = [
  'Aan {company}:',
  'Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze overeenkomst betreffende de verkoop van de volgende goederen/levering van de volgende dienst (*) herroep/herroepen (*)',
  'Besteld op (*)/Ontvangen op (*)',
  'Naam/Namen consument(en)',
  'Adres consument(en)',
  'Handtekening van consument(en) (alleen wanneer dit formulier op papier wordt ingediend)',
  'Datum',
];

export const WITHDRAWAL_FORM_FOOTNOTE = '(*) Doorhalen wat niet van toepassing is.';
