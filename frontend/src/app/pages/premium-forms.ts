/**
 * The Flemish contractor certificates for Mijn VerbouwPremie, as saved on 6 December 2026
 * (`legal-sources/mvp-contractor-certificate-*.pdf`): forms, not law. The declarations are the
 * forms' own Dutch words, for the signer to read; Flie never ticks or signs them. Line breaks and
 * bullet marks are the only changes.
 */
import type { PremiumForm } from './premium-rules';

export interface FormText {
  readonly title: string;
  readonly code: string;
  readonly declarations: readonly string[];
}

const PLACE = 'op het hierboven opgegeven uitvoeringsadres';
const NORMS = 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie';
const LAMBDA =
  'dat de lambdawaarden voor de berekening van de Rd-waarde zijn bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring van Prestatie) van het product;';
const LAYERS =
  'dat de Rd-waarde van bestaande isolatielagen of afwerkingslagen niet mee zijn verrekend;';
const HEATED =
  'dat de isolatiefacturen alleen betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;';

export const PREMIUM_FORMS: Readonly<Record<PremiumForm, FormText>> = {
  roof: {
    title: 'Attest van de aannemer over dak- of zolderisolatie',
    code: 'MVP-03-010326',
    declarations: [
      'Ik verklaar dat:',
      `ik isolatie heb geplaatst ${PLACE};`,
      `de geplaatste isolatie voldoet aan de ${NORMS};`,
      LAMBDA.slice(4),
      LAYERS.slice(4),
      HEATED.slice(4),
      'de zolderruimte onverwarmd is bij de isolatie van de zoldervloer;',
      'een dampscherm aanwezig is aan de binnenzijde bij de isolatie van het hellend dak;',
      'ik geen overzetdak over een asbesthoudende dakbedekking heb geplaatst.',
    ],
  },
  asbestos: {
    title: 'Attest van de aannemer over asbestverwijdering',
    code: 'MVP-03-150926',
    declarations: [
      'Ik verklaar',
      `dat ik asbesthoudende materialen heb verwijderd ${PLACE};`,
      `dat het asbest is verwijderd volgens de ${NORMS};`,
      'dat het asbest is verwijderd van het dak of onderdak;',
      'dat de asbestverwijdering is uitgevoerd door een persoon die, op het moment van de uitvoering van de werken, beschikte over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex welzijn op het werk;',
      'dat het asbest is verwijderd volgens CVGP OVAM ‘Veilig werken met asbestdaken en -gevels’ of dat de aannemer lid is van het Asbestcharter voor dakaannemers.',
    ],
  },
  wall: {
    title: 'Attest van de aannemer over buitenmuurisolatie',
    code: 'MVP-03-010326',
    declarations: [
      'Ik verklaar:',
      'dat de gebruikte materialen, plaatsingstechnieken en plaatsers volledig voldoen aan de STS (zie artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificatie);',
      `dat ik isolatie heb geplaatst ${PLACE};`,
      `dat de geplaatste isolatie voldoet aan de ${NORMS};`,
      LAMBDA,
      LAYERS,
      HEATED,
      'dat de isolatiefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten bebouwing.',
    ],
  },
  joinery: {
    title: 'Attest van de aannemer over ramen of deuren',
    code: 'MVP-03-010326',
    declarations: [
      'Ik verklaar:',
      `dat ik beglazing (of transparante kunststofplaten of lichtkoepels), of ramen en buitendeuren met hoogrendementsglas of volle buitendeuren heb geplaatst ${PLACE};`,
      `dat de geplaatste beglazing (of transparante kunststofplaten of lichtkoepels), of ramen en buitendeuren met hoogrendementsglas of volle buitendeuren voldoen aan de ${NORMS};`,
      'dat de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;',
      'dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel wordt bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;',
      'dat de beglazing niet is geplaatst in een veranda (ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning).',
    ],
  },
  floor: {
    title: 'Attest van de aannemer over kelder- of vloerisolatie',
    code: 'MVP-01-220523',
    declarations: [
      `Ik verklaar dat ik isolatie heb geplaatst ${PLACE}.`,
      'Ik verklaar dat de geplaatste isolatie voldoet aan de normen en eisen die vermeld zijn op www.vlaanderen.be/mijnverbouwpremie.',
      'Ik verklaar dat de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde, zijn bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring van Prestatie) van het product.',
      'Ik verklaar dat de Rd-waarde van bestaande isolatielagen of afwerkingslagen niet mee zijn verrekend.',
      'Ik verklaar dat de isolatiefacturen alleen betrekking hebben op isolatie van direct of indirect verwarmde ruimtes.',
    ],
  },
  pump: {
    title: 'Attest van de aannemer over een warmtepomp',
    code: 'MVP-03-260501',
    declarations: [
      'Ik verklaar dat',
      `ik de warmtepomp heb geïnstalleerd ${PLACE};`,
      `de geïnstalleerde pomp voldoet aan de ${NORMS};`,
      'de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet ikzelf;',
      'ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken;',
      'de lucht-luchtwarmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige centrale verwarming is voor het gehele gebouw en het volledige gebouw fossielvrij is;',
      'als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw, de warmtepomp standaard niet actief kan koelen of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer actief kan koelen;',
      'de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur, volgens EN 14511;',
      'de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening (EU) nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.',
    ],
  },
  boiler: {
    title: 'Attest van de aannemer over een warmtepompboiler in een woongebouw',
    code: 'MVP-03-260301',
    declarations: [
      'Ik verklaar dat',
      `ik de warmtepompboiler heb geïnstalleerd ${PLACE};`,
      `de geïnstalleerde boiler voldoet aan de ${NORMS};`,
      'ik de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken;',
      'de warmtepompboiler alleen gebruikt wordt voor sanitair warm water;',
      'de warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen (alleen voor investeringen met eindfactuur vanaf 2021).',
    ],
  },
};
