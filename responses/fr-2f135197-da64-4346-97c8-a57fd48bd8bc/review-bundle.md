# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 12.7,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-1673d337-3395-40c6-9cfb-76b3098aa811

- inputSha256: `1691c5efb2eeb4bab8bc1c3d57c84f9e89f715de795f5a5850b4f65e1223efe3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1673d337-3395-40c6-9cfb-76b3098aa811",
 "kind": "obligation",
 "title": "Royal decree 30 March 1967 art. 46, para. 2: holiday certificate the employer gives a departing white-collar worker, and its required contents",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :"
  },
  {
   "id": "e2",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;"
  },
  {
   "id": "e3",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld"
  },
  {
   "id": "e4",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen."
  },
  {
   "id": "e5",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het aantal overgedragen vakantiedagen krachtens artikel 64, 1"
  },
  {
   "id": "e6",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."
  },
  {
   "id": "e7",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-bd9b0845db93614fff882821",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar"
  },
  {
   "id": "e8",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en)"
  },
  {
   "id": "e9",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de bijdragen betaald door de werkgever op de aangegeven bedragen"
  },
  {
   "id": "e10",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de brutobedragen van het uitbetaald aanvullend vakantiegeld;"
  },
  {
   "id": "e11",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-774c94e04414badb26e18144",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het aantal dagen aanvullende vakantie reeds opgenomen door de bediende"
  },
  {
   "id": "e12",
   "sourceId": "social-security-principles-act-1981",
   "sourceSha256": "a0cf7eec36c0708902083f0affd3dd6501b255c9686c5d988ecbb522464f3ac4",
   "passageId": "p-98d4334e48577c8559e3f01d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"
  }
 ],
 "actor": {
  "text": "The employer of a departing white-collar worker (cases of para. 1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hands over a holiday certificate for each holiday service year concerned.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The certificate states the employment period and any assimilated period, agreed working time and changes, gross simple and double holiday pay paid, employer contributions, holiday days already taken and the regime, supplementary holiday pay and days, carried-over days, and that the normal-wage part is a prepayment for holiday to be taken with another employer.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e8",
    "e9",
    "e10",
    "e11"
   ]
  },
  {
   "text": "Why the certificate matters: under art. 23bis, § 3, of the Act of 29 June 1981 the single departure holiday pay must be declared both by the employer that pays it and by the employer that employs the white-collar worker when the holiday days it covers are taken; the certificate's day counts and amounts let the new employer do so (reading; art. 23bis does not name the certificate).",
   "evidenceIds": [
    "e12",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "For an agency (interim) white-collar worker, the certificate is delivered only at the end of the holiday service year, or at the end of the last agency assignment if earlier.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.",
  "Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.",
  "Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.",
  "For Flie, a departing worker's holiday days taken (from approved holiday requests) are an input to this certificate prepared by payroll; Flie itself does not issue it (product inference).",
  "Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, Justel text updated to 1 June 2026) was read; § 3 explains the double declaration of single departure holiday pay that the certificate supports. The certificate's contents still rest on the royal decree of 30 March 1967 as updated to 18 October 2023; a later change was not checked.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (context)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

## lk-19314cbc-c248-4d54-a970-487f6bd9cbfa

- inputSha256: `e3eb7f9e705296834eecda7238cb309386622b16e9e4d5eb2b9e7448af5ab7b2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-19314cbc-c248-4d54-a970-487f6bd9cbfa",
 "kind": "definition",
 "title": "Architect Act of 20 February 1939, art. 2 § 1 (restored by the Act of 15 February 2006, in force 1 July 2007): the natural persons who may practise the architect profession are those authorised to bear the title of architect under art. 1, engineers graduated under the laws on academic degrees or with a diploma from a Belgian university or an equated institution, and officers of the engineering corps or artillery from the application school; the list is not exhaustive, since § 2 (wording from 22 June 2024) also allows legal persons meeting five conditions and § 5 sets a language requirement for beneficiaries of recognised professional qualifications",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4",
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :"
  },
  {
   "id": "e2",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;"
  },
  {
   "id": "e3",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;"
  },
  {
   "id": "e4",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;"
  },
  {
   "id": "e5",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de officieren der genie of der artillerie die uit de applicatieschool komen."
  },
  {
   "id": "e6",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"
  },
  {
   "id": "e7",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten."
  },
  {
   "id": "e8",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-7778f8fe16f386697a37e368",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.)"
  },
  {
   "id": "e9",
   "sourceId": "architect-profession-act-1939-02-20",
   "sourceSha256": "3832ebf4c18f049ee302c7f1c001127f2b7e51ae7a958cc8b90980adae606a73",
   "passageId": "p-ab9dc17ed161902501003b33",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"
  }
 ],
 "actor": {
  "text": "Natural persons who wish to practise the architect profession.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May practise the architect profession if they fall within one of the four § 1 categories.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Categories: (1) persons authorised to bear the title of architect under art. 1; (2) engineers graduated under the laws on academic degrees; (3) engineers with a diploma from a Belgian university as defined by those laws or from an equated institution; (4) officers of the engineering corps or artillery from the application school.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not exhaustive: under § 2 (Act of 3 May 2024, in force 22 June 2024) a legal person may also practise the profession if it meets the five listed conditions, including registration on a roll of the Order of Architects.",
   "evidenceIds": [
    "e6",
    "e7",
    "e9"
   ]
  },
  {
   "text": "Beneficiaries of recognised professional qualifications must have the language knowledge required for practising in Belgium (§ 5).",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024), archived as architect-profession-act-1939-02-20. Art. 2 was restored by the Act of 15 February 2006 (in force 1 July 2007 per the article heading). Force on 15 December 2026 and later amendments were not verified.",
  "The conditions for bearing the title under art. 1, registration with the Order of Architects for natural persons (Act of 26 June 1963) and the incompatibility rules are outside this paragraph and were not read for this proposition; § 2's five conditions for legal persons are only summarised.",
  "The insurance prohibition of § 4, which applies to everyone who practises, is in the separate proposition lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6.",
  "For Flie: a site record may hold the architect's identity as supplied by the office; Flie does not verify who may practise as an architect.",
  "LR5 improvement 2026-12-15: split from lk-7a1e42a3-1564-4ff3-90da-949e99797935, which two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found joined the § 1 entitlement and the § 4 insurance prohibition; § 2 (legal persons) and § 5 (language knowledge) are added so the § 1 list does not read as exhaustive.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from architect-profession-act-1939-02-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-7a1e42a3-1564-4ff3-90da-949e99797935",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5"
   ],
   "note": "Atomic successor (art. 2 § 1) of the compound original, from the same archived text."
  }
 ]
}
```

### architect-profession-act-1939-02-20 p-5b40e1967740c43e7ac9787f (context)

```text
4° de aanvrager die voldoet aan de eisen van artikel 2, § 3, van de wet van 12 februari 2008 tot instelling van een nieuw algemeen kader voor de erkenning van EG-beroepskwalificaties, waar met een opleidingstitel wordt gelijkgesteld elke in een derde land afgegeven opleidingstitel, wanneer de houder ervan in het beroep van architect een beroepservaring van drie jaar heeft op het grondgebied van de lidstaat die de betrokken opleidingstitel heeft erkend en indien die lidstaat deze beroepservaring bevestigt;) <W 2008-11-21/50, art. 2, 5°, 009; Inwerkingtreding : 21-02-2009>
(§ 6. De architecten, begunstigden van de erkenning van beroepskwalificaties, hebben het recht gebruik te maken van academische titels die hun verleend zijn in de lidstaat van oorsprong, en eventueel van de afkorting daarvan, in de taal van de lidstaat van herkomst. Deze titel wordt gevolgd door de naam en de plaats van de instelling of van de examencommissie die de titel heeft verleend. Wanneer een academische titel van de lidstaat van oorsprong kan worden verward met een titel waarvoor een aanvullende opleiding is vereist die de begunstigde niet heeft gevolgd, kan de Orde van Architecten voorschrijven dat de begunstigde een academische titel van de lidstaat van oorsprong voert in een passende vorm.) <W 2008-11-21/50, art. 2, 6°, 009; Inwerkingtreding : 21-02-2009>
[1 § 7. De bepalingen betreffende het waarschuwingsmechanisme en elektronische procedures bedoeld in de artikelen 27/1 en 27/2 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties zijn van toepassing.]1
----------
(1)<W 2017-07-21/32, art. 2, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2021-08-29/23, art. 3, 013; Inwerkingtreding : 07-10-2021>
```

### architect-profession-act-1939-02-20 p-7778f8fe16f386697a37e368 (cited)

```text
Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :
1° de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;
2° de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;
3° de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;
4° de officieren der genie of der artillerie die uit de applicatieschool komen.
§ 2. [4 Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:
1° meer dan vijftig procent van het geheel van de leden van het bestuursorgaan die optreden in naam en voor rekening van de rechtspersoon, zijn natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en ingeschreven zijn op één van de tabellen van de Orde van architecten en van wie de vaste vertegenwoordiger in de zin van artikel 2:55 van het Wetboek van vennootschappen en verenigingen zelf ook gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs; geen enkel lid van het bestuursorgaan is aannemer van openbare of private werken of architect-ambtenaar;
2° overeenkomstig het Wetboek van vennootschappen en verenigingen vermeldt zijn voorwerp het verlenen van diensten die behoren tot de uitoefening van het beroep van architect en, in voorkomend geval, de andere activiteiten die mogen uitgeoefend worden en die niet onverenigbaar mogen zijn met de uitoefening van het beroep van architect;
3° meer dan vijftig procent van de aandelen en van de stemrechten zijn in het bezit van natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of van rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten; de aandelen mogen in het bezit zijn van natuurlijke of rechtspersonen met uitsluiting van de aannemers van openbare of private werken en van de architecten-ambtenaren, die gemeld zijn bij de raad van de Orde van architecten;
4° de rechtspersoon bezit geen deelnemingen in andere vennootschappen en/of rechtspersonen waarvan het voorwerp en/of de activiteiten onverenigbaar zijn met het beroep van architect;
5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten.
Wanneer wegens het overlijden van een natuurlijke persoon bedoeld in het eerste lid, 1° of 3°, de rechtspersoon niet meer beantwoordt aan de voorwaarden om het beroep van architect uit te oefenen maar ten minste een van de natuurlijke personen bedoeld in het eerste lid, 1° of 3°, gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs of een zelfstandige architect is die gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs, de handelingen uitoefent die tot het beroep behoren, beschikt die rechtspersoon over een termijn van zes maanden om zich in regel te stellen met die voorwaarden. Gedurende die termijn mag de rechtspersoon het beroep van architect verder uitoefenen.
Onverminderd het tweede lid, trekt de raad van de Orde van architecten de toelating om het beroep van architect uit te oefenen in indien de rechtspersoon niet langer voldoet aan de voorwaarden om het beroep van architect uit te oefenen. De intrekking van de toelating om het beroep van architect uit te oefenen, heeft de weglating van de tabel van de Orde van architecten tot gevolg.]4
§ 3. [4 Onder de leden van het bestuursorgaan van de rechtspersoon mogen enkel de personen bedoeld in paragraaf 2, eerste lid, 1°, voor de toepassing van deze wet, in het kader van hun mandaat bestuurshandelingen verrichten die rechtstreeks verband houden met de uitoefening van het beroep van architect of de rechtspersoon vertegenwoordigen in rechtshandelingen die het beroep van architect betreffen.
Onverminderd de verplichtingen van de rechtspersoon om de deontologische regels na te leven, zijn die personen ook onderworpen aan de deontologische regels in het kader van de verrichting van die handelingen.]4
§ 4. [3 Niemand mag het beroep van architect uitoefenen zonder verzekerd te zijn, overeenkomstig de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector, alsook de wet van betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector.]3
(§ 5. De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.) <W 2008-11-21/50, art. 3, 009; Inwerkingtreding : 21-02-2009>
[1 De controles bedoeld om de talenkennis bedoeld in het eerste lid na te gaan kunnen worden opgelegd indien er een ernstige en concrete twijfel over bestaat of de beroepsbeoefenaar over voldoende talenkennis beschikt voor de beroepswerkzaamheden die hij wil uitoefenen.
Deze controles mogen slechts worden uitgevoerd na de erkenning van de beroepskwalificatie.
De Orde van architecten verzekert zich ervan dat de controle evenredig is met de uit te oefenen activiteit.]1
```

### architect-profession-act-1939-02-20 p-ab9dc17ed161902501003b33 (context)

```text
----------
(1)<W 2017-07-21/32, art. 3, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
(3)<W 2019-05-09/16, art. 20, 012; Inwerkingtreding : 01-07-2019>
(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

## lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75

- inputSha256: `b45a6b7b7a89e5727fe6d0330dc78cb915185ef7b706bbe8b64559e797564501`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75",
 "kind": "financial",
 "title": "Guaranteed wages when construction work already started is interrupted by bad weather",
 "actor": {
  "text": "Worker in an enterprise within the decree's activity-specific construction joint committee scope.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Entitled to the normal daily wage that would have been earned had the daily task been completed, subject to the payment mechanism and exceptions in articles 2 and 4.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Fit for work when travelling to work; able to commence the normal task on arrival; ongoing work then cannot continue due to bad weather.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Strike excluded; article 2 provides conditional half payment by the employer and article 4 provides a specific release from that payment.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Interruption occurs after the worker starts the task.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "This is an extraction limitation, not a change to the legal wording.",
  "Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.",
  "Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.",
  "Do not equate this situation with work that cannot start at all, or with temporary unemployment entitlement; verify article 27 of the Employment Contracts Act and RVA E29.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5753c1e1abfaa2c7cc0efbff",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"
  },
  {
   "id": "e2",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-1c438d3f4110a625f0872ad3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."
  },
  {
   "id": "e3",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5e7e9c625e2bc683e8b5e800",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."
  },
  {
   "id": "e4",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-f20c12e46c9d7c8f42ffd19e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"
  }
 ]
}
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (context)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (context)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

## lk-51f48941-bf63-43de-b69d-6f9334ab2109

- inputSha256: `0f8cc9986f72bae22a4a4c86043a6c1d5143446067b2ce07c8dc518f5d6121dd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-51f48941-bf63-43de-b69d-6f9334ab2109",
 "kind": "exception",
 "title": "Programme Act (I) of 27 December 2006 art. 125, §§ 1 and 2 (in force 1 April 2007): a victim of an asbestos disease compensated by the Asbestos Fund, or the victim's dependants, cannot sue the liable third party (with its employees or agents) within the implementing decrees of art. 116, 2° and 3° for full compensation, except where the third party caused the disease intentionally, which includes continued exposure despite an unheeded asbestos order of a Belgian authority",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-2447abbd8214799f21cc9463",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers"
  },
  {
   "id": "e2",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-2447abbd8214799f21cc9463",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116"
  },
  {
   "id": "e3",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-2447abbd8214799f21cc9463",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt."
  },
  {
   "id": "e4",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-2447abbd8214799f21cc9463",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven"
  },
  {
   "id": "e5",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-ffd948d6158d0332701825ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19"
  },
  {
   "id": "e6",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-2447abbd8214799f21cc9463",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>"
  },
  {
   "id": "e7",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-f270eaaad1fea31639de6219",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° de opbrengst van bijdragen ten laste van de werk-"
  },
  {
   "id": "e8",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-f270eaaad1fea31639de6219",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "leg in de Ministerraad, de categorieën van werkgevers"
  },
  {
   "id": "e9",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-2eb9273cb1e0f77eceb10bce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° ter financiering van de tussenkomst van het Scha-"
  },
  {
   "id": "e10",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-34ba5f9348e25dfce5f5cbd5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zekerheid voor de zelfstandige werknemers bepalen."
  },
  {
   "id": "e11",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-388c5aaf4a48d1356a23f2d0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 116, 2° en 3°, en 125, §§ 1 en 2 treden"
  },
  {
   "id": "e12",
   "sourceId": "chamber-doc-54-2369-001",
   "sourceSha256": "de4c08a82fc0f71f4e569d91c35c14695a48ba6f1e7ae5aea61aedb7b99bb39d",
   "passageId": "p-5c2dbcb058f53c9fc2bac54e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de bijdragen een compensatie is voor de burgerlijke"
  },
  {
   "id": "e13",
   "sourceId": "chamber-doc-54-2369-001",
   "sourceSha256": "de4c08a82fc0f71f4e569d91c35c14695a48ba6f1e7ae5aea61aedb7b99bb39d",
   "passageId": "p-5c2dbcb058f53c9fc2bac54e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onschendbaarheid van de werkgever."
  },
  {
   "id": "e14",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-caa341a217bbd77353f137e1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opbrengst van de bijdragen ten laste van de werkgevers die geheel of gedeeltelijk onderworpen zijn aan de wet van 27 juni 1969"
  },
  {
   "id": "e15",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-caa341a217bbd77353f137e1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een dotatie van de Federale Staat die, samen met de bijdrage bedoeld in de bepaling onder 1"
  },
  {
   "id": "e16",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-caa341a217bbd77353f137e1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een financiering via het sociaal statuut van de zelfstandigen voor de tussenkomst van het Asbestfonds ten gunste van de zelfstandigen die slachtoffers zijn van asbestose"
  },
  {
   "id": "e17",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-c4d10f29ac3302e06ae61b5d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(7)<W 2017-05-25/04, art. 5, 031; Inwerkingtreding : 01-01-2020>"
  },
  {
   "id": "e18",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-af2bc776ecde7af0812ef8dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<Opgeheven bij W 2017-05-25/04, art. 6, 003; Inwerkingtreding : 01-01-2017>"
  },
  {
   "id": "e19",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-84dc1cf6774fc94efa56cc26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opbrengst van een bijdrage ten laste van de werkgevers waarvan het rendement minstens gelijk is aan het bedrag bedoeld in 1"
  },
  {
   "id": "e20",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-2002e37510ea41d615262ed3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van werkgevers die vanaf 1 april 2007 bijdragen verschuldigd zijn ter financiering van het Asbestfonds"
  },
  {
   "id": "e21",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-f12e5ea84ae8ee23aaef5bda",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen"
  },
  {
   "id": "e22",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-d33d5be9c1e4193480c6f80d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de programmawet treden in werking op 1 april 2007."
  },
  {
   "id": "e23",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-0ad89dea984236ab168b6bbd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de inwerkingtreding vastleggen van de bepalingen van de programmawet betreffende de financiering van het Asbestfonds door de werkgevers en de zelfstandigen en tevens van de bepalingen in verband met de beperking van de beroepen in burgerlijke aansprakelijkheid tegen de aansprakelijke derde."
  },
  {
   "id": "e24",
   "sourceId": "asbestos-fund-royal-decree-2007-05-11",
   "sourceSha256": "10ad04dac0df22a643903b67312e081aeb7dbcbd35508199254f363e44832256",
   "passageId": "p-3576f68cf1d051ff1f44c828",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Publicatie: 29 mei 2007"
  },
  {
   "id": "e25",
   "sourceId": "programme-act-2006-12-27-fr",
   "sourceSha256": "4050e307e6ebfc96ad712caef5ef8ea208aec95a873ac4701c7b9310e06b1569",
   "passageId": "p-1b28dc6df286a6ef844dc4b1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ne peuvent exercer un recours contre le tiers responsable du dommage"
  },
  {
   "id": "e26",
   "sourceId": "programme-act-2006-12-27-fr",
   "sourceSha256": "4050e307e6ebfc96ad712caef5ef8ea208aec95a873ac4701c7b9310e06b1569",
   "passageId": "p-1b28dc6df286a6ef844dc4b1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116"
  },
  {
   "id": "e27",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-619a6f9554ede8d2bad4aeb5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "intégrale de celui-ci que pour"
  },
  {
   "id": "e28",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-619a6f9554ede8d2bad4aeb5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "autant que ce dernier tombe sous le champ"
  },
  {
   "id": "e29",
   "sourceId": "chamber-doc-51-2773-001",
   "sourceSha256": "16aa706634f6a8344c24d099581b0908c8aefe6b034f065985921319c9098092",
   "passageId": "p-dfc02f48cf3bcca175db3c92",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "part du Fonds amiante ne peut plus exercer de recours"
  },
  {
   "id": "e30",
   "sourceId": "chamber-doc-51-2773-001",
   "sourceSha256": "16aa706634f6a8344c24d099581b0908c8aefe6b034f065985921319c9098092",
   "passageId": "p-dfc02f48cf3bcca175db3c92",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en contrepartie du cofinance"
  },
  {
   "id": "e31",
   "sourceId": "chamber-doc-51-2773-001",
   "sourceSha256": "16aa706634f6a8344c24d099581b0908c8aefe6b034f065985921319c9098092",
   "passageId": "p-dfc02f48cf3bcca175db3c92",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ment de 10 millions d’EUR par les employeurs ne vaut"
  },
  {
   "id": "e32",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-e96ac2ff7e611dac40160f52",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers"
  },
  {
   "id": "e33",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-e96ac2ff7e611dac40160f52",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2° en 3°, valt."
  },
  {
   "id": "e34",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-fa8af1e6c989865d38304370",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ne peuvent exercer un recours contre le tiers responsable du dommage"
  },
  {
   "id": "e35",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-fa8af1e6c989865d38304370",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°."
  },
  {
   "id": "e36",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-99b110bec8d7c1674099f2f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een jaarlijks bedrag van 10 miljoen euro;"
  },
  {
   "id": "e37",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-99b110bec8d7c1674099f2f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning uiterlijk op 31 januari van elk jaar, de bron van alsook de nadere regels voor de storting van dit bedrag."
  },
  {
   "id": "e38",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-99b110bec8d7c1674099f2f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de opbrengst van bijdragen ten laste van de werkgevers waarvan het rendement ten minste gelijk is aan het bedrag bedoeld in 1"
  },
  {
   "id": "e39",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-99b110bec8d7c1674099f2f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de categorie"
  },
  {
   "id": "e40",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-99b110bec8d7c1674099f2f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ter financiering van de tussenkomst van het Schadeloosstellingfonds voor asbestslachtoffers ten gunste van de zelfstandige werknemers slachtoffers van asbestose, kan de Koning"
  },
  {
   "id": "e41",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-ea592b9d514c4d12326f7f94",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "détermine les catégories d'employeurs redevables de cotisations"
  },
  {
   "id": "e42",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-ea592b9d514c4d12326f7f94",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "prévoir un financement par le biais de la sécurité sociale des travailleurs indépendants;"
  },
  {
   "id": "e43",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-3ee6d05e88ee4137e0b069e9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 28 december 2006"
  },
  {
   "id": "e44",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-bdf22525f564b1ff1b4f9cd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Sommaire du 28 décembre 2006"
  }
 ],
 "actor": {
  "text": "A victim of an asbestos disease (and the victim's dependants) compensated under the Asbestos Fund chapter or a similar foreign scheme, and the liable third party (with its employees or agents) falling within the implementing decrees referred to in art. 125 § 1.",
  "evidenceIds": [
   "e1",
   "e2",
   "e32"
  ]
 },
 "action": {
  "text": "The victim and the victim's dependants cannot bring a claim against the liable third party, including its employees or agents, to obtain full compensation for the damage, insofar as that third party falls within the implementing decrees of art. 116, 2° and 3° (§ 1).",
  "evidenceIds": [
   "e1",
   "e2",
   "e32"
  ]
 },
 "conditions": [
  {
   "text": "Scope of the protected third party: § 1 covers a third party within the implementing decrees of 'article 116, 2° and 3°'. As adopted in 2006, art. 116, 2° was the employers' contribution and 3° the financing through the social security of the self-employed. Their implementing decree is chapter II of the royal decree of 11 May 2007: art. 2 set the categories of employers liable to the contribution from 1 April 2007 and art. 3 the yearly amount from the self-employed's global financial management. The decree's report to the King ties the entry into force of the employers' and self-employed financing to that of the restriction of civil claims, and its art. 19 brought arts. 116, 2° and 3°, and 125, §§ 1 and 2 into force on 1 April 2007. The bill's explanatory memorandum says the victim can no longer sue the liable third party within those decrees and calls the immunity the counterpart of the employers' co-financing; the 2017 bill calls the contribution compensation for the employer's civil immunity. Read with that history, the immunity covers employers liable to the Asbestos Fund contribution and self-employed persons within the financing (an interpretation, see limitations). The original Gazette text (28 December 2006) confirms this numbering in both languages: art. 116 listed 1° a yearly amount of EUR 10 million whose source the King sets each year, 2° the employers' contributions, with the King determining the categories of liable employers, and 3° a financing through the social security of the self-employed for self-employed asbestosis victims. Only 2° and 3° call for decrees that identify contributors, so the reference '116, 2° and 3°' in art. 125 § 1 was coherent when published: it points at the employers and self-employed who co-finance the Fund.",
   "evidenceIds": [
    "e2",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12",
    "e13",
    "e19",
    "e20",
    "e21",
    "e22",
    "e23",
    "e29",
    "e30",
    "e31",
    "e36",
    "e37",
    "e38",
    "e39",
    "e40",
    "e41",
    "e42",
    "e43",
    "e44"
   ]
  },
  {
   "text": "Current text: since 1 January 2020 art. 116 lists the employers' contribution under 1° (the liable employers are named in the Act itself), a federal dotation under 2° and the self-employed financing under 3°. Art. 2 of the royal decree of 11 May 2007, which set the liable employer categories, was repealed from 1 January 2017 by the same Act of 25 May 2017; art. 3 (self-employed financing) remains. Art. 125 § 1 still cites 'article 116, 2° and 3°', so read literally it no longer points at the employers' contribution (stale cross-reference, see limitations).",
   "evidenceIds": [
    "e2",
    "e14",
    "e15",
    "e16",
    "e17",
    "e18",
    "e21"
   ]
  },
  {
   "text": "Language versions: the Dutch § 1 bars the claim insofar as the third party falls within the implementing decrees. The French text reads 'ne peuvent exercer un recours ... que si ce dernier tombe sous le champ d'application' of those decrees; read literally, it allows the claim only where the third party falls within them. The divergence is in the original Gazette text of 28 December 2006 in both languages, worded as in the current Justel consolidations; the text adopted by the Chamber had 'que pour autant que' in French, with the same meaning as 'que si'. The explanatory memorandum, in both languages, describes an immunity (see limitations).",
   "evidenceIds": [
    "e1",
    "e2",
    "e25",
    "e26",
    "e27",
    "e28",
    "e29",
    "e32",
    "e33",
    "e34",
    "e35",
    "e43",
    "e44"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A civil claim remains possible where the third party caused the disease intentionally; a third party that kept exposing the victim to asbestos while not (strictly) complying with an order of a Belgian authority concerning asbestos within the set time limit is deemed to have acted intentionally.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "§§ 1 and 2 took effect on 1 April 2007 (art. 133, second paragraph, and royal decree of 11 May 2007, art. 19, published 29 May 2007); the disease reference in § 1 ('artikel 118') was changed by the Act of 5 May 2019, art. 6, in force 1 June 2019.",
   "evidenceIds": [
    "e5",
    "e6",
    "e22",
    "e24"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-fbf987722ea19012b386c1fe76c63551. Real article: art. 125 §§ 1-5.",
  "Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.",
  "Stale cross-reference, unresolved: § 1 ties the immunity to third parties within the implementing decrees of 'article 116, 2° and 3°'. In 2006 those were the employers' contribution (2°) and the self-employed financing (3°), implemented by arts. 2 and 3 of the royal decree of 11 May 2007 (asbestos-fund-royal-decree-2007-05-11, Justel consolidation updated to 20 February 2023; published 29 May 2007). The Act of 25 May 2017 replaced art. 116 from 1 January 2020 (contribution now 1°, with the liable employers named in the Act; federal dotation 2°; self-employed 3°) and repealed art. 2 of the decree from 1 January 2017; art. 3 still stands. The Act of 5 May 2019 (art. 6) changed only the disease reference in art. 125 § 1 ('artikel 118'), not the reference to art. 116. Read with its history (the 2006 explanatory memorandum, the 2007 report to the King, the 2017 bill), the immunity covers employers liable to the contribution and the self-employed within the financing; read literally, the current text points at the federal dotation, which has no implementing decree defining persons, and at the self-employed financing, and the decree that defined the employer categories is repealed. No legal instrument settles this; it is a stale cross-reference inside one instrument, not a conflict between sources, and no Flie behaviour depends on it (documentation only).",
  "Language versions differ in wording: the Dutch § 1 says the victim 'kunnen geen beroep instellen ... voor zover' the third party falls within the decrees (an immunity). The French says 'ne peuvent exercer un recours ... que si ce dernier tombe sous le champ d'application'; the text adopted by the Chamber (Chamber doc 51 2773/031) read 'que pour autant que'. Read literally, both French forms allow the claim only where the third party falls within the decrees, the reverse of the Dutch. Checked 9 December 2026 in the original Gazette of 28 December 2006 (numac 2006021362; programme-act-2006-12-27-gazette, passage p-e96ac2ff7e611dac40160f52, and programme-act-2006-12-27-gazette-fr, passage p-fa8af1e6c989865d38304370): the Gazette already published the Dutch 'kunnen geen beroep instellen ... voor zover' and the French 'ne peuvent exercer un recours ... que si', so the divergence is in the published text itself, not a Justel consolidation slip; the change from 'que pour autant que' to 'que si' between adoption and publication did not change the meaning. The explanatory memorandum, in both languages (Chamber doc 51 2773/001, then art. 122), describes an immunity ('ne peut plus exercer de recours ... pour autant que'), and art. 116 as published (2° employers' contribution, 3° self-employed financing) makes the immunity the counterpart of that co-financing, which supports the Dutch reading; no legal instrument settles it. Neither erratum of 2007 concerns art. 125 (they correct arts. 13, 29, 30, 38 and 150). Recorded as documentation only.",
  "Some quotes stop before a sign that an earlier extraction had decoded wrongly, so article numbers such as 2° are partly paraphrased in the claims.",
  "Currency: the archived Justel text of the Programme Act (I) of 27 December 2006 is updated to 4 June 2024. A search of later archived acts on 16 December 2026 (among them the various-tax act of 18 December 2025 and the criminal-code harmonisation acts of 3 and 30 March 2026, which mention the Act of 5 May 2019 or the Programme Act) found no amendment to art. 125; this is not a full currency check against the Official Gazette.",
  "The subrogation of Fedris (§ 3), the victim's information and prior-approval duties (§ 4) and the five-year limitation period (§ 5) are separate records: lk-221ed8f8-4180-402c-9afc-dbee2253f082, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8 and lk-e742b5f8-a095-451a-a00a-6f0db38473a5.",
  "For Flie: relevant to the risk analysis of construction employers whose workers were exposed to asbestos; an asbestos order from an authority that is not followed removes the immunity. Flie should keep authority orders and their follow-up dates traceable where asbestos work is recorded.",
  "Checked 9 December 2026: the 2006 Gazette text of arts. 116 and 125 § 1 in both languages (programme-act-2006-12-27-gazette and programme-act-2006-12-27-gazette-fr; art. 116 at p-99b110bec8d7c1674099f2f8 and p-ea592b9d514c4d12326f7f94). Not checked: amendments of the Programme Act after 4 June 2024 and of the royal decree after 20 February 2023.",
  "LR5 improvement 2026-12-16: new record from the split of lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7 (initial reviews run-lr5-opus-w15-9e77-a f1 and f2, run-lr5-opus-w15-9e77-b f1 and f2): it keeps § 1 (civil immunity) with its § 2 exception, as reviewer b proposed; reviewer a's separate § 2 record was not made because § 2 is the exception of § 1 in the same article and is stated as this record's exception. Evidence, scope analysis and the language-version and stale-reference findings are carried over unchanged.",
  "Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "authorityType": "MIXED",
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7",
   "evidenceIds": [
    "e1",
    "e3"
   ],
   "note": "Atomic successor: art. 125, § 1 immunity with its § 2 exception, carrying over the original's scope, language-version and stale-reference analysis."
  }
 ]
}
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (context)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (cited)

```text
Art. 125.� 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor ��n van de ziekten bedoeld in [3 artikel 118]3, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2� en 3�, valt.
� 2. In afwijking van � 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
� 3. Voor het bedrag van de tussenkomsten van het Asbestfonds, treedt [1 Fedris]1 in de rechten van het slachtoffer of zijn rechthebbenden ten opzichte van de bedoelde aansprakelijke derde voor de schade.
� 4. Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken. De Koning kan de nadere regels van deze verplichting bepalen. Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen.
[3 � 5. In de gevallen waarin voor het slachtoffer, op grond van de � � 1er en 2, een burgerlijke-aansprakelijkheidsvordering openstaat, verjaart de vordering tot vergoeding van de schade door letsel of overlijden door het verstrijken van vijf jaren te rekenen van de dag volgend op die waarop het slachtoffer zowel met de schade als met de daarvoor aansprakelijke persoon bekend is geworden.]3
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>
Afdeling 6. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-bc2163bc961b200e72a322c6 (context)

```text
Art. 126. Artikel 579 van het Gerechtelijk Wetboek, vervangen bij de wet van 24 juni 1969 en gewijzigd bij de wetten van 16 augustus 1971 en 13 december 2005, wordt aangevuld met de volgende bepaling :
" 6� van de betwistingen in verband met de tegemoetkomingen van het Schadeloosstellingsfonds voor asbestslachtoffers, ingesteld bij de programmawet (I) van 27 december 2006 ".
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### chamber-doc-51-2773-031 p-594726961c785fbd621c63cd (context)

```text
Art. 115 Art. 115
La gestion, la tutelle et le contrôle sur le Fonds amiante Het beheer van, het toezicht op en de controle van
s’exercent conformément aux dispositions légales et het Asbestfonds worden verricht overeenkomstig de
réglementaires qui s’appliquent à la gestion, la tutelle et wettelijke en reglementaire bepalingen van toepassing
le contrôle sur le Fonds des maladies professionnelles. op het beheer van, het toezicht op en de controle van
het Fonds voor de beroepsziekten.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 47
La tutelle et le contrôle sur le Fonds amiante sont Het toezicht op en de controle van het Asbestfonds
exercés par les commissaires de gouvernement et par worden uitgeoefend door de regeringscommissarissen
les réviseurs désignés pour exercer la tutelle et le con- en de revisoren aangewezen om het toezicht op en de
trôle sur le Fonds des maladies professionnelles. controle van het Fonds voor de beroepsziekten uit te
oefenen.
Section 2 Afdeling 2
Financement Financiering
```

### chamber-doc-51-2773-031 p-f270eaaad1fea31639de6219 (cited)

```text
Art. 116 Art. 116
Les ressources du Fonds amiante sont constituées De inkomsten van het Asbestfonds bestaan uit :
par :
1° un montant annuel de 10 millions d’euros; 1° een jaarlijks bedrag van 10 miljoen euro;
Par arrêté délibéré en Conseil des ministres, le Roi Bij een besluit vastgesteld na overleg in de Minister-
peut décider d’indexer le montant visé sous ce point en raad kan de Koning gelijktijdig met de indexering van de
même temps qu’Il indexe le montant du produit de coti- opbrengst van de bijdragen bedoeld onder punt 2°, het
sations visé sous le point 2°. onder dit punt vermeld bedrag indexeren.
Le Roi détermine, par arrêté délibéré en Conseil des Bij een besluit vastgesteld na overleg in de Minister-
ministres, et au plus tard le 31 janvier de chaque année, raad bepaalt de Koning uiterlijk op 31 januari van elk
la source et les modalités de versement de ce montant. jaar, de bron van alsook de nadere regels voor de stor-
Pour 2007, la date du 31 janvier est remplacée par celle ting van dit bedrag. Voor het jaar 2007 wordt de datum
du 1er avril; van 31 januari door deze van 1 april vervangen;
2° le produit de cotisations à charge des employeurs 2° de opbrengst van bijdragen ten laste van de werk-
dont le rendement est au moins égal au montant visé au gevers waarvan het rendement ten minste gelijk is aan
1°. het bedrag bedoeld in 1°.
Le Roi, par arrêté délibéré en Conseil des ministres, De Koning bepaalt, bij een besluit vastgesteld na over-
détermine les catégories d’employeurs redevables de leg in de Ministerraad, de categorieën van werkgevers
cotisations, le mode de calcul et d’établissement des die bijdragen verschuldigd zijn, de berekenings- en vast-
cotisations ainsi que les modalités de perception de ces stellingswijze van de bijdragen en tevens de inningswijze
```

### chamber-doc-51-2773-031 p-472a2ccd2024f1135fcdf2ff (context)

```text
cotisations. van deze bijdgragen.
Cette cotisation est payée par l’employeur à l’orga- Deze bijdrage wordt door de werkgever betaald aan
nisme compétent de perception des cotisations de sé- de bevoegde inninginstelling van de sociale zekerheids-
curité sociale, dans les mêmes délais et dans les mê- bijdragen, binnen dezelfde termijnen en onder dezelfde
mes conditions que les cotisations de sécurité sociale voorwaarden als de sociale zekerheidsbijdragen voor
pour les travailleurs salariés. de werknemers.
Le produit de la cotisation est transmis par l’organisme De opbrengst van de bijdrage wordt door de bevoegde
compétent de perception des cotisations de sécurité inninginstelling van de sociale zekerheidsbijdragen ge-
sociale au Fonds des maladies professionnelles en vue stort aan het Fonds voor de beroepsziekten met het doel
d’être affecté au Fonds d’indemnisation des victimes de om voor het Schadeloosstellingsfonds voor asbest-
l’amiante. slachtoffers bestemd te worden.
Les dispositions du régime général de la sécurité so- De bepalingen van de algemene regeling van de so-
ciale des travailleurs salariés, notamment en ce qui con- ciale zekerheid voor werknemers, met name wat betreft
cerne les déclarations avec justification des cotisations, de aangiften met verantwoording van de bijdragen, de
les délais en matière de paiement, l’application des sanc- betalingstermijnen, de toepassing van de burgerlijke
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER ·5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
48 DOC 51 2773/031
tions civiles et les dispositions pénales, le contrôle, le sancties en de strafbepalingen, het toezicht, de bevoegde
juge compétent en cas de contestation, la prescription rechter ingeval van betwisting, de verjaring inzake
```

### chamber-doc-51-2773-031 p-2eb9273cb1e0f77eceb10bce (cited)

```text
en matière d’actions judiciaires, le privilège et la com- rechtsvorderingen, het voorrecht en de mededeling van
munication du montant de la créance de l’organisme het bedrag van de schuldvordering van bevoegde inning-
compétent de perception des cotisations de sécurité instelling van de sociale zekerheidsbijdragen, zijn van
sociale, sont applicables. toepassing.
Sans préjudice de l’application des autres sanctions Onverminderd de toepassing van de andere burger-
civiles et des dispositions pénales, l’employeur à l’égard lijke sancties en de strafbepalingen, is de werkgever ten
duquel il est établi qu’il a commis une ou plusieurs faus- aanzien van wie wordt vastgesteld dat hij één of meer-
ses déclarations visant à éluder le paiement de la coti- dere valse aangiften heeft gedaan om de betaling van
sation ou partie de celui-ci, est redevable d’une indem- de bijdrage of een deel ervan te ontduiken, een forfaitaire
nité forfaitaire dont le montant est égal au double des vergoeding verschuldigd waarvan het bedrag gelijk is
cotisations éludées, et dont le produit est transmis par aan het dubbel van de ontdoken bijdragen, en waarvan
l’organisme compétent de perception des cotisations de de opbrengst door bevoegde inninginstelling van de so-
sécurité sociale au Fonds des maladies professionnel- ciale zekerheidsbijdragen wordt gestort aan het Fonds
les en vue d’être affecté au Fonds d’indemnisation des voor de beroepsziekten met het doel om voor het
victimes de l’amiante. Schadeloosstellingfonds voor asbestslachtoffers be-
stemd te worden.
3° pour le financement de l’intervention du Fonds d’in- 3° ter financiering van de tussenkomst van het Scha-
demnisation des victimes de l’amiante en faveur des tra- deloosstellingfonds voor asbestslachtoffers ten gunste
vailleurs indépendants victimes de l’asbestose, le Roi van de zelfstandige werknemers slachtoffers van asbes-
peut, par arrêté délibéré en Conseil des ministres, pré- tose, kan de Koning, bij een besluit vastgesteld na over-
```

### chamber-doc-51-2773-031 p-34ba5f9348e25dfce5f5cbd5 (context)

```text
voir un financement par le biais de la sécurité sociale leg in de Ministerraad, een financiering langs de sociale
des travailleurs indépendants. zekerheid voor de zelfstandige werknemers bepalen.
4° des dotations et legs; 4° schenkingen en legaten;
5° les récupérations obtenues à la suite d’un droit de 5° de teruggevorderde bedragen bekomen ingevolge
subrogation exercé par le Fonds des maladies profes- een subrogatierecht dat het Fonds voor de beroeps-
sionnelles conformément aux dispositions de l’article 125, ziekten uitoefent overeenkomstig de bepalingen van ar-
```

### chamber-doc-51-2773-031 p-8954a23cc0a1ee68446066d4 (context)

```text
§ 2. tikel 125, § 2.
```

### chamber-doc-51-2773-031 p-7bac065fbe729e301c8e44de (context)

```text
Art. 132 Art. 132
À l’article 6 des les lois relatives à la prévention des In artikel 6 van de wetten betreffende de preventie
maladies professionnelles et à la réparation des dom- van beroepsziekten en de vergoeding van de schade
mages résultant de celles-ci, coordonnées le 3 juin 1970, die uit die ziekten voortvloeit, gecoördineerd op 3 juni
est inséré un 10° rédigé comme suit : 1970, wordt een 10° ingelast, luidende :
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 55
« 10° de payer une indemnité aux victimes de l’amian- « 10° een tegemoetkoming te betalen aan de slacht-
te conformément au Titre IV, Chapitre VI, de la loi-pro- offers van asbest overeenkomstig Titel IV, Hoofdstuk VI,
gramme (I) du … ». van de programmawet (I) van … ».
Section 7 Afdeling 7
Disposition finale Slotbepaling
```

### chamber-doc-51-2773-031 p-388c5aaf4a48d1356a23f2d0 (cited)

```text
Art. 133 Art. 133
Le présent chapitre entre en vigueur le 1er avril 2007 Dit hoofdstuk treedt in werking op 1 april 2007 met
à l’exception des articles 116, 2° et 3°, et 125, §§ 1 et 2. uitzondering van de artikelen 116, 2° en 3°, en 125, §§ 1
en 2.
Les articles 116, 2° et 3°, et 125, §§ 1er et 2 entrent De artikelen 116, 2° en 3°, en 125, §§ 1 en 2 treden
simultanément en vigueur à la date fixée par le Roi, par gelijktijdig in werking op een, door de Koning, bij een
arrêté délibéré en Conseil des ministres. besluit vastgesteld na overleg in de Ministerraad, be-
paalde datum.
CHAPITRE VII HOOFDSTUK VII
Montant journalier de l’indemnité Dagbedrag van de minimum
d’invalidité minimum invaliditeitsuitkering
```

### chamber-doc-51-2773-031 p-3a4d3825a15536d288a25d00 (context)

```text
Art. 134 Art. 134
Dans l’article 87, dernier alinéa, de la loi relative à In artikel 87, laatste lid, van de wet betreffende de
l’assurance obligatoire soins de santé et indemnités, verplichte verzekering voor geneeskundige verzorging
coordonnée le 14 juillet 1994, inséré par la loi du 24 dé- en uitkeringen, gecoördineerd op 14 juli 1994, ingevoegd
cembre 2002, les mots « 93 et 93bis » sont remplacés bij de wet van 24 december 2002, worden de woorden
par les mots « 93, 93bis et 93ter ». « 93 en 93bis » »vervangen door de woorden « 93, 93bis
en 93ter ».
```

### chamber-doc-54-2369-001 p-3dfe67c539d9f183c87f254e (context)

```text
voor de beroepsziekten, verschillende bronnen als comme modalités de financement diverses sources.
financieringsmodaliteiten.
Vooreerst een jaarlijkse subsidie van 10 miljoen Tout d’abord, une subvention annuelle de 10 millions
euro van de Federale Staat, waarvan de bron en de d’euros de l’État fédéral, dont la source et les modalités
stortingsmodaliteiten bepaald zijn bij koninklijk besluit de versement doivent être déterminées par arrêté royal
uiterlijk op 31 januari van elk jaar. Van bij het begin wordt au plus tard le 31 janvier de chaque année. Depuis le
deze bron gevoed door de btw. Het gaat dus om een début, c’est la TVA qui alimente cette source. Il s’agit
alternatieve financiering. donc d’un financement alternatif.
Vervolgens gaat het om de opbrengst van de bijdra- Il s’agit ensuite du produit de cotisations à charge des
gen ten laste van de werkgevers waarvan het rende- employeurs dont le rendement est au moins égal à la
ment minstens gelijk is aan de subsidie van de Staat. subvention de l’État. L’arrêté royal du 11 mai 2007 por-
Het koninklijk besluit van 11 mei 2007 ter uitvoering tant exécution du chapitre VI, du titre IV, de la loi-pro-
van hoofdstuk VI, van titel IV, van de programmawet gramme (I) du 27 décembre 2006 portant création d’un
(I) van 27 december 2006 tot oprichting van een Fonds d’indemnisation des victimes de l’amiante a fixé
Schadeloosstellingsfonds voor asbestslachtoffers heeft le taux de cette cotisation à 0,01 % des rémunérations
het bedrag van deze bijdrage vastgelegd op 0,01 % prise en considération pour le calcul des cotisations de
van het loon dat in aanmerking wordt genomen voor de sécurité sociale.
berekening van de socialezekerheidsbijdragen.
Enfin, pour les travailleurs indépendants, un finan-
Tot slot wordt voor de zelfstandigen in een financiering cement via la sécurité sociale pour les travailleurs
```

### chamber-doc-54-2369-001 p-5c2dbcb058f53c9fc2bac54e (cited)

```text
voorzien via de sociale zekerheid voor de zelfstandige indépendants, a été prévu, qui est fixé par un arrêté
werknemer, bij een koninklijk besluit vastgesteld na royal délibéré en Conseil des ministres, en fonction des
overleg in de Ministerraad, in functie van de reële noden. besoins réels.
De financiering van het AFA, vastgelegd bij zijn Le financement de l’AFA, fixé à sa création, se basait
oprichting, was gebaseerd op ramingen uitgevoerd op essentiellement sur des estimations réalisées sur base
basis van de beschikbare cijfers in het kankerregister des chiffres disponibles au niveau du registre du cancer
(2004 en 2005) voor mesothelioom en op basis van de (2004 et 2005) pour les mésothéliomes et sur base des
door het FBZ vergoede slachtoffers. victimes indemnisées par le FMP.
De verdeling 50/50 van de financiering vloeide voort La répartition 50/50 du financement venait quant à
uit de idee dat de ondernemingen en de Staat een elle de l’idée d’une coresponsabilité historique entre
gedeelde verantwoordelijkheid dragen voor aandoe- les entreprises et l’État dans les dommages causés par
ningen veroorzaakt door asbest en dat de betaling van l’amiante et que le paiement des cotisations constitue
de bijdragen een compensatie is voor de burgerlijke la contrepartie de l’immunité civile pour l’employeur.
onschendbaarheid van de werkgever.
Sinds enkele jaren zijn de toegenomen reserves Depuis quelques années, l’augmentation des ré-
van het fonds het voorwerp van steeds terugkerende serves du Fonds a fait l’objet de remarques récurrentes.
opmerkingen.
Zo heeft het Rekenhof in zijn Boek 2011 over de socia- La cour des comptes notamment, dans son Cahier
le zekerheid conclusies en aanbevelingen geformuleerd. 2011 relatif à la sécurité sociale a émis des conclusions
et recommandations.
```

### chamber-doc-54-2369-001 p-107c6ef775e8b22128f44cc2 (context)

```text
KAMER 4e ZITTING VAN DE 54e ZITTINGSPERIODE 2016 2017 CHAMBRE 4e SESSION DE LA 54e LÉGISLATURE
DOC 54 2369/001 5
Naar aanleiding van dit verslag besliste het beheers- Suite à ce rapport, le comité de gestion du FMP a
comité van het FBZ een werkgroep op te richten om na décidé de constituer un groupe de travail en vue d’une
te denken over het gebruik van de financiële middelen réflexion sur l’utilisation des moyens financiers dont
waarover het Asbestfonds beschikt. Op basis van deze dispose le fonds Amiante. Sur base notamment de ces
denkoefening werden een aantal zaken gerealiseerd réflexions, certaines choses ont été réalisées (prise en
(tenlasteneming van geneeskundige verzorging en hulp charge des soins de santé et de l’aide de tiers à partir
aan derden vanaf 2012 voor personen met dezelfde de 2012 pour les personnes qui ne bénéficient pas de
aandoening die geen recht hebben op deze tussenkom- ces interventions, pour la même affection, en vertu des
sten, krachtens de wetten op de beroepsziekten private lois maladies professionnelles secteur privé ou secteur
sector of openbare sector, en tenlasteneming door het public et mise à charge du Fonds amiante des frais
Asbestfonds van de administratieve kosten die tot dan d’administration qui jusque là étaient à charge du FMP).
toe ten laste kwamen van het FBZ. Deze maatregelen Ces mesures étaient nécessaires et ont été positives
waren noodzakelijk en gunstig, maar vormen geen mais ne constituaient pas une réforme structurelle du
structurele hervorming van het financieringssysteem. système de financement.
Sinds 2013 vestigt het Beheerscomité bij de presen- Depuis 2013, chaque année, lors de la présentation
tatie van de begroting van het Asbestfonds elk jaar de des budgets du Fonds amiante, le Comité de gestion
aandacht op dit probleem zonder dat er een oplossing attire l’attention sur ce problème.
wordt aangereikt.
```

### programme-act-2006-12-27 p-65abb1275e684a1b8fd347c6 (context)

```text
Art. 115.Het beheer van, het toezicht op en de controle van het Asbestfonds worden verricht overeenkomstig de wettelijke en reglementaire bepalingen van toepassing op het beheer van, het toezicht op en de controle van [1 Fedris]1.
Het toezicht op en de controle van het Asbestfonds worden uitgeoefend door de regeringscommissarissen en de revisoren aangewezen om het toezicht op en de controle van [1 Fedris]1 uit te oefenen.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
Afdeling 2. - Financiering.
```

### programme-act-2006-12-27 p-caa341a217bbd77353f137e1 (cited)

```text
Art. 116. [7 De inkomsten van het Asbestfonds bestaan uit :
1� de opbrengst van de bijdragen ten laste van de werkgevers die geheel of gedeeltelijk onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, de werkgevers die onderworpen zijn aan de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij en de werkgevers van de studenten bedoeld in artikel 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Het bedrag van de bijdrage wordt vastgesteld op 0,01 % van de lonen die in aanmerking worden genomen voor de berekening van de socialezekerheidsbijdragen. De Koning bepaalt jaarlijks, bij een besluit vastgesteld na overleg in de Ministerraad, ten laatste in december van het jaar dat voorafgaat, op voorstel van het Beheerscomit� voor de beroepsziekten, op basis van de begrotingsvooruitzichten, het aantal trimesters waarvoor de bijdrage verschuldigd is. Bij gebrek aan een besluit genomen binnen de voormelde termijn, is de bijdrage verschuldigd voor het eerste en het tweede trimester.
De bijdrage wordt door de werkgever betaald aan de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt door de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, gestort aan het Asbestfonds.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, zijn van toepassing.
Onverminderd de toepassing van de andere burgerlijke sancties en de strafbepalingen, is de werkgever ten aanzien van wie wordt vastgesteld dat hij ��n of meerdere valse aangiften heeft gedaan om de betaling van de bijdrage of een deel ervan te ontduiken, een forfaitaire vergoeding verschuldigd waarvan het bedrag gelijk is aan het dubbel van de ontdoken bijdragen, en waarvan de opbrengst door de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, wordt gestort aan het Asbestfonds;
2� een dotatie van de Federale Staat die, samen met de bijdrage bedoeld in de bepaling onder 1�, toelaat de uitgaven van het Asbestfonds te dekken, met uitzondering, tot en met 2025, van het forfaitair bedrag bedoeld in de bepaling onder 3�, dat wordt voorafgenomen van de reserve tot stand gebracht op 1 januari 2017 in het Asbestfonds door de zelfstandigen, voor de preventieprojecten en de projecten van academisch onderzoek die verband houden met de asbestproblematiek.
Deze dotatie wordt ingeschreven op de begroting van de FOD Sociale Zekerheid. De dotatie wordt gestort per trimestri�le schijf, ten laatste op het einde van de eerste maand van het trimester, aan het Asbestfonds.
De te hoge financiering of het tekort aan financiering bij het afsluiten van de rekeningen van het Asbestfonds zal deel uitmaken van een regularisatie: in geval van een tekort aan financiering zal de dotatie van het volgende jaar worden verhoogd met het overeenkomstige bedrag; in geval van te hoge financiering zal het Asbestfonds dit terugstorten aan de Staat;
3� een financiering via het sociaal statuut van de zelfstandigen voor de tussenkomst van het Asbestfonds ten gunste van de zelfstandigen die slachtoffers zijn van asbestose, dat door de Koning kan worden vastgesteld bij een besluit vastgesteld na overleg in de Ministerraad;
4� schenkingen en legaten;
5� de teruggevorderde bedragen verkregen ingevolge een subrogatierecht dat het Federaal agentschap voor beroepsrisico's (Fedris) uitoefent overeenkomstig de bepalingen van artikel 125, � 3.]7
----------
(1)<W 2009-12-23/04, art. 99, 008; Inwerkingtreding : 01-01-2010>
(2)<W 2012-03-29/08, art. 52, 013; Inwerkingtreding : 01-01-2012 . Opheffing : 31-12-2012>
(3)<W 2013-12-21/57, art. 27, 018; Inwerkingtreding : 06-02-2014>
(4)<W 2017-04-18/07, art. 32, 030; Inwerkingtreding : 01-01-2017>
(5)<W 2017-05-25/04, art. 3, 031; Inwerkingtreding : 01-01-2015>
(6)<W 2017-05-25/04, art. 4, 031; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-c4d10f29ac3302e06ae61b5d (context)

```text
(7)<W 2017-05-25/04, art. 5, 031; Inwerkingtreding : 01-01-2020>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### asbestos-fund-royal-decree-2007-05-11 p-372108f96545e2a6aa90df35 (context)

```text
Artikel 1.Voor de toepassing van dit besluit, dient men te verstaan onder :
1° "de programmawet" : de programmawet (I) van 27 december 2006;
2° "de gecoördineerde wetten" : de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeien, gecoördineerd op 3 juni 1970;
3° [1 Fedris : het Federaal agentschap voor beroepsrisico's, bedoeld in artikel 3 van de wet van 16 augustus 2016 met betrekking tot de fusie van het Fonds voor arbeidsongevallen en het Fonds voor de beroepsziekten]1
4° "aanvraag" : iedere aanvraag om een tegemoetkoming bepaald in hoofdstuk VI van titel IV van de programmawet te bekomen;
5° "Asbestfonds" : het Schadeloosstellingfonds voor asbestslachtoffers, opgericht door artikel 113 van hoofdstuk VI van titel IV van de programmawet;
6° "mesothelioom" : primaire maligne epitheliale, sarcomateuze of gemengde tumor van de pleura, het peritoneum of het pericard;
7° "asbestose" : de longfibrose veroorzaakt door asbest. Zijn voor de toepassing van onderhavig besluit gelijkgesteld aan asbesose de diffuse bilaterale pleuraverdikkingen veroorzaakt door asbest.
----------
(1)<KB 2017-11-23/22, art. 228, 004; Inwerkingtreding : 01-01-2017>
HOOFDSTUK II. - Financiering.
```

### asbestos-fund-royal-decree-2007-05-11 p-af2bc776ecde7af0812ef8dc (cited)

```text
Art. 2.
<Opgeheven bij W 2017-05-25/04, art. 6, 003; Inwerkingtreding : 01-01-2017>
```

### asbestos-fund-royal-decree-2007-05-11 p-f12e5ea84ae8ee23aaef5bda (context)

```text
Art. 3.§ 1. Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, ten belope van een jaarlijks bedrag dat bepaald wordt bij dit artikel.
§ 2. [1 Het in § 1 bedoelde jaarlijks bedrag wordt door de Koning in de loop van het eerste kwartaal dat volgt op het kalenderjaar X vastgelegd bij een in Ministerraad overlegd besluit. Dit bedrag stemt overeen met de in het kalenderjaar X door het Asbestfonds werkelijk verrichte tegemoetkomingen ten voordele van zelfstandigen die getroffen zijn door asbestose. Daartoe moet het bedrag van genoemde tegemoetkomingen van het Asbestfonds voor het jaar X door het Asbestfonds uiterlijk op 31 januari van het jaar dat volgt op het jaar X worden meegedeeld aan de [2 Directie-generaal Zelfstandigen]2 van de FOD Sociale Zekerheid. De [2 Directie-generaal Zelfstandigen]2 bezorgt ten laatste op 31 maart van het jaar dat volgt op het jaar X een kopie van het in Ministerraad overlegd besluit aan het RSVZ.
Het globaal financieel beheer in het sociaal statuut der zelfstandigen, ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, stort dit bedrag aan het Asbestfonds, uiterlijk de vijftiende werkdag die volgt op de bekendmaking van het in het eerste lid bedoelde besluit in het Belgisch Staatsblad.]1
----------
(1)<KB 2015-08-23/15, art. 1, 002; Inwerkingtreding : 30-12-2015>
(2)<KB 2019-06-23/15, art. 32, 005; Inwerkingtreding : 01-04-2019> <KB 2019-06-23/16, art. 32, 007; Inwerkingtreding : 01-04-2019>
HOOFDSTUK III. - De indiening van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-185ba680613de663cbdf2262 (context)

```text
Artikel 1. Dit artikel geeft enkele definities die het begrip van het besluit kunnen vergemakkelijken. Het artikel definieert onder andere de notie van "aanvraag". Deze moet in de ruimste betekenis van het woord worden begrepen, te weten de aanvraag van het slachtoffer, maar ook die van de rechthebbenden, en zowel een eerste aanvraag als een latere aanvraag (omstandigheid die men zeker nog zal zien in het geval van asbestose omdat dit een langdurige ziekte is).
Dit artikel definieert de ziekten die schadeloos kunnen gesteld worden : het mesothelioom en de asbestose.
De diffuse bilaterale pleurale verdikkingen veroorzaakt door asbest worden met asbestose gelijkgesteld in de mate dat, de oorzaak en de gevolgen van de ziekte dezelfde zijn maar dat de medische diagnose ze onderscheidt omwille van het feit dat de lokalisatie ervan verschilt, de long voor de asbestose en de pleura voor de diffuse bilaterale pleurale verdikkingen. Het gaat hier altijd om restrictieve longfunctiestoornissen veroorzaakt door asbest, die kunnen leiden tot ademhalingsinsufficiëntie.
Hoofdstuk II behandelt de financiering
```

### asbestos-fund-royal-decree-2007-05-11 p-84dc1cf6774fc94efa56cc26 (cited)

```text
Art. 2. De inkomsten van het Asbestfonds bestaan uit :
1° een jaarlijks bedrag van 10 miljoen EUR waarvan de Koning de bron bij een apart besluit vastgesteld na overleg in ministerraad zal bepalen;
2° de opbrengst van een bijdrage ten laste van de werkgevers waarvan het rendement minstens gelijk is aan het bedrag bedoeld in 1° en waarvan de modaliteiten worden bepaald door dit artikel;
3° een aandeel van het globaal financieel beheer in het sociaal statuut van de zelfstandigen dat het voorwerp uitmaakt van artikel 3 van dit besluit.
```

### asbestos-fund-royal-decree-2007-05-11 p-2002e37510ea41d615262ed3 (context)

```text
Artikel 2 bepaalt de categorieën van werkgevers die vanaf 1 april 2007 bijdragen verschuldigd zijn ter financiering van het Asbestfonds. De bijdragevoet is bepaald op 0,01 % om minstens een rendement gelijk aan 10 miljoen EUR te behalen.
De schattingen van de uitgaven zijn gebaseerd op de parameters die het Beheerscomité van het Fonds voor beroepsziekten voorstelde. De schattingen zullen het voorwerp zijn van een follow-up ten laatste op het moment op het tijdstip van de begrotingsopmaak. Deze follow-up zal, wat betreft mesothelioom de "beroepsslachtoffers" en de andere slachtoffer moeten onderscheiden en, in de mate van het mogelijke, de betrokken beroepssector. Wat betreft asbestose, zal het basisonderscheid "beroeps-" en "zelfstandige slachtoffers" zijn.
Indien, naar aanleiding van de follow-up, blijkt dat in realiteit de uitgaven verschillen van de schattingen die gedaan werden op grond van de parameters die voorgesteld werden door de sociale partners in verband met het aantal slachtoffers, rechthebbenden per slachtoffer, enz.; en dat hierdoor, de inkomsten van het Asbestfonds lager zijn dan de uitgaven, zal de bijdrage onmiddellijk worden aangepast. Deze aanpassing zal niet noodzakelijk veralgemeend worden, maar zal een bepaalde doelgroep kunnen hebben of zal kunnen variëren in functie van de gegevens die verstrekt werden door het Fonds voor beroepsziekten of het Asbestfonds.
```

### asbestos-fund-royal-decree-2007-05-11 p-c89fd18dcaef7123967f7e8d (context)

```text
Art. 3. Dit artikel bepaalt dat het globaal financieel beheer in het sociaal statuut van de zelfstandigen bijdraagt in de financiering van het Asbestfonds. Het aandeel van de zelfstandigen wordt bepaald in functie van het aantal zelfstandigen die getroffen zijn door asbestose dat het Asbestfonds ten laste neemt. Voor het jaar 2007 wordt het bedrag vastgelegd op 750.000 EUR.
Indien in de toekomst op grond van resultaten van de hierboven beschreven follow-up blijkt dat in realiteit het aantal zelfstandigen die ten laste genomen worden verschilt met het geschatte aantal, kan de Koning, bij een in Ministerraad overlegd besluit, dit aantal en het financieringsbedrag vastleggen. Indien het aantal en bedrag niet bepaald worden voor 31 december van het jaar X-1, bedraagt het bedrag voor het jaar X 750.000 EUR.
Hoofdstuk III behandelt de indiening van de aanvraag
```

### asbestos-fund-royal-decree-2007-05-11 p-0da2f6f67fb7892c56a8fec4 (context)

```text
Art. 4.§ 1. [5 De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :]5
1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen. Dit formulier, waarvan het model vastgesteld wordt door het [2 beheerscomité voor de beroepsziekten]2, is samengesteld uit een administratief en een medisch deel. Het moet vergezeld gaan van de gevraagde bewijsstukken. Het moet gedateerd en ondertekend worden door het slachtoffer of, ingeval deze laatste overleden is, door zijn rechthebbenden;
2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model. Dit model moet ingevuld worden overeenkomstig de aanwijzingen die erin voorkomen.
§ 2. In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen.
In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor asbestose bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit, voor zover deze ziekte vanaf 1 januari 2001 erkend werd en is vrijgesteld om een aanvraag in te dienen.
Het slachtoffer die van een schadeloosstelling voor asbestose geniet bij toepassing van de gecoördineerde wetten ten gevolge een erkenning van vóór 1 januari 2001 moet een aanvraag indienen. Voor zover de aanvraag vóór 1 april 2010 ingediend wordt en gegrond wordt verklaard, wordt de aanvraag beschouwd als ingediend op de datum van inwerkingtreding van dit besluit.
[3 In afwijking van § 1 geniet het slachtoffer, dat op de eerste dag van de maand volgend op deze waarop de wet van 5 mei 2019 tot verbetering van de schadeloosstelling voor asbestslachtoffers in werking treedt, van een schadeloosstelling voor larynxkanker veroorzaakt door asbest of voor longkanker veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]3
[4 In afwijking van § 1, geniet het slachtoffer dat op de eerste dag van de maand volgend op deze waarop de wet van 14 juni 2022 tot wijziging van de programmawet (I) van 27 december 2006, teneinde eierstokkanker toe te voegen aan de lijst van de ziekten die door het Asbestfonds worden vergoed, in werking treedt, geniet van een schadeloosstelling voor ovariumcarcinoom veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]4
§ 3. [1 Fedris]1 bezorgt aan de rechthebbenden van een overleden persoon die van de tegemoetkoming bedoeld in artikel 120, § 1, van de programmawet genoot, een formulier om te bewijzen dat ze de voorwaarden vereist bij artikel 120, § 2, van voormelde wet vervullen.
Dit formulier wordt ambtshalve verstuurd naar de rechthebbenden die door [1 Fedris]1 kunnen worden geïdentificeerd na raadpleging van het Rijksregister van de natuurlijke personen. In de andere gevallen verstuurt [1 Fedris]1 dit formulier op verzoek van de rechthebbenden.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 230, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2019-12-09/09, art. 1, 006; Inwerkingtreding : 01-06-2019>
(4)<KB 2022-11-07/02, art. 1, 008; Inwerkingtreding : 19-08-2022>
(5)<KB 2023-02-03/06, art. 1, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-0a55103f0725ac439226b10b (context)

```text
Art. 18. Het Asbestfonds wordt door de instanties bevoegd in het kader van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector op de hoogte gesteld van de erkenningsbeslissingen van de beroepsziekten die veroorzaakt zijn door het asbest en die bedoeld zijn in artikel 118 van de programmawet.
```

### asbestos-fund-royal-decree-2007-05-11 p-d33d5be9c1e4193480c6f80d (cited)

```text
Art. 19. De artikelen 116, 2° en 3°, en 125, §§ 1 en 2, van de programmawet treden in werking op 1 april 2007.
```

### asbestos-fund-royal-decree-2007-05-11 p-72e370cd319394e575dc218a (context)

```text
Art. 20. Dit besluit heeft uitwerking met ingang van 1 april 2007.
```

### asbestos-fund-royal-decree-2007-05-11 p-935522626776296f8dbdb1ed (context)

```text
Gewijzigd artikel :3
```

### asbestos-fund-royal-decree-2007-05-11 p-0ad89dea984236ab168b6bbd (cited)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
We hebben de eer aan Uwe Majesteit een ontwerp van koninklijk besluit tot uitvoering van bepaalde artikelen van hoofdstuk VI van titel IV van de programmawet (I) van 27 december 2006 ter ondertekening voor te leggen.
Dit Hoofdstuk creëert een Fonds tot schadeloosstelling van de asbestslachtoffers, dat in de teksten "Asbestfonds" zal worden genoemd.
Dit Fonds is opgericht binnen het Fonds voor beroepsziekten waarin het organiek is geïntegreerd.
Het Asbestfonds heeft geen rechtspersoonlijkheid. Bijgevolg zullen al haar taken en de uitvoering van de beslissingen genomen in toepassing van het hoofdstuk VI van de titel IV van de voormelde programmawet een nieuwe opdracht voor het Fonds voor de beroepsziekten vormen.
De wetten met betrekking tot de preventie van beroepsziekten en de schadevergoeding die hieruit voortvloeit, gecoördineerd op 3 juni 1970, werden dientengevolge gewijzigd door in artikel 6 een 10° in te voegen, die de opdracht voor het Fonds voor de beroepsziekten om "een schadevergoeding aan de asbestslachtoffers te betalen conform titel IV, hoofdstuk VI, van de programmawet (I) van 27 december 2006", toevoegt.
Het financiële, administratieve en budgettaire beheer van het Asbestfonds moet het voorwerp uitmaken van een koninklijk besluit vastgelegd na overleg in de Ministerraad. Het dagelijks bestuur, het toezicht en de controle op het Asbestfonds worden uitgeoefend conform de wettelijke bepalingen die van toepassing zijn op het Fonds voor de beroepsziekten.
De tegemoetkoming van het Asbestfonds heeft betrekking op alle personen die een ziekte hebben die verband houdt met een blootstelling aan asbest. Momenteel is die tegemoetkoming beperkt tot de slachtoffers die een mesothelioom of een asbestose hebben.
Later zullen andere ziekten waarvan is bewezen dat ze op een determinerende manier het gevolg zijn van een blootstelling aan asbest in aanmerking komen om recht te krijgen op een tegemoetkoming van het Asbestfonds. Deze uitbreiding zal dienen te gebeuren door een koninklijk besluit vastgelegd na overleg in de Ministerraad.
De tegemoetkoming van het Asbestfonds bestaat, voor het slachtoffer zelf, uit een maandelijkse forfaitaire rente, en voor zijn rechthebbenden uit een vast kapitaal.
Dit besluit heeft tot doel :
1° de modaliteiten bepalen van het aandeel van de werkgevers en de zelfstandigen in de financiering van het Asbestfonds;
2° de regels te bepalen volgens dewelke de aanvragen tot tegemoetkoming dienen te worden ingediend en onderzocht;
3° de bedragen, de toekennings- en betalingsmodaliteiten van de maandelijkse forfaitaire rente aan het slachtoffer te bepalen en de cumulatieregeling tussen die maandelijkse renten en andere schadeloosstellingen die door het slachtoffer worden ontvangen voor dezelfde aandoening;
4° het bedrag en de betalingsmodaliteiten te bepalen van het kapitaal aan de rechthebbenden;
5° de inwerkingtreding vastleggen van de bepalingen van de programmawet betreffende de financiering van het Asbestfonds door de werkgevers en de zelfstandigen en tevens van de bepalingen in verband met de beperking van de beroepen in burgerlijke aansprakelijkheid tegen de aansprakelijke derde.
COMMENTAAR VAN DE ARTIKELS
Hoofdstuk I behandelt de definities
```

### asbestos-fund-royal-decree-2007-05-11 p-46fbb268d75e1061241e4ef0 (context)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2007051135
Naar boven
Naar boven
```

### asbestos-fund-royal-decree-2007-05-11 p-3576f68cf1d051ff1f44c828 (cited)

```text
Titel
2007022862
11 MEI 2007. - Koninklijk besluit ter uitvoering van hoofdstuk VI, van titel IV, van de programmawet (I) van 27 december 2006 tot oprichting van een Schadeloosstellingfonds voor asbestslachtoffers(NOTA : Raadpleging van vroegere versies vanaf 29-05-2007 en tekstbijwerking tot 20-02-2023)
Bron: Sociale Zekerheid
Publicatie: 29 mei 2007
Nummer: 2007022862
bladzijde: 28434
Dossiernummer: 2007-05-11/35
Inwerkingtreding : 1 april 2007
Erratum :Publicatie van 11 juni 2007, nummer 2007022961, bladzijde 31501 beeld van de officiële publicatie
8 gearchiveerde versies
20 uitvoeringbesluiten
```

### asbestos-fund-royal-decree-2007-05-11 p-fa5eb7adaff869176daa3635 (context)

```text
Inhoudstafel
HOOFDSTUK I. - Definities.
```

### programme-act-2006-12-27-fr p-7799fb00585e1f50f43c0fec (context)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-fr p-1b28dc6df286a6ef844dc4b1 (cited)

```text
Art. 125.§ 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées [3 à l'article 118]3, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à l'amiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
§ 3. [1 Fedris]1 est subrogé dans les droits de la victime ou de ses ayants droit vis-à-vis du tiers responsable du dommage à concurrence du montant des interventions du Fonds amiante.
§ 4. La victime et ses ayants droit sont tenus de fournir [2 à Fedris]2 toutes les informations nécessaires à l'exercice de ce droit. Le Roi peut régler les modalités de cette obligation. La victime est tenue de soumettre préalablement au Fonds, pour accord, toute convention entre elle et le débiteur de la réparation.
[3 § 5. Dans les hypothèses où une action en responsabilité civile est ouverte à la victime en vertu des paragraphes 1er et 2, l'action en réparation du préjudice résultant des lésions corporelles ou du décès se prescrit par cinq ans à compter du jour suivant celui où la victime a eu connaissance du préjudice et de la personne qui en est responsable.]3
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<AR 2017-11-23/22, art. 227, 032; En vigueur : 01-01-2017>
(3)<L 2019-05-05/07, art. 6, 035; En vigueur : 01-06-2019>
Section 6. - Dispositions diverses.
```

### programme-act-2006-12-27-fr p-caec3aed608f1bd84f8b41f9 (context)

```text
Art. 126. L'article 579 du Code judiciaire, remplacé par la loi du 24 juin 1969 et modifié par les lois des 16 août 1971 et 13 décembre 2005, est complété par la disposition suivante :
" 6° des contestations relatives aux interventions du Fonds d'indemnisation des victimes de l'amiante, crée par la loi-programme (I) du 27 décembre 2006 ".
```

### chamber-doc-51-2773-031 p-8036b3d5de5251e38c25d724 (context)

```text
Art. 125 Art. 125
```

### chamber-doc-51-2773-031 p-619a6f9554ede8d2bad4aeb5 (cited)

```text
§ 1er. La victime et ses ayants droit qui ont été in- § 1. Het slachtoffer en zijn rechthebbenden die scha-
demnisés en application du présent chapitre ou d’une deloos werden gesteld bij toepassing van dit hoofdstuk
législation étrangère équivalente pour une des maladies of van een gelijkaardige buitenlandse wetgeving voor
visées à l’article 118, 1° et 2°, ne peuvent exercer un één van de ziekten bedoeld in artikel 118, 1° en 2°, kun-
recours contre le tiers responsable du dommage, en ce nen geen beroep instellen tegen de aansprakelijke derde
compris ses éventuels préposés ou mandataires, aux voor de schade, en dit met inbegrip van zijn eventuele
fins d’obtenir une réparation intégrale de celui-ci que pour aangestelden of lasthebbers, met als doel een integrale
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 53
autant que ce dernier tombe sous le champ d’applica- schadeloosstelling daarvoor te verkrijgen voor zover dat
tion des arrêtés d’exécution de l’article 116, 2° et 3°. deze laatste onder het toepassingsgebied van de uit-
voeringsbesluiten van artikel 116, 2° en 3°, valt.
```

### chamber-doc-51-2773-031 p-7cc4aa68fa56ead541dafdd6 (context)

```text
§ 2. Par dérogation au § 1er, l’action en responsabi- § 2. In afwijking van § 1, blijft de burgerlijke rechts-
lité civile reste ouverte au profit de la victime ou de ses vordering mogelijk ten voordele van het slachtoffer of
ayants droit contre le tiers responsable lorsque ce der- zijn rechthebbenden tegen de aansprakelijke derde wan-
nier a provoqué intentionnellement la maladie. neer laatstgenoemde de ziekte opzettelijk heeft veroor-
zaakt.
Est considéré comme ayant intentionnellement pro- Iedere derde aansprakelijke die het slachtoffer heeft
voqué la maladie, tout tiers responsable qui a continué blijven blootstellen aan het risico van bloostelling aan
d’exposer la victime au risque d’une exposition à asbest terwijl een Belgische overheid hem een bevel met
l’amiante, alors qu’une autorité publique lui a donné une betrekking tot asbest of met een weerslag op de bloot-
injonction relative à l’amiante ou ayant une incidence stelling aan asbest heeft gegeven en waaraan geen ge-
sur l’exposition à l‘amiante, à laquelle il n’a pas obtem- volg wordt gegeven of waarnaar hij zich niet strikt voegt
péré ou à laquelle il ne s’est pas strictement conformé en dit binnen de vastgestelde termijn, wordt beschouwd
et ce dans les délais imposés. als een persoon die de ziekte opzettelijk heeft veroor-
zaakt.
```

### chamber-doc-51-2773-001 p-8d0a0a73c3bd1decebe3b923 (context)

```text
Art. 120 Art. 120
En cas de décès du bénéficiaire les règles relatives Ingeval van overlijden van de gerechtigde worden de
aux arrérages échus et non payés en matière de mala- regels betreffende de vervallen en niet uitgekeerde ter-
dies professionnelles s’appliquent. mijnen met betrekking tot de beroepsziekten toegepast.
Art.121 Art. 121
Cette disposition stipule que les recours contre les Deze bepaling stipuleert dat de beroepen tegen de
décisions du FMP dans le cadre de l’indemnisation ac- beslissingen getroffen door het FBZ in het kader van de
cordée par le Fonds amiante relèvent de la compétence schadeloosstelling toegekend door het Asbestfonds tot
du Tribunal du travail et doivent être introduits dans les de bevoegdheid van de arbeidsrechtbank behoren en
3 mois de la notification de la décision querellée. binnen de 3 maanden te rekenen vanaf de betekening
van de aangevochten beslissing ingediend moeten wor-
den.
```

### chamber-doc-51-2773-001 p-dfc02f48cf3bcca175db3c92 (cited)

```text
Art. 122 Art. 122
Il est prévu que la victime qui perçoit une indemnisa- Er wordt voorzien dat het slachtoffer dat schadeloos
tion suite à un mésothéliome ou une asbestose de la werd gesteld door het Asbestfonds naar aanleiding van
part du Fonds amiante ne peut plus exercer de recours een mesothelioom of een asbestose geen beroep meer
contre le tiers responsable de ce dommage pour autant kan instellen tegen de voor deze schade aansprakelijke
que ce dernier tombe sous le champ d’application des derde voor zover dat deze laatste onder het toepassings-
arrêtés d’exécution de l’article 113, 2° en 3°. gebied van de uitvoeringsbesluiten van artikel 113, 2°
en 3° valt.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
82 DOC 51 2773/001
Un droit de subrogation dans les droits de la victime Er wordt een subrogatierecht in de rechten van het
vis-à-vis du tiers responsable est prévu en faveur du slachtoffer ten aanzien van de aansprakelijke derde in
FMP pour les indemnisations accordées par le Fonds hoofde van het FBZvoorzien voor de vergoedingen die
amiante dans l’hypothèse où le Roi étendrait le champ door het Asbestfonds betaald werden in de hypothese
d’application de la loi à d’autres maladies. En effet, l’im- dat de Koning het toepassingveld van de wet met an-
munité prévue par le § 1er en contrepartie du cofinance- dere ziekten zou uitbreiden. Inderdaad geldt de immuni-
ment de 10 millions d’EUR par les employeurs ne vaut teit voorzien in § 1 in ruil voor de cofinanciering van
que pour le mésothéliome et l’asbestose seuls couverts 10 miljoen euro ten laste van de werkgevers uitsluitend
par ce financement. L’immunité pour d’autres maladies voor mesothelioom en asbestose enige aandoeningen
```

### chamber-doc-51-2773-001 p-81afdc9f0fc83d6b6fadb971 (context)

```text
qui seraient ultérieurement intégrées dans le champ d’ap- gedekt door deze cofinanciering. De immuniteit met be-
plication du chapitre par le Roi n’est pas automatique- trekking tot andere aandoeningen die later door de Ko-
ment acquise suivant le libellé du § 1er et devrait alors ning in het toepassingsgebied van het Hoofdstuk zou-
faire l’objet d’une adaptation de la loi qui devrait à ce den ingelast worden, is overeenkomstig de libellering van
moment logiquement aller de pair avec une majoration § 1 niet automatisch van toepassing en zou het voor-
de la participation par les employeurs au financement werp van een wetswijziging moeten uitmaken. Deze
des nouveaux coûts issus de cette extension. wetswijziging zou logischerwijze tegelijkertijd moeten
gepaard gaan met een verhoging van de bijdrage ten
laste van de werkgevers ter financiering van de nieuwe
kosten voortspruitend uit deze uitbreiding.
En cas de faute intentionnelle l’action en responsabi- In het geval van een opzettelijke fout blijft de burger-
lité civile reste ouverte au profit de la victime. lijke rechtsvordering mogelijk in hoofde van het slacht-
offer.
```

### programme-act-2006-12-27-gazette p-7c9f8e34d452e9040d8fe563 (context)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27-gazette p-e96ac2ff7e611dac40160f52 (cited)

```text
Art. 125. § 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor één van de ziekten bedoeld in artikel 118, 1° en 2°, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2° en 3°, valt.
```

### programme-act-2006-12-27-gazette p-68dd9c27de4bef45ee72ceaf (context)

```text
§ 2. In afwijking van § 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
```

### programme-act-2006-12-27-gazette-fr p-9c1a42c2bdbbf1bfed7caf39 (context)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-gazette-fr p-fa8af1e6c989865d38304370 (cited)

```text
Art. 125. § 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées à l'article 118, 1° et 2°, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
```

### programme-act-2006-12-27-gazette-fr p-ae2767822700b647e2719ef3 (context)

```text
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à lamiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
```

### programme-act-2006-12-27-gazette p-2dd4bbc5a51931458d87d04f (context)

```text
Art. 115. Het beheer van, het toezicht op en de controle van het Asbestfonds worden verricht overeenkomstig de wettelijke en reglementaire bepalingen van toepassing op het beheer van, het toezicht op en de controle van het Fonds voor de beroepsziekten.
Het toezicht op en de controle van het Asbestfonds worden uitgeoefend door de regeringscommissarissen en de revisoren aangewezen om het toezicht op en de controle van het Fonds voor de beroepsziekten uit te oefenen.
Afdeling 2. - Financiering
```

### programme-act-2006-12-27-gazette p-99b110bec8d7c1674099f2f8 (cited)

```text
Art. 116. De inkomsten van het Asbestfonds bestaan uit :
1° een jaarlijks bedrag van 10 miljoen euro;
Bij een besluit vastgesteld na overleg in de Ministerraad kan de Koning gelijktijdig met de indexering van de opbrengst van de bijdragen bedoeld onder punt 2°, het onder dit punt vermeld bedrag indexeren.
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning uiterlijk op 31 januari van elk jaar, de bron van alsook de nadere regels voor de storting van dit bedrag. Voor het jaar 2007 wordt de datum van 31 januari door deze van 1 april vervangen;
2° de opbrengst van bijdragen ten laste van de werkgevers waarvan het rendement ten minste gelijk is aan het bedrag bedoeld in 1°.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de categorieën van werkgevers die bijdragen verschuldigd zijn, de berekenings- en vaststellingswijze van de bijdragen en tevens de inningswijze van deze bijdgragen.
Deze bijdrage wordt door de werkgever betaald aan de bevoegde inninginstelling van de sociale zekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt door de bevoegde inninginstelling van de sociale zekerheidsbijdragen gestort aan het Fonds voor de beroepsziekten met het doel om voor het Schadeloosstellingsfonds voor asbestslachtoffers bestemd te worden.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van bevoegde inninginstelling van de sociale zekerheidsbijdragen, zijn van toepassing.
Onverminderd de toepassing van de andere burgerlijke sancties en de strafbepalingen, is de werkgever ten aanzien van wie wordt vastgesteld dat hij één of meerdere valse aangiften heeft gedaan om de betaling van de bijdrage of een deel ervan te ontduiken, een forfaitaire vergoeding verschuldigd waarvan het bedrag gelijk is aan het dubbel van de ontdoken bijdragen, en waarvan de opbrengst door bevoegde inninginstelling van de sociale zekerheidsbijdragen wordt gestort aan het Fonds voor de beroepsziekten met het doel om voor het Schadeloosstellingfonds voor asbestslachtoffers bestemd te worden.
3° ter financiering van de tussenkomst van het Schadeloosstellingfonds voor asbestslachtoffers ten gunste van de zelfstandige werknemers slachtoffers van asbestose, kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, een financiering langs de sociale zekerheid voor de zelfstandige werknemers bepalen;
4° schenkingen en legaten;
5° de teruggevorderde bedragen bekomen ingevolge een subrogatierecht dat het Fonds voor de beroepsziekten uitoefent overeenkomstig de bepalingen van artikel 125, § 2.
```

### programme-act-2006-12-27-gazette p-b37a19ec5316b4816b86e4f4 (context)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure
```

### programme-act-2006-12-27-gazette-fr p-7e68c8141a79e39d63ed8434 (context)

```text
Art. 115. La gestion, la tutelle et le contrôle sur le Fonds amiante s'exercent conformément aux dispositions légales et réglementaires qui s'appliquent à la gestion, la tutelle et le contrôle sur le Fonds des maladies professionnelles.
La tutelle et le contrôle sur le Fonds amiante sont exercés par les commissaires de gouvernement et par les réviseurs désignés pour exercer la tutelle et le contrôle sur le Fonds des maladies professionnelles.
Section 2. - Financement
```

### programme-act-2006-12-27-gazette-fr p-ea592b9d514c4d12326f7f94 (cited)

```text
Art. 116. Les ressources du Fonds amiante sont constituées par :
1° un montant annuel de 10 millions d'euros;
Par arrêté délibéré en Conseil des ministres, le Roi peut décider d'indexer le montant visé sous ce point en même temps qu'Il indexe le montant du produit de cotisations visé sous le point 2°.
Le Roi détermine, par arrêté délibéré en Conseil des ministres, et au plus tard le 31 janvier de chaque année, la source et les modalités de versement de ce montant. Pour 2007, la date du 31 janvier est remplacée par celle du 1er avril;
2° le produit de cotisations à charge des employeurs dont le rendement est au moins égal au montant visé au 1°.
Le Roi, par arrêté délibéré en Conseil des ministres, détermine les catégories d'employeurs redevables de cotisations, le mode de calcul et d'établissement des cotisations ainsi que les modalités de perception de ces cotisations.
Cette cotisation est payée par l'employeur à l'organisme compétent de perception des cotisations de sécurité sociale, dans les mêmes délais et dans les mêmes conditions que les cotisations de sécurité sociale pour les travailleurs salariés.
Le produit de la cotisation est transmis par l'organisme compétent de perception des cotisations de sécurité sociale au Fonds des maladies professionnelles en vue d'être affecté au Fonds d'indemnisation des victimes de l'amiante.
Les dispositions du régime général de la sécurité sociale des travailleurs salariés, notamment en ce qui concerne les déclarations avec justification des cotisations, les délais en matière de paiement, l'application des sanctions civiles et les dispositions pénales, le contrôle, le juge compétent en cas de contestation, la prescription en matière d'actions judiciaires, le privilège et la communication du montant de la créance de l'organisme compétent de perception des cotisations de sécurité sociale, sont applicables.
Sans préjudice de l'application des autres sanctions civiles et des dispositions pénales, l'employeur à l'égard duquel il est établi qu'il a commis une ou plusieurs fausses déclarations visant à éluder le paiement de la cotisation ou partie de celui-ci, est redevable d'une indemnité forfaitaire dont le montant est égal au double des cotisations éludées, et dont le produit est transmis par l'organisme compétent de perception des cotisations de sécurité sociale au Fonds des maladies professionnelles en vue d'être affecté au Fonds d'indemnisation des victimes de l'amiante.
3° pour le financement de l'intervention du Fonds d'indemnisation des victimes de l'amiante en faveur des travailleurs indépendants victimes de l'asbestose, le Roi peut, par arrêté délibéré en Conseil des ministres, prévoir un financement par le biais de la sécurité sociale des travailleurs indépendants;
4° des dotations et legs;
5° les récupérations obtenues à la suite d'un droit de subrogation exercé par le Fonds des maladies professionnelles conformément aux dispositions de l'article 125, § 2.
```

### programme-act-2006-12-27-gazette-fr p-c02ddbc4ac395659dd465de0 (context)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure
```

### programme-act-2006-12-27-gazette p-3ee6d05e88ee4137e0b069e9 (cited)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 28 december 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette p-89253eb9b608b809d754831f (context)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I) (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
TITEL I. - Algemene bepaling
```

### programme-act-2006-12-27-gazette-fr p-bdf22525f564b1ff1b4f9cd7 (cited)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Moniteur belge
Sommaire du 28 décembre 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette-fr p-feb0c3a6c1ff0aae8c980371 (context)

```text
Service public fédéral Chancellerie du Premier Ministre
27 DECEMBRE 2006. - Loi-programme (I) (1)
ALBERT II, Roi des Belges,
A tous, présents et à venir, Salut.
Les Chambres ont adopté et Nous sanctionnons ce qui suit :
TITRE Ier. - Disposition générale
```

## lk-5ec1c671-8922-4bec-9df4-bf85c939563b

- inputSha256: `d5c46b82022cd28c592379ace9bca318a64bf1a69a543c9177c2046d9a1dbfd6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5ec1c671-8922-4bec-9df4-bf85c939563b",
 "kind": "financial",
 "title": "Professional costs of home-to-work travel with a vehicle covered by ITC art. 66, §§ 1 and 1/1, or art. 550 set at a flat EUR 0.15 per km, except for tax-exempt vehicles and vehicles whose costs are not deductible (Act of 18 December 2025 art. 24, replacing Act of 25 November 2021 art. 3, 8°)",
 "jurisdiction": "BE",
 "regulatoryIds": [],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2b2861dcd8be52280a248fec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald."
  },
  {
   "id": "e2",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2b2861dcd8be52280a248fec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze afwijking geldt niet voor voertuigen die"
  },
  {
   "id": "e3",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2b2861dcd8be52280a248fec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn."
  },
  {
   "id": "e4",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2b2861dcd8be52280a248fec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In artikel 3 van de wet van 25 november 2021 houdende fiscale en sociale vergroening van de mobiliteit"
  },
  {
   "id": "e5",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-78dcf183b96861ead3d84a27",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald."
  },
  {
   "id": "e6",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-78dcf183b96861ead3d84a27",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2025-12-18/06, art. 24, 005; Inwerkingtreding : 09-01-2026>"
  },
  {
   "id": "e7",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-f2442ddfa06dc2013ea551e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."
  },
  {
   "id": "e8",
   "sourceId": "various-fiscal-provisions-act-2026-02-10",
   "sourceSha256": "5aa080be6cdb28392a4e7d1f0dcdda25f4d5f54a95dfd3d1b8bc80976e739034",
   "passageId": "p-8aa6d1345de630f7de00e4de",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in paragraaf 4 worden de woorden \"In afwijking van paragraaf 1 van dit artikel en artikel 550\" vervangen door de woorden \"In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550\"."
  },
  {
   "id": "e9",
   "sourceId": "various-fiscal-provisions-act-2026-02-10",
   "sourceSha256": "5aa080be6cdb28392a4e7d1f0dcdda25f4d5f54a95dfd3d1b8bc80976e739034",
   "passageId": "p-11cc97f496b772ab84fd1b2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."
  }
 ],
 "actor": {
  "text": "A taxpayer deducting professional costs of travel between home and the place of work with a vehicle referred to in ITC art. 66, §§ 1 and 1/1, or art. 550.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Those costs are set at a flat EUR 0.15 per kilometre travelled, by way of derogation from the percentage rules.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Not for vehicles exempt from road tax under art. 5, § 1, 3°, of the Code of taxes assimilated to income taxes, nor for vehicles whose professional costs are not deductible under paragraph 1.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Art. 24 of the Act of 18 December 2025 changed art. 3, 6° to 8°, of the Act of 25 November 2021 with effect on 9 January 2026 (Justel amendment note); art. 3, 5° to 8°, of the 2021 Act, which holds the new ITC art. 66, § 4, enters into force on 1 January 2026 and applies from assessment year 2027 linked to a taxable period starting on or after 1 January 2026 (art. 12 of the 2021 Act).",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  },
  {
   "text": "Art. 56, 3°, of the Act of 10 February 2026 in turn amends ITC art. 66, § 4, replacing the opening words 'In afwijking van paragraaf 1 van dit artikel en artikel 550' by a reference to §§ 1 and 1/1 and art. 550, with effect from 1 January 2026 and from assessment year 2027 (art. 59).",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 0.15 per km.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Research package rq-462997f6cc6fb8175dc9c92e6d9937d8 (p-2b2861dcd8be52280a248fec).",
  "Archived Justel text of the Act of 18 December 2025 containing various provisions (act-2025-12-18-various-tax, LEGISLATION; Justel header: published 30 December 2025, in force 9 January 2026, erratum 15 January 2026). This is the amending Act, not a consolidated Income Tax Code (ITC 1992); the ITC provisions read from other saved texts are named in the 9 December 2026 line below.",
  "9 December 2026, archived texts: the consolidated Act of 25 November 2021 on the greening of mobility (mobility-greening-act-2021-11-25) and arts. 56 and 59 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10) were read; the commencement is now in the claims. The consolidated 2021 Act shows only the wording after art. 24, so its earlier art. 3, 8° was not read; the words that art. 56, 3°, of the 2026 Act replaces ('In afwijking van paragraaf 1 van dit artikel en artikel 550') show that ITC art. 66, § 4 already opened with a derogation before § 1/1 was added. Two amending routes now lead to the same reference to §§ 1 and 1/1 and art. 550 (art. 3, 8°, of the 2021 Act as rewritten in 2025, and art. 56, 3°, of the 2026 Act); the consolidated ITC art. 66 is not saved, so its resulting wording was not read.",
  "Income-tax rule for the employer's or taxpayer's tax return, not a payroll, reimbursement or mileage rate that Flie should apply; Flie does not compute taxes. For Flie: this is not a mileage-allowance or reimbursement rate for workers and must not be used as one in E3 mileage or payroll exports.",
  "Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from mobility-greening-act-2021-11-25 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### act-2025-12-18-various-tax p-9d092d09277c37cc30deaefa (context)

```text
Art. 23. In artikel 66 van hetzelfde Wetboek, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 25 november 2021, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, vierde lid, worden de woorden "of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm" ingevoegd tussen de woorden "of een uitstoot heeft van meer dan 50 gram CO2 per kilometer" en de woorden ", dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte";
2° een paragraaf 1/1 wordt ingevoegd, luidende:
"1/1. In afwijking van paragraaf 1, indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, zijn ook de beroepskosten, met uitsluiting van de brandstofkosten, met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: tegen het in paragraaf 1 bedoelde percentage;
b) wat de andere kosten betreft: tegen het percentage bepaald door de volgende formule:
120 pct.. - (0,5 pct. * gram CO2 per kilometer).
Het overeenkomstig het eerste lid, b), vastgestelde percentage mag niet hoger zijn dan 75 pct. indien het een voertuig betreft dat vóór 1 januari 2028 is gekocht, geleased of gehuurd, tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan het in paragraaf 1 bedoelde tarief voor voertuigen die geen CO2 uitstoten.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is, gekocht, geleased of gehuurd vanaf 1 januari 2018, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.";
3° paragraaf 1/1, tweede lid, ingevoegd bij de bepaling onder 2°, wordt vervangen als volgt:
"Het overeenkomstig het eerste lid, b), vastgestelde percentage mag niet hoger zijn dan:
- 75 pct. indien het een voertuig betreft dat vóór 1 januari 2028 is gekocht, geleased of gehuurd, tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan het in paragraaf 1 bedoelde tarief voor voertuigen die geen CO2 uitstoten;
- 65 pct. indien het een voertuig betreft dat in 2028 is gekocht, geleased of gehuurd.";
4° paragraaf 1/1, tweede lid, vervangen bij de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 57,5 pct. indien het een voertuig betreft dat in 2029 is gekocht, geleased of gehuurd.";
5° paragraaf 1/1, tweede lid, vervangen bij de bepaling onder 3° en gewijzigd bij de bepaling onder 4°, wordt aangevuld met een streepje, luidende:
"- 0 pct. indien het een voertuig betreft dat vanaf 1 januari 2030 is gekocht, geleased of gehuurd.".
```

### act-2025-12-18-various-tax p-2b2861dcd8be52280a248fec (cited)

```text
Art. 24. In artikel 3 van de wet van 25 november 2021 houdende fiscale en sociale vergroening van de mobiliteit worden de bepalingen onder 6°, 7° en 8° vervangen als volgt:
"6° in paragraaf 2 worden de woorden "Paragraaf 1 is niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
7° in paragraaf 3 worden de woorden "in paragraaf 1" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
8° paragraaf 4 wordt vervangen als volgt:
" § 4. In afwijking van de paragrafen 1 en 1/1 en artikel 550 worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald. Deze afwijking geldt niet voor voertuigen die, overeenkomstig artikel 5, § 1, 3°, van het Wetboek van de met de inkomstenbelastingen gelijkgestelde belastingen, van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn.".
```

### act-2025-12-18-various-tax p-eeb6c92341895861eb7e4c24 (context)

```text
Art. 25. Artikel 5 van dezelfde wet wordt vervangen als volgt:
"Art. 5. Artikel 198bis van hetzelfde Wetboek, ingevoegd bij de wet van 27 april 2007 en vervangen bij de wet van 25 december 2017, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### mobility-greening-act-2021-11-25 p-1c66572fe1087d588daafe79 (context)

```text
Art. 2. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, eerste lid, 1°, wordt aangevuld met de woorden "of indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen";
2° in paragraaf 1 wordt tussen het derde en het vierde lid, dat het vijfde lid wordt, een lid ingevoegd, luidende:
"Het overeenkomstig het eerste lid, 2°, vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig als bedoeld in artikel 36, § 2, tiende lid.";
3° paragraaf 2 wordt aangevuld met een bepaling onder 5°, luidende:
"5° voor de kosten met betrekking tot laadstations voor elektrische wagens.";
4° paragraaf 3 wordt vervangen als volgt:
" § 3. De in paragraaf 1 bedoelde beroepskosten omvatten:
1° de kosten die zijn gedaan met betrekking tot de in paragraaf 2, 1° en 3°, bedoelde voertuigen die toebehoren aan derden en gedaan worden door de eindgebruiker van deze voertuigen;
2° het bedrag van de in dit artikel bedoelde kosten die aan derden worden terugbetaald;
3° de kosten van een voertuig dat ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, met uitzondering van het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig.".
```

### mobility-greening-act-2021-11-25 p-78dcf183b96861ead3d84a27 (cited)

```text
Art. 3.In artikel 66 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021 en bij artikel 2 van deze wet, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, eerste lid, 2°, wordt aangevuld met een zin, luidende:
"Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.";
2° paragraaf 1, tweede lid, wordt vervangen als volgt:
"Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid, 2°, vastgestelde tarief niet lager zijn dan 50 pct., noch hoger zijn dan 100 pct. en bedraagt het minimum 75 pct. voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangeschafte voertuigen.";
3° in paragraaf 1 wordt tussen het tweede en het derde lid, dat het vierde lid wordt, een lid ingevoegd, luidende:
"Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025 wordt, in afwijking van het eerste lid, de in het eerste lid, 2°, bedoelde formule ook toegepast voor de voertuigen bedoeld in het eerste lid, 1°, en kan het overeenkomstig het eerste lid, 2°, vastgestelde tarief niet hoger zijn dan 75 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot. Voor de voertuigen waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen bedraagt het tarief 0 pct.";
4° in paragraaf 1 worden in het vroegere zevende en achtste lid, die het achtste en negende lid worden, de woorden "derde lid" telkens vervangen door de woorden "vierde lid";
5° paragraaf 1 wordt vervangen als volgt:
" § 1. Beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen zijn niet aftrekbaar, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
6° [1 in paragraaf 2 worden de woorden "Paragraaf 1 is niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
7° in paragraaf 3 worden de woorden "in paragraaf 1" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
8° paragraaf 4 wordt vervangen als volgt:
" § 4. In afwijking van de paragrafen 1 en 1/1 en artikel 550 worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald. Deze afwijking geldt niet voor voertuigen die, overeenkomstig artikel 5, § 1, 3°, van het Wetboek van de met de inkomstenbelastingen gelijkgestelde belastingen, van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn."]1;
9° het artikel word aangevuld met een paragraaf 6, luidende:
" § 6. De kosten met betrekking tot vanaf 1 januari 2030 aangekochte, geleasede of gehuurde laadstations voor elektrische wagens zijn slechts ten belope van 75 pct. aftrekbaar.".
----------
(1)<W 2025-12-18/06, art. 24, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-d0b8aaad34c28b54ebc1fa48 (context)

```text
Art. 4. In artikel 66, § 1, van hetzelfde Wetboek, vervangen bij artikel 3 van deze wet, worden de volgende wijzigingen aangebracht:
1° de paragraaf wordt aangevuld met wat volgt:
", in welk geval het tarief van de aftrekbaarheid gebracht wordt op:
- 100 pct. indien het een vóór 1 januari 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 95 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft.";
2° de paragraaf wordt aangevuld met een streepje, luidende:
"- 90 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
3° de paragraaf wordt aangevuld met een streepje, luidende:
"- 82,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
4° de paragraaf wordt aangevuld met een streepje, luidende:
"- 75 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
5° de paragraaf wordt aangevuld met een streepje, luidende:
"- 67,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.".
```

### mobility-greening-act-2021-11-25 p-813dd180ef8f0c4050b2ecb8 (context)

```text
Artikel 2, 3° en 4°, treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad en is van toepassing vanaf het aanslagjaar 2022.
```

### mobility-greening-act-2021-11-25 p-f2442ddfa06dc2013ea551e6 (cited)

```text
Artikel 3, 1° tot 4°, treedt in werking op 1 januari 2025 en is van toepassing vanaf het aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### mobility-greening-act-2021-11-25 p-cb56690c50b409575ef277d4 (context)

```text
Artikel 3, 9°, treedt in werking op 1 januari 2030.
De artikelen 4, 1°, [1 6, 2° en 8°]1, 7, 2°, [1 8, 2° en 8°]1, en 9, 2°, treden in werking op 1 januari 2027.
De artikelen 4, 2°, 6, 3°, en 8, 3°, treden in werking op 1 januari 2028.
De artikelen 4, 3°, 6, 4°, en 8, 4°, treden in werking op 1 januari 2029.
De artikelen 4, 4°, 6, 5°, en 8, 5°, treden in werking op 1 januari 2030.
De artikelen 4, 5°, 6, 6°, en 8, 6°, treden in werking op 1 januari 2031.
[2 Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (cited)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

### various-fiscal-provisions-act-2026-02-10 p-d290849426d5773018517fa4 (context)

```text
Art. 57. Artikel 198bis van hetzelfde Wetboek, vervangen bij de wet van 25 november 2021, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### various-fiscal-provisions-act-2026-02-10 p-0a94ea750d7587eab7351c81 (context)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.".
```

### various-fiscal-provisions-act-2026-02-10 p-11cc97f496b772ab84fd1b2c (cited)

```text
Art. 59. De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-9e374a029eb86db7af28051a (context)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K56-1127 Integraal verslag: 5 februari 2026
```

## lk-8b0a87cc-42ef-4b49-a13b-c027e380c181

- inputSha256: `fc246d88b5fa99e77ff1d117ec1b73cf1e8f9e0bd363d3c338505e745df4178e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8b0a87cc-42ef-4b49-a13b-c027e380c181",
 "kind": "threshold",
 "title": "Overpaid single holiday pay of a white-collar worker is a cash advance: the total of the art. 23 deductions at most one fifth of the net cash pay at each payment (art. 23, Wage Protection Act); the report's two-month spreading and consent exception are guidance only",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-9b4ebe04115c3db58f1b9e17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden."
  },
  {
   "id": "e2",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-9b4ebe04115c3db58f1b9e17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in"
  },
  {
   "id": "e3",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-26112325693922c2284629b5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in"
  },
  {
   "id": "e4",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-6820c2ee390f9b19f28d8d95",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan"
  },
  {
   "id": "e5",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-bd6827b9b3b661ca8f3fab1f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."
  },
  {
   "id": "e6",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° de voorschotten in geld verstrekt door de werkgever;"
  },
  {
   "id": "e7",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie"
  },
  {
   "id": "e8",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd"
  },
  {
   "id": "e9",
   "sourceId": "holiday-royal-decree-2023-09-28",
   "sourceSha256": "512e2bae84d11c46ca448cab94d42b34c5c2f4f99ddbd8ec6d8cba3e374c6faf",
   "passageId": "p-c63f90f97839e0e02b7b7316",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."
  },
  {
   "id": "e10",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-56987bf24b6df849c53404e2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."
  },
  {
   "id": "e11",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan"
  },
  {
   "id": "e12",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid."
  },
  {
   "id": "e13",
   "sourceId": "wage-protection-act-1965",
   "sourceSha256": "a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8",
   "passageId": "p-3f69170cd77c1eb8dee69627",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft be"
  }
 ],
 "actor": {
  "text": "Employer recovering single holiday pay it overpaid to a white-collar worker at the December or end-of-contract correction under arts. 48 and 49 of the royal decree of 30 March 1967 as replaced by the royal decree of 28 September 2023.",
  "evidenceIds": [
   "e5",
   "e9",
   "e10"
  ]
 },
 "action": {
  "text": "Treats the overpaid single holiday pay as a cash advance within the meaning of art. 23 of the Wage Protection Act of 12 April 1965 (arts. 48 and 49 as replaced, last paragraph), which may be deducted from pay (art. 23, first paragraph, 4°), and keeps the total of the art. 23 deductions at each payment at no more than one fifth of the cash pay due, after the tax, social-security and supplementary-benefit deductions. Second reading, not law: the article-by-article commentary of the Report to the King says that where the one-fifth limit is exceeded the deduction is spread over two months, unless the white-collar worker expressly agrees to a single deduction. Neither the spreading nor the consent exception is in arts. 48 and 49 as replaced or in art. 23, and the consent exception departs from art. 23, whose limit yields only in the cases of its last paragraph. Default (D-047877e9): art. 23 as archived; the company's administrator may record the value the company applies after consulting its own advisor.",
  "evidenceIds": [
   "e5",
   "e9",
   "e6",
   "e11",
   "e7",
   "e12",
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Art. 23, last paragraph: the one-fifth limit does not apply where the worker committed fraud or voluntarily ended the employment before settlement of the compensation and damages referred to in art. 23, first paragraph, 3°.",
   "evidenceIds": [
    "e8",
    "e13"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "At most one fifth of the cash pay due at each payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits, for the total of the deductions referred to in art. 23 (art. 23, last-but-one paragraph), not for the holiday-pay recovery alone; the general part of the report to the King restates the same cap (e4).",
   "evidenceIds": [
    "e7",
    "e11",
    "e12",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.",
  "Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.",
  "These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.",
  "The two-month spreading and the express-agreement exception are found only in the article-by-article commentary of the report to the King, not in the operative wording of the replaced arts. 48 and 49, which refer to art. 23 through the cash-advance rule, nor in art. 23 as archived; they are recorded in the action as a second, non-binding reading and never as the default.",
  "Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions.",
  "Second-reader check 2026-12-08: the operative texts support the one-fifth limit: arts. 48 and 49 as replaced treat overpaid single holiday pay as a cash advance under art. 23, and art. 23 of the archived Wage Protection Act (wage-protection-act-1965) caps the deductions at one fifth of the cash pay due at each payment; added as evidence, with the fraud exception of art. 23. The spreading over two months and the express-agreement exception are NOT in arts. 48 and 49 nor in art. 23 as archived; the action and exception now say they come from the report only.",
  "LR5 improvement 2026-12-11: restated on the operative texts. The title no longer attributes the one-fifth limit to the report; the action, exception and quantity now rest on art. 23 of the archived Wage Protection Act (cash advance, one-fifth cap on all deductions together, net base stated in art. 23 itself) and on arts. 48 and 49 as replaced (also quoted from the archived consolidated royal decree of 30 March 1967); the report's two-month spreading and consent exception were moved out of the exceptions and quantities and kept only as a labelled non-binding reading, with art. 23 as the default; the second case of art. 23's last paragraph (voluntary termination before settlement of the 3° compensation) was added. Flie computes no holiday pay, so the difference changes no behaviour and is documentation only.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from wage-protection-act-1965 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (context)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-9b4ebe04115c3db58f1b9e17 (cited)

```text
Artikel 2
In dit artikel wordt het artikel 48 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever.
Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verdiende vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van de artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De bediende zal ervan op de hoogte worden gehouden of in december eventueel correcties aangebracht moeten worden.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-26112325693922c2284629b5 (context)

```text
Artikel 3
In dit artikel wordt het artikel 49 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever als de bediende in de loop van het vakantiedienstjaar werd tewerkgesteld als arbeider.
Bij de indiensttreding van de bediende of bij zijn eerste vakantieaanvraag informeert de nieuwe werkgever de bediende via het meest geschikte kanaal over de berekeningswijze en de verrekeningsregels.
De bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken na de afhouding voorzien bij artikel 15 te hebben gedaan.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De werkgever brengt de bediende als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-ea508dfe678e3cd1c68b9b26 (context)

```text
Artikel 4
Dit artikel bepaalt de datum van inwerkingtreding.
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (context)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, gecoördineerd op 28 juni 1971, artikel 9, § 1, tweede lid, laatstelijk gewijzigd bij de wet van 25 april 2014;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 7 juli 2023;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, 20 juli 2023;
Gelet op de adviesaanvraag binnen de 30 dagen die op 25 juli 2023 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2 van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan artikel 9, § 1, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De huidige praktijk, waarbij het enkel vakantiegeld in één keer en volledig wordt afgetrokken op het ogenblik dat de bediende zijn hoofdvakantie neemt, is immers niet in overeenstemming met de voorgenoemde wet van 12 wet 1965.
De sociale partners hebben zich over deze problematiek gebogen en in het advies nr. 2.242 van 28 september 2021 van de Nationale Arbeidsraad (NAR) er zich toe verbonden om tot een voorstel van oplossing te komen.
In zijn advies nr. 2.297 van 1 juni 2022 heeft de NAR de problematiek geanalyseerd en een voorstel van oplossing uitgewerkt. Deze nieuwe oplossing tot verrekening van het vertrekvakantiegeld van de vorige werkgever(s) en het vakantiegeld bij de overgang van arbeider naar bediende, voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld.
In de eerste fase betaalt de werkgever, op het ogenblik dat de bediende zijn op basis van een vakantieattest verworven vakantiedagen opneemt, die dagen met aftrek van een forfaitair bedrag van het bruto dagloon voor de maand waarin de bediende zijn vakantiedagen opneemt.
Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst. In deze tweede fase worden eventueel correcties aangebracht die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10% dat tijdens het jaar bij de nieuwe werkgever werd betaald, de bij de vroegere werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of door het vakantiefonds betaalde enkel vertrekvakantiegeld werd afgetrokken.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de bovengenoemde wet van 12 april 1965.
De door de sociale partners ontwikkelde oplossing is in overeenstemming met artikel 23 van de bovengenoemde wet van 12 april 1965. Dit artikel bepaalt op limitatieve wijze de gevallen waarin de werkgever eenzijdig bepaalde sommen op het loon van de werknemer in mindering mag brengen. Op het loon van de werknemer mogen onder meer in mindering worden gebracht: de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan één vijfde mag bedragen van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
De voorgestelde regeling doet ook geen afbreuk aan het feit dat een effectieve verrekening per opgenomen vakantiedag mogelijk is.
De sociale partners hechten ook veel belang aan het transparant informeren en communiceren van de vakantierechten van de bedienden aan zowel de werkgevers als aan de werknemers.
Het vakantieattest zal dan ook zo worden aangevuld zodat dit sociaal document op een begrijpelijke manier vermeldt dat het vertrekvakantiegeld een vooruitbetaling is voor bij een andere werkgever op te nemen vakantie en dat de op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen bij de nieuwe werkgever zullen betaald worden, met aftrek van een forfaitair bedrag van 90% van het bruto dagloon van de bediende voor de maand waarin hij zijn vakantiedagen opneemt.
ARTIKELSGEWIJZE BESPREKING
```

### holiday-royal-decree-2023-09-28 p-0404465a7ac9a9661b7e265c (context)

```text
Artikel 1. Artikel 46, § 2, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, laatst gewijzigd bij het koninklijk besluit van 8 februari 2023, wordt aangevuld met de bepaling onder 9°, luidende:
"9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.".
```

### holiday-royal-decree-2023-09-28 p-bd6827b9b3b661ca8f3fab1f (cited)

```text
Art. 2. Artikel 48 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (context)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited)

```text
Art. 23.Op het loon van de werknemer mogen alleen in mindering worden gebracht:
1° de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;
2° de krachtens het werkplaatsreglement opgelegde geldboeten;
(3° de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en van artikel 24 van de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen en van artikel 5 van de wet van 10 februari 2003 betreffende de aansprakelijkheid van en voor personeelsleden in dienst van openbare rechtspersonen.) <W 2003-02-10/34, art. 7, 012; Inwerkingtreding : 09-03-2003>
4° de voorschotten in geld verstrekt door de werkgever;
5° de gestelde borg voor het nakomen der verplichtingen van de werknemer;
[1 6° het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster als bedoeld in artikel 20ter van de arbeidswet van 16 maart 1971, die de uren die hij minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur, niet tijdig heeft ingehaald op het einde van de referteperiode of wanneer de arbeidsovereenkomst een einde neemt.]1
[2 Op voorstel van het bevoegde paritair comité kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon. In dat geval en overeenkomstig het voorstel van het bevoegde paritair comité, bepaalt Hij de wijze waarop de waarde van het betrokken voordeel en van de bijdrage wordt geraamd.
Worden van de toepassing van het voorgaande lid uitgesloten, de seizoenarbeiders die onderdaan zijn van een derde land, in de zin van artikel 3, b), van de richtlijn 2014/36/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, en die huur betalen voor huisvesting door of via de werkgever geregeld in de zin van artikel 20, lid 2, a), van diezelfde richtlijn.]2
Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of vóór de afrekening van de in het eerste lid, 3°, bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft beëindigd.
----------
(1)<W 2017-03-05/03, art. 73, 028; Inwerkingtreding : 01-02-2017>
(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>
(3)<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (context)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (context)

```text
Art. 48.[1 Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 2, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (cited)

```text
Art. 49.[1 De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 3, 064; Inwerkingtreding : 01-01-2023>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

### annual-holidays-royal-decree-1967 p-095f7ad0064a182bc2470f9f (context)

```text
Art. 50. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
```

## lk-8f265af6-6cb0-4886-81ef-917736f32785

- inputSha256: `adc0fc75e0fcd54bdb3875f8c659488308d27df218b85775a45e5f6e79a25053`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8f265af6-6cb0-4886-81ef-917736f32785",
 "kind": "financial",
 "title": "Cars bought, leased or hired before 1 January 2026 keep a transitional deductibility rate of 120 pct. minus 0.5 pct. x coefficient x g CO2/km, with floors and caps depending on the purchase date (Act of 18 December 2025 art. 26, inserting ITC 1992 art. 550 via the Act of 25 November 2021)",
 "jurisdiction": "BE",
 "regulatoryIds": [],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd v"
  },
  {
   "id": "e2",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct.. - (0,5 pct. * co"
  },
  {
   "id": "e3",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen."
  },
  {
   "id": "e4",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft"
  },
  {
   "id": "e5",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct."
  },
  {
   "id": "e6",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "minimum 75 pct. in aanslagjaar 2026;"
  },
  {
   "id": "e7",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "minimum 50 pct. vanaf aanslagjaar 2031."
  },
  {
   "id": "e8",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tot en met 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot"
  },
  {
   "id": "e9",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-a5748a907d406e4e76efd1b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het zesde lid is niet van toepassing voor de hybridevoertuigen die worden aangekocht v"
  },
  {
   "id": "e10",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de co"
  },
  {
   "id": "e11",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen"
  },
  {
   "id": "e12",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen."
  },
  {
   "id": "e13",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:"
  },
  {
   "id": "e14",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) met betrekking tot elektriciteitskosten: 100 pct.;"
  },
  {
   "id": "e15",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;"
  },
  {
   "id": "e16",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct."
  },
  {
   "id": "e17",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6 e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof."
  },
  {
   "id": "e18",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt de uitstootwaarde vermenigvuldigd met 2,5."
  },
  {
   "id": "e19",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-2e2e18f95d7f9ae418e6699b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot en met 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig."
  },
  {
   "id": "e20",
   "sourceId": "act-2025-12-18-various-tax",
   "sourceSha256": "7871157dc0688536b25b2b962e14659c9e7de23bb3071b3285a9a63f92d9b50f",
   "passageId": "p-eeb6c92341895861eb7e4c24",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en 550, derde en vijfde lid, zijn niet van toepassing."
  },
  {
   "id": "e21",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-f2442ddfa06dc2013ea551e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."
  },
  {
   "id": "e22",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-e903df95884981c8c569454f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In titel X van hetzelfde Wetboek wordt een artikel 550 ingevoegd, luidende:"
  },
  {
   "id": "e23",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-cecee296d6ca5514a7d8f976",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2025-12-18/06, art. 26, 005; Inwerkingtreding : 09-01-2026>"
  },
  {
   "id": "e24",
   "sourceId": "various-fiscal-provisions-act-2026-02-10",
   "sourceSha256": "5aa080be6cdb28392a4e7d1f0dcdda25f4d5f54a95dfd3d1b8bc80976e739034",
   "passageId": "p-d82bff811c87c3cfe1073acb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 550 van hetzelfde Wetboek, ingevoegd bij de wet van 25 november 2021 en laatstelijk gewijzigd bij de wet van 18 december 2025, wordt vervangen als volgt:"
  },
  {
   "id": "e25",
   "sourceId": "various-fiscal-provisions-act-2026-02-10",
   "sourceSha256": "5aa080be6cdb28392a4e7d1f0dcdda25f4d5f54a95dfd3d1b8bc80976e739034",
   "passageId": "p-11cc97f496b772ab84fd1b2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."
  },
  {
   "id": "e26",
   "sourceId": "income-tax-code-art-550-income-2026",
   "sourceSha256": "89d2f47ab01a5f96258a0e5e1764fc7895991eb7c98b0b804ec19e3fc50ece23",
   "passageId": "p-e44961524d97eeeb04d4aceb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 550 (vervangen) is van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 01.01.2026"
  },
  {
   "id": "e27",
   "sourceId": "income-tax-code-art-550-income-2026",
   "sourceSha256": "89d2f47ab01a5f96258a0e5e1764fc7895991eb7c98b0b804ec19e3fc50ece23",
   "passageId": "p-3969ee234b58fe72aa3d9a72",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 % - (0,5 % * coëfficiënt * aantal gram CO2 per kilometer)"
  },
  {
   "id": "e28",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-cb56690c50b409575ef277d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028."
  },
  {
   "id": "e29",
   "sourceId": "mobility-greening-act-2021-11-25",
   "sourceSha256": "f1d234e09edd413a56ff82ef666af80a11e3398d43f231d12e0cf382880f9499",
   "passageId": "p-0e24ddbdf2027d887a039dff",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027."
  },
  {
   "id": "e30",
   "sourceId": "income-tax-code-art-198bis-income-2026",
   "sourceSha256": "d1262a8004d0ecc9eac1ac2a4705a7f22cc7569317e9c8979e9988cea7526536",
   "passageId": "p-5e40cd9b1b25219759e8b43a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
  }
 ],
 "actor": {
  "text": "A taxpayer deducting professional costs of an ITC art. 65 vehicle bought, leased or hired before 1 January 2026.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Deducts those costs at 120 pct. minus 0.5 pct. x coefficient x g CO2/km, the coefficient being 1 for diesel-only vehicles and 0.95 for others (0.90 for natural-gas vehicles of less than 12 fiscal horsepower).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "For vehicles acquired before 1 July 2023 the rate is at least 50 pct. (40 pct. at 200 g CO2/km or more or without emission data) and at most 100 pct.; for vehicles acquired before 1 January 2018 minimum rates apply, from 75 pct. in assessment year 2026 down to 50 pct. from 2031.",
   "evidenceIds": [
    "e4",
    "e11",
    "e5",
    "e6",
    "e7"
   ]
  },
  {
   "text": "For vehicles acquired from 1 July 2023 to 31 December 2025 the rate is at most 50 pct. unless zero-emission, and 0 pct. without emission data.",
   "evidenceIds": [
    "e8",
    "e12"
   ]
  },
  {
   "text": "Fifth paragraph: for a plug-in hybrid (ITC art. 36, § 2, tenth paragraph) acquired from 1 July 2023 to 31 December 2025, by derogation from the first and fourth paragraphs, electricity costs are deductible at 100 pct., petrol or diesel costs at the percentage set under the fourth paragraph, and other costs at the formula percentage, capped at 75 pct., or at 100 pct. where the vehicle emits at most 50 g CO2/km.",
   "evidenceIds": [
    "e13",
    "e14",
    "e15",
    "e16"
   ]
  },
  {
   "text": "Sixth paragraph: for a plug-in hybrid with a battery of less than 0.5 kWh per 100 kg of vehicle weight, or with emissions above 50 g CO2/km (75 g where calculated under the Euro 6e-bis standard or later), the CO2 value used in the formula is that of the corresponding vehicle with only an engine using the same fuel; if there is none, the emission value is multiplied by 2.5.",
   "evidenceIds": [
    "e17",
    "e18"
   ]
  },
  {
   "text": "Seventh paragraph: for a plug-in hybrid acquired from 1 January 2023 to 30 June 2023, the rate for petrol or diesel costs is at most 50 pct.",
   "evidenceIds": [
    "e19"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The sixth paragraph (corresponding-vehicle emission value for plug-in hybrids with a small battery or high emissions) does not apply to hybrid vehicles bought before 1 January 2018.",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "Art. 25 of the same Act rewrites art. 5 of the Act of 25 November 2021 so that the new ITC art. 198bis reads that arts. 66, § 1/1, and 550, third and fifth paragraphs (the minimum rates for vehicles acquired before 2018 and the plug-in hybrid percentages), do not apply; the consolidated art. 198bis on FisconetPlus (income 2026) consists of that one sentence.",
   "evidenceIds": [
    "e20",
    "e30"
   ]
  }
 ],
 "timing": [
  {
   "text": "Art. 10 of the Act of 25 November 2021 (as replaced by art. 26 of the Act of 18 December 2025, amendment in effect 9 January 2026), which inserts ITC art. 550, enters into force on 1 January 2026 and applies from assessment year 2027 linked to a taxable period starting on or after 1 January 2026 (art. 12 of the 2021 Act).",
   "evidenceIds": [
    "e22",
    "e23",
    "e21"
   ]
  },
  {
   "text": "Art. 58 of the Act of 10 February 2026 replaced ITC art. 550 again, with effect from 1 January 2026 and from assessment year 2027 (art. 59); the consolidated art. 550 on FisconetPlus (income 2026) carries that replacement and the same formula.",
   "evidenceIds": [
    "e24",
    "e25",
    "e26",
    "e27"
   ]
  },
  {
   "text": "Later changes to art. 550 are already scheduled by art. 11 of the 2021 Act: its 4° on 1 January 2027 (assessment year 2028) and its 1° to 3°, 4°/1 and 5° on 1 January 2028 (assessment year 2029).",
   "evidenceIds": [
    "e28",
    "e29"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Coefficients 1 / 0.95 / 0.90; floors 50 and 40 pct.; cap 100 pct. or 50 pct. (0 pct. without emission data for vehicles acquired from 1 July 2023); minimums 75 to 50 pct. by assessment year; plug-in hybrids: 100 pct. for electricity, cap of 75 pct. (100 pct. up to 50 g CO2/km) for other costs, thresholds of 0.5 kWh per 100 kg and 50 g or 75 g CO2/km, multiplier 2.5.",
   "evidenceIds": [
    "e3",
    "e10",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e12",
    "e14",
    "e16",
    "e17",
    "e18"
   ]
  }
 ],
 "limitations": [
  "Research package rq-462997f6cc6fb8175dc9c92e6d9937d8 (p-2e2e18f95d7f9ae418e6699b, p-a5748a907d406e4e76efd1b7). Art. 25 (p-eeb6c92341895861eb7e4c24, outside the package) is cited as context.",
  "Archived Justel text of the Act of 18 December 2025 containing various provisions (act-2025-12-18-various-tax, LEGISLATION; Justel header: published 30 December 2025, in force 9 January 2026, erratum 15 January 2026). This is the amending Act, not a consolidated Income Tax Code (ITC 1992); the ITC provisions read from other saved texts are named in the 9 December 2026 line below.",
  "Several quotes are cut where an earlier extraction had decoded characters wrongly. Not proposed: the rounding of the rate to the nearest tenth (first paragraph), the deduction of capital losses (eighth paragraph) and the King's powers to define 'corresponding vehicle', to lower the natural-gas coefficient to 0.75 and to raise the minimum battery capacity to 2.1 kWh per 100 kg (ninth and tenth paragraphs). Art. 27 already renumbers paragraphs of the future art. 550 through art. 11 of the 2021 Act; the text of that later version is not set out here.",
  "Income-tax rule for the employer's or taxpayer's tax return, not a payroll, reimbursement or mileage rate that Flie should apply; Flie does not compute taxes. For Flie: no Flie behaviour follows.",
  "9 December 2026, archived texts: the consolidated Act of 25 November 2021 (mobility-greening-act-2021-11-25), arts. 57 to 59 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10) and ITC arts. 550 and 198bis on FisconetPlus (income-tax-code-art-550-income-2026, income-tax-code-art-198bis-income-2026) were read; the commencement is now in the claims. The title of this proposition names art. 26 of the Act of 18 December 2025, but art. 550 as it applies from assessment year 2027 is the version replaced by art. 58 of the Act of 10 February 2026. The quotes here are from the 2025 Act; the 2026 version differs in wording only in the passages compared: it reads 'tot 31 december 2025' where the 2025 Act reads 'tot en met 31 december 2025' (fourth, fifth paragraphs) and 'tot 30 juni 2023' for 'tot en met 30 juni 2023' (seventh paragraph). Whether 'tot' includes the last day is not settled by the saved texts; both readings are recorded and neither is chosen. The saved art. 198bis has no title heading, so the taxpayers it concerns (it stands in the corporate-tax part of the Code according to its number only) are not shown by the saved text; art. 57 of the 2026 Act replaced it with the same sentence.",
  "Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from mobility-greening-act-2021-11-25 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### act-2025-12-18-various-tax p-eeb6c92341895861eb7e4c24 (context)

```text
Art. 25. Artikel 5 van dezelfde wet wordt vervangen als volgt:
"Art. 5. Artikel 198bis van hetzelfde Wetboek, ingevoegd bij de wet van 27 april 2007 en vervangen bij de wet van 25 december 2017, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### act-2025-12-18-various-tax p-2e2e18f95d7f9ae418e6699b (cited)

```text
Art. 26. Artikel 10 van dezelfde wet wordt vervangen als volgt:
"Art. 10. In titel X van hetzelfde Wetboek wordt een artikel 550 ingevoegd, luidende:
"Art. 550. In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct.. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot het hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 pct. in aanslagjaar 2026;
- minimum 70 pct. in aanslagjaar 2027;
- minimum 65 pct. in aanslagjaar 2028;
- minimum 60 pct. in aanslagjaar 2029;
- minimum 55 pct. in aanslagjaar 2030;
- minimum 50 pct. vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 pct.;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald overeenkomstig de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6 e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot het hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot en met 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 pct., en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
```

### act-2025-12-18-various-tax p-a5748a907d406e4e76efd1b7 (context)

```text
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
Het zesde lid is niet van toepassing voor de hybridevoertuigen die worden aangekocht vóór 1 januari 2018.".".
```

### act-2025-12-18-various-tax p-995c6bbce4c2411943014a60 (context)

```text
Art. 27. In artikel 11 van dezelfde wet worden de volgende wijzigingen aangebracht:
a) een bepaling onder 4° /1 wordt ingevoegd, luidende:
"4° /1 in het vroegere vijfde lid, dat het derde lid wordt, worden de woorden "In afwijking van het eerste en vierde lid" vervangen door de woorden "In afwijking van het eerste lid", en wordt de bepaling onder b) opgeheven;";
b) de bepaling onder 5° wordt vervangen als volgt:
"5° in het vroegere tiende en elfde lid, die het achtste en negende lid worden, worden de woorden "zesde lid" telkens vervangen door de woorden "vierde lid".".
```

### act-2025-12-18-various-tax p-2b2861dcd8be52280a248fec (context)

```text
Art. 24. In artikel 3 van de wet van 25 november 2021 houdende fiscale en sociale vergroening van de mobiliteit worden de bepalingen onder 6°, 7° en 8° vervangen als volgt:
"6° in paragraaf 2 worden de woorden "Paragraaf 1 is niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
7° in paragraaf 3 worden de woorden "in paragraaf 1" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
8° paragraaf 4 wordt vervangen als volgt:
" § 4. In afwijking van de paragrafen 1 en 1/1 en artikel 550 worden de beroepskosten met betrekking tot de verplaatsingen tussen de woonplaats en de plaats van tewerkstelling met een in die bepalingen bedoeld voertuig forfaitair op 0,15 euro per afgelegde kilometer bepaald. Deze afwijking geldt niet voor voertuigen die, overeenkomstig artikel 5, § 1, 3°, van het Wetboek van de met de inkomstenbelastingen gelijkgestelde belastingen, van de verkeersbelasting zijn vrijgesteld, noch voor voertuigen waarvan de beroepskosten overeenkomstig paragraaf 1 niet aftrekbaar zijn.".
```

### mobility-greening-act-2021-11-25 p-813dd180ef8f0c4050b2ecb8 (context)

```text
Artikel 2, 3° en 4°, treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad en is van toepassing vanaf het aanslagjaar 2022.
```

### mobility-greening-act-2021-11-25 p-f2442ddfa06dc2013ea551e6 (cited)

```text
Artikel 3, 1° tot 4°, treedt in werking op 1 januari 2025 en is van toepassing vanaf het aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### mobility-greening-act-2021-11-25 p-cb56690c50b409575ef277d4 (context)

```text
Artikel 3, 9°, treedt in werking op 1 januari 2030.
De artikelen 4, 1°, [1 6, 2° en 8°]1, 7, 2°, [1 8, 2° en 8°]1, en 9, 2°, treden in werking op 1 januari 2027.
De artikelen 4, 2°, 6, 3°, en 8, 3°, treden in werking op 1 januari 2028.
De artikelen 4, 3°, 6, 4°, en 8, 4°, treden in werking op 1 januari 2029.
De artikelen 4, 4°, 6, 5°, en 8, 5°, treden in werking op 1 januari 2030.
De artikelen 4, 5°, 6, 6°, en 8, 6°, treden in werking op 1 januari 2031.
[2 Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
```

### mobility-greening-act-2021-11-25 p-f0b9994157182346c9f47589 (context)

```text
Art. 9. In artikel 247, 2°, van hetzelfde Wetboek, vervangen bij de wet van 28 december 2011 en laatstelijk gewijzigd bij artikel 34 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof, worden de volgende wijzigingen aangebracht:
1° de woorden "en de in artikel 234, eerste lid, 6° en 7°, bedoelde bedragen" worden vervangen door de woorden ", de in artikel 234, eerste lid, 6° en 7°, bedoelde bedragen en de in artikel 234, eerste lid, 8°, bedoelde kosten";
2° de woorden "artikel 234, eerste lid, 6° en 7° " worden vervangen door de woorden "artikel 234, eerste lid, 6°, 7° en 9° ".
```

### mobility-greening-act-2021-11-25 p-e903df95884981c8c569454f (cited)

```text
Art. 10.[1 In titel X van hetzelfde Wetboek wordt een artikel 550 ingevoegd, luidende:
"Art. 550. In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct.. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot het hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 pct. in aanslagjaar 2026;
- minimum 70 pct. in aanslagjaar 2027;
- minimum 65 pct. in aanslagjaar 2028;
- minimum 60 pct. in aanslagjaar 2029;
- minimum 55 pct. in aanslagjaar 2030;
- minimum 50 pct. vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot en met 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 pct.;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald overeenkomstig de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6 e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot het hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot en met 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 pct., en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
```

### mobility-greening-act-2021-11-25 p-cecee296d6ca5514a7d8f976 (context)

```text
Het zesde lid is niet van toepassing voor de hybridevoertuigen die worden aangekocht vóór 1 januari 2018."]1
----------
(1)<W 2025-12-18/06, art. 26, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-37c7aa3c12a3d7aa86d4663e (context)

```text
Art. 11.In artikel 550 van hetzelfde Wetboek, ingevoegd bij artikel 10, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "vóór 1 januari 2026" vervangen door de woorden "vóór 1 juli 2023" en wordt de laatste zin aangevuld met de woorden "en kan niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.";
2° het tweede en het vierde lid worden opgeheven;
3° in het vroegere derde lid, dat het tweede lid wordt, worden de woorden "het tweede lid" vervangen door de woorden "het eerste lid";
4° in het vierde lid worden de woorden "50 pct." vervangen door de woorden "25 pct.";
[1 4° /1 in het vroegere vijfde lid, dat het derde lid wordt, worden de woorden "In afwijking van het eerste en vierde lid" vervangen door de woorden "In afwijking van het eerste lid", en wordt de bepaling onder b) opgeheven;"]1
5° [1 in het vroegere tiende en elfde lid, die het achtste en negende lid worden, worden de woorden "zesde lid" telkens vervangen door de woorden "vierde lid"]1.
----------
(1)<W 2025-12-18/06, art. 27, 005; Inwerkingtreding : 09-01-2026>
```

### various-fiscal-provisions-act-2026-02-10 p-d290849426d5773018517fa4 (context)

```text
Art. 57. Artikel 198bis van hetzelfde Wetboek, vervangen bij de wet van 25 november 2021, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### various-fiscal-provisions-act-2026-02-10 p-d82bff811c87c3cfe1073acb (cited)

```text
Art. 58. Artikel 550 van hetzelfde Wetboek, ingevoegd bij de wet van 25 november 2021 en laatstelijk gewijzigd bij de wet van 18 december 2025, wordt vervangen als volgt:
"Art. 550. In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 pct. in aanslagjaar 2026;
- minimum 70 pct. in aanslagjaar 2027;
- minimum 65 pct. in aanslagjaar 2028;
- minimum 60 pct. in aanslagjaar 2029;
- minimum 55 pct. in aanslagjaar 2030;
- minimum 50 pct. vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 pct.;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 pct., en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
```

### various-fiscal-provisions-act-2026-02-10 p-0a94ea750d7587eab7351c81 (context)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.".
```

### various-fiscal-provisions-act-2026-02-10 p-11cc97f496b772ab84fd1b2c (cited)

```text
Art. 59. De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-9e374a029eb86db7af28051a (context)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K56-1127 Integraal verslag: 5 februari 2026
```

### income-tax-code-art-550-income-2026 p-e44961524d97eeeb04d4aceb (cited)

```text
Art. 550 (vervangen) is van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 01.01.2026 (art. 58 en 59, W 10.02.2026 - B.S. 27.02.2026; Numac: 2026001286)
```

### income-tax-code-art-550-income-2026 p-3969ee234b58fe72aa3d9a72 (context)

```text
Art. 550 (ingevoegd en vervangen) treedt in werking op 01.01.2026 en is van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 01.01.2026 (art. 10 en 12, 5de lid, W 25.11.2021 - B.S. 03.12.2021; Numac: 2021033910; art. 10 gewijzigd door art. 26, W 18.12.2025 - B.S. 30.12.2025; Numac: 2025009647)
In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 % - (0,5 % * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 %, tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 % bedraagt, noch hoger zijn dan 100 %.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 % in aanslagjaar 2026;
- minimum 70 % in aanslagjaar 2027;
- minimum 65 % in aanslagjaar 2028;
- minimum 60 % in aanslagjaar 2029;
- minimum 55 % in aanslagjaar 2030;
- minimum 50 % vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 %, tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 % indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 %;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 %, tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 %
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 % voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 %, en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
```

### income-tax-code-art-550-income-2026 p-07e6f11b833f94fc5ed333cd (context)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.
```

### mobility-greening-act-2021-11-25 p-0e24ddbdf2027d887a039dff (context)

```text
Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027.
----------
(1)<W 2022-07-05/03, art. 47, 003; Inwerkingtreding : 25-07-2022>
(2)<W 2025-12-18/06, art. 28, 005; Inwerkingtreding : 09-01-2026>
HOOFDSTUK 2. - Verhoogde kostenaftrek voor laadstations voor elektrische wagens
```

### mobility-greening-act-2021-11-25 p-c094adee9861fd745f8279e1 (context)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling 3, onderdeel A, van het Wetboek van de inkomstenbelastingen 1992 wordt een artikel 64quater ingevoegd, luidende:
"Art. 64quater. De afschrijvingen met betrekking tot in nieuwe staat verkregen of tot stand gebrachte laadstations voor elektrische wagens die publiek toegankelijk zijn, zijn aftrekbaar:
- ten belope van 200 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 september 2021 tot 31 december 2022;
- ten belope van 150 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 januari 2023 tot 31 augustus 2024.
De in het eerste lid bedoelde verhoogde aftrek is van toepassing:
- slechts wanneer het laadstation lineair over minstens vijf belastbare tijdperken wordt afgeschreven;
- slechts wanneer voor de uitgaven met betrekking tot het laadstation geen aanspraak wordt gemaakt op de in artikel 69, § 1, eerste lid, 2°, e), bedoelde investeringsaftrek voor elektrische laadinfrastructuur;
- ten vroegste vanaf het aanslagjaar verbonden met het belastbaar tijdperk in de loop waarvan het laadstation operationeel en publiek toegankelijk is;
- wat de daaropvolgende aanslagjaren betreft, slechts voor deze verbonden met een belastbaar tijdperk waarvoor gedurende het hele tijdperk aan de in het derde lid, eerste streepje, bedoelde voorwaarde is voldaan, zonder rekening te houden met ontoegankelijkheden veroorzaakt buiten de wil van de belastingplichtige om.
Voor de toepassing van dit artikel wordt een laadstation als publiek toegankelijk beschouwd wanneer het:
- ten minste gedurende de gangbare openingstijden, dan wel sluitingstijden van de onderneming vrij toegankelijk is voor elke derde; en
- binnen de door de Koning vastgestelde termijn aangemeld is bij de Federale overheidsdienst Financiën.
Enkel laadstations die via een gestandaardiseerd protocol digitaal gekoppeld kunnen worden met een beheerssysteem, met inbegrip van die van derde partijen tegen uiterlijk 1 januari 2023, dat de laadtijd en het laadvermogen van het laadstation kan sturen en waarbij deze verbinding vrij ter beschikking wordt gesteld van de gebruikers komen voor deze verhoogde aftrek in aanmerking. Het bovenvermelde gestandaardiseerd protocol moet ofwel van het type OCPP zijn, ofwel een eigen protocol waarvan de beschrijving in de technische documentatie van het laadstation is opgenomen, ofwel van een andere internationale standaard die voor deze connectie ontwikkeld wordt. Het type connectie wordt bij de technische specificaties van het laadstation vermeld.
Het aftrekbare bedrag per belastbaar tijdperk wordt bekomen door het normale bedrag van de afschrijvingen van dat tijdperk met, naargelang het geval, 100 pct. of 50 pct. te verhogen.
In het kader van de in het derde lid, tweede streepje, bedoelde aanmelding, geeft de belastingplichtige aan de Federale Overheidsdienst Financiën de toestemming om het laadstation te laten vermelden op de webstek van het Europese observatorium voor alternatieve brandstoffen (eafo.eu). De Koning bepaalt de vorm van de in het derde lid, tweede streepje, bedoelde aanmelding en de gegevens die ze bevat evenals de manier waarop de hiervoor vermelde toestemming wordt verleend.
De afschrijvingen die overeenkomstig het vijfde lid worden aanvaard bovenop de aanschaffings- of beleggingswaarde van de in het eerste lid bedoelde laadstations, komen niet in aanmerking voor het bepalen van de latere meerwaarden en minderwaarden op die laadstations.".
```

### income-tax-code-art-198bis-income-2026 p-e5d50b91cd5e520e430150f8 (context)

```text
Art. 198bis (vervangen) is van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 01.01.2026 (art. 57 en 59, W 10.02.2026 - B.S. 27.02.2026; Numac: 2026001286)
```

### income-tax-code-art-198bis-income-2026 p-5e40cd9b1b25219759e8b43a (cited)

```text
Art. 198bis (vervangen) treedt in werking op 01.01.2026 en is van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 01.01.2026 (art. 5 en 12, 5de lid, W 25.11.2021 - B.S. 03.12.2021; Numac: 2021033910; art. 5 gewijzigd door art. 25, W 18.12.2025 - B.S. 30.12.2025; Numac: 2025009647)
De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing.
```

## lk-abe0e395-7735-4f33-80c0-8308ea63866e

- inputSha256: `8c0aaa0e2e00aecd59ca1657bcf1bec1f8432b3c48c18606770f90cbce4f2cb1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-abe0e395-7735-4f33-80c0-8308ea63866e",
 "kind": "threshold",
 "title": "Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no full-quarter unpaid leave)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b563d7be23efc5f483a5a830",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :"
  },
  {
   "id": "e2",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b563d7be23efc5f483a5a830",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat."
  },
  {
   "id": "e3",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b563d7be23efc5f483a5a830",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid"
  },
  {
   "id": "e4",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b563d7be23efc5f483a5a830",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode"
  },
  {
   "id": "e5",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b563d7be23efc5f483a5a830",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1"
  }
 ],
 "actor": {
  "text": "A manual worker seeking assimilation of interruption days.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must meet the listed conditions to obtain assimilation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Bound by an employment or apprenticeship contract on the day of presumed normal work preceding the first day of the assimilable period (also met if receiving a subsistence-security allowance that day).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Not on unpaid leave during the whole part of the quarter preceding the period to be assimilated (the whole preceding quarter if the period starts in the first month).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The conditions do not apply to a work-accident case under art. 16, 1°, where new total temporary incapacity follows partial incapacity during which the worker could not work.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.",
  "Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The subsistence-security allowance mentioned is relevant to construction (sector fund allowances), but the fund was not identified here. Military-duty variant (30-day rule) not summarised.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (context)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (cited)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

## lk-b259b0eb-17ad-41bd-8635-a1bd48450724

- inputSha256: `8daac438e7b6eec77b8180b957315a48c28652bca0d8301a75a26feabc78c390`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b259b0eb-17ad-41bd-8635-a1bd48450724",
 "kind": "exception",
 "title": "Interruption days for illness, accident, maternity and listed leave are not counted as holiday days, even when arising during the holiday",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-a3639e9ff974d419d9b63640",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1"
  },
  {
   "id": "e2",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-a3639e9ff974d419d9b63640",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tenzij deze oorzaak zich voordoet tijdens de vakantie;"
  },
  {
   "id": "e3",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-c7f5498825f7d8b505997501",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet als jaarlijkse vakantiedagen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie."
  },
  {
   "id": "e4",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-e1aabfb8ddcf874cdce62ad4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel actualiseert artikel 68, 2"
  },
  {
   "id": "e5",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-8ab884bc9d2aba340bc2ff02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mogen niet als jaarlijkse vakantiedagen worden aangerekend :"
  },
  {
   "id": "e6",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b1c7894082b53cdb63c9edbd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;"
  }
 ],
 "actor": {
  "text": "Employers and holiday administrators applying art. 68, 2° of the 1967 decree as replaced by art. 8 of the 2023 decree.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Do not count as annual holiday days the days of work interruption for the causes in art. 68, 2°, a) (per the report: work accident, occupational disease, ordinary illness or accident, maternity rest, paternity leave, prophylactic, adoption, foster-care and foster-parent leave), also when the cause arises during the holiday. The operative list in a) also names arts. 16, 10° and 41, 10° (courses or study days for social promotion), which the report does not mention.",
  "evidenceIds": [
   "e1",
   "e3",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For the causes in art. 68, 2°, b) (arts. 16, 5° to 9°, 12°, 16° and 23°, and 41, 5° to 9°, 12°, 14° and 22°) the days are not counted as holiday unless the cause arises during the holiday.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.",
  "Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.",
  "The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.",
  "The exact wording of the numbered points in arts. 16 and 41 of the 1967 decree is needed to classify any other absence. The interplay with art. 31/2 of the Employment Contracts Act (holiday-illness-act-2023-07-17) is covered by separate propositions.",
  "Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions.",
  "Second-reader check 2026-12-08: read art. 68 and arts. 16 and 41 in the archived consolidated 1967 decree (annual-holidays-royal-decree-1967, updated to 18 October 2023). The lead-in of art. 68 confirms \"may not be counted as annual holiday days\". The numbered points of art. 68, 2°, a) match the causes named by the report, plus point 10° (social-promotion courses), which the report-based list left out; added. Art. 68, 2°, b) covers arts. 16, 5° to 9°, 12°, 16° (full removal from work for maternity protection) and 23°.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### holiday-royal-decree-2023-02-08 p-e7792b33dde848ab2afa314a (context)

```text
Art. 7. In hetzelfde besluit, wordt een artikel 67bis ingevoegd, luidende :
"Art. 67bis. De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.".
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (cited)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (context)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-0bcef85e0d9be6b78bd7e6e3 (context)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, de artikelen 8 en 16;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op het advies van de Nationale Arbeidsraad nr. 2.268, gegeven op 21 december 2021;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 11 oktober 2022;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, d.d. 29 november 2022;
Gelet op het advies nr. 72.655/1 van de Raad van State, gegeven op 29 december 2022 in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-02-08 p-c7f5498825f7d8b505997501 (cited)

```text
Verslag aan de Koning
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan de artikelen 8 en 16 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van het artikel 67bis van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doelstelling de Belgische wetgeving aan te passen aan de Europese rechtspraak en aan de richtlijn 2003/88/EG van 4 november 2003 betreffende de aspecten van de organisatie en de arbeidstijd, in het bijzonder aan artikel 7 die de lidstaten de verplichting oplegt om de nodige maatregelen te treffen opdat aan alle werknemers jaarlijks een vakantie met behoud van loon van ten minste vier weken wordt toegekend. Het recht op het jaarlijks verlof moet de werknemer in staat stellen om uit te rusten van de uitvoering van de hem door zijn arbeidsovereenkomst opgelegde taken, en om over een periode van ontspanning en vrije tijd te beschikken.
Daarnaast moet de werknemer, bij een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een adoptieverlof, een profylactisch verlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben.
Tot slot mogen de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
Met betrekking tot de opmerking in punt 8 van het advies nr. 72.655/1 van de Raad van State over het verschil in behandeling voor wat de volledige werkverwijdering van moederschapsbescherming betreft, kan het volgende worden opgemerkt.
Voor een volledige werkverwijdering als maatregel van moederschapsbescherming blijft de huidige maatregel, waarbij de opname van de vakantie mogelijk blijft tot 12 maanden na het einde van het vakantiedienstjaar, van kracht. De sociale partners hebben in hun advies nr. 2268 van 21 december 2021 gesteld dat deze schorsingsgrond op zich geen beletsel vormt voor de theoretische uitoefening van het recht op vakantie, en dit om redenen die verband houden met de arbeidsorganisatie. Indien de verwijderde werkneemster echter aan de hand van een medisch getuigschrift dat aan de werkgever wordt overgemaakt, bewijst dat zij haar vakantie om gezondheidsredenen onmogelijk kan opnemen tijdens de periode van werkverwijdering, dan moet zij in aanmerking kunnen komen voor een overdracht van 24 maanden.
Het besluit werd aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies nr. 72.655/1 van 29 december 2022.
Artikelsgewijze bespreking
```

### holiday-royal-decree-2023-02-08 p-b1927fe4aad9b750dc8dff03 (context)

```text
Artikel 1
In dit artikel wordt artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers aangevuld zodat, voor wat de toepassing van de artikelen betreffende de overdracht van vakantie betreft, de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet blijven bestaan.
```

### holiday-royal-decree-2023-02-08 p-51c37268078c24d8468082ce (context)

```text
Artikel 7
Het nieuwe in te voeren artikel 67bis voorziet in een voorafbetaling van de nog op te nemen vakantiedagen wanneer de werknemer in de onmogelijkheid verkeert om zijn vakantiedagen in het vakantiejaar op te nemen in de gevallen voorzien bij artikel 64, 1°/1. Dit artikel is alleen van toepassing op de bedienden.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de 24 maanden op te nemen vakantiedagen en het vakantiegeld met betrekking tot de nog op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.
Het gaat om een voorafbetaling van het normale loon voor de overgedragen vakantie die betrekking heeft op de vakantiedagen die niet konden worden opgenomen op 31 december van het vakantiejaar.
```

### holiday-royal-decree-2023-02-08 p-e1aabfb8ddcf874cdce62ad4 (cited)

```text
Artikel 8
Dit artikel actualiseert artikel 68, 2°, a) en b), van hetzelfde besluit zodat de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen mogen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
```

### holiday-royal-decree-2023-02-08 p-d98e549f71a8e13b9850bb08 (context)

```text
Artikel 9
Dit artikel bepaalt de datum van inwerkingtreding.
```

### annual-holidays-royal-decree-1967 p-2f0e0d908d8fa23046b9e859 (context)

```text
Art. 67bis. [1 De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.]1
----------
(1)<Ingevoegd bij KB 2023-02-08/08, art. 7, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-8ab884bc9d2aba340bc2ff02 (cited)

```text
Art. 68.Mogen niet als jaarlijkse vakantiedagen worden aangerekend :
1° de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar;
2° [3 a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;]3
3° de bij de wetten en besluiten tot reglementering van de arbeidsduur en de zondagrust opgelegde rustdagen;
4° de gewone inactiviteitsdag wanneer de wekelijkse arbeid over vijf dagen verdeeld is en elke andere gewone inactiviteitsdag die voortvloeit uit de vermindering van de arbeidsduur beneden de wekelijkse limiet, vastgesteld door de wetten op de arbeidsduur en hun uitvoeringsbesluiten; een gewone inactiviteitsdag mag evenwel per schijf van zes, al dan niet opeenvolgende vakantiedagen, als vakantiedag aangerekend worden, onder voorbehoud echter van andere beschikkingen die in paritair comité worden getroffen.
----------
(1)<KB 2013-08-30/31, art. 10, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2019-12-20/31, art. 7, 058; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-9e6e9490249a872a6830db26 (context)

```text
Art. 69. Bij ontstentenis van een vaststelling van de vakantiedata overeenkomstig de procedure, voorzien in artikel 63, mag de Minister van Sociale Voorzorg, wanneer de organisatie van het arbeidsproces het vereist, een of meer ondernemingen toelating geven de vakantie te spreiden, op voorwaarde echter dat de in artikel 64, 3° en 4°, voorziene bepalingen worden geëerbiedigd.
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

## lk-d8ef46e3-9f4c-4240-9f55-51cb14b0be07

- inputSha256: `8ca7952335d8604a3c5944ec1ad5322634f89c9c22a15545d14a3a1b34789b84`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d8ef46e3-9f4c-4240-9f55-51cb14b0be07",
 "kind": "exception",
 "title": "Report to the King: full removal from work for maternity protection keeps the 12-month carry-over, with 24 months on medical proof",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-c7f5498825f7d8b505997501",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor een volledige werkverwijdering als maatregel van moederschapsbescherming blijft de huidige maatregel, waarbij de opname van de vakantie mogelijk blijft tot 12 maanden na het einde van het vakantiedienstjaar, van kracht."
  },
  {
   "id": "e2",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-c7f5498825f7d8b505997501",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dan moet zij in aanmerking kunnen komen voor een overdracht van 24 maanden."
  },
  {
   "id": "e3",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-c7f5498825f7d8b505997501",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de verwijderde werkneemster echter aan de hand van een medisch getuigschrift dat aan de werkgever wordt overgemaakt, bewijst dat zij haar vakantie om gezondheidsredenen onmogelijk kan opnemen tijdens de periode van werkverwijdering"
  },
  {
   "id": "e4",
   "sourceId": "holiday-royal-decree-2023-02-08",
   "sourceSha256": "6a5c058041acb3b54ebd2c1201e4b84b74983e0466cc6590486a0327b3a8ac08",
   "passageId": "p-0f4fde06ab12dc2d087da695",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) in de artikelen 16, 5° tot en met 10°, 12° en 16°, en 41, 5° tot en met 10°, 12° en 14°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen;"
  },
  {
   "id": "e5",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-b1c7894082b53cdb63c9edbd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "16° de volledige werkverwijdering als maatregel van moederschapsbescherming;"
  },
  {
   "id": "e6",
   "sourceId": "annual-holidays-royal-decree-1967",
   "sourceSha256": "738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c",
   "passageId": "p-1e9a709e494e9fef14afc885",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "14° de volledige werkverwijdering als maatregel van moederschapsbescherming;"
  }
 ],
 "actor": {
  "text": "Employee fully removed from work as a maternity-protection measure.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keeps the possibility to take holiday until 12 months after the end of the holiday service year (no general 24-month carry-over).",
  "evidenceIds": [
   "e1",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "If she proves with a medical certificate given to the employer that she cannot take her holiday for health reasons during the removal, the report says she should qualify for a 24-month carry-over.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.",
  "Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.",
  "The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.",
  "This is the explanatory report to the King (Verslag aan de Koning), not the operative articles; how the medical-proof case is implemented in the operative text was not verified.",
  "Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions.",
  "Second-reader check 2026-12-08: the operative text supports the 12-month reading: art. 66, a) as replaced lists arts. 16, 16° and 41, 14°, which in the archived consolidated 1967 decree are the full removal from work as a maternity-protection measure; added as evidence. The 24-month case on medical proof is NOT in the operative text: arts. 64, 1°/1 and 66, b) do not list those points and contain no medical-certificate rule. It stays a statement of the report; whether it works through the illness ground (arts. 16, 2° and 41, 2°) is a legal judgement.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967, holiday-royal-decree-2023-02-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### holiday-royal-decree-2023-02-08 p-0bcef85e0d9be6b78bd7e6e3 (context)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, de artikelen 8 en 16;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op het advies van de Nationale Arbeidsraad nr. 2.268, gegeven op 21 december 2021;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 11 oktober 2022;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, d.d. 29 november 2022;
Gelet op het advies nr. 72.655/1 van de Raad van State, gegeven op 29 december 2022 in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-02-08 p-c7f5498825f7d8b505997501 (cited)

```text
Verslag aan de Koning
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan de artikelen 8 en 16 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van het artikel 67bis van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doelstelling de Belgische wetgeving aan te passen aan de Europese rechtspraak en aan de richtlijn 2003/88/EG van 4 november 2003 betreffende de aspecten van de organisatie en de arbeidstijd, in het bijzonder aan artikel 7 die de lidstaten de verplichting oplegt om de nodige maatregelen te treffen opdat aan alle werknemers jaarlijks een vakantie met behoud van loon van ten minste vier weken wordt toegekend. Het recht op het jaarlijks verlof moet de werknemer in staat stellen om uit te rusten van de uitvoering van de hem door zijn arbeidsovereenkomst opgelegde taken, en om over een periode van ontspanning en vrije tijd te beschikken.
Daarnaast moet de werknemer, bij een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een adoptieverlof, een profylactisch verlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben.
Tot slot mogen de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
Met betrekking tot de opmerking in punt 8 van het advies nr. 72.655/1 van de Raad van State over het verschil in behandeling voor wat de volledige werkverwijdering van moederschapsbescherming betreft, kan het volgende worden opgemerkt.
Voor een volledige werkverwijdering als maatregel van moederschapsbescherming blijft de huidige maatregel, waarbij de opname van de vakantie mogelijk blijft tot 12 maanden na het einde van het vakantiedienstjaar, van kracht. De sociale partners hebben in hun advies nr. 2268 van 21 december 2021 gesteld dat deze schorsingsgrond op zich geen beletsel vormt voor de theoretische uitoefening van het recht op vakantie, en dit om redenen die verband houden met de arbeidsorganisatie. Indien de verwijderde werkneemster echter aan de hand van een medisch getuigschrift dat aan de werkgever wordt overgemaakt, bewijst dat zij haar vakantie om gezondheidsredenen onmogelijk kan opnemen tijdens de periode van werkverwijdering, dan moet zij in aanmerking kunnen komen voor een overdracht van 24 maanden.
Het besluit werd aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies nr. 72.655/1 van 29 december 2022.
Artikelsgewijze bespreking
```

### holiday-royal-decree-2023-02-08 p-b1927fe4aad9b750dc8dff03 (context)

```text
Artikel 1
In dit artikel wordt artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers aangevuld zodat, voor wat de toepassing van de artikelen betreffende de overdracht van vakantie betreft, de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet blijven bestaan.
```

### holiday-royal-decree-2023-02-08 p-1aa2abd54b719ffb28e93e40 (context)

```text
Art. 5. In artikel 64 van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 30 augustus 2013, wordt de bepaling onder 1°/1 ingevoegd, luidende :
"1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-0f4fde06ab12dc2d087da695 (cited)

```text
Art. 6. Artikel 66 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juni 2001, wordt vervangen als volgt :
"Art. 66. Onverminderd de bepalingen van artikel 68, 2°, de werknemer, die in de onmogelijkheid verkeert zijn vakantie te nemen om één der redenen vermeld:
a) in de artikelen 16, 5° tot en met 10°, 12° en 16°, en 41, 5° tot en met 10°, 12° en 14°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
b) in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-e7792b33dde848ab2afa314a (context)

```text
Art. 7. In hetzelfde besluit, wordt een artikel 67bis ingevoegd, luidende :
"Art. 67bis. De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.".
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-43f4dc9d875626f8c4b75e87 (context)

```text
Art. 40. Op advies van het bevoegd paritair comité, kunnen voor sommige bedienden wier wedde hetzij geheel, hetzij voor een deel veranderlijk is, andere wijzen van berekening van het vakantiegeld dan in de artikelen 38 en 39 bepaald is, door Ons worden toegestaan.
```

### annual-holidays-royal-decree-1967 p-1e9a709e494e9fef14afc885 (cited)

```text
Art. 41.<KB 2004-06-22/31, art. 6, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt ook toegekend aan de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming;
12° een lock-out;
13° een profylactisch verlof;
14° de volledige werkverwijdering als maatregel van moederschapsbescherming;
15° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...); <KB 2006-02-14/39, art. 5, 1°, 041; Inwerkingtreding : 25-07-2004>
(16° een adoptieverlof.) <KB 2006-02-14/39, art. 5, 2°, 041; Inwerkingtreding : 25-07-2004>
(17° de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden.) <W 2006-12-27/30, art. 177, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
[1 18° de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
```

### annual-holidays-royal-decree-1967 p-4001b1c613d01c71646293f3 (context)

```text
19° de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
20° de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[3 20°bis de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 21° het verlof voor pleegzorg en bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[5 22° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]5
[7 23° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]7
----------
(1)<KB 2009-12-30/06, art. 7, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 9, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2012-03-04/15, art. 1, 047; Inwerkingtreding : 01-02-2011>
(4)<KB 2013-08-30/31, art. 5,1°, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-08-30/31, art. 5,2°, 051; Inwerkingtreding : 01-01-2013>
(6)<KB 2015-10-12/04, art. 3, 053; Inwerkingtreding : 11-08-2013>
(7)<KB 2019-12-20/31, art. 5, 058; Inwerkingtreding : 01-01-2020>
```

