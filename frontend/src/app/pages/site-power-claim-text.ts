/**
 * The claim for a late connection to the Flemish electricity grid (BC112, ADR 0247), from the Energy
 * Decree (art. 4.1.11/2 and 4.1.11/3) and the Energy Decision (art. 3.1.43, §§ 1 and 4). It names no
 * total: the amounts are indexed and the figures are not stored in Flie.
 */
import type { PowerCard } from './site-power-models';

export type LateConnection = Pick<
  PowerCard,
  'kind' | 'reference' | 'askedOn' | 'promisedOn' | 'connectedOn'
>;

const KIND = {
  temporary: 'tijdelijke aansluiting van een werf',
  other: 'eenvoudige aansluiting, niet van een wooneenheid',
  study: 'aansluiting met detailstudie',
  dwelling: 'eenvoudige of tijdelijke aansluiting van een wooneenheid',
} as const;
const BLANK = '[aan te vullen]';

const LONG = new Intl.DateTimeFormat('nl-BE', { dateStyle: 'long', timeZone: 'UTC' });
const day = (value: string | null): string =>
  value === null ? BLANK : LONG.format(new Date(`${value}T00:00:00Z`));

export function claimLetter(
  card: LateConnection,
  site: string,
  company: string,
  today: string,
): { readonly subject: string; readonly paragraphs: readonly string[] } {
  return {
    subject: 'Aanvraag van een vergoeding voor een laattijdige aansluiting',
    paragraphs: [
      [
        `Van: ${company}`,
        `Aan: de elektriciteitsdistributienetbeheerder ${BLANK}`,
        `Datum: ${day(today)}`,
      ].join('\n'),
      [
        `Nummer van de aanvaarde offerte of de factuur: ${card.reference ?? BLANK}`,
        `Plaats van de aansluiting: ${site}`,
        `Soort aansluiting: ${card.kind === null ? BLANK : KIND[card.kind]}`,
        ...(card.askedOn === null ? [] : [`Aangevraagd op: ${day(card.askedOn)}`]),
        `Afgesproken dag: ${day(card.promisedOn)}`,
        `Aangesloten op: ${day(card.connectedOn)}`,
      ].join('\n'),
      'U hebt de aansluiting later uitgevoerd dan wij hadden afgesproken. Wij vragen daarom de vergoeding per dag vertraging van artikel 4.1.11/3 van het Energiedecreet van 8 mei 2009, geïndexeerd volgens artikel 4.1.11/2.',
      'Wij vragen u de ontvangst van deze aanvraag te bevestigen binnen tien werkdagen, en de vergoeding te betalen binnen zestig kalenderdagen na de indiening, met de berekening van het bedrag (artikel 3.1.43, § 4, van het Energiebesluit van 19 november 2010).',
      `Rekeningnummer: ${BLANK}`,
      'Bijlagen: de aanvaarde offerte of de factuur, en het bericht met de afgesproken dag.',
      'Naam, functie en handtekening:',
    ],
  };
}
