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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 67c0d8356408230d31567717a279b072737d4a52"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 67c0d8356408230d31567717a279b072737d4a52"
 }
]
```

## lk-372be03f-e5c3-4e21-ae38-c7298ab860b0

- inputSha256: `7bd8bf74fb80c4004f917e002d9999a21e800f8fe4f7c9e22e59d767178231c8`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (cited), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (cited), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (cited), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (cited), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context), holiday-royal-decree-2023-09-28/p-455d52c16fc22e8f99cfd63a (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (cited), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-372be03f-e5c3-4e21-ae38-c7298ab860b0","kind":"financial","title":"White-collar holiday taken with a new employer: paid with a provisional flat deduction of 90% of the gross daily wage, corrected in December or at the end of the contract to the single holiday pay really owed","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest."},{"id":"e6","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e7","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd1f6f19fab35994cfa9c27f","quote":"aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is."},{"id":"e8","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-9b4ebe04115c3db58f1b9e17","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e9","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e10","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken."},{"id":"e11","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e12","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst."},{"id":"e13","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid."},{"id":"e15","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e16","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld."},{"id":"e17","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-c63f90f97839e0e02b7b7316","quote":"het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan."},{"id":"e18","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e19","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken."}],"actor":{"text":"Employer of a white-collar worker or white-collar apprentice who takes holiday days earned with a previous employer, on the basis of a holiday certificate (vakantieattest).","evidenceIds":["e3"]},"action":{"text":"When the days are taken, pays single holiday pay for those days minus a flat amount of 90% of the gross daily wage of the month in which the holiday is taken; the departure holiday pay of the former employer is an advance for that holiday. This is not the final amount: in December of the holiday year or, at the earliest, at the end of the employment contract, the employer makes any corrections for the difference between what it paid and the single holiday pay it really owes after deducting the single holiday pay already paid by the former employer, and informs the worker through the payslip of the amount withheld or paid (art. 48, fourth paragraph; see also lk-89086708).","evidenceIds":["e1","e2","e4","e7","e8","e10","e11","e12","e18","e19"]},"conditions":[{"text":"The worker hands the holiday certificates to the employer at the time the earlier-earned days are taken.","evidenceIds":["e3"]},{"text":"If the correction shows that the employer paid too much single holiday pay, the excess is a cash advance under art. 23 of the Wage Protection Act: all deductions under that article together may not exceed one fifth of the cash wage due at each payment, after tax, social security and supplementary social security deductions; for the cases in which this limit does not apply see lk-8b0a87cc.","evidenceIds":["e13","e14"]},{"text":"At the worker's request, the employer explains the calculation method and the settlement rules in detail in an understandable overview (art. 48, seventh paragraph).","evidenceIds":["e15"]}],"exceptions":[{"text":"The employer keeps the right to apply an actual deduction per holiday day instead.","evidenceIds":["e6"]},{"text":"The deductions made under art. 48, also the deduction from double holiday pay, may not exceed the holiday pay this employer would owe for the work done with other employers during the holiday service year, had it been done in its service (art. 48, fifth paragraph).","evidenceIds":["e5","e16"]},{"text":"For a worker who was employed as a manual worker during the holiday service year, art. 49 applies to the holiday pay from the holiday fund: the same flat 90% deduction and December or end-of-contract correction, but after the withholding of art. 15 and with the amounts paid by the fund deducted; see lk-6b68e949.","evidenceIds":["e17"]}],"timing":[{"text":"Flat deduction: when the days are taken. Correction: in December of the holiday year or, at the earliest, at the end of the employment contract (the report to the King: with the December pay settlement).","evidenceIds":["e3","e4","e10","e12"]},{"text":"Effect from 1 January 2023, first for holiday year 2024 / holiday service year 2023.","evidenceIds":["e9"]}],"quantities":[{"text":"Flat deduction: 90% of the gross daily wage of the month of the holiday; provisional, subject to the correction in December or at the end of the contract.","evidenceIds":["e2","e4","e10"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). The archived consolidated text of the royal decree of 30 March 1967 (updated to 18 October 2023) has the same wording of art. 48; amendments after that date were not checked.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","Double holiday pay is paid at the main holiday after deducting double holiday pay already paid under art. 46, § 1 (art. 48, third paragraph); its computation under arts. 38 and 39 is not described here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### holiday-royal-decree-2023-09-28 p-82b9c1a9382390ce2f57f661 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Tekst
```

### holiday-royal-decree-2023-09-28 p-0404465a7ac9a9661b7e265c (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Artikel 1. Artikel 46, § 2, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, laatst gewijzigd bij het koninklijk besluit van 8 februari 2023, wordt aangevuld met de bepaling onder 9°, luidende:
"9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.".
```

### holiday-royal-decree-2023-09-28 p-bd6827b9b3b661ca8f3fab1f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-9b4ebe04115c3db58f1b9e17 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### holiday-royal-decree-2023-09-28 p-26112325693922c2284629b5 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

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

